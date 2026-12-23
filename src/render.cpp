// Scanline rasterizer: perspective-correct varyings, 1/w depth, mipmapped
// bilinear textures, a static sun shadow map, exp2 fog and the film tone curve.
#include "hida.h"
#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstring>
#include <cstdio>
#include <cstdlib>
#include <array>
#include <memory>
#include <atomic>
#include <condition_variable>
#include <functional>
#include <mutex>
#include <thread>

namespace tp {

void Frame::resize(int W,int H) {
  if(W==w&&H==h)return;
  w=W;h=H;
  color.assign((size_t)w*h*3,0);
  history.clear();prev.valid=false;
  depth.assign((size_t)w*h,0);
  rgba.assign((size_t)w*h,0);
  amb.assign((size_t)w*h*3,0);nrm.assign((size_t)w*h,0);
  ao.assign((size_t)w*h,1);aoTmp.assign((size_t)w*h,1);
}

namespace {

float g_lodNear=getenv("TP_LOD")?(float)atof(getenv("TP_LOD")):14.f;
bool g_flat=getenv("TP_FLAT")!=nullptr;
bool g_noraster=getenv("TP_NORASTER")!=nullptr;
bool g_noshadow=getenv("TP_NOSHADOW")!=nullptr;
bool g_nospec=getenv("TP_NOSPEC")!=nullptr;
float g_lut[256];
struct LutInit{LutInit(){for(int i=0;i<256;i++){float c=i/255.f;g_lut[i]=c<=.04045f?c/12.92f:std::pow((c+.055f)/1.055f,2.4f);}}} g_lutInit;
float g_lin[256];
bool g_noweather=getenv("NOWEATHER")!=nullptr;
struct LinInit{LinInit(){for(int i=0;i<256;i++)g_lin[i]=i/255.f;}} g_linInit;

inline float fastLog2(float x) {
  uint32_t b;memcpy(&b,&x,4);
  float e=(float)(int)((b>>23)&255)-128;
  b=(b&0x7fffff)|0x3f800000;
  float m;memcpy(&m,&b,4);
  return e+(-0.34484843f*m+2.02466578f)*m-0.67487759f;
}

struct Sample{float r,g,b,a;};

inline Sample sampleTex(const Texture& t,float u,float v,float lod) {
  int L=std::clamp((int)(lod+.5f),0,(int)t.mips.size()-1);
  int w=t.mw[L],h=t.mh[L];
  const uint32_t* px=t.mips[L].data();
  if(t.repeatS)u-=std::floor(u);else u=std::clamp(u,0.f,1.f);
  if(t.repeatT)v-=std::floor(v);else v=std::clamp(v,0.f,1.f);
  float fy=(t.flipY?1-v:v)*h-.5f,fx=u*w-.5f;
  int x0=(int)std::floor(fx),y0=(int)std::floor(fy);
  float ax=fx-x0,ay=fy-y0;
  int x1=x0+1,y1=y0+1;
  // u,v are in [0,1] here, so x0 is in [-1,w-1] and x1 in [0,w].
  if(t.repeatS){if(x0<0)x0+=w;if(x1>=w)x1-=w;}else{x0=std::max(x0,0);x1=std::min(x1,w-1);}
  if(t.repeatT){if(y0<0)y0+=h;if(y1>=h)y1-=h;}else{y0=std::max(y0,0);y1=std::min(y1,h-1);}
  if(x0>=w)x0=w-1;if(y0>=h)y0=h-1;
  uint32_t p00=px[y0*w+x0],p10=px[y0*w+x1],p01=px[y1*w+x0],p11=px[y1*w+x1];
  const float* lut=t.srgb?g_lut:g_lin;
  float w00=(1-ax)*(1-ay),w10=ax*(1-ay),w01=(1-ax)*ay,w11=ax*ay;
  Sample s;
  s.r=lut[p00&255]*w00+lut[p10&255]*w10+lut[p01&255]*w01+lut[p11&255]*w11;
  s.g=lut[(p00>>8)&255]*w00+lut[(p10>>8)&255]*w10+lut[(p01>>8)&255]*w01+lut[(p11>>8)&255]*w11;
  s.b=lut[(p00>>16)&255]*w00+lut[(p10>>16)&255]*w10+lut[(p01>>16)&255]*w01+lut[(p11>>16)&255]*w11;
  s.a=((p00>>24)*w00+(p10>>24)*w10+(p01>>24)*w01+(p11>>24)*w11)*(1/255.f);
  return s;
}

// Varyings, all divided by w before interpolation.
enum { A_U,A_V,A_AR,A_AG,A_AB,A_DR,A_DG,A_DB,A_EM,A_LX,A_LY,A_LZ,A_WX,A_WY,A_WZ,NA };

// Screen x,y, q=1/w and the source vertex (world position = vertex + offset).
struct SV { float x,y,q; const Vtx* v; };

const int TILE=16;

struct DrawCtx {
  Frame* f;
  const Texture* tex;   // albedo
  const Texture* etex;  // emissive (may equal tex)
  const Shadow* shadow;
  Vec3 emissive,fog,off;
  float fogDensity;
  bool blend,additive,cutout,depthWrite,basic,useShadow;
  float alphaTest,opacity;
  float shadowPerDepth;  // half a pixel's footprint in shadow texels, per metre of depth
  float texelM;          // one shadow texel in metres
  uint8_t dynamic;       // moving object (the train): no history reuse
  bool canopy=false;     // forest crowns on the aerial photo
  bool weather=false;    // grime and streaks of age (weatherK)
  float snow=0;bool cleared=false,snowpile=false,swept=false;   // winter: snow on surfaces facing up
  float pixM=0;          // one pixel's footprint in metres, per metre of depth
  // Per-pixel reflections for smooth surfaces (glass, metal, paint): the sky
  // seen in the mirror direction and the sun's highlight (GGX), as in
  // kamakura_crossing_wasm. Rough surfaces keep their per-vertex light only.
  bool spec=false;
  float rough=1,alpha2=1;
  Vec3 f0,cam;
  const Era* era=nullptr;
  int y0,y1;            // band rows
  uint8_t* tileDirty;
  int tilesW;
  long long* counters;  // tested, shaded, setups
};

// Tree crowns on the forested slopes (the aerial photo is ~5 m a texel and
// mip-blurred at a distance, so the canopy read as felt): value noise in
// world space, a few metres across, lit tops and dark gaps, with a little
// relief toward the sun. Only on dark green texels; it fades out where a
// pixel covers more than a couple of metres (it would only shimmer).
// viewer/main.ts has the same in GLSL.
inline float sstepR(float a,float b,float x){float t=std::clamp((x-a)/(b-a),0.f,1.f);return t*t*(3-2*t);}
inline float vhash(int i,int j){
  uint32_t h=(uint32_t)i*1597334677u^(uint32_t)j*3812015801u;
  h^=h>>16;h*=2246822519u;h^=h>>13;
  return (h&65535)/65535.f;
}
inline float vnoise(float x,float y){
  float fi=std::floor(x),fj=std::floor(y);
  int i=(int)fi,j=(int)fj;
  float fx=x-fi,fy=y-fj;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
  float a=vhash(i,j),b=vhash(i+1,j),c=vhash(i,j+1),d=vhash(i+1,j+1);
  return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy;
}
inline float canopyShade(float x,float z,float sx,float sz,float r,float g,float b,float footM){
  float wg=std::clamp((g-std::max(r,b))/(g+1e-4f)*3,0.f,1.f)*std::clamp((.25f-(r*.2126f+g*.7152f+b*.0722f))/.1f,0.f,1.f);
  float amp=wg*std::clamp(1-(footM-1.2f)/2.5f,0.f,1.f);
  // Everything else on the photo near the camera (yards, lots, verges, which the 0.6 m texels
  // smear): patches of a few metres and a fine grain of gravel and grit.
  float g2=(1-wg)*std::clamp(1-(footM-.04f)/.5f,0.f,1.f);
  float gk=1;
  if(g2>0){
    float m=vnoise(x*.35f+3,z*.35f+9)*.6f+vnoise(x*1.1f,z*1.1f)*.4f;
    float fine=vnoise(x*7.f,z*7.f)*.55f+vnoise(x*19.f+5,z*19.f)*.45f;
    float fa=std::clamp(1-(footM-.02f)/.12f,0.f,1.f);
    gk=1+((m-.5f)*.45f+(fine-.5f)*.55f*fa)*g2;
  }
  if(amp<=0)return gk;
  float n=.65f*vnoise(x*.22f,z*.22f)+.35f*vnoise(x*.09f+17,z*.09f+5);
  float lit=vnoise((x+sx*1.6f)*.22f,(z+sz*1.6f)*.22f)-vnoise(x*.22f,z*.22f);
  float t=std::clamp((n-.2f)/.6f,0.f,1.f);t=t*t*(3-2*t);
  float f=.4f+1.2f*t+lit*.9f;
  return 1+(std::max(.15f,f)-1)*amp;
}

// Age on every built surface (world/gi.ts does the same in GLSL): grime blotches of a metre or
// two and smaller, and on walls rain streaks running down; darker and a little browner.
inline float weatherK(float x,float y,float z,Vec3 n){
  float vert=1-std::fabs(n.y);
  float a=std::fabs(n.x)>std::fabs(n.z)?z:x;
  float px=vert>.5f?a:x,py=vert>.5f?y:z;
  float g=vnoise(px*.7f,py*.7f)*.6f+vnoise(px*2.3f+17,py*2.3f+3)*.4f;
  float k=.94f-.4f*sstepR(.45f,.85f,g);
  if(vert>.5f){float st=vnoise(a*3.5f,y*.35f+5);k*=1-.34f*sstepR(.5f,.9f,st)*vert;}
  return k;
}

// The snow's surface relief (render.cpp and world/gi.ts): a height of drifts, lumps and wind
// ripples in world metres; its gradient tilts the surface normal.
inline float snowH(float x,float z,bool walked){
  float h=.3f*vnoise(x*.35f,z*.35f)+.07f*vnoise(x*1.7f+5,z*1.7f)+.012f*vnoise(x*1.3f,z*5.f);
  return walked?h*.5f:h;
}
inline Vec3 snowNormal(float x,float z,Vec3 n,bool walked){
  const float e=.05f;
  float h=snowH(x,z,walked),hx=(snowH(x+e,z,walked)-h)/e,hz=(snowH(x,z+e,walked)-h)/e;
  return normalize(Vec3(n.x-hx*n.y,n.y,n.z-hz*n.y));
}

inline float shadowTap(const Shadow& s,float lx,float ly,float z) {
  float fx=lx-.5f,fy=ly-.5f;
  int x0=(int)std::floor(fx),y0=(int)std::floor(fy);
  if(x0<0||y0<0||x0+1>=s.w||y0+1>=s.h)return 1;
  float ax=fx-x0,ay=fy-y0;
  const float* d=&s.depth[(size_t)y0*s.w+x0];
  float l00=z<=d[0],l10=z<=d[1],l01=z<=d[s.w],l11=z<=d[s.w+1];
  return (l00*(1-ax)+l10*ax)*(1-ay)+(l01*(1-ax)+l11*ax)*ay;
}

// Soft PCF like the original (radius 1.58 texels): four bilinear taps. The
// spread grows with the pixel's footprint so distant sun stripes are averaged
// instead of aliasing into crawling bands when the camera moves.
inline float shadowAt(const Shadow& s,float lx,float ly,float lz,float spread) {
  float z=lz-.035f;
  if(spread<.5f){
    // Close up a shadow texel (6 cm) covers many pixels and the edge showed as stair steps
    // (a canopy's shadow on the train beside you): a wider ring of eight taps, a soft ramp.
    float r=1.1f+.9f*(.5f-spread)*2,d=r*.7071f,e=r*.3827f,f=r*.9239f;
    return .125f*(shadowTap(s,lx+f,ly+e,z)+shadowTap(s,lx-f,ly-e,z)+shadowTap(s,lx+e,ly-f,z)+shadowTap(s,lx-e,ly+f,z)+
                  shadowTap(s,lx+d*.55f,ly+d*.55f,z)+shadowTap(s,lx-d*.55f,ly-d*.55f,z)+shadowTap(s,lx+d*.55f,ly-d*.55f,z)+shadowTap(s,lx-d*.55f,ly+d*.55f,z));
  }
  float r=std::max(.8f,spread);
  return .25f*(shadowTap(s,lx-r,ly-r,z)+shadowTap(s,lx+r,ly-r,z)+shadowTap(s,lx-r,ly+r,z)+shadowTap(s,lx+r,ly+r,z));
}


inline void vertexAttrs(const DrawCtx& c,const Vtx& v,float q,float* a) {
  const float k=q*(1/2048.f);
  a[A_U]=v.u*q;a[A_V]=v.v*q;
  a[A_AR]=v.amb[0]*k;a[A_AG]=v.amb[1]*k;a[A_AB]=v.amb[2]*k;
  a[A_DR]=v.dir[0]*k;a[A_DG]=v.dir[1]*k;a[A_DB]=v.dir[2]*k;
  a[A_EM]=v.em*k;
  const float* m=c.shadow->m;
  // Normal offset: lift the lookup off the surface by about the filter
  // footprint, so the soft PCF taps never land inside the receiver itself.
  Vec3 n=octDecode(v.nrm);
  float off=(1.2f+std::max(.8f,c.shadowPerDepth/q))*c.texelM;
  float x=v.x+c.off.x+n.x*off,y=v.y+c.off.y+n.y*off,z=v.z+c.off.z+n.z*off;
  a[A_LX]=(m[0]*x+m[1]*y+m[2]*z+m[3])*q;
  a[A_LY]=(m[4]*x+m[5]*y+m[6]*z+m[7])*q;
  a[A_LZ]=(m[8]*x+m[9]*y+m[10]*z+m[11])*q;
  a[A_WX]=(v.x+c.off.x)*q;a[A_WY]=(v.y+c.off.y)*q;a[A_WZ]=(v.z+c.off.z)*q;
}

void rasterTri(DrawCtx& c,const SV& v0,const SV& v1,const SV& v2) {
  Frame& f=*c.f;
  const int W=f.w;
  float x0=v0.x,y0=v0.y,x1=v1.x,y1=v1.y,x2=v2.x,y2=v2.y;
  float area=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0);
  if(std::fabs(area)<1e-8f)return;
  const SV* s[3]={&v0,&v1,&v2};
  if(s[0]->y>s[1]->y)std::swap(s[0],s[1]);
  if(s[1]->y>s[2]->y)std::swap(s[1],s[2]);
  if(s[0]->y>s[1]->y)std::swap(s[0],s[1]);
  int yStart=std::max(c.y0,(int)std::ceil(s[0]->y-.5f));
  int yEnd=std::min(c.y1,(int)std::ceil(s[2]->y-.5f));
  if(yStart>=yEnd)return;
  float ia=1/area;
  auto grad=[&](float a0,float a1,float a2,float& dx,float& dy){
    dx=((a1-a0)*(y2-y0)-(a2-a0)*(y1-y0))*ia;
    dy=((a2-a0)*(x1-x0)-(a1-a0)*(x2-x0))*ia;
  };
  float qdx,qdy;grad(v0.q,v1.q,v2.q,qdx,qdy);
  // Attributes only once a pixel survives the depth test: most triangles
  // behind the platform walls never get that far.
  float adx[NA],ady[NA],a0[NA];
  bool setup=false;
  const Texture* tex=c.tex;
  const Texture* etex=c.etex;
  float tw=tex?(float)tex->w:0,th=tex?(float)tex->h:0;
  bool hasEm=c.emissive.x>0||c.emissive.y>0||c.emissive.z>0;
  const Vec3 triN=c.spec?octDecode(v0.v->nrm):Vec3();
  const Vec3 wN=(c.weather||c.snow>0)?octDecode(v0.v->nrm):Vec3();
  float fd2=c.fogDensity*c.fogDensity;
  float* depth=f.depth.data();
  long long tested=0,shaded=0;
  for(int y=yStart;y<yEnd;y++){
    float py=y+.5f;
    auto xAt=[&](const SV* a,const SV* b){
      float t=(py-a->y)/(b->y-a->y);
      return a->x+(b->x-a->x)*t;
    };
    float xa=xAt(s[0],s[2]);
    float xb=py<s[1]->y?xAt(s[0],s[1]):xAt(s[1],s[2]);
    if(xa>xb)std::swap(xa,xb);
    int xs=std::max(0,(int)std::ceil(xa-.5f)),xe=std::min(W,(int)std::ceil(xb-.5f));
    if(xs>=xe)continue;
    float qRow=v0.q+qdy*(py-y0)-qdx*x0;
    size_t row=(size_t)y*W;
    uint8_t* dirtyRow=c.tileDirty+(size_t)(y/TILE)*c.tilesW;
    tested+=xe-xs;
    for(int x=xs;x<xe;x++){
      size_t i=row+x;
      float px=x+.5f;
      float q=qRow+qdx*px;
      if(!(q>depth[i]&&q>0))continue;
      shaded++;
      if(g_flat){depth[i]=q;dirtyRow[x/TILE]=1;continue;}
      if(!setup){
        float A[3][NA];
        vertexAttrs(c,*v0.v,v0.q,A[0]);vertexAttrs(c,*v1.v,v1.q,A[1]);vertexAttrs(c,*v2.v,v2.q,A[2]);
        for(int k=0;k<NA;k++){grad(A[0][k],A[1][k],A[2][k],adx[k],ady[k]);a0[k]=A[0][k]-adx[k]*x0-ady[k]*y0;}
        setup=true;
        c.counters[2]++;
      }
      float a[NA];
      for(int k=0;k<NA;k++)a[k]=a0[k]+adx[k]*px+ady[k]*py;
      float w=1/q;
      float r=1,g=1,b=1,al=1;
      float er=1,eg=1,eb=1;
      if(tex){
        float u=a[A_U]*w,v=a[A_V]*w;
        // Screen derivatives of u,v from the plane gradients.
        float w2=w*w;
        float dudx=(adx[A_U]*q-a[A_U]*qdx)*w2*tw,dvdx=(adx[A_V]*q-a[A_V]*qdx)*w2*th;
        float dudy=(ady[A_U]*q-a[A_U]*qdy)*w2*tw,dvdy=(ady[A_V]*q-a[A_V]*qdy)*w2*th;
        float rho=std::max(dudx*dudx+dvdx*dvdx,dudy*dudy+dvdy*dvdy);
        float lod=rho>1?.5f*fastLog2(rho):0;
        Sample t=sampleTex(*tex,u,v,lod);
        r=t.r;g=t.g;b=t.b;al=t.a;
        if(etex==tex){er=r;eg=g;eb=b;}
        else if(etex){Sample e=sampleTex(*etex,u,v,lod);er=e.r;eg=e.g;eb=e.b;}
      }
      if(c.cutout&&al<c.alphaTest)continue;
      if(c.weather){
        float k=weatherK(a[A_WX]*w,a[A_WY]*w,a[A_WZ]*w,wN);
        float t=std::min(1.f,(1-k)*2.2f);
        r*=k;g*=k*(1-.07f*t);b*=k*(1-.18f*t);
      }
      if(c.canopy){
        float k=canopyShade(a[A_WX]*w,a[A_WZ]*w,c.era->sun.x,c.era->sun.z,r,g,b,w*c.pixM);
        r*=k;g*=k;b*=k;
      }
      float cr,cg,cb;
      Vec3 snowAmb;float snowK=0;   // snow's sky light, for the AO pass (contact shadows at walls)
      if(c.basic){cr=r*a[A_AR]*w;cg=g*a[A_AG]*w;cb=b*a[A_AB]*w;}
      else{
        float sh=c.useShadow&&!g_noshadow?shadowAt(*c.shadow,a[A_LX]*w,a[A_LY]*w,a[A_LZ]*w,w*c.shadowPerDepth):1;
        cr=r*(a[A_AR]+a[A_DR]*sh)*w;
        cg=g*(a[A_AG]+a[A_DG]*sh)*w;
        cb=b*(a[A_AB]+a[A_DB]*sh)*w;
        if(c.spec){
          Vec3 N=triN;
          Vec3 P{a[A_WX]*w,a[A_WY]*w,a[A_WZ]*w};
          Vec3 Vv=normalize(c.cam-P);
          float NdV=dot(N,Vv);
          if(NdV<0){N=N*-1;NdV=-NdV;}
          // Only near-mirror surfaces: the vertex light already carries a rough sheen.
          float rw=std::clamp((.35f-c.rough)*4.f,0.f,1.f)*.8f;
          if(rw>0){
            Vec3 R=N*(2*NdV)-Vv;
            Vec3 env=c.era->sky.at(normalize(R),c.era->sun);
            float m=std::max(env.x,std::max(env.y,env.z));
            if(m>3)env=env*(3/m);
            if(R.y<0)env=env*std::max(.25f,1+R.y*3);   // below the horizon: the ground, darker
            float fw=std::pow(1-NdV,5.f)*(1-c.rough)*(1-c.rough);
            cr+=env.x*rw*(c.f0.x+(1-c.f0.x)*fw);cg+=env.y*rw*(c.f0.y+(1-c.f0.y)*fw);cb+=env.z*rw*(c.f0.z+(1-c.f0.z)*fw);
          }
          if(sh>0){
            const Vec3 L=c.era->sun;
            float NdL=dot(N,L);
            if(NdL>0){
              Vec3 Hh=normalize(Vv+L);
              float NdH=std::max(0.f,dot(N,Hh)),VdH=std::max(0.f,dot(Vv,Hh));
              float a2=c.alpha2,dd=NdH*NdH*(a2-1)+1;
              float D=a2/(3.14159265f*dd*dd);
              float vis=.5f/(NdL*std::sqrt(NdV*NdV*(1-a2)+a2)+NdV*std::sqrt(NdL*NdL*(1-a2)+a2)+1e-5f);
              float fw=std::pow(1-VdH,5.f);
              // Painted metal and sheet roofs (rough ~0.5) get only a soft share of the glare.
              float k=D*vis*NdL*sh*std::clamp((.75f-c.rough)*2.5f,0.f,1.f);
              const Vec3& S=c.era->sunPower;
              cr+=S.x*k*(c.f0.x+(1-c.f0.x)*fw);cg+=S.y*k*(c.f0.y+(1-c.f0.y)*fw);cb+=S.z*k*(c.f0.z+(1-c.f0.z)*fw);
            }
          }
        }
        if(c.snow>0&&c.snowpile){
          // a heap of snow: its own smooth light, with grain, dirt low down and blue hollows
          float wx=a[A_WX]*w,wz=a[A_WZ]*w,wy=a[A_WY]*w;
          float hollow=1-sstepR(.3f,.65f,vnoise(wx*.9f,wz*.9f+wy));
          float k=(.88f+.12f*vnoise(wx*9.f,wz*9.f+wy*9.f))*(1-.15f*hollow);
          if(w*c.pixM<.03f&&vhash((int)std::floor(wx*40),(int)std::floor((wz+wy)*40))>.996f)k*=1.8f;
          cr*=k*(1-.1f*hollow);cg*=k*(1-.04f*hollow);cb*=k*(1+.08f*hollow);
        }else if(c.snow>0){
          // Snow: lies on what faces up, in drifts and gaps; on walked ground only in patches,
          // with dark wet slush between. Lit by the sun (shadowed) and the sky above.
          float wx=a[A_WX]*w,wz=a[A_WZ]*w;
          float up=sstepR(.4f,.8f,wN.y);
          float p=vnoise(wx*.7f,wz*.7f)*.6f+vnoise(wx*2.9f+7,wz*2.9f)*.4f;
          float wyy=a[A_WY]*w;
          float cov=c.cleared?sstepR(.58f,.8f,p)*.85f:sstepR(.02f,.26f,p);
          // roofs: a continuous blanket, thinning in soft tongues that slide down the pitch
          if(!c.cleared&&wyy>2.2f){
            float dl=std::sqrt(wN.x*wN.x+wN.z*wN.z)+1e-4f,ax=wN.x/dl,az=wN.z/dl;
            float along=wx*ax+wz*az,across=-wx*az+wz*ax;
            float tg=vnoise(across*.9f,along*.18f)*.7f+vnoise(across*2.3f,along*.5f)*.3f;
            cov=1-.55f*sstepR(.62f,.85f,tg)*sstepR(.2f,.5f,dl);
          }
          if(c.swept)cov*=.3f;
          float k=c.snow*up*cov;
          if(c.cleared){float wet=1-.3f*c.snow*up*sstepR(.45f,.75f,1-p);cr*=wet;cg*=wet;cb*=wet;}
          if(k>0){
            const Era& E=*c.era;
            float wy=a[A_WY]*w;
            // Relief: drifts of a few metres, lumps, wind ripples; shading from its normals.
            Vec3 Np=snowNormal(wx,wz,wN,c.cleared);
            float hollow=1-sstepR(.3f,.65f,vnoise(wx*.35f,wz*.35f));
            // wrapped sun (light carries into snow), sky light from above, bluer in the hollows
            float ndl=std::max(0.f,(dot(Np,E.sun)+.3f)/1.3f)*sh*.3183f;
            float sky=(.55f+.45f*Np.y)*(1-.25f*hollow);
            Vec3 tint{1-.06f*hollow,1-.03f*hollow,1+.04f*hollow};
            float fine=vnoise(wx*9.f,wz*9.f);
            float al=(c.cleared?.62f:.9f)*(.88f+.12f*fine);
            float foot=w*c.pixM;
            if(foot<.03f&&vhash((int)std::floor(wx*40),(int)std::floor(wz*40))>.996f)al*=1.9f;
            if(c.cleared||wy<1.3f){   // footprints only where people walk
              float fx=wx*2.5f,fz=wz*2.5f;int ix=(int)std::floor(fx),iz=(int)std::floor(fz);
              if(vhash(ix+91,iz)<.3f){float dx=(fx-ix-.5f)/.14f,dz=(fz-iz-.5f)/.32f;if(dx*dx+dz*dz<1)al*=c.cleared?.72f:.85f;}
            }
            // grey dirt and grit low down (thrown up by trains, ploughs and shoes)
            if(wy<.6f){float d=vnoise(wx*.5f+3,wz*.5f)*vnoise(wx*2.1f,wz*2.1f+5);al*=1-.4f*sstepR(.18f,.45f,d);}
            // shade on snow is a pale grey-blue, not the sky's full blue (light bounces between grains)
            float sl=E.skyUp.x*.2126f+E.skyUp.y*.7152f+E.skyUp.z*.0722f;
            Vec3 su{sl+(E.skyUp.x-sl)*.35f,sl+(E.skyUp.y-sl)*.35f,sl+(E.skyUp.z-sl)*.35f};
            float sr=(E.sunPower.x*ndl+su.x*sky*tint.x)*al,sg=(E.sunPower.y*ndl+su.y*sky*tint.y)*al,sb=(E.sunPower.z*ndl+su.z*sky*tint.z*1.04f)*al;
            snowAmb=Vec3(su.x*sky*tint.x*al,su.y*sky*tint.y*al,su.z*sky*tint.z*al)*k;snowK=k;
            cr+=(sr-cr)*k;cg+=(sg-cg)*k;cb+=(sb-cb)*k;
          }
        }
        if(hasEm){
          float em=a[A_EM]*w;
          cr+=c.emissive.x*er*em;cg+=c.emissive.y*eg*em;cb+=c.emissive.z*eb*em;
        }
      }
      float fogF=1-std::exp(-fd2*w*w);
      cr+=(c.fog.x-cr)*fogF;cg+=(c.fog.y-cg)*fogF;cb+=(c.fog.z-cb)*fogF;
      float* o=&f.color[i*3];
      if(c.blend){
        float op=c.opacity*al;
        if(c.additive){o[0]+=cr*op;o[1]+=cg*op;o[2]+=cb*op;}
        else{o[0]+=(cr-o[0])*op;o[1]+=(cg-o[1])*op;o[2]+=(cb-o[2])*op;}
        if(c.depthWrite&&op>.5f){depth[i]=q;dirtyRow[x/TILE]=1;}
        if(c.dynamic)f.dyn[i]=1;
      }else{
        o[0]=cr;o[1]=cg;o[2]=cb;
        depth[i]=q;dirtyRow[x/TILE]=1;
        f.dyn[i]=c.dynamic;
        // For the AO pass: this pixel's indirect light (through the fog) and normal.
        if(!c.basic){
          float k=(1-fogF)*w;
          float* am=&f.amb[i*3];am[0]=r*a[A_AR]*k;am[1]=g*a[A_AG]*k;am[2]=b*a[A_AB]*k;
          if(snowK>0){float kk=1-fogF;am[0]+=(snowAmb.x*kk-am[0])*snowK;am[1]+=(snowAmb.y*kk-am[1])*snowK;am[2]+=(snowAmb.z*kk-am[2])*snowK;}
          f.nrm[i]=v0.v->nrm?v0.v->nrm:1;
        }else f.nrm[i]=0;
      }
    }
  }
  c.counters[0]+=tested;c.counters[1]+=shaded;
}

} // namespace

