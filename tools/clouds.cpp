// Volumetric cumulus and cirrus for the day sky, ray-marched once (offline) over a clear sky
// derived from the summer panorama. After uyuni_mirror_wasm (src/render.cpp bakeClouds).
//   clouds <src sky_summer_2k.bin> <out sky_summer_2k.bin> <out clouds.rgba> <out clear.bin>
// Out 1: the panorama with its own clouds replaced (clear sky + these clouds + a sun disc at
//        our sun's height), same TKSK format and azimuth mapping: lighting, GI, reflections.
// Out 2: the cloud layer for the backdrop at higher resolution, 'TKCL' u32 w u32 h f32 e0 e1 f32 S,
//        then w*h RGBA8: A = cloud opacity, RGB = (in-scattered radiance / S)^(1/2.2).
//        Rows run from elevation e1 (top) down to e0, columns use the panorama's u.
//        The backdrop is clear(ray)*(1-A) + RGB^2.2*S  (clear: out 3).
// Out 3: the clear sky itself: 'TKCS' u32 w u32 h, w*h*3 float (rows top->bottom of the upper
// half only, elevation 90..0, columns u), so the renderers draw the same sky under the clouds.
// (build/clouds.sh turns out 2 into a WebP for the page; native tools read the raw file.)
#include <algorithm>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstring>
#include <fstream>
#include <thread>
#include <vector>
#include <string>
#include <atomic>

struct V3{float x=0,y=0,z=0;V3(){}V3(float a,float b,float c):x(a),y(b),z(c){}
  V3 operator+(V3 o)const{return{x+o.x,y+o.y,z+o.z};}V3 operator-(V3 o)const{return{x-o.x,y-o.y,z-o.z};}
  V3 operator*(float s)const{return{x*s,y*s,z*s};}V3 operator*(V3 o)const{return{x*o.x,y*o.y,z*o.z};}};