namespace {

struct Item { int c; float d; Vec3 off; int slot; };

// Camera-space position of a vertex (x,y pre-scaled by the focal lengths,
// w = depth) and, when in front of the near plane, its screen position.
struct CV { float x,y,w,sx,sy,q; };

struct View {
  const Scene* s;
  const Era* e;
  Camera cam;
  Vec3 right,up,back,fwd;
  float fx,fy,jx=0,jy=0;
  int W,H;
  std::vector<Item> opaque,blended;
  // Vertices are transformed once per frame, by the first band that needs a
  // cluster; other bands wait for it. state: 0 none, 1 busy, 2 ready.
  std::vector<size_t> base;
  CV* cv=nullptr;
  std::unique_ptr<std::atomic<int>[]> state;
};

// Draw rows [y0,y1) of the frame: opaque front to back, sky, then glass back to front.
void drawBand(const View& V,Frame& f,int y0,int y1,DrawStats& st,long long* counters) {
  const Scene& s=*V.s;
  const Era& e=*V.e;
  const int W=V.W,H=V.H;
  const Camera& cam=V.cam;
  for(int y=y0;y<y1;y++)std::fill(f.depth.begin()+(size_t)y*W,f.depth.begin()+(size_t)(y+1)*W,0.f);
  std::fill(f.nrm.begin()+(size_t)y0*W,f.nrm.begin()+(size_t)y1*W,(uint16_t)0);
  std::fill(f.dyn.begin()+(size_t)y0*W,f.dyn.begin()+(size_t)y1*W,(uint8_t)0);
  // Coarse depth: the farthest (smallest q) value in each tile, recomputed when dirty.
  int tilesW=(W+TILE-1)/TILE,tilesH=(H+TILE-1)/TILE;
  std::vector<uint8_t> dirty((size_t)tilesW*tilesH,0);
  std::vector<float> tileMin((size_t)tilesW*tilesH,0);
  auto tileFar=[&](int tx,int ty)->float{
    size_t t=(size_t)ty*tilesW+tx;
    if(dirty[t]){
      float m=1e30f;
      int ya=std::max(y0,ty*TILE),yb=std::min(y1,ty*TILE+TILE),xa=tx*TILE,xb=std::min(W,xa+TILE);
      for(int y=ya;y<yb&&m>0;y++)for(int x=xa;x<xb;x++)m=std::min(m,f.depth[(size_t)y*W+x]);
      tileMin[t]=m;dirty[t]=0;
    }
    return tileMin[t];
  };
  const float nearZ=cam.nearZ;
  std::vector<Vtx> extra;
  extra.reserve(8);
  auto toCam=[&](float x,float y,float z,CV& o){
    float dx=x-cam.pos.x,dy=y-cam.pos.y,dz=z-cam.pos.z;
    o.x=(dx*V.right.x+dy*V.right.y+dz*V.right.z)*V.fx;
    o.y=(dx*V.up.x+dy*V.up.y+dz*V.up.z)*V.fy;
    o.w=-(dx*V.back.x+dy*V.back.y+dz*V.back.z);
  };
  auto drawItem=[&](const Item& it){
    const Cluster& cl=s.clusters[it.c];
    const Material& m=s.materials[cl.material];
    // Screen rectangle and nearest depth of the bounds: skip clusters that are
    // off this band or entirely behind what is already drawn.
    {
      float minx=1e30f,maxx=-1e30f,miny=1e30f,maxy=-1e30f,qmax=0;
      bool crosses=false;
      for(int k=0;k<8;k++){
        CV p;
        toCam(k&1?cl.bmax.x+it.off.x:cl.bmin.x+it.off.x,k&2?cl.bmax.y+it.off.y:cl.bmin.y+it.off.y,
              k&4?cl.bmax.z+it.off.z:cl.bmin.z+it.off.z,p);
        if(p.w<=nearZ){crosses=true;break;}
        float q=1/p.w;
        float sx=(p.x*q*.5f+.5f)*W+V.jx,sy=(.5f-p.y*q*.5f)*H+V.jy;
        minx=std::min(minx,sx);maxx=std::max(maxx,sx);miny=std::min(miny,sy);maxy=std::max(maxy,sy);
        qmax=std::max(qmax,q);
      }
      if(!crosses){
        int xa=std::max(0,(int)minx),xb=std::min(W-1,(int)maxx);
        int ya=std::max(y0,(int)miny),yb=std::min(y1-1,(int)maxy);
        if(xa>xb||ya>yb)return;
        if(!m.blend()){
          bool hidden=true;
          for(int ty=ya/TILE;ty<=yb/TILE&&hidden;ty++)
            for(int tx=xa/TILE;tx<=xb/TILE;tx++)
              if(qmax>=tileFar(tx,ty)){hidden=false;break;}
          if(hidden){st.occluded++;return;}
        }
      }
    }
    DrawCtx c;
    c.f=&f;
    c.tex=m.map>=0?&s.textures[m.map]:nullptr;
    c.etex=m.emap>=0?&s.textures[m.emap]:nullptr;
    if(c.etex&&!c.tex)c.tex=c.etex;
    c.shadow=&e.shadow;
    c.emissive=m.emissive;
    c.fog=e.fog;c.fogDensity=e.fogDensity;c.off=it.off;
    c.blend=m.blend();c.additive=(m.flags&M_ADDITIVE)!=0;
    c.cutout=m.cutout()||(c.tex&&c.tex->hasAlpha&&!c.blend&&m.organic);
    c.alphaTest=m.alphaTest>0?m.alphaTest:.5f;
    c.depthWrite=!(m.flags&M_NODEPTHWRITE);
    c.basic=(m.flags&M_BASIC)!=0;
    c.useShadow=!e.shadow.depth.empty();
    c.spec=!c.basic&&!g_nospec&&(m.rough<.62f||m.metal>.3f);
    if(c.spec){
      c.rough=std::max(.06f,m.rough);
      float al=c.rough*c.rough;c.alpha2=std::max(.0025f,al*al);
      c.f0=Vec3(.04f,.04f,.04f)+(m.color-Vec3(.04f,.04f,.04f))*m.metal;
      c.cam=cam.pos;c.era=&e;
    }
    c.opacity=m.opacity;
    {
      // m[0..2] scales metres to shadow texels; one pixel spans 2/(fy*H) m per metre of depth.
      float texPerM=std::sqrt(e.shadow.m[0]*e.shadow.m[0]+e.shadow.m[1]*e.shadow.m[1]+e.shadow.m[2]*e.shadow.m[2]);
      c.shadowPerDepth=texPerM*2/(V.fy*H)*.5f;
      c.texelM=1/texPerM;
    }
    c.canopy=m.canopy;c.era=&e;c.pixM=2/(V.fy*H);
    c.dynamic=(it.off.x!=0||it.off.y!=0||it.off.z!=0)?1:0;
    c.snow=(!c.basic&&!c.blend&&!c.dynamic&&m.metal<.5f&&!m.indoor&&!m.canopy&&m.emissive.x+m.emissive.y+m.emissive.z<=0)?e.snow:0;c.cleared=m.cleared||m.swept;c.snowpile=m.snowpile;c.swept=m.swept;
    c.weather=!m.organic&&!m.canopy&&!m.indoor&&!c.basic&&!c.blend&&!c.dynamic&&m.emissive.x+m.emissive.y+m.emissive.z<=0&&!g_noweather;
    c.y0=y0;c.y1=y1;c.tileDirty=dirty.data();c.tilesW=tilesW;c.counters=counters;
    bool cullBack=!(m.flags&M_DOUBLE);
    size_t nv=cl.v.size();
    CV* cv=V.cv+V.base[it.slot];
    {
      std::atomic<int>& stt=V.state[it.slot];
      int expect=0;
      if(stt.load(std::memory_order_acquire)!=2){
        if(stt.compare_exchange_strong(expect,1)){
          for(size_t i=0;i<nv;i++){
            const Vtx& v=cl.v[i];CV& o=cv[i];
            toCam(v.x+it.off.x,v.y+it.off.y,v.z+it.off.z,o);
            if(o.w>nearZ){o.q=1/o.w;o.sx=(o.x*o.q*.5f+.5f)*W+V.jx;o.sy=(.5f-o.y*o.q*.5f)*H+V.jy;}
          }
          counters[3]+=nv;
          stt.store(2,std::memory_order_release);
        }else while(stt.load(std::memory_order_acquire)!=2)std::this_thread::yield();
      }
    }
    size_t nIdx=cl.idx.size();
    if(m.thin&&!c.blend){
      // Far grass and pond weed: draw a leading share of the blades only.
      Vec3 n{std::clamp(cam.pos.x,cl.bmin.x+it.off.x,cl.bmax.x+it.off.x),std::clamp(cam.pos.y,cl.bmin.y+it.off.y,cl.bmax.y+it.off.y),
             std::clamp(cam.pos.z,cl.bmin.z+it.off.z,cl.bmax.z+it.off.z)};
      Vec3 d=n-cam.pos;
      float dist=std::sqrt(dot(d,d));
      if(dist>g_lodNear){
        float frac=std::max(.2f,(g_lodNear/dist)*(g_lodNear/dist));
        nIdx=std::min(nIdx,(size_t)(nIdx/3*frac+1)*3);
      }
    }
    auto toScreen=[&](const CV& p,const Vtx* v,SV& o){
      float q=1/p.w;
      o.x=(p.x*q*.5f+.5f)*W+V.jx;o.y=(.5f-p.y*q*.5f)*H+V.jy;o.q=q;o.v=v;
    };
    for(size_t t=0;t+2<nIdx;t+=3){
      uint32_t i0=cl.idx[t],i1=cl.idx[t+1],i2=cl.idx[t+2];
      const CV &p0=cv[i0],&p1=cv[i1],&p2=cv[i2];
      int inside=(p0.w>nearZ)+(p1.w>nearZ)+(p2.w>nearZ);
      if(!inside)continue;
      if(p0.x>p0.w&&p1.x>p1.w&&p2.x>p2.w)continue;
      if(p0.x<-p0.w&&p1.x<-p1.w&&p2.x<-p2.w)continue;
      if(p0.y>p0.w&&p1.y>p1.w&&p2.y>p2.w)continue;
      if(p0.y<-p0.w&&p1.y<-p1.w&&p2.y<-p2.w)continue;
      SV sv[4];int n=0;
      if(inside==3){
        // Rows of this band only.
        if(std::max({p0.sy,p1.sy,p2.sy})<y0-.5f||std::min({p0.sy,p1.sy,p2.sy})>y1+.5f)continue;
        sv[0]={p0.sx,p0.sy,p0.q,&cl.v[i0]};sv[1]={p1.sx,p1.sy,p1.q,&cl.v[i1]};sv[2]={p2.sx,p2.sy,p2.q,&cl.v[i2]};n=3;
      }else{
        // Near-plane clip: new vertices interpolate the source vertices.
        extra.clear();
        const CV* P[3]={&p0,&p1,&p2};
        const Vtx* S[3]={&cl.v[i0],&cl.v[i1],&cl.v[i2]};
        CV pc[4];const Vtx* vc[4];
        for(int k=0;k<3;k++){
          int j=(k+1)%3;
          bool ain=P[k]->w>nearZ,bin=P[j]->w>nearZ;
          if(ain){pc[n]=*P[k];vc[n]=S[k];n++;}
          if(ain!=bin){
            float u=(nearZ-P[k]->w)/(P[j]->w-P[k]->w);
            pc[n]={P[k]->x+(P[j]->x-P[k]->x)*u,P[k]->y+(P[j]->y-P[k]->y)*u,nearZ};
            const Vtx &a=*S[k],&b=*S[j];
            Vtx r;
            r.x=a.x+(b.x-a.x)*u;r.y=a.y+(b.y-a.y)*u;r.z=a.z+(b.z-a.z)*u;
            r.u=a.u+(b.u-a.u)*u;r.v=a.v+(b.v-a.v)*u;
            for(int q=0;q<3;q++){r.amb[q]=(uint16_t)(a.amb[q]+(b.amb[q]-a.amb[q])*u+.5f);r.dir[q]=(uint16_t)(a.dir[q]+(b.dir[q]-a.dir[q])*u+.5f);}
            r.em=(uint16_t)(a.em+(b.em-a.em)*u+.5f);r.nrm=a.nrm;
            extra.push_back(r);
            vc[n]=&extra.back();n++;
          }
        }
        for(int k=0;k<n;k++)toScreen(pc[k],vc[k],sv[k]);
      }
      // Counter-clockwise in three.js = clockwise on our y-down screen.
      float area=(sv[1].x-sv[0].x)*(sv[2].y-sv[0].y)-(sv[2].x-sv[0].x)*(sv[1].y-sv[0].y);
      if(cullBack&&area>=0)continue;
      st.triangles++;
      if(g_noraster)continue;
      rasterTri(c,sv[0],sv[1],sv[2]);
      if(n==4)rasterTri(c,sv[0],sv[2],sv[3]);
    }
    st.clusters++;
  };
  for(auto& it:V.opaque)drawItem(it);
  // Sky behind everything that is still empty. The panorama is smooth, so
  // evaluate rays on a 4-pixel lattice and interpolate between them.
  {
    const int G=4;
    int gx0=0,gx1=W/G+1,gy0=y0/G,gy1=(y1-1)/G+1;
    int gw=gx1-gx0+1;
    std::vector<Vec3> grid((size_t)gw*(gy1-gy0+1));
    for(int gy=gy0;gy<=gy1;gy++)for(int gx=gx0;gx<=gx1;gx++){
      float nx=2*(gx*G+.5f)/W-1,ny=1-2*(gy*G+.5f)/H;
      Vec3 ray=normalize(V.right*(nx/V.fx)+V.up*(ny/V.fy)-V.back);
      // With baked clouds the lattice carries the clear sky (the clouds come per pixel
      // below), turning into the panorama above the layer.
      bool cl=e.sky.hasClouds();
      Vec3 v=e.sky.at(ray,e.sun,false);
      if(cl){
        float el=std::asin(std::clamp(ray.y,-1.f,1.f));
        float wt=sstepR(e.sky.ce1-.06f,e.sky.ce1,el);
        if(wt<1&&ray.y>0)v=e.sky.clearAt(ray,e.sun)*(1-wt)+v*wt;
      }
      float m=std::max(v.x,std::max(v.y,v.z));
      if(m>4)v=v*(4/m);
      // A polariser: blue sky 90 deg from the sun deepens, the clouds keep
      // their white, so they stand out (viewer/main.ts does the same).
      {
        float ca=dot(ray,e.sun),pol=1-ca*ca;
        float blue=std::clamp((v.z-v.x)/(v.z+1e-4f)*2.5f,0.f,1.f);
        float eh=std::clamp(ray.y/.3f,0.f,1.f);eh=eh*eh*(3-2*eh);
        v=v*(1-e.skyPolar*pol*blue*eh);
        // Cloud relief: sunlit tops brighter, the grey bases darker.
        if(e.cloudContrast>0){
          float l=v.x*.2126f+v.y*.7152f+v.z*.0722f;
          float k=std::clamp(std::pow(std::max(l,1e-3f)/1.1f,e.cloudContrast),.55f,1.6f);
          v=v*(1+(k-1)*(1-blue)*eh);
        }
      }
      grid[(size_t)(gy-gy0)*gw+gx]=v;
    }
    for(int y=y0;y<y1;y++){
      int gy=y/G-gy0;float ty=(y%G)/(float)G;
      for(int x=0;x<W;x++){
        size_t i=(size_t)y*W+x;
        if(f.depth[i]>0)continue;
        int gx=x/G;float tx=(x%G)/(float)G;
        const Vec3& a=grid[(size_t)gy*gw+gx];const Vec3& b=grid[(size_t)gy*gw+gx+1];
        const Vec3& c2=grid[(size_t)(gy+1)*gw+gx];const Vec3& d=grid[(size_t)(gy+1)*gw+gx+1];
        Vec3 v=(a*(1-tx)+b*tx)*(1-ty)+(c2*(1-tx)+d*tx)*ty;
        if(e.sky.hasClouds()){
          float nx=2*(x+.5f)/W-1,ny=1-2*(y+.5f)/H;
          Vec3 ray=normalize(V.right*(nx/V.fx)+V.up*(ny/V.fy)-V.back);
          Vec3 Lc;float A=e.sky.cloudAt(ray,e.sun,Lc);
          if(A>0){
            float el=std::asin(std::clamp(ray.y,-1.f,1.f));
            float k=1-sstepR(e.sky.ce1-.06f,e.sky.ce1,el);
            v=v*(1-A*k)+Lc*k;
          }
        }
        float l=v.x*.2126f+v.y*.7152f+v.z*.0722f;
        v=(Vec3(l,l,l)+(v-Vec3(l,l,l))*e.skySat)*e.skyView;
        float* o=&f.color[i*3];
        o[0]=v.x;o[1]=v.y;o[2]=v.z;
      }
    }
  }
  for(auto& it:V.blended)drawItem(it);
}

} // namespace


// ---- a small pool: run(n, f) calls f(0..n-1) on the workers and the caller.
namespace {
class Pool {
 public:
  void setThreads(int n){
    stop();
    for(int i=0;i<n-1;i++)workers.emplace_back([this]{loop();});
  }
  int threads() const { return (int)workers.size()+1; }
  void run(int n,const std::function<void(int)>& f){
    if(workers.empty()||n<=1){for(int i=0;i<n;i++)f(i);return;}
    {
      std::lock_guard<std::mutex> l(m);
      job=&f;count=n;next=0;pending=n;gen++;
    }
    wake.notify_all();
    work();
    std::unique_lock<std::mutex> l(m);
    done.wait(l,[&]{return pending==0;});
    job=nullptr;
  }
  ~Pool(){stop();}
 private:
  void work(){
    for(;;){
      int i=next.fetch_add(1);
      if(i>=count)break;
      (*job)(i);
      std::lock_guard<std::mutex> l(m);
      if(--pending==0)done.notify_all();
    }
  }
  void loop(){
    int seen=0;
    for(;;){
      {
        std::unique_lock<std::mutex> l(m);
        wake.wait(l,[&]{return quit||gen!=seen;});
        if(quit)return;
        seen=gen;
      }
      work();
    }
  }
  void stop(){
    {std::lock_guard<std::mutex> l(m);quit=true;}
    wake.notify_all();
    for(auto& t:workers)t.join();
    workers.clear();
    quit=false;
  }
  std::vector<std::thread> workers;
  std::mutex m;
  std::condition_variable wake,done;
  const std::function<void(int)>* job=nullptr;
  int count=0,pending=0,gen=0;
  std::atomic<int> next{0};
  bool quit=false;
};
Pool g_pool;
}