static float dot(V3 a,V3 b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static V3 norm(V3 a){float l=std::sqrt(dot(a,a));return a*(1/l);}
static V3 mixv(V3 a,V3 b,float t){return a+(b-a)*t;}
static float sstep(float a,float b,float x){float t=std::clamp((x-a)/(b-a),0.f,1.f);return t*t*(3-2*t);}
static float lum(V3 c){return c.x*.2126f+c.y*.7152f+c.z*.0722f;}

// ---- the panorama (TKSK, row 0 = zenith)
struct Pano{int w=0,h=0;std::vector<float> rgb;};
static bool readPano(const char* p,Pano& s){
  std::ifstream f(p,std::ios::binary);std::vector<uint8_t> d((std::istreambuf_iterator<char>(f)),{});
  if(d.size()<12||memcmp(d.data(),"TKSK",4))return false;
  uint32_t w,h;memcpy(&w,&d[4],4);memcpy(&h,&d[8],4);s.w=w;s.h=h;s.rgb.resize((size_t)w*h*3);
  for(size_t i=0;i<(size_t)w*h;i++){const uint8_t* q=&d[12+i*4];float sc=q[3]?std::ldexp(1.f,q[3]-136):0;
    for(int k=0;k<3;k++)s.rgb[i*3+k]=(q[k]+.5f)*sc;}
  return true;
}
static void writePano(const char* p,const Pano& s){
  std::vector<uint8_t> o(12+(size_t)s.w*s.h*4);memcpy(o.data(),"TKSK",4);
  uint32_t w=s.w,h=s.h;memcpy(&o[4],&w,4);memcpy(&o[8],&h,4);
  for(size_t i=0;i<(size_t)s.w*s.h;i++){
    const float* c=&s.rgb[i*3];float m=std::max({c[0],c[1],c[2]});uint8_t* q=&o[12+i*4];
    if(m<1e-30f){q[0]=q[1]=q[2]=q[3]=0;continue;}
    int e=(int)std::ceil(std::log2(m)+1e-6f);float sc=256/std::ldexp(1.f,e);
    for(int k=0;k<3;k++)q[k]=(uint8_t)std::min(255,(int)(c[k]*sc));q[3]=(uint8_t)(e+128);
  }
  std::ofstream(p,std::ios::binary).write((char*)o.data(),o.size());
}

// ---- noise (as uyuni)
static inline uint32_t ihash(int x,int y,int z){
  uint32_t h=(uint32_t)x*374761393u^(uint32_t)y*668265263u^(uint32_t)z*3266489917u;
  h=(h^(h>>13))*1274126177u;return h^(h>>16);
}
static inline float hf(int x,int y,int z){return (ihash(x,y,z)&0xffffff)*(1/16777216.f);}
static inline float vn2(float x,float y,int seed){
  float fx=std::floor(x),fy=std::floor(y);int ix=(int)fx,iy=(int)fy;
  float tx=x-fx,ty=y-fy;tx=tx*tx*(3-2*tx);ty=ty*ty*(3-2*ty);
  float a=hf(ix,iy,seed),b=hf(ix+1,iy,seed),c=hf(ix,iy+1,seed),d=hf(ix+1,iy+1,seed);
  return a+(b-a)*tx+(c-a+(a-b+d-c)*tx)*ty;
}
static inline float vn3(float x,float y,float z){
  float fx=std::floor(x),fy=std::floor(y),fz=std::floor(z);int ix=(int)fx,iy=(int)fy,iz=(int)fz;
  float tx=x-fx,ty=y-fy,tz=z-fz;tx=tx*tx*(3-2*tx);ty=ty*ty*(3-2*ty);tz=tz*tz*(3-2*tz);
  auto L=[](float a,float b,float t){return a+(b-a)*t;};
  return L(L(L(hf(ix,iy,iz),hf(ix+1,iy,iz),tx),L(hf(ix,iy+1,iz),hf(ix+1,iy+1,iz),tx),ty),
           L(L(hf(ix,iy,iz+1),hf(ix+1,iy,iz+1),tx),L(hf(ix,iy+1,iz+1),hf(ix+1,iy+1,iz+1),tx),ty),tz);
}

// CLOUDS=winter: the clear winter day after snowfall (no cumulus towers): a deep blue sky, thin
// cirrus, low remnants of the snow cloud lying far off over the ridges.
static const bool WINTER=getenv("CLOUDS")&&std::string(getenv("CLOUDS"))=="winter";

// ---- the cumulus field: coverage t and local cloud depth on a map around the station
struct CloudField{
  float base=1400,depth=3600,cov=.66f,sigma=.03f;
  int N=4096;float span=160000;   // 39 m texels: coarser ones showed as blocky cloud edges
  std::vector<float> map;
  void at(float x,float z,float& t,float& H) const {
    // tiled past its edge, so the far cumulus run on to the horizon
    x=std::fmod(x+span*50.5f,span)-span*.5f;z=std::fmod(z+span*50.5f,span)-span*.5f;
    float fx=(x/span+.5f)*N-.5f,fz=(z/span+.5f)*N-.5f;
    fx=std::clamp(fx,0.f,N-1.001f);fz=std::clamp(fz,0.f,N-1.001f);
    int x0=std::min((int)fx,N-2),z0=std::min((int)fz,N-2);float ax=fx-x0,az=fz-z0;
    const float* p=&map[((size_t)z0*N+x0)*2];const float* q=p+N*2;
    float w00=(1-ax)*(1-az),w10=ax*(1-az),w01=(1-ax)*az,w11=ax*az;
    t=p[0]*w00+p[2]*w10+q[0]*w01+q[2]*w11;H=p[1]*w00+p[3]*w10+q[1]*w01+q[3]*w11;
  }
  static float profile(float f){return .04f+.96f*f*std::sqrt(f);}
  float maxDepth() const {return depth*1.5f;}
  void build(){
    map.assign((size_t)N*N*2,0);
    int nth=std::max(1u,std::thread::hardware_concurrency());std::atomic<int> next{0};std::vector<std::thread> th;
    for(int k=0;k<nth;k++)th.emplace_back([&]{for(int j;(j=next++)<N;)row(j);});
    for(auto& t:th)t.join();
  }
  void row(int j){
    for(int i=0;i<N;i++){
      float x=((i+.5f)/N-.5f)*span,z=((j+.5f)/N-.5f)*span;
      float wx=x+(vn2(x/7000,z/7000,7)-.5f)*4000,wz=z+(vn2(x/7000+31,z/7000,8)-.5f)*4000;
      float n=0,a=.5f,f=1/3000.f;
      for(int o=0;o<5;o++){n+=a*vn2(wx*f,wz*f,11+o);a*=.5f;f*=2.1f;}
      n/=.97f;
      float broad=vn2(x/16000,z/16000,3)*.6f+vn2(x/50000,z/50000,4)*.4f;
      float c=n+(broad-.5f)*.6f;
      // a clearer sky overhead, the cumulus banked toward the horizon (the photo: blue above)
      float r=std::sqrt(x*x+z*z);
      c-=.12f*(1-sstep(1500,7000,r));
      // thinner far away: the decks beyond ~40 km only made grey stripes along the horizon
      c-=.14f*sstep(25000,60000,r);
      if(WINTER)c-=.6f*(1-sstep(9000,22000,r))+.25f*sstep(35000,60000,r);
      float t=std::max(0.f,(c-cov)/(1-cov));
      float* m=&map[((size_t)j*N+i)*2];
      m[0]=std::min(1.f,t*1.3f);
      // the tops rise with the coverage (domes), not one flat ceiling for every tower
      m[1]=depth*(.45f+1.05f*vn2(x/9000,z/9000,5))*(.3f+.7f*std::sqrt(std::min(1.f,t*1.3f)));
    }
  }
  float coarse(float x,float rel,float z) const {
    if(rel<0)return 0;float t,H;at(x,z,t,H);if(t<=0)return 0;
    float f=rel/H;if(f>1)return 0;return sstep(0,.12f,t-profile(f));
  }
};

int main(int argc,char** argv){
  if(argc<5){fprintf(stderr,"clouds <src.bin> <out.bin> <out layer.rgba> <out clear.bin>\n");return 1;}
  Pano src;if(!readPano(argv[1],src)){fprintf(stderr,"read %s?\n",argv[1]);return 1;}
  const int W=src.w,H=src.h;
  // Where the panorama's sun is (the brightest texel of the upper half): its u fixes the azimuth.
  size_t at=0;float best=0;
  for(size_t i=0;i<(size_t)W*H/2;i++){float m=src.rgb[i*3]+src.rgb[i*3+1]+src.rgb[i*3+2];if(m>best){best=m;at=i;}}
  const float uSun=((at%W)+.5f)/W,eSrc=(.5f-((at/W)+.5f)/H)*3.14159265f;
  // Our sun (src/scene.cpp, day) and its irradiance; panorama u <-> world azimuth.
  const V3 S=norm({-.748f,.407f,.524f});
  const V3 E{10.8f,8.9f,6.6f};
  const float A0=std::atan2(S.z,S.x);
  auto dirOf=[&](float u,float e){float a=A0+(u-uSun)*6.2831853f;return V3{std::cos(e)*std::cos(a),std::sin(e),std::cos(e)*std::sin(a)};};
  auto uOf=[&](V3 d){float a=std::atan2(d.z,d.x)-A0;float u=uSun+a*.15915494f;return u-std::floor(u);};
  const V3 Ssrc=dirOf(uSun,eSrc);
  printf("panorama sun u %.4f elev %.1f deg\n",uSun,eSrc*57.2958f);

  // ---- clear sky: per elevation the 20th percentile (clouds are brighter than the sky),
  // away from the panorama's own sun; then a glow around our sun, a deeper zenith.
  std::vector<V3> row(H/2);
  for(int y=0;y<H/2;y++){
    std::vector<std::pair<float,int>> v;
    float e=(.5f-(y+.5f)/H)*3.14159265f;
    for(int x=0;x<W;x++){V3 d=dirOf((x+.5f)/W,e);if(dot(d,Ssrc)>std::cos(.9f))continue;
      const float* c=&src.rgb[((size_t)y*W+x)*3];v.push_back({c[0]*.2126f+c[1]*.7152f+c[2]*.0722f,x});}
    std::sort(v.begin(),v.end());
    V3 s;int n=0;size_t a=v.size()*12/100,b=v.size()*28/100;
    for(size_t k=a;k<b;k++){const float* c=&src.rgb[((size_t)y*W+v[k].second)*3];s=s+V3(c[0],c[1],c[2]);n++;}
    row[y]=n?s*(1.f/n):V3(.5f,.6f,.8f);
  }
  {std::vector<V3> sm(row);for(int y=0;y<H/2;y++){V3 s;int n=0;for(int k=-6;k<=6;k++){int yy=std::clamp(y+k,0,H/2-1);s=s+row[yy];n++;}sm[y]=s*(1.f/n);}row=sm;}
  auto clear=[&](V3 d)->V3{
    float e=std::asin(std::clamp(d.y,0.f,1.f));
    float fy=(.5f-e/3.14159265f)*H-.5f;int y0=std::clamp((int)fy,0,H/2-2);float ay=std::clamp(fy-y0,0.f,1.f);
    V3 c=mixv(row[y0],row[y0+1],ay);
    float ang=std::acos(std::clamp(dot(d,S),-1.f,1.f));
    float g=1+1.3f*std::exp(-ang/.18f)+.35f*std::exp(-ang/.7f);
    // a deeper, bluer zenith (the photo's sky darkens upward)
    V3 deep=WINTER?mixv(V3(.9f,.95f,1.05f),V3(.4f,.62f,1.28f),sstep(-.06f,.4f,e)):mixv(V3(1,1,1),V3(.56f,.76f,1.18f),sstep(-.06f,.32f,e));
    return c*deep*g;
  };

  // ---- light on the clouds
  V3 ambTop=clear(norm({0,1,.2f}))*1.0f,ambSide=clear(norm({-S.x,.2f,-S.z}));
  V3 ambBot=(ambTop*.5f+ambSide*.5f);{float l=lum(ambBot);ambBot=mixv(V3(l,l,l),ambBot,.4f)*.6f;}
  {float l=lum(ambTop);ambTop=mixv(V3(l,l,l),ambTop,.55f);}
  V3 Ec=E*1.5f;
  CloudField cf;if(WINTER){cf.base=800;cf.depth=420;cf.cov=.5f;}cf.build();
  const float R=6371e3f,g1=.65f,g2=-.25f;
  auto hg=[](float g,float mu){return (1-g*g)/(12.566f*std::pow(1+g*g-2*g*mu,1.5f));};
  // returns in-scattered colour and transmittance (the clear sky not included)
  auto shade=[&](V3 d,uint32_t seed,float& T)->V3{
    T=1;V3 col;
    if(d.y<-.02f)return col;
    float dy=std::max(d.y,.0015f);
    float ce2=1-dy*dy,a=ce2/(2*R);
    float mu=dot(d,S);
    float phase=hg(g1,mu)*.8f+hg(g2,mu)*.2f;
    // cirrus at 9 km: streaks over the sky (as a thin veil: colour and opacity)
    {
      float Hc=9000,disc=dy*dy-4*a*Hc;
      if(disc>0){
        float t=(dy-std::sqrt(disc))/(2*a);
        if(t<400000){
          float x=d.x*t,z=d.z*t,u=(x*.8f+z*.6f),v=(-x*.6f+z*.8f);
          float n=0,amp=.5f,fu=1/26000.f,fv=1/4200.f;
          for(int o=0;o<4;o++){n+=amp*vn2(u*fu,v*fv,40+o);amp*=.5f;fu*=2.3f;fv*=2.3f;}
          float mask=vn2(x/60000,z/60000,51);
          float al=sstep(.5f,.85f,n)*sstep(.35f,.75f,mask)*(WINTER?.2f:.35f);
          al*=1-(1-std::exp(-t/220000))*.8f;
          V3 cc=E*(.06f+1.6f*hg(.7f,mu))*.5f+ambTop*.9f;
          col=cc*al;T=1-al;
        }
      }
    }
    float Hb=cf.base,Ht=cf.base+cf.maxDepth();
    float db=dy*dy-4*a*Hb;if(db<=0)return col;
    float tIn=(dy-std::sqrt(db))/(2*a);
    float dt_=dy*dy-4*a*Ht,tOut=dt_>0?(dy-std::sqrt(dt_))/(2*a):(dy+std::sqrt(db))/(2*a);
    tOut=std::min(tOut,150000.f);
    if(tIn>=tOut)return col;
    float span=tOut-tIn;int n=std::clamp((int)(span/20),48,600);float dt=span/n;
    // no per-pixel jitter: the layer is magnified on screen, noise would show as blocks
    float jit=.5f;(void)seed;
    float haze=1-std::exp(-tIn/75000.f);
    V3 cu;float Tc=1;
    for(int i=0;i<n&&Tc>.01f;i++){
      float t=tIn+(i+jit)*dt;
      float x=d.x*t,z=d.z*t,h=dy*t-a*t*t;
      float tc,Hh;cf.at(x,z,tc,Hh);if(tc<=0)continue;
      float hb=Hb+(vn2(x/1500,z/1500,61)-.5f)*120+(vn2(x/350,z/350,62)-.5f)*70;
      float rel=h-hb;if(rel<0||rel>Hh)continue;
      float f=rel/Hh;
      if(tc+.2f*(.36f+.34f*f)<CloudField::profile(f))continue;
      float sc=1/260.f;
      // (no finer octave: it would alias in the layer's texels at a distance)
      float e=vn3(x*sc,h*sc,z*sc)*.6f+vn3(x*sc*2.8f,h*sc*2.8f,z*sc*2.8f)*.4f;
      float te=tc-(e-.38f)*(.36f+.34f*f);
      float den=sstep(0,.1f,te-CloudField::profile(f))*sstep(0,90,rel+(e-.5f)*120);
      if(den<=.001f)continue;
      float inside=std::clamp(te-CloudField::profile(f),0.f,1.f);
      float od=0,ls=30;V3 q{x,h,z};
      for(int k=0;k<6;k++){q=q+S*ls;od+=ls*cf.coarse(q.x,q.y-Hb,q.z);ls*=1.9f;}
      od*=cf.sigma;
      float Tl=std::exp(-od)*.7f+std::exp(-od*.18f)*.3f;
      // shaded bodies vary with the billows instead of one flat grey
      V3 amb=mixv(ambBot,ambTop,std::pow(f,.6f))*(1-.35f*sstep(0,.5f,inside))*(.8f+.4f*e);
      // + a broad share: light scattered many times inside comes out on every lit face
      V3 Ls=Ec*(Tl*(phase*5.f+.045f))+amb*1.1f;
      float dT=std::exp(-cf.sigma*den*dt);
      cu=cu+Ls*(Tc*(1-dT));Tc*=dT;
    }
    // far clouds fade into the horizon sky
    V3 hor=clear(norm({d.x,std::max(d.y,.02f),d.z}));
    cu=mixv(cu,hor*(1-Tc),haze);
    col=col*Tc+cu;T*=Tc;
    return col;
  };
  int nth=std::max(1u,std::thread::hardware_concurrency());
  auto par=[&](int n,auto fn){std::atomic<int> next{0};std::vector<std::thread> th;
    for(int k=0;k<nth;k++)th.emplace_back([&]{for(int j;(j=next++)<n;)fn(j);});for(auto& t:th)t.join();};

  // ---- out 2: the backdrop layer
  const int CW=3072;const float e0=-1.f*3.14159265f/180,e1=61.f*3.14159265f/180;
  const int CH=(int)std::lround((e1-e0)/(6.2831853f/CW));
  const float SC=6;
  std::vector<uint8_t> layer((size_t)CW*CH*4);
  par(CH,[&](int j){
    float e=e1-(j+.5f)*(e1-e0)/CH;
    for(int i=0;i<CW;i++){
      // 2x2 samples per texel: single rays left column-to-column stripes on screen
      float T=0;V3 c;
      for(int q=0;q<4;q++){
        float ee=e1-(j+.25f+.5f*(q>>1))*(e1-e0)/CH;
        V3 d=dirOf((i+.25f+.5f*(q&1))/CW,ee);float t;c=c+shade(d,(uint32_t)(j*CW+i),t)*.25f;T+=t*.25f;
      }
      float A=1-T;uint8_t* p=&layer[((size_t)j*CW+i)*4];
      p[3]=(uint8_t)std::lround(std::clamp(A,0.f,1.f)*255);
      for(int k=0;k<3;k++){float v=(&c.x)[k]/SC;p[k]=(uint8_t)std::lround(std::pow(std::clamp(v,0.f,1.f),1/2.2f)*255);}
    }
  });
  // ---- out 1: the panorama for light: clear sky + clouds (from the layer where it covers,
  // marched again above it) + our sun disc; the ground half as it was.
  Pano outp=src;
  const int CSW=512,CSH=128;std::vector<float> cs((size_t)CSW*CSH*3);
  par(H/2,[&](int y){
    float e=(.5f-(y+.5f)/H)*3.14159265f;
    for(int x=0;x<W;x++){
      V3 d=dirOf((x+.5f)/W,e);float T;V3 c=shade(d,(uint32_t)(y*W+x)*7u,T);
      V3 v=clear(d)*T+c;
      float* o=&outp.rgb[((size_t)y*W+x)*3];o[0]=v.x;o[1]=v.y;o[2]=v.z;
    }
  });
  for(int y=0;y<CSH;y++){float e=(1-(y+.5f)/CSH)*1.5707963f;
    for(int x=0;x<CSW;x++){V3 c=clear(dirOf((x+.5f)/CSW,e));float* o=&cs[((size_t)y*CSW+x)*3];o[0]=c.x;o[1]=c.y;o[2]=c.z;}}
  // the sun disc (loadSky and gi.mjs find the sun here; tilt then 0)
  {float sv;shade(S,1,sv);
   int sx=(int)(uOf(S)*W),sy=(int)((.5f-std::asin(S.y)/3.14159265f)*H);
   for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){float* o=&outp.rgb[((size_t)(sy+dy)*W+((sx+dx+W)%W))*3];
     o[0]=std::max(o[0],2400*sv);o[1]=std::max(o[1],2100*sv);o[2]=std::max(o[2],1700*sv);}
   printf("sun visibility %.2f\n",sv);}
  writePano(argv[2],outp);
  {
    std::ofstream f(argv[3],std::ios::binary);
    uint32_t w=CW,h=CH;f.write("TKCL",4);f.write((char*)&w,4);f.write((char*)&h,4);
    f.write((char*)&e0,4);f.write((char*)&e1,4);f.write((char*)&SC,4);f.write((char*)layer.data(),layer.size());
  }
  {
    std::ofstream f(argv[4],std::ios::binary);
    uint32_t a=CSW,b=CSH;f.write("TKCS",4);f.write((char*)&a,4);f.write((char*)&b,4);f.write((char*)cs.data(),cs.size()*4);
  }
  printf("layer %dx%d (%.1f..%.1f deg), clear %dx%d\n",CW,CH,e0*57.2958f,e1*57.2958f,CSW,CSH);
  return 0;
}