void setThreads(int n){ g_pool.setThreads(std::max(1,n)); }
int threadCount(){ return g_pool.threads(); }
void parallelFor(int n,const std::function<void(int)>& f){ g_pool.run(n,f); }

// From kamakura_crossing_wasm (same author's engine).
static inline float fract(float x){return x-std::floor(x);}
static inline float length(Vec3 v){return std::sqrt(dot(v,v));}
// ---- ambient occlusion: GTAO (Jimenez et al. 2016) on the depth buffer, two slices per pixel
// with a per-pixel, per-frame rotation (TAA averages it), a depth-aware blur, then the occluded
// share of each pixel's indirect light is taken away. Only the indirect term is touched: the sun
// already has its shadow map. See also norio/three-gtvbao (MIT) for the same idea on the GPU.
static inline float fastAcos(float x){
  float a=std::fabs(x);
  float r=((-.0187293f*a+.0742610f)*a-.2121144f)*a+1.5707288f;
  r*=std::sqrt(std::max(0.f,1-a));
  return x<0?3.14159265f-r:r;
}
static void ambientOcclusion(const Frame::View& V,Frame& f) {
  const int W=f.w,H=f.h;
  if(f.aoStrength<=0)return;
  // Half resolution: one pixel of each 2x2 block, a different one every frame.
  const int hw=(W+1)/2,hh=(H+1)/2;
  const int ox=f.frameNo&1,oy=(f.frameNo>>1)&1;
  const float R=f.aoRadius,R2=R*R,invR2=1/R2;
  const float pxPerM=V.fx*W*.5f;     // pixels per metre at depth 1
  const float PI=3.14159265f;
  const int STEPS=6,SL=2;
  const float fr=(f.frameNo%64)*.618034f;
  const float kx=2/(W*V.fx),ky=2/(H*V.fy);
  const float bx=(.5f-V.jx)*kx-1/V.fx,by=1/V.fy-(.5f-V.jy)*ky;
  f.aoTmp.resize((size_t)hw*hh*2);   // [ao, depth of the pixel it was taken at]
  int nb=std::min(hh,g_pool.threads()*4);
  g_pool.run(nb,[&](int b){
    for(int hy=hh*b/nb;hy<hh*(b+1)/nb;hy++)for(int hx=0;hx<hw;hx++){
      float* out=&f.aoTmp[((size_t)hy*hw+hx)*2];
      int x=std::min(W-1,hx*2+ox),y=std::min(H-1,hy*2+oy);
      size_t i=(size_t)y*W+x;
      float q=f.depth[i];
      uint16_t ne=f.nrm[i];
      out[1]=ne?q:0;
      if(q<=0||!ne){out[0]=1;continue;}
      float rPx=R*pxPerM*q;
      if(rPx<2){out[0]=1;continue;}
      rPx=std::min(rPx,90.f);
      float w=1/q;
      Vec3 P{(x*kx+bx)*w,(by-y*ky)*w,-w};
      float il=1/length(P);
      Vec3 Vd=P*-il;
      Vec3 Nw=octDecode(ne);
      Vec3 N{dot(Nw,V.right),dot(Nw,V.up),dot(Nw,V.back)};
      float ign=fract(52.9829189f*fract(.06711056f*x+.00583715f*y));
      float rot=fract(ign+fr),jit=fract(ign*7.13f+fr*1.71f);
      float vis=0;
      for(int sl=0;sl<SL;sl++){
        float ang=(sl+rot)*PI/SL;
        float dx=std::cos(ang),dy=std::sin(ang);
        Vec3 dir{dx,-dy,0};
        Vec3 ortho=dir-Vd*dot(dir,Vd);
        Vec3 axis=normalize(cross(dir,Vd));
        Vec3 pn=N-axis*dot(N,axis);
        float pl=length(pn);
        if(pl<1e-4f){vis+=1;continue;}
        float cosN=std::clamp(dot(pn,Vd)/pl,-1.f,1.f);
        float n=(dot(pn,ortho)<0?-1.f:1.f)*fastAcos(cosN);
        float hc[2];
        for(int side=0;side<2;side++){
          float sgn=side?1.f:-1.f;
          float best=-1;
          for(int k=0;k<STEPS;k++){
            float t=(k+jit)/STEPS;t=t*t*rPx+1.5f;
            int sx=(int)(x+.5f+dx*t*sgn),sy=(int)(y+.5f+dy*t*sgn);
            if(sx<0||sy<0||sx>=W||sy>=H)break;
            float qs=f.depth[(size_t)sy*W+sx];
            if(qs<=0)continue;
            float ws=1/qs;
            Vec3 d{(sx*kx+bx)*ws-P.x,(by-sy*ky)*ws-P.y,-ws-P.z};
            float l2=dot(d,d);
            if(l2<1e-8f||l2>=R2)continue;
            float c=dot(d,Vd)/std::sqrt(l2);
            float fall=1-l2*invR2;
            best=std::max(best,-1+(c+1)*fall);
          }
          hc[side]=best;
        }
        float h0=-fastAcos(hc[0]),h1=fastAcos(hc[1]);
        h0=n+std::max(h0-n,-PI*.5f);h1=n+std::min(h1-n,PI*.5f);
        float sn=std::sin(n);
        float a=.25f*(-std::cos(2*h0-n)+cosN+2*h0*sn)+.25f*(-std::cos(2*h1-n)+cosN+2*h1*sn);
        vis+=pl*a;
      }
      out[0]=std::clamp(vis/SL,0.f,1.f);
    }
  });
  // Depth-aware upsample and blur (the 4x4 half-res neighbourhood), then take the occluded
  // share of the indirect light away.
  const float st=f.aoStrength;
  int nf=std::min(H,g_pool.threads()*4);
  g_pool.run(nf,[&](int b){
    for(int y=H*b/nf;y<H*(b+1)/nf;y++)for(int x=0;x<W;x++){
      size_t i=(size_t)y*W+x;
      float q=f.depth[i];
      if(q<=0||!f.nrm[i]){f.ao[i]=1;continue;}
      int cx=(x-ox)>>1,cy=(y-oy)>>1;
      float sum=0,ws=0;
      for(int j=-1;j<=2;j++){
        int yy=cy+j;if(yy<0||yy>=hh)continue;
        for(int k=-1;k<=2;k++){
          int xx=cx+k;if(xx<0||xx>=hw)continue;
          const float* h=&f.aoTmp[((size_t)yy*hw+xx)*2];
          if(h[1]<=0)continue;
          float dz=(q-h[1])/q;                // relative depth difference
          float wd=1/(1+dz*dz*4000.f);
          float ddx=(xx*2+ox)-x,ddy=(yy*2+oy)-y;
          float wgt=wd/(1+.15f*(ddx*ddx+ddy*ddy));
          sum+=h[0]*wgt;ws+=wgt;
        }
      }
      float a=ws>1e-4f?sum/ws:1;
      f.ao[i]=a;
      if(a>=1)continue;
      float kk=(1-a)*st;
      float* o=&f.color[i*3];const float* am=&f.amb[i*3];
      o[0]=std::max(0.f,o[0]-am[0]*kk);o[1]=std::max(0.f,o[1]-am[1]*kk);o[2]=std::max(0.f,o[2]-am[2]*kk);
    }
  });
}

// Blend this frame with the previous one, reprojected through the depth buffer.
// The station does not move, so where the previous frame saw the same surface
// (its depth there matches) the history is kept as is: sub-pixel slivers such
// as a sunlit flange edge then settle into a faint steady line instead of
// blinking. Elsewhere (disocclusion, the passing train) the history is
// clipped to this frame's 3x3 neighbourhood so nothing smears.
static void resolveTemporal(Frame& f) {
  const int W=f.w,H=f.h;
  size_t n=(size_t)W*H*3;
  if(f.history.size()!=n||!f.prev.valid||f.histW.size()!=(size_t)W*H){
    f.history=f.color;
    f.histW.resize((size_t)W*H);
    for(size_t i=0;i<(size_t)W*H;i++)f.histW[i]=f.depth[i]>0?1/f.depth[i]:0;
    f.histDyn=f.dyn;
    return;
  }
  f.scratch.resize(n);
  std::vector<float> newW((size_t)W*H);
  const Frame::View& c=f.cur;const Frame::View& p=f.prev;
  int nb=std::min(H,g_pool.threads()*2);
  g_pool.run(nb,[&](int b){
    for(int y=H*b/nb;y<H*(b+1)/nb;y++)for(int x=0;x<W;x++){
      size_t i=(size_t)y*W+x;
      const float* cc=&f.color[i*3];
      float* out=&f.scratch[i*3];
      float q=f.depth[i];
      newW[i]=q>0?1/q:0;
      auto keep=[&]{out[0]=cc[0];out[1]=cc[1];out[2]=cc[2];};
      // World point (or direction, for the sky) under this pixel's unjittered centre: the history
      // is the average of the jittered samples, centred on the pixel. (Taking the jittered sample
      // point here fetched the history half a pixel off, a different way each frame: the whole
      // picture swam by the jitter and fine detail -- lattices, window bars, siding -- flickered.)
      float nx=(2*(x+.5f)/W-1)/c.fx,ny=(1-2*(y+.5f)/H)/c.fy;
      Vec3 dir=c.right*nx+c.up*ny-c.back;
      float px,py,pw;
      if(q>0){
        Vec3 d=c.pos+dir*(1/q)-p.pos;
        pw=-dot(d,p.back);
        if(pw<=1e-4f){keep();continue;}
        px=(dot(d,p.right)*p.fx/pw*.5f+.5f)*W-.5f;py=(.5f-dot(d,p.up)*p.fy/pw*.5f)*H-.5f;
      }else{
        float dw=-dot(dir,p.back);
        if(dw<=1e-4f){keep();continue;}
        pw=0;
        px=(dot(dir,p.right)*p.fx/dw*.5f+.5f)*W-.5f;py=(.5f-dot(dir,p.up)*p.fy/dw*.5f)*H-.5f;
      }
      if(px<0||py<0||px>W-1||py>H-1){keep();continue;}
      int xi=(int)px,yi=(int)py;
      // Did the previous frame see this same surface here?
      bool same=!f.dyn[i];
      if(same){
        // Any of the 3x3 history pixels around the reprojected point: with the sub-pixel jitter a
        // slat or a window bar a pixel wide lands on the neighbour as often as on the nearest pixel,
        // and testing only that one threw its history away every other frame (it flickered).
        int xr=std::min(W-1,(int)(px+.5f)),yr=std::min(H-1,(int)(py+.5f));
        same=false;
        for(int dy=-1;dy<=1&&!same;dy++)for(int dx=-1;dx<=1&&!same;dx++){
          int xx=std::clamp(xr+dx,0,W-1),yy=std::clamp(yr+dy,0,H-1);
          size_t h=(size_t)yy*W+xx;
          float hw=f.histW[h];
          same=!f.histDyn[h]&&(pw==0?hw==0:(hw>0&&std::fabs(hw-pw)<.02f*pw+.02f));
        }
      }
      // Catmull-Rom history fetch: bilinear would soften the picture a
      // little more on every frame while walking.
      float tx=px-xi,ty=py-yi;
      auto cr=[](float t,float* w){
        float t2=t*t,t3=t2*t;
        w[0]=-.5f*t3+t2-.5f*t;w[1]=1.5f*t3-2.5f*t2+1;w[2]=-1.5f*t3+2*t2+.5f*t;w[3]=.5f*t3-.5f*t2;
      };
      float wx[4],wy[4];cr(tx,wx);cr(ty,wy);
      float hs[3]={0,0,0};
      for(int j=0;j<4;j++){
        int yy=std::clamp(yi-1+j,0,H-1);
        for(int k2=0;k2<4;k2++){
          int xx=std::clamp(xi-1+k2,0,W-1);
          const float* hv=&f.history[((size_t)yy*W+xx)*3];
          float wgt=wx[k2]*wy[j];
          hs[0]+=hv[0]*wgt;hs[1]+=hv[1]*wgt;hs[2]+=hv[2]*wgt;
        }
      }
      float lo[3]={1e30f,1e30f,1e30f},hi[3]={-1e30f,-1e30f,-1e30f};
      for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){
        int xx=std::clamp(x+dx,0,W-1),yy=std::clamp(y+dy,0,H-1);
        const float* v=&f.color[((size_t)yy*W+xx)*3];
        for(int k=0;k<3;k++){lo[k]=std::min(lo[k],v[k]);hi[k]=std::max(hi[k],v[k]);}
      }
      for(int k=0;k<3;k++){
        float h=std::max(0.f,hs[k]);
        if(same){
          // Loose bound only, against Catmull-Rom overshoot at hard edges.
          float r=hi[k]-lo[k];
          h=std::clamp(h,lo[k]-r,hi[k]+r);
          out[k]=cc[k]+(h-cc[k])*.94f;
        }else{
          h=std::clamp(h,lo[k],hi[k]);
          out[k]=cc[k]+(h-cc[k])*.86f;
        }
      }
    }
  });
  f.color.swap(f.scratch);
  f.history=f.color;
  f.histW.swap(newW);
  f.histDyn=f.dyn;
}

DrawStats render(const Scene& s,int ei,const Camera& cam,Frame& f,float trainDz,bool train) {
  auto t0=std::chrono::steady_clock::now();
  DrawStats st;
  View V;
  V.s=&s;V.e=&s.eras[ei];V.cam=cam;V.W=f.w;V.H=f.h;
  // Camera basis, rotation order YXZ like three.js: R = Ry * Rx * Rz.
  float cy=std::cos(cam.yaw),sy=std::sin(cam.yaw),cp=std::cos(cam.pitch),sp=std::sin(cam.pitch);
  float cr=std::cos(cam.roll),sr=std::sin(cam.roll);
  auto rx=[&](Vec3 v){return Vec3(v.x,v.y*cp-v.z*sp,v.y*sp+v.z*cp);};
  auto ry=[&](Vec3 v){return Vec3(v.x*cy+v.z*sy,v.y,-v.x*sy+v.z*cy);};
  V.right=ry(rx({cr,sr,0}));V.up=ry(rx({-sr,cr,0}));V.back=ry(rx({0,0,1}));V.fwd=V.back*-1;
  V.fy=1/std::tan(cam.fovY*3.14159265f/360);
  V.fx=V.fy/((float)f.w/f.h);
  if(f.taa){
    // Halton (2,3) sub-pixel offsets, in pixels.
    auto halton=[](unsigned i,unsigned b){float r=0,fr=1;while(i){fr/=b;r+=fr*(i%b);i/=b;}return r;};
    unsigned n=f.frameNo%32+1;
    V.jx=halton(n,2)-.5f;V.jy=halton(n,3)-.5f;
  }
  f.cur={cam.pos,V.right,V.up,V.back,V.fx,V.fy,V.jx,V.jy,true};
  if(f.era!=ei){f.prev.valid=false;f.era=ei;}
  f.dyn.resize((size_t)f.w*f.h);
  // Frustum planes (inward normals through the eye).
  Vec3 planes[4]={
    normalize(V.fwd*(1/V.fx)+V.right),normalize(V.fwd*(1/V.fx)-V.right),
    normalize(V.fwd*(1/V.fy)+V.up),normalize(V.fwd*(1/V.fy)-V.up)};
  auto visible=[&](Vec3 mn,Vec3 mx)->bool{
    for(const Vec3& n:planes){
      Vec3 pv{n.x>0?mx.x:mn.x,n.y>0?mx.y:mn.y,n.z>0?mx.z:mn.z};
      if(dot(pv-cam.pos,n)<0)return false;
    }
    Vec3 nv{V.fwd.x>0?mn.x:mx.x,V.fwd.y>0?mn.y:mx.y,V.fwd.z>0?mn.z:mx.z};
    return dot(nv-cam.pos,V.fwd)<=cam.farZ;
  };
  size_t total=0;
  auto collect=[&](const std::vector<int>& list,Vec3 off0,bool withTrain,float dz){
    for(int ci:list){
      const Cluster& cl=s.clusters[ci];
      if(cl.train&&!withTrain)continue;
      Vec3 off=cl.train?Vec3(s.view[0]*dz,0,s.view[1]*dz):off0;
      Vec3 mn=cl.bmin+off,mx=cl.bmax+off;
      if(!visible(mn,mx))continue;
      Vec3 n{std::clamp(cam.pos.x,mn.x,mx.x),std::clamp(cam.pos.y,mn.y,mx.y),std::clamp(cam.pos.z,mn.z,mx.z)};
      Vec3 c=n-cam.pos;
      float d=dot(c,c);
      int slot=(int)V.base.size();
      V.base.push_back(total);total+=cl.v.size();
      if(s.materials[cl.material].blend()){Vec3 m=(mn+mx)*.5f-cam.pos;V.blended.push_back({ci,dot(m,m),off,slot});}
      else V.opaque.push_back({ci,d,off,slot});
    }
  };
  collect(V.e->clusters,{0,0,0},train,trainDz);
  std::sort(V.opaque.begin(),V.opaque.end(),[](const Item& a,const Item& b){return a.d<b.d;});
  static std::vector<CV> cvStore;   // kept between frames: tens of MB
  if(cvStore.size()<total)cvStore.resize(total+total/4);
  V.cv=cvStore.data();
  V.state.reset(new std::atomic<int>[V.base.size()]);
  for(size_t i=0;i<V.base.size();i++)V.state[i].store(0);
  std::sort(V.blended.begin(),V.blended.end(),[](const Item& a,const Item& b){return a.d>b.d;});
  // Horizontal bands, a few per thread so that busy rows (the platform) and
  // empty ones (sky) even out. Band edges sit on tile rows.
  int nb=g_pool.threads()==1?1:std::min(g_pool.threads()*3,(f.h+TILE-1)/TILE);
  int rows=((f.h+TILE-1)/TILE+nb-1)/nb*TILE;
  nb=(f.h+rows-1)/rows;
  std::vector<DrawStats> bs(nb);
  std::vector<std::array<long long,4>> bc(nb,{0,0,0,0});
  g_pool.run(nb,[&](int b){
    drawBand(V,f,b*rows,std::min(f.h,(b+1)*rows),bs[b],bc[b].data());
  });
  if(!getenv("TP_NOAO"))ambientOcclusion(f.cur,f);
  if(f.taa)resolveTemporal(f);
  f.prev=f.cur;f.frameNo++;
  for(int b=0;b<nb;b++){
    st.clusters+=bs[b].clusters;st.triangles+=bs[b].triangles;st.occluded+=bs[b].occluded;
    st.tested+=bc[b][0];st.pixels+=bc[b][1];st.setup+=(int)bc[b][2];st.vertices+=bc[b][3];
  }
  st.ms=std::chrono::duration<double,std::milli>(std::chrono::steady_clock::now()-t0).count();
  return st;
}

// ---- the look: sunlit haze, bloom, then the tone curve, grade and grain.

// Sunlight scattered toward the eye: strong around the sun, growing with
// distance. Sky pixels count as far away.
static void sunHaze(const Era& e,Frame& f){
  if(e.glow.x+e.glow.y+e.glow.z<=0)return;
  const int W=f.w,H=f.h;
  const Frame::View& c=f.cur;
  int nb=std::min(H,g_pool.threads()*2);
  g_pool.run(nb,[&](int b){
    for(int y=H*b/nb;y<H*(b+1)/nb;y++){
      float ny=(1-2*(y+.5f)/H)/c.fy;
      for(int x=0;x<W;x++){
        size_t i=(size_t)y*W+x;
        float nx=(2*(x+.5f)/W-1)/c.fx;
        Vec3 d=normalize(c.right*nx+c.up*ny-c.back);
        float mu=std::max(0.f,dot(d,e.sun));
        // Henyey-Greenstein-ish lobes: a wide one and a tight one.
        float m2=mu*mu,m4=m2*m2,m8=m4*m4;
        float phase=.10f+.45f*m4+.45f*m8*m8*m2;
        float q=f.depth[i];
        float dist=q>0?1/q:4000;
        float amt=1-std::exp(-dist/e.hazeDist);
        if(q<=0)amt*=.3f;   // the backdrop already has its own haze
        // Less haze looking up: the air thins.
        amt*=1-.6f*std::max(0.f,d.y);
        float* o=&f.color[i*3];
        float k=phase*amt;
        o[0]+=e.glow.x*k;o[1]+=e.glow.y*k;o[2]+=e.glow.z*k;
      }
    }
  });
}

// Bloom: bright parts bleed light into their surroundings. A quarter-size
// bright pass, blurred at two sizes, added back.
static void bloom(const Era& e,Frame& f){
  if(e.bloom<=0)return;
  const int W=f.w,H=f.h;
  const int S=4,bw=(W+S-1)/S,bh=(H+S-1)/S;
  if(bw<4||bh<4)return;
  static std::vector<float> a,t,b2;
  a.assign((size_t)bw*bh*3,0);t.assign(a.size(),0);
  float ex=e.exposure;
  for(int y=0;y<bh;y++)for(int x=0;x<bw;x++){
    float s[3]={0,0,0};int n=0;
    for(int dy=0;dy<S;dy++)for(int dx=0;dx<S;dx++){
      int xx=std::min(W-1,x*S+dx),yy=std::min(H-1,y*S+dy);
      const float* p=&f.color[((size_t)yy*W+xx)*3];
      s[0]+=p[0];s[1]+=p[1];s[2]+=p[2];n++;
    }
    float r=s[0]/n*ex,g=s[1]/n*ex,bl=s[2]/n*ex;
    float l=r*.2126f+g*.7152f+bl*.0722f;
    // Soft knee from 0.75 up.
    float k=std::max(0.f,l-.75f);k=k*k/(k+.35f);
    float sc=l>0?k/l:0;
    float* o=&a[((size_t)y*bw+x)*3];o[0]=r*sc;o[1]=g*sc;o[2]=bl*sc;
  }
  auto blur=[&](std::vector<float>& img,int rad){
    std::vector<float> w(rad+1);float sum=0;
    for(int i=0;i<=rad;i++){w[i]=std::exp(-(float)(i*i)/(2*(rad*.45f)*(rad*.45f)));sum+=i?2*w[i]:w[i];}
    for(auto& v:w)v/=sum;
    for(int y=0;y<bh;y++)for(int x=0;x<bw;x++)for(int k=0;k<3;k++){
      float s=0;for(int i=-rad;i<=rad;i++){int xx=std::clamp(x+i,0,bw-1);s+=img[((size_t)y*bw+xx)*3+k]*w[std::abs(i)];}
      t[((size_t)y*bw+x)*3+k]=s;
    }
    for(int y=0;y<bh;y++)for(int x=0;x<bw;x++)for(int k=0;k<3;k++){
      float s=0;for(int i=-rad;i<=rad;i++){int yy=std::clamp(y+i,0,bh-1);s+=t[((size_t)yy*bw+x)*3+k]*w[std::abs(i)];}
      img[((size_t)y*bw+x)*3+k]=s;
    }
  };
  b2=a;
  int r1=std::max(2,bw/80),r2=std::max(4,bw/18);
  blur(a,r1);blur(b2,r2);
  float s1=e.bloom*.6f/ex,s2=e.bloom/ex;
  int nb=std::min(H,g_pool.threads()*2);
  g_pool.run(nb,[&](int b){
    for(int y=H*b/nb;y<H*(b+1)/nb;y++){
      float fy=std::clamp((y+.5f)/S-.5f,0.f,(float)bh-1.001f);int y0=(int)fy;float ay=fy-y0;int y1=std::min(bh-1,y0+1);
      for(int x=0;x<W;x++){
        float fx=std::clamp((x+.5f)/S-.5f,0.f,(float)bw-1.001f);int x0=(int)fx;float ax=fx-x0;int x1=std::min(bw-1,x0+1);
        float* o=&f.color[((size_t)y*W+x)*3];
        for(int k=0;k<3;k++){
          auto at=[&](const std::vector<float>& m){
            return (m[((size_t)y0*bw+x0)*3+k]*(1-ax)+m[((size_t)y0*bw+x1)*3+k]*ax)*(1-ay)+
                   (m[((size_t)y1*bw+x0)*3+k]*(1-ax)+m[((size_t)y1*bw+x1)*3+k]*ax)*ay;
          };
          o[k]+=at(a)*s1+at(b2)*s2;
        }
      }
    }
  });
}

// optics.ts: vignette, exposure, the "shoulder" curve, saturation and sRGB.
// AgX (Blender's, as in kamakura_crossing_wasm): a filmic curve whose
// highlights roll off toward white without skewing hue. Out: display-referred.
static inline void agx(float c[3]){
  static const float inM[9]={0.842479062253094f,0.0423282422610123f,0.0423756549057051f,
                             0.0784335999999992f,0.878468636469772f,0.0784336f,
                             0.0792237451477643f,0.0791661274605434f,0.879142973793104f};
  static const float outM[9]={1.19687900512017f,-0.0528968517574562f,-0.0529716355144438f,
                              -0.0980208811401368f,1.15190312990417f,-0.0980434501171241f,
                              -0.0990297440797205f,-0.0989611768448433f,1.15107367264116f};
  auto mul=[](const float* M,const float* v,float* o){
    for(int k=0;k<3;k++)o[k]=M[k]*v[0]+M[3+k]*v[1]+M[6+k]*v[2];
  };
  // The curve per channel, tabulated over its log2 domain.
  static float lut[4097];
  static bool init=[]{
    for(int i=0;i<=4096;i++){
      float x=i/4096.f,x2=x*x,x4=x2*x2;
      float y=15.5f*x4*x2-40.14f*x4*x+31.96f*x4-6.868f*x2*x+.4298f*x2+.1191f*x-.00232f;
      lut[i]=std::pow(std::max(y,0.f),1.12f);
    }
    return true;
  }();
  (void)init;
  float a[3];
  mul(inM,c,a);
  for(float& x:a){
    float t=std::clamp((fastLog2(std::max(x,1e-10f))+12.47393f)*(4096/16.5f),0.f,4095.999f);
    int i=(int)t;float f=t-i;
    x=lut[i]+(lut[i+1]-lut[i])*f;
  }
  mul(outM,a,c);
  for(int k=0;k<3;k++)c[k]=std::clamp(c[k],0.f,1.f);
}
// Display (sRGB) to linear, tabulated.
static inline float srgbToLin(float v){
  static float lut[1025];
  static bool init=[]{for(int i=0;i<=1024;i++){float x=i/1024.f;lut[i]=x<=.04045f?x/12.92f:std::pow((x+.055f)/1.055f,2.4f);}return true;}();
  (void)init;
  float t=std::clamp(v,0.f,1.f)*1024;int i=std::min(1023,(int)t);float f=t-i;
  return lut[i]+(lut[i+1]-lut[i])*f;
}

// Meter the frame: log average of luminance, weighted to the centre and a
// little below it, the sky counted at a third.
static float meter(const Frame& f){
  const int W=f.w,H=f.h,st=std::max(2,std::min(W,H)/90);
  double sl=0,sw=0;
  for(int y=st/2;y<H;y+=st)for(int x=st/2;x<W;x+=st){
    size_t i=(size_t)y*W+x;
    const float* c=&f.color[i*3];
    float l=c[0]*.2126f+c[1]*.7152f+c[2]*.0722f;
    float u=(x+.5f)/W-.5f,v=(y+.5f)/H-.58f;
    float w=std::exp(-(u*u+v*v)*4)*(f.depth[i]>0?1.f:.35f);
    sl+=std::log(std::clamp(l,1e-4f,12.f))*w;sw+=w;
  }
  return sw>0?(float)(sl/sw):std::log(.18f);
}

void tonemap(const Scene& s,int ei,Frame& f) {
  const Era& E=s.eras[ei];
  sunHaze(E,f);
  bloom(E,f);
  float exposure=E.exposure,ab=E.grade;
  if(E.autoExposure){
    float target=std::clamp(std::log(.18f)-meter(f)+E.aeBias*.6931472f,std::log(.05f),std::log(6.f));
    if(f.evEra!=ei||f.frameNo==0){f.ev=target;f.evEra=ei;}
    else f.ev+=(target-f.ev)*.06f;
    exposure=std::exp(f.ev);
  }
  const int W=f.w,H=f.h;
  unsigned seed=f.frameNo*2654435761u;
  int nb=std::min(H,g_pool.threads()*2);
  g_pool.run(nb,[&](int b){
  for(int y=H*b/nb;y<H*(b+1)/nb;y++)for(int x=0;x<W;x++){
    size_t i=(size_t)y*W+x;
    float lx=2*(x+.5f)/W-1,ly=2*(y+.5f)/H-1;
    float r2=lx*lx+ly*ly;
    float vig=1-(.204f-ab*.095f)*r2;
    float c[3];
    for(int k=0;k<3;k++)c[k]=std::max(0.f,f.color[i*3+k]*vig*exposure-.004f);
    float o[3];
    if(E.agx){
      // AgX, then back to linear so the grade below works as before.
      for(int k=0;k<3;k++)o[k]=c[k];
      agx(o);
      for(int k=0;k<3;k++)o[k]=srgbToLin(o[k]);
    }else{
      float Y=c[0]*.24f+c[1]*.68f+c[2]*.08f;
      float t=std::clamp((Y-1)/3,0.f,1.f);t=t*t*(3-2*t)*.09f;
      for(int k=0;k<3;k++){
        float v=c[k]+(Y-c[k])*t;
        v=v*(v*2.46f+.04f)/(v*(v*2.43f+.76f)+.147f);
        o[k]=std::clamp(v,0.f,1.f);
      }
    }
    float luma=o[0]*.23f+o[1]*.69f+o[2]*.08f;
    // Grade: cool shadows, warm light, a little more colour and contrast.
    {
      float tl=std::clamp(luma*1.6f,0.f,1.f);tl=tl*tl*(3-2*tl);
      float tint[3]={E.shadowTint.x+(E.lightTint.x-E.shadowTint.x)*tl,E.shadowTint.y+(E.lightTint.y-E.shadowTint.y)*tl,
                     E.shadowTint.z+(E.lightTint.z-E.shadowTint.z)*tl};
      for(int k=0;k<3;k++)o[k]*=tint[k];
      luma=o[0]*.23f+o[1]*.69f+o[2]*.08f;
      for(int k=0;k<3;k++)o[k]=std::max(0.f,luma+(o[k]-luma)*E.sat);
      for(int k=0;k<3;k++)o[k]=std::clamp(.5f+(o[k]-.5f)*E.contrast,0.f,1.f);
      luma=o[0]*.23f+o[1]*.69f+o[2]*.08f;
    }
    float sat=E.agx?1.f:.868f+(1.086f-.868f)*ab;
    for(int k=0;k<3;k++)o[k]=luma+(o[k]-luma)*sat;
    if(ab>0){
      float sm=std::clamp((luma-.03f)/.52f,0.f,1.f);sm=sm*sm*(3-2*sm);
      const float lo[3]={.78f,.996f,1.17f},hi[3]={1.014f,1.005f,.978f};
      for(int k=0;k<3;k++)o[k]*=1+((lo[k]+(hi[k]-lo[k])*sm)-1)*ab;
    }
    float dark=std::clamp(luma/.32f,0.f,1.f);dark=1-dark*dark*(3-2*dark);
    const float lift[3]={.0015f+.006f*ab,.006f+.012f*ab,.012f+.013f*ab};
    uint32_t px=0xff000000u;
    for(int k=0;k<3;k++){
      float v=std::max(0.f,o[k]+lift[k]*dark);
      v=v<=.0031308f?v*12.92f:1.055f*std::pow(v,1/2.4f)-.055f;
      // Fine film grain (also hides banding in the sky).
      unsigned hsh=(unsigned)i*747796405u+seed+k*2891336453u;hsh^=hsh>>15;hsh*=2246822519u;hsh^=hsh>>13;
      v+=((hsh&1023)/1023.f-.5f)*(2.2f/255);
      px|=(uint32_t)std::clamp((int)(v*255+.5f),0,255)<<(8*k);
    }
    f.rgba[i]=px;
  }
  });
}

} // namespace tp

namespace tp {
// Falling snow (the overcast winter era): a few thousand flakes in a box of air 30 m across that
// moves with the camera and wraps, so each flake stays put in the world as you walk and falls
// at about 1 m/s with a slow sway. Each is a soft disc a centimetre or two across, drawn after
// tone mapping (it never enters the TAA history) and hidden behind anything nearer.
void snowfall(const Scene& s,int ei,Frame& f,float time,float density) {
  (void)s;(void)ei;
  if(density<=0||!f.cur.valid)return;
  const Frame::View& V=f.cur;
  const int W=f.w,H=f.h;
  const float B=30,BY=16;
  const int N=(int)(5200*density);
  const float pxPerM=V.fy*H*.5f;   // pixels per metre at depth 1
  auto h1=[](uint32_t x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;x^=x>>16;return (x&0xffffff)/16777216.f;};
  for(int i=0;i<N;i++){
    uint32_t k=(uint32_t)i*4u+1u;
    float hx=h1(k),hy=h1(k+1),hz=h1(k+2),hs=h1(k+3);
    float vy=.75f+.6f*hs,ph=hs*40;
    float px=hx*B+.35f*std::sin(time*(.6f+hs)+ph)+.25f*time,py=hy*BY-vy*time,pz=hz*B+.3f*std::cos(time*(.5f+hs*.7f)+ph*1.3f);
    // wrap into the box around the camera
    float wx=px-V.pos.x,wy=py-V.pos.y,wz=pz-V.pos.z;
    wx-=B*std::floor(wx/B+.5f);wy-=BY*std::floor(wy/BY+.5f);wz-=B*std::floor(wz/B+.5f);
    float z=-(wx*V.back.x+wy*V.back.y+wz*V.back.z);
    if(z<.35f)continue;
    float dist=std::sqrt(wx*wx+wy*wy+wz*wz);
    float fade=std::clamp((B*.5f-dist)/4.f,0.f,1.f)*std::clamp((z-.35f)/.6f,0.f,1.f);
    if(fade<=0)continue;
    float x=(wx*V.right.x+wy*V.right.y+wz*V.right.z)*V.fx,y=(wx*V.up.x+wy*V.up.y+wz*V.up.z)*V.fy;
    float q=1/z,sx=(x*q*.5f+.5f)*W,sy=(.5f-y*q*.5f)*H;
    float rad=(.006f+.008f*hs)*pxPerM*q;          // flake radius in pixels
    float a=.85f*fade;
    if(rad<.7f){a*=rad*rad/(.49f);rad=.7f;}       // smaller than a pixel: fainter, not smaller
    rad=std::min(rad,7.f);
    if(a<.02f)continue;
    float ry=rad*1.35f;                            // a little drawn out by the fall
    int x0=std::max(0,(int)std::floor(sx-rad)),x1=std::min(W-1,(int)std::ceil(sx+rad));
    int y0=std::max(0,(int)std::floor(sy-ry)),y1=std::min(H-1,(int)std::ceil(sy+ry));
    if(x0>x1||y0>y1)continue;
    float lum=232-14*hs;
    for(int yy=y0;yy<=y1;yy++)for(int xx=x0;xx<=x1;xx++){
      size_t idx=(size_t)yy*W+xx;
      float dq=f.depth[idx];
      if(dq>q)continue;                            // something nearer than the flake
      float dx=(xx+.5f-sx)/rad,dy=(yy+.5f-sy)/ry,d2=dx*dx+dy*dy;
      if(d2>=1)continue;
      float c=a*(1-d2)*(1-d2);
      uint32_t p=f.rgba[idx];
      float r=p&255,g=(p>>8)&255,b=(p>>16)&255;
      r+=(lum-r)*c;g+=(lum+2-g)*c;b+=(lum+6-b)*c;
      f.rgba[idx]=0xff000000u|(uint32_t)r|((uint32_t)g<<8)|((uint32_t)std::min(255.f,b)<<16);
    }
  }
}
}
