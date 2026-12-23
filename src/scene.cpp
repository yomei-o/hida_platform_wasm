// Read the TKPS scene, cut meshes into clusters, and light every vertex once:
// the sun (direct, shadowed per pixel later) and the sky each vertex can see,
// measured with a few dozen orthographic depth maps from around the hemisphere.
#include "hida.h"
#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstdio>
#include <cstring>
#include <map>
#include <unordered_map>

namespace tp {

static void setupEra(Era& e);

Vec3 normalize(Vec3 v) {
  float l=std::sqrt(dot(v,v));
  return l>0?v*(1/l):Vec3(0,1,0);
}

static inline float srgbToLinear(float c) {
  return c<=.04045f?c/12.92f:std::pow((c+.055f)/1.055f,2.4f);
}

void Texture::buildMips() {
  mw={w};mh={h};
  hasAlpha=false;
  for(uint32_t p:mips[0])if((p>>24)<250){hasAlpha=true;break;}
  // Average in linear light for colour, plain for alpha and data maps.
  float lut[256];
  for(int i=0;i<256;i++)lut[i]=srgb?srgbToLinear(i/255.f):i/255.f;
  while(mw.back()>1||mh.back()>1){
    int pw=mw.back(),ph=mh.back();
    int nw=std::max(1,pw/2),nh=std::max(1,ph/2);
    const std::vector<uint32_t>& src=mips.back();
    std::vector<uint32_t> dst(nw*nh);
    for(int y=0;y<nh;y++)for(int x=0;x<nw;x++){
      float c[4]={0,0,0,0};
      int n=0;
      for(int dy=0;dy<2;dy++)for(int dx=0;dx<2;dx++){
        int sx=std::min(pw-1,x*2+dx),sy=std::min(ph-1,y*2+dy);
        uint32_t p=src[sy*pw+sx];
        for(int k=0;k<3;k++)c[k]+=lut[(p>>(8*k))&255];
        c[3]+=(p>>24)/255.f;n++;
      }
      uint32_t out=0;
      for(int k=0;k<4;k++){
        float v=c[k]/n;
        if(k<3&&srgb)v=v<=.0031308f?v*12.92f:1.055f*std::pow(v,1/2.4f)-.055f;
        int q=(int)std::lround(std::clamp(v,0.f,1.f)*255);
        out|=(uint32_t)q<<(8*k);
      }
      dst[y*nw+x]=out;
    }
    mips.push_back(std::move(dst));
    mw.push_back(nw);mh.push_back(nh);
  }
}

float Walkway::heightAt(float x,float z) const {
  if(axis<0)return y0;
  float t=axis==0?(x-x0)/(x1-x0):(z-z0)/(z1-z0);
  return y0+(y1-y0)*std::clamp(t,0.f,1.f);
}

namespace {
struct Reader {
  const uint8_t* p;const uint8_t* end;bool bad=false;
  bool need(size_t n){if((size_t)(end-p)<n){bad=true;return false;}return true;}
  uint32_t u32(){if(!need(4))return 0;uint32_t v;memcpy(&v,p,4);p+=4;return v;}
  int32_t i32(){return (int32_t)u32();}
  float f32(){if(!need(4))return 0;float v;memcpy(&v,p,4);p+=4;return v;}
  std::string str(){uint32_t n=u32();if(!need(n))return "";std::string s((const char*)p,n);p+=n;p+=(4-n%4)%4;return s;}
  template<class T> void arr(std::vector<T>& v,size_t n){if(!need(n*sizeof(T)))return;v.resize(n);memcpy(v.data(),p,n*sizeof(T));p+=n*sizeof(T);}
};

std::string jsonString(const std::string& js,const char* key) {
  std::string k=std::string("\"")+key+"\":\"";
  size_t a=js.find(k);
  if(a==std::string::npos)return "";
  a+=k.size();
  size_t b=js.find('"',a);
  return js.substr(a,b-a);
}
bool jsonTrue(const std::string& js,const char* key) {
  return js.find(std::string("\"")+key+"\":true")!=std::string::npos;
}
}

bool parseScene(const uint8_t* data,size_t size,Scene& s,void (*onEras)(Scene&,void*),void* user) {
  Reader r{data,data+size};
  if(size<8||memcmp(data,"TKPS",4)){s.error="not a TKPS scene";return false;}
  r.p+=4;
  uint32_t ver=r.u32(),nEra=r.u32(),nTex=r.u32(),nMat=r.u32(),nMesh=r.u32();
  if(ver!=2){s.error="TKPS version";return false;}
  std::vector<std::string> eraNames;
  for(uint32_t i=0;i<nEra;i++)eraNames.push_back(r.str());
  beginScene(s,eraNames);
  if(onEras)onEras(s,user);
  for(uint32_t i=0;i<nTex&&!r.bad;i++){
    uint32_t w=r.u32(),h=r.u32(),f=r.u32();
    std::string name=r.str();
    std::vector<uint32_t> px;
    r.arr(px,(size_t)w*h);
    if(!r.bad)addTexture(s,w,h,f,name,px.data());
  }
  for(uint32_t i=0;i<nMat&&!r.bad;i++){
    float f[10];int maps[3];
    for(int k=0;k<6;k++)f[k]=r.f32();
    for(int k=0;k<3;k++)maps[k]=r.i32();
    for(int k=6;k<10;k++)f[k]=r.f32();
    uint32_t flags=r.u32();
    std::string info=r.str();
    addMaterial(s,f,maps,flags,info);
  }
  for(uint32_t i=0;i<nMesh&&!r.bad;i++){
    uint32_t era=r.u32(),mat=r.u32(),nv=r.u32(),ni=r.u32(),flags=r.u32();
    std::vector<float> pos,nrm,uv,col,gain;
    std::vector<uint32_t> idx;
    r.arr(pos,(size_t)nv*3);r.arr(nrm,(size_t)nv*3);
    if(flags&1)r.arr(uv,(size_t)nv*2);
    if(flags&2)r.arr(col,(size_t)nv*3);
    if(flags&4)r.arr(gain,nv);
    r.arr(idx,ni);
    if(r.bad)break;
    addMesh(s,era,mat,nv,ni,pos.data(),nrm.data(),uv.empty()?nullptr:uv.data(),col.empty()?nullptr:col.data(),
            gain.empty()?nullptr:gain.data(),idx.data());
  }
  uint32_t nObs=r.u32();
  for(uint32_t i=0;i<nObs&&!r.bad;i++){
    Obstacle o;o.x=r.f32();o.z=r.f32();o.w=r.f32();o.d=r.f32();o.y0=r.f32();o.y1=r.f32();
    s.obstacles.push_back(o);
  }
  uint32_t nWalk=r.u32();
  for(uint32_t i=0;i<nWalk&&!r.bad;i++){
    Walkway w;w.x0=r.f32();w.z0=r.f32();w.x1=r.f32();w.z1=r.f32();w.y0=r.f32();w.y1=r.f32();w.axis=(int)r.f32();
    s.walkways.push_back(w);
  }
  for(int k=0;k<4;k++)s.spawn[k]=r.f32();
  for(int k=0;k<4;k++)s.view[k]=r.f32();
  if(r.bad){s.error="truncated scene";return false;}
  return true;
}

void beginScene(Scene& s,const std::vector<std::string>& eraNames) {
  s=Scene();
  for(auto& n:eraNames){
    Era e;e.name=n;
    if(n=="train")s.trainEra=(int)s.eras.size();
    setupEra(e);
    s.eras.push_back(e);
  }
}

int addTexture(Scene& s,int w,int h,uint32_t f,const std::string& name,const uint32_t* rgba) {
  Texture t;
  t.w=w;t.h=h;
  t.repeatS=f&1;t.repeatT=f&2;t.srgb=(f&4)!=0;t.flipY=(f&8)!=0;
  t.name=name;
  t.mips.emplace_back(rgba,rgba+(size_t)w*h);
  t.buildMips();
  s.textures.push_back(std::move(t));
  return (int)s.textures.size()-1;
}

int addMaterial(Scene& s,const float f[10],const int maps[3],uint32_t flags,const std::string& info) {
  Material m;
  m.color={f[0],f[1],f[2]};
  m.emissive={f[3],f[4],f[5]};
  m.map=maps[0];m.emap=maps[1];m.amap=maps[2];
  m.rough=f[6];m.metal=f[7];m.opacity=f[8];m.alphaTest=f[9];
  m.flags=flags;
  m.info=info;
  m.finish=jsonString(info,"finish");
  m.organic=jsonTrue(info,"organic");
  m.thin=m.organic&&m.finish=="grass";
  m.indoor=jsonTrue(info,"indoor");
  m.canopy=jsonTrue(info,"canopy");
  m.cleared=jsonTrue(info,"cleared");
  m.snowpile=jsonTrue(info,"snowpile");
  m.swept=jsonTrue(info,"swept");
  s.materials.push_back(m);
  return (int)s.materials.size()-1;
}

// ---- sky (an equirectangular panorama turned so its sun sits at e.sun)
bool loadSky(const uint8_t* data,size_t size,Sky& sky) {
  if(size<12||memcmp(data,"TKSK",4))return false;
  uint32_t w,h;memcpy(&w,data+4,4);memcpy(&h,data+8,4);
  if(size!=12+(size_t)w*h*4)return false;
  sky.w=w;sky.h=h;sky.rgb.resize((size_t)w*h*3);
  float best=0;size_t at=0;
  for(size_t i=0;i<(size_t)w*h;i++){
    const uint8_t* q=data+12+i*4;
    float sc=q[3]?std::ldexp(1.f,(int)q[3]-128-8):0;
    for(int k=0;k<3;k++)sky.rgb[i*3+k]=(q[k]+.5f)*sc;
    float m=sky.rgb[i*3]+sky.rgb[i*3+1]+sky.rgb[i*3+2];
    if(i<(size_t)w*h/2&&m>best){best=m;at=i;}
  }
  // A clear sun (far brighter than the sky) fixes where the panorama's sun is.
  if(best>300){
    sky.uSun=((at%w)+.5f)/w;
    sky.elevSun=(.5f-((at/w)+.5f)/h)*3.14159265f;
  }
  return true;
}

bool loadClouds(Sky& sky,const uint8_t* rgba,int w,int h,float e0,float e1,float scale,
                const uint8_t* clear,size_t clearSize) {
  if(clearSize<12||memcmp(clear,"TKCS",4))return false;
  uint32_t qw,qh;memcpy(&qw,clear+4,4);memcpy(&qh,clear+8,4);
  if(clearSize!=12+(size_t)qw*qh*12)return false;
  sky.clear.resize((size_t)qw*qh*3);memcpy(sky.clear.data(),clear+12,sky.clear.size()*4);
  sky.qw=qw;sky.qh=qh;
  sky.layer.assign(rgba,rgba+(size_t)w*h*4);
  sky.cw=w;sky.ch=h;sky.ce0=e0;sky.ce1=e1;sky.cS=scale;
  return true;
}
float Sky::uOf(Vec3 ray,Vec3 sun) const {
  float u=uSun+(std::atan2(ray.z,ray.x)-std::atan2(sun.z,sun.x))*.15915494f;
  return u-std::floor(u);
}
Vec3 Sky::clearAt(Vec3 ray,Vec3 sun) const {
  float e=std::asin(std::clamp(ray.y,0.f,1.f));
  float fx=uOf(ray,sun)*qw-.5f,fy=(1-e*.63661977f)*qh-.5f;
  int x0=(int)std::floor(fx),y0=std::clamp((int)std::floor(fy),0,qh-2);
  float ax=fx-x0,ay=std::clamp(fy-y0,0.f,1.f);
  Vec3 c;
  for(int k=0;k<4;k++){
    int dx=k&1,dy=k>>1,x=((x0+dx)%qw+qw)%qw;
    const float* p=&clear[((size_t)(y0+dy)*qw+x)*3];
    c=c+Vec3(p[0],p[1],p[2])*((dx?ax:1-ax)*(dy?ay:1-ay));
  }
  return c;
}
float Sky::cloudAt(Vec3 ray,Vec3 sun,Vec3& light) const {
  light={0,0,0};
  float e=std::asin(std::clamp(ray.y,-1.f,1.f));
  if(e<ce0||e>ce1)return 0;
  float fx=uOf(ray,sun)*cw-.5f,fy=(ce1-e)/(ce1-ce0)*ch-.5f;
  int x0=(int)std::floor(fx),y0=std::clamp((int)std::floor(fy),0,ch-2);
  float ax=fx-x0,ay=std::clamp(fy-y0,0.f,1.f);
  // decode table for the 1/2.2 colour (light already weighted by the opacity)
  static const struct D{float t[256];D(){for(int i=0;i<256;i++)t[i]=std::pow(i/255.f,2.2f);}} dec;
  float A=0;Vec3 L;
  for(int k=0;k<4;k++){
    int dx=k&1,dy=k>>1,x=((x0+dx)%cw+cw)%cw;
    const uint8_t* p=&layer[((size_t)(y0+dy)*cw+x)*4];
    float wt=(dx?ax:1-ax)*(dy?ay:1-ay);
    A+=p[3]*(1/255.f)*wt;L=L+Vec3(dec.t[p[0]],dec.t[p[1]],dec.t[p[2]])*wt;
  }
  light=L*cS;
  return A;
}

static float smoothstep(float a,float b,float x) {
  float t=std::clamp((x-a)/(b-a),0.f,1.f);
  return t*t*(3-2*t);
}
static Vec3 mixv(Vec3 a,Vec3 b,float t){return a+(b-a)*t;}

Vec3 Sky::at(Vec3 ray,Vec3 sun,bool tilt) const {
  if(!w)return {.5f,.5f,.5f};
  float elev=std::asin(std::clamp(ray.y,-1.f,1.f));
  float azi=std::atan2(ray.z,ray.x)-std::atan2(sun.z,sun.x);
  // Tilt the panorama so its sun sits at our sun's height; the zenith stays.
  if(tilt&&elevSun>-1){
    float sh=std::asin(std::clamp(sun.y,-1.f,1.f));
    elev-=(sh-elevSun)*(1-smoothstep(sh,1.55f,elev));
  }
  float u=uSun+azi*.15915494f,v=.5f+elev*.31830989f;
  u-=std::floor(u);
  v=std::clamp(v,0.f,1.f);
  // v=1 is the zenith; row 0 is the top of the panorama.
  float fx=u*w-.5f,fy=(1-v)*h-.5f;
  int x0=(int)std::floor(fx),y0=(int)std::floor(fy);
  float ax=fx-x0,ay=fy-y0;
  Vec3 c;
  for(int k=0;k<4;k++){
    int dx=k&1,dy=k>>1;
    int x=((x0+dx)%w+w)%w,y=std::clamp(y0+dy,0,h-1);
    float wt=(dx?ax:1-ax)*(dy?ay:1-ay);
    const float* p=&rgb[((size_t)y*w+x)*3];
    c=c+Vec3(p[0],p[1],p[2])*wt;
  }
  return c;
}

// ---- baked indirect light
bool loadGI(const uint8_t* data,size_t size,GIGrid& g) {
  if(size<40||memcmp(data,"HGI1",4))return false;
  uint32_t n[3];memcpy(n,data+4,12);
  float f[6];memcpy(f,data+16,24);
  size_t count=(size_t)n[0]*n[1]*n[2]*18;
  if(size!=40+count*4)return false;
  g.nu=n[0];g.nv=n[1];g.ny=n[2];g.u0=f[0];g.v0=f[1];g.y0=f[2];g.pu=f[3];g.pv=f[4];g.py=f[5];
  g.d.resize(count);memcpy(g.d.data(),data+40,count*4);
  g.ok=true;
  return true;
}

Vec3 GIGrid::sample(Vec3 p,Vec3 n,float dx,float dz,float& inside) const {
  inside=0;
  if(!ok)return {};
  // Sample clear of the probes inside solids (cells are 1-1.25 m).
  Vec3 q=p+n*.7f;
  float u=q.x*dx+q.z*dz,v=q.x*dz-q.z*dx;
  float fu=(u-u0)/pu,fv=(v-v0)/pv,fy=(q.y-y0)/py;
  float edge=std::min({fu,fv,fy,nu-1-fu,nv-1-fv,ny-1-fy});
  if(edge<=0)return {};
  inside=std::min(1.f,edge/2);inside=inside*inside*(3-2*inside);
  int iu=std::min(nu-2,(int)fu),iv=std::min(nv-2,(int)fv),iy=std::min(ny-2,(int)fy);
  float au=fu-iu,av=fv-iv,ay=fy-iy;
  float nlv=n.x*dz-n.z*dx,nly=n.y,nlu=n.x*dx+n.z*dz;
  int faces[3]={nlv>=0?0:1,nly>=0?2:3,nlu>=0?4:5};
  float w[3]={nlv*nlv,nly*nly,nlu*nlu};
  Vec3 r;
  for(int c=0;c<8;c++){
    int du=c&1,dv=(c>>1)&1,dy=(c>>2)&1;
    float wt=(du?au:1-au)*(dv?av:1-av)*(dy?ay:1-ay);
    const float* k=&d[(((size_t)(iy+dy)*nv+(iv+dv))*nu+(iu+du))*18];
    for(int a=0;a<3;a++){const float* f=k+faces[a]*3;r=r+Vec3(f[0],f[1],f[2])*(wt*w[a]);}
  }
  return r;
}

// ---- eras: a summer afternoon, an evening, a snowy winter day.
// The station's tracks run north (-z) to south (+z); east is +x.
static void setupEra(Era& e) {
  if(e.name=="dusk"){
    // The sun just above the western ridge: long gold light, orange haze.
    e.sun=normalize({-.93f,.1f,.35f});e.sunPower={12.5f,5.6f,1.9f};
    e.fog={.5f,.36f,.31f};e.fogDensity=.0005f;e.exposure=1.08f;e.grade=0;e.skyGain=.72f;
    e.groundAlbedo=.2f;e.indoor={.5f,.43f,.33f};e.lampsOn=true;
    e.glow={1.25f,.56f,.2f};e.hazeDist=900;e.bloom=.16f;e.sat=1.18f;e.contrast=1.08f;
    e.shadowTint={.86f,.92f,1.12f};e.lightTint={1.1f,.98f,.86f};
  }else if(e.name=="snow"){
    // Winter, overcast after a snowfall: soft light from a white sky, a faint sun, the far
    // ridges grey in the snow haze, a cold blue-grey grade.
    e.sun=normalize({-.748f,.407f,.524f});e.sunPower={1.4f,1.4f,1.45f};
    e.fog={.72f,.75f,.8f};e.fogDensity=.00045f;e.exposure=.86f;e.grade=0;e.skyGain=1.5f;   // the dark wooded ridges grey in the snow haze
    e.groundAlbedo=.7f;e.indoor={.42f,.4f,.36f};e.lampsOn=true;
    e.glow={.06f,.065f,.075f};e.hazeDist=2500;e.bloom=.06f;e.sat=.85f;e.contrast=1.0f;
    e.shadowTint={.95f,.98f,1.05f};e.lightTint={.98f,1.f,1.03f};
    e.skyView=2.6f;e.skySat=1.f;e.skyPolar=0;
    e.agx=true;e.autoExposure=true;e.aeBias=.55f;e.snow=1;e.snowfall=1;
  }else if(e.name=="snowclear"){
    // Winter, the morning after: a blue sky with a few clouds, the low sun on fresh snow.
    e.sun=normalize({-.748f,.407f,.524f});e.sunPower={9.8f,9.0f,7.8f};
    e.fog={.62f,.7f,.84f};e.fogDensity=.0002f;e.exposure=.95f;e.grade=0;e.skyGain=1.38f;
    e.groundAlbedo=.7f;e.indoor={.3f,.29f,.26f};e.lampsOn=false;
    e.glow={.12f,.12f,.12f};e.hazeDist=6000;e.bloom=.08f;e.sat=.94f;e.contrast=1.f;
    e.shadowTint={.93f,.98f,1.08f};e.lightTint={1.02f,1.f,.98f};
    e.skyView=1.45f;e.skySat=1.6f;e.skyPolar=.5f;
    e.agx=true;e.autoExposure=true;e.aeBias=.3f;e.snow=1;
  }else{
    // Summer afternoon: the sun low in the south-west, behind the view
    // down the line, so the town and the slopes catch it from the side.
    // Late spring, late afternoon: the sun 30 deg up in the south-west
    // (bearing 235), raking across the yard from behind the camera's right,
    // so walls, roofs and the slopes are modelled by light and shade (the
    // same direction the WebGL viewer turns its sky to; bake/gi.mjs too).
    e.sun=normalize({-.748f,.407f,.524f});e.sunPower={10.8f,8.9f,6.6f};
    // Matched to the WebGL viewer (ACES, sky light from the same panorama).
    e.fog={.6f,.67f,.78f};e.fogDensity=.0002f;e.exposure=.95f;e.grade=0;e.skyGain=1.38f;
    // The backdrop as bright as the light it gives (skyGain), and bluer: in
    // the photo the sky is a clear pale blue, brighter than the white walls.
    e.skyView=1.45f;e.skySat=1.6f;e.skyPolar=.5f;e.cloudContrast=0;
    e.groundAlbedo=.24f;e.indoor={.3f,.29f,.26f};e.lampsOn=false;
    e.glow={.16f,.15f,.13f};e.hazeDist=6000;e.bloom=.08f;e.sat=.94f;e.contrast=.98f;
    e.agx=true;e.autoExposure=true;e.aeBias=.35f;
    e.shadowTint={.97f,.99f,1.03f};e.lightTint={1.02f,1.0f,.98f};
  }
}

static uint16_t fix(float v){return (uint16_t)std::clamp((int)std::lround(v*2048),0,65535);}

static void cut(Scene& s,int era,bool train,int material,const std::vector<Vtx>& lit,const std::vector<float>& pend,
                size_t ni,const uint32_t* idx) {
  const float CELL=6;
  size_t nv=lit.size();
  std::map<std::pair<int,int>,int> cells;
  std::vector<std::unordered_map<uint32_t,uint32_t>> remap;
  size_t first=s.clusters.size();
  for(size_t t=0;t+2<ni;t+=3){
    uint32_t a=idx[t],b=idx[t+1],c=idx[t+2];
    if(a>=nv||b>=nv||c>=nv)continue;
    float cx=(lit[a].x+lit[b].x+lit[c].x)/3,cz=(lit[a].z+lit[b].z+lit[c].z)/3;
    // Small cells near the station, coarse ones for the town and the mountains.
    float d=std::sqrt(cx*cx+cz*cz);
    float cell=train?21.f:d<130?CELL:d<600?36.f:400.f;
    int lvl=train?0:d<130?0:d<600?1:2;
    std::pair<int,int> key{(int)std::floor(cx/cell)*4+lvl,(int)std::floor(cz/cell)};
    auto it=cells.find(key);
    int ci;
    if(it==cells.end()){
      ci=(int)s.clusters.size();
      cells[key]=ci;
      Cluster cl;cl.material=material;cl.era=era;cl.train=train;
      cl.bmin={1e9f,1e9f,1e9f};cl.bmax={-1e9f,-1e9f,-1e9f};
      s.clusters.push_back(std::move(cl));
      remap.emplace_back();
    }else ci=it->second;
    Cluster& cl=s.clusters[ci];
    auto& rm=remap[ci-first];
    for(uint32_t vi:{a,b,c}){
      auto f=rm.find(vi);
      uint32_t nIdx;
      if(f==rm.end()){
        nIdx=(uint32_t)cl.v.size();
        rm[vi]=nIdx;
        cl.v.push_back(lit[vi]);
        cl.pend.insert(cl.pend.end(),&pend[vi*6],&pend[vi*6+6]);
        const Vtx& q=lit[vi];
        cl.bmin={std::min(cl.bmin.x,q.x),std::min(cl.bmin.y,q.y),std::min(cl.bmin.z,q.z)};
        cl.bmax={std::max(cl.bmax.x,q.x),std::max(cl.bmax.y,q.y),std::max(cl.bmax.z,q.z)};
      }else nIdx=f->second;
      cl.idx.push_back(nIdx);
    }
  }
  for(size_t c=first;c<s.clusters.size();c++){
    Cluster& cl=s.clusters[c];
    cl.v.shrink_to_fit();cl.idx.shrink_to_fit();
    s.eras[cl.era].clusters.push_back((int)c);
    s.triangles+=cl.idx.size()/3;
    s.vertices+=cl.v.size();
  }
}

void addMesh(Scene& s,int era,int material,size_t nv,size_t ni,const float* pos,const float* nrm,
             const float* uv,const float* col,const float* gain,const uint32_t* idx) {
  if(era<0||era>=(int)s.eras.size()||material<0||material>=(int)s.materials.size())return;
  const Material& mat=s.materials[material];
  std::vector<Vtx> lit(nv);
  std::vector<float> pend(nv*6);
  for(size_t i=0;i<nv;i++){
    Vtx& v=lit[i];
    Vec3 n=normalize({nrm[i*3],nrm[i*3+1],nrm[i*3+2]});
    if(mat.flags&M_BACK)n=n*-1;
    v.x=pos[i*3];v.y=pos[i*3+1];v.z=pos[i*3+2];
    v.u=uv?uv[i*2]:0;
    v.v=uv?uv[i*2+1]:0;
    v.em=fix(gain?gain[i]:1);
    v.nrm=octEncode(n);
    Vec3 albedo=mat.color;
    if(col)albedo=albedo*Vec3(col[i*3],col[i*3+1],col[i*3+2]);
    float* p=&pend[i*6];
    p[0]=albedo.x;p[1]=albedo.y;p[2]=albedo.z;p[3]=n.x;p[4]=n.y;p[5]=n.z;
  }
  if(era==s.trainEra){
    // The train runs in every era: one lit copy each.
    for(int e=0;e<(int)s.eras.size();e++)if(e!=s.trainEra)cut(s,e,true,material,lit,pend,ni,idx);
  }else cut(s,era,false,material,lit,pend,ni,idx);
}

// ---- depth maps (sun shadow and sky visibility)

void renderDepth(const Scene& s,int ei,Vec3 dir,Vec3 lo,Vec3 hi,int w,int h,Shadow& sh,bool withCutouts) {
  const Era& e=s.eras[ei];
  Vec3 fwd=normalize(dir)*-1;       // looking from the light toward the scene
  Vec3 up=std::fabs(fwd.y)>.99f?Vec3(0,0,1):Vec3(0,1,0);
  Vec3 rx=normalize(cross(fwd,up));
  Vec3 ry=cross(rx,fwd);
  // Fit the box in light space.
  float l=1e30f,r=-1e30f,b=1e30f,t=-1e30f;
  for(int k=0;k<8;k++){
    Vec3 p{k&1?hi.x:lo.x,k&2?hi.y:lo.y,k&4?hi.z:lo.z};
    float px=dot(p,rx),py=dot(p,ry);
    l=std::min(l,px);r=std::max(r,px);b=std::min(b,py);t=std::max(t,py);
  }
  sh.w=w;sh.h=h;
  sh.depth.assign((size_t)w*h,1e9f);
  float sx=w/(r-l),sy=h/(t-b);
  sh.m[0]=rx.x*sx;sh.m[1]=rx.y*sx;sh.m[2]=rx.z*sx;sh.m[3]=-l*sx;
  sh.m[4]=-ry.x*sy;sh.m[5]=-ry.y*sy;sh.m[6]=-ry.z*sy;sh.m[7]=t*sy;
  sh.m[8]=fwd.x;sh.m[9]=fwd.y;sh.m[10]=fwd.z;sh.m[11]=0;
  std::vector<float> P;
  for(int ci:e.clusters){
    const Cluster& cl=s.clusters[ci];
    if(cl.train)continue;
    const Material& m=s.materials[cl.material];
    if(m.blend())continue;
    if(m.cutout()&&!withCutouts)continue;
    if(m.thin)continue;
    size_t nv=cl.v.size();
    P.resize(nv*3);
    for(size_t i=0;i<nv;i++){
      const Vtx& v=cl.v[i];
      P[i*3]=sh.m[0]*v.x+sh.m[1]*v.y+sh.m[2]*v.z+sh.m[3];
      P[i*3+1]=sh.m[4]*v.x+sh.m[5]*v.y+sh.m[6]*v.z+sh.m[7];
      P[i*3+2]=sh.m[8]*v.x+sh.m[9]*v.y+sh.m[10]*v.z+sh.m[11];
    }
    for(size_t t2=0;t2+2<cl.idx.size();t2+=3){
      const float* p[3]={&P[cl.idx[t2]*3],&P[cl.idx[t2+1]*3],&P[cl.idx[t2+2]*3]};
      float area=(p[1][0]-p[0][0])*(p[2][1]-p[0][1])-(p[2][0]-p[0][0])*(p[1][1]-p[0][1]);
      if(std::fabs(area)<1e-9f)continue;
      float ia=1/area;
      float zdx=((p[1][2]-p[0][2])*(p[2][1]-p[0][1])-(p[2][2]-p[0][2])*(p[1][1]-p[0][1]))*ia;
      float zdy=((p[2][2]-p[0][2])*(p[1][0]-p[0][0])-(p[1][2]-p[0][2])*(p[2][0]-p[0][0]))*ia;
      const float* sp[3]={p[0],p[1],p[2]};
      if(sp[0][1]>sp[1][1])std::swap(sp[0],sp[1]);
      if(sp[1][1]>sp[2][1])std::swap(sp[1],sp[2]);
      if(sp[0][1]>sp[1][1])std::swap(sp[0],sp[1]);
      int y0=std::max(0,(int)std::ceil(sp[0][1]-.5f)),y1=std::min(h,(int)std::ceil(sp[2][1]-.5f));
      for(int y=y0;y<y1;y++){
        float py=y+.5f;
        auto xAt=[&](const float* a,const float* bb){return a[0]+(bb[0]-a[0])*((py-a[1])/(bb[1]-a[1]));};
        float xa=xAt(sp[0],sp[2]);
        float xb=py<sp[1][1]?xAt(sp[0],sp[1]):xAt(sp[1],sp[2]);
        if(xa>xb)std::swap(xa,xb);
        int x0=std::max(0,(int)std::ceil(xa-.5f)),x1=std::min(w,(int)std::ceil(xb-.5f));
        // Thin slivers still cast: widen sub-texel spans to one texel.
        if(x0>=x1){x0=std::max(0,std::min(w-1,(int)std::floor(xa)));x1=x0+1;}
        float dy=py-p[0][1];
        float* row=&sh.depth[(size_t)y*w];
        for(int x=x0;x<x1;x++){
          float z=p[0][2]+zdx*(x+.5f-p[0][0])+zdy*dy;
          if(z<row[x])row[x]=z;
        }
      }
    }
  }
}

static float depthAt(const Shadow& s,Vec3 p,float bias) {
  float x=s.m[0]*p.x+s.m[1]*p.y+s.m[2]*p.z+s.m[3];
  float y=s.m[4]*p.x+s.m[5]*p.y+s.m[6]*p.z+s.m[7];
  float z=s.m[8]*p.x+s.m[9]*p.y+s.m[10]*p.z+s.m[11];
  int xi=(int)x,yi=(int)y;
  if(x<0||y<0||xi>=s.w||yi>=s.h)return 1;
  return z-bias<=s.depth[(size_t)yi*s.w+xi]?1.f:0.f;
}

void finishScene(Scene& s) {
  auto t0=std::chrono::steady_clock::now();
  auto lap=[&](const char* what){
    fprintf(stderr,"%s %.0f ms\n",what,std::chrono::duration<double,std::milli>(std::chrono::steady_clock::now()-t0).count());
  };
  for(auto& e:s.eras)
    std::stable_sort(e.clusters.begin(),e.clusters.end(),[&](int a,int b){
      return s.materials[s.clusters[a].material].blend()<s.materials[s.clusters[b].material].blend();
    });
  // The walkable area, grown: shadows and sky visibility are measured here.
  Vec3 lo{1e9f,-2,1e9f},hi{-1e9f,14,-1e9f};
  // Walkways are in the track frame (x across, z along view[0..1]).
  for(const Walkway& w:s.walkways)for(int c=0;c<4;c++){
    float lx=c&1?w.x1:w.x0,lz=c&2?w.z1:w.z0;
    float x=lz*s.view[0]+lx*s.view[1],z=lz*s.view[1]-lx*s.view[0];
    lo.x=std::min(lo.x,x);hi.x=std::max(hi.x,x);lo.z=std::min(lo.z,z);hi.z=std::max(hi.z,z);
  }
  // No walkways (a free camera): the station and the streets around it.
  if(s.walkways.empty()){lo={-170,-4,-170};hi={170,24,170};}
  Vec3 sunLo=lo+Vec3(-28,0,-28),sunHi=hi+Vec3(28,4,28);
  Vec3 aoLo=lo+Vec3(-45,0,-45),aoHi=hi+Vec3(45,10,45);
  int base=-1;
  for(int i=0;i<(int)s.eras.size();i++)if(i!=s.trainEra){base=i;break;}
  if(base<0)return;

  // Sun shadows, one map per era.
  std::vector<int> lit;
  for(int i=0;i<(int)s.eras.size();i++)if(i!=s.trainEra)lit.push_back(i);
  parallelFor((int)lit.size(),[&](int k){
    Era& e=s.eras[lit[k]];
    int res=s.walkways.empty()?3072:4096;   // ~6 cm texels: poles and railings cast shadows
    renderDepth(s,lit[k],e.sun,sunLo,sunHi,res,res,e.shadow,true);
  });
  lap("sun shadows");

  // Sky visibility: K directions spread evenly over the upper hemisphere.
  const int K=48;
  std::vector<Vec3> dirs(K);
  for(int k=0;k<K;k++){
    float y=1-(k+.5f)/K*.94f;              // down to about 3.4 degrees
    float r=std::sqrt(1-y*y),a=k*2.39996323f;
    dirs[k]={r*std::cos(a),y,r*std::sin(a)};
  }
  std::vector<std::vector<uint64_t>> vis(s.clusters.size());
  for(size_t c=0;c<s.clusters.size();c++)vis[c].assign(s.clusters[c].v.size(),0);
  const int BATCH=8,RES=512;
  std::vector<Shadow> maps(BATCH);
  for(int k0=0;k0<K;k0+=BATCH){
    int nb=std::min(BATCH,K-k0);
    parallelFor(nb,[&](int j){renderDepth(s,base,dirs[k0+j],aoLo,aoHi,RES,RES,maps[j],false);});
    parallelFor((int)s.clusters.size(),[&](int c){
      const Cluster& cl=s.clusters[c];
      for(size_t i=0;i<cl.v.size();i++){
        const float* p=&cl.pend[i*6];
        Vec3 n{p[3],p[4],p[5]};
        Vec3 q=Vec3(cl.v[i].x,cl.v[i].y,cl.v[i].z)+n*.22f;
        if(q.x<aoLo.x||q.x>aoHi.x||q.z<aoLo.z||q.z>aoHi.z){vis[c][i]|=((1ull<<nb)-1)<<k0;continue;}
        for(int j=0;j<nb;j++){
          // The map's texel is about 0.4 m: lift the lookup by a texel toward the sky.
          if(depthAt(maps[j],q+dirs[k0+j]*.45f,.3f)>0)vis[c][i]|=1ull<<(k0+j);
        }
      }
    });
  }
  maps.clear();
  lap("sky visibility");

  // Light each era's vertices.
  for(int ei:lit){
    Era& e=s.eras[ei];
    // Sky radiance per direction: the panorama averaged over the direction's
    // patch, with the sun disc clipped off (it arrives as direct light).
    std::vector<Vec3> L(K);
    std::vector<float> lum(K);
    for(int k=0;k<K;k++){
      Vec3 d=dirs[k];
      Vec3 t1=normalize(cross(d,std::fabs(d.y)>.9f?Vec3(1,0,0):Vec3(0,1,0))),t2=cross(d,t1);
      Vec3 acc;
      for(int j=0;j<24;j++){
        float rr=.28f*std::sqrt((j+.5f)/24),a=j*2.39996323f;
        Vec3 ray=normalize(d+t1*(rr*std::cos(a))+t2*(rr*std::sin(a)));
        if(ray.y<0)ray.y=0;
        Vec3 v=e.sky.at(normalize(ray),e.sun);
        float m=std::max(v.x,std::max(v.y,v.z));
        if(m>6)v=v*(6/m);
        acc=acc+v;
      }
      L[k]=acc*(e.skyGain/24.f);
      lum[k]=L[k].x*.2126f+L[k].y*.7152f+L[k].z*.0722f;
    }
    std::vector<float> sorted=lum;
    std::sort(sorted.begin(),sorted.end());
    float cap=sorted[K/2]*3.2f;
    Vec3 skyUp;
    for(int k=0;k<K;k++){
      if(lum[k]>cap)L[k]=L[k]*(cap/lum[k]);
      skyUp=skyUp+L[k]*(dirs[k].y*2.f/K);
    }
    Vec3 ground=(e.sunPower*(std::max(0.f,e.sun.y)/3.14159265f*.8f)+skyUp)*e.groundAlbedo;
    e.skyUp=skyUp;
    Vec3 occluded=ground*.75f+skyUp*.04f;
    fprintf(stderr,"era %s: sky %.3f %.3f %.3f ground %.3f %.3f %.3f\n",e.name.c_str(),skyUp.x,skyUp.y,skyUp.z,ground.x,ground.y,ground.z);
    std::vector<int> list=e.clusters;
    const bool useGI=s.gi.ok&&e.name!="dusk";   // the GI file loaded is baked for this season
    parallelFor((int)list.size(),[&](int li){
      Cluster& cl=s.clusters[list[li]];
      const Material& mat=s.materials[cl.material];
      bool dbl=(mat.flags&M_DOUBLE)!=0;
      bool basic=(mat.flags&M_BASIC)!=0;
      bool lamp=jsonTrue(mat.info,"lamp");
      for(size_t i=0;i<cl.v.size();i++){
        Vtx& v=cl.v[i];
        const float* p=&cl.pend[i*6];
        Vec3 albedo{p[0],p[1],p[2]},n{p[3],p[4],p[5]};
        uint64_t bits=vis[list[li]][i];
        auto irr=[&](Vec3 nn){
          Vec3 r=ground*((1-nn.y)*.5f);
          for(int k=0;k<K;k++){
            float c=dot(nn,dirs[k]);
            if(c<=0)continue;
            r=r+((bits>>k)&1?L[k]:occluded)*(c*2.f/K);
          }
          // Inside the baked grid, the probes (sky, bounced sun, walls) take over.
          if(useGI){
            float in;
            Vec3 g=s.gi.sample({v.x,v.y,v.z},nn,s.view[0],s.view[1],in);
            if(in>0)r=r+(g-r)*in;
          }
          return r;
        };
        Vec3 amb,dir;
        if(basic)amb=albedo;
        else{
          Vec3 diffuse=albedo*(1-mat.metal);
          Vec3 f0=mixv({.04f,.04f,.04f},albedo,mat.metal);
          Vec3 rad=irr(n);
          if(dbl)rad=(rad+irr(n*-1))*.5f;
          if(mat.indoor)rad=rad+e.indoor;
          float gloss=1-mat.rough*.75f;
          amb=diffuse*rad+f0*rad*gloss;
          float ndl=dot(n,e.sun);
          if(dbl)ndl=std::fabs(ndl)*(ndl>0?1:.55f);
          ndl=std::max(0.f,ndl);
          dir=e.sunPower*diffuse*(ndl/3.14159265f);
        }
        v.amb[0]=fix(amb.x);v.amb[1]=fix(amb.y);v.amb[2]=fix(amb.z);
        v.dir[0]=fix(dir.x);v.dir[1]=fix(dir.y);v.dir[2]=fix(dir.z);
        if(lamp&&!e.lampsOn)v.em=0;
        // Shadow lookups are pushed off the surface along this normal. A
        // two-sided sheet is lit on whichever face looks at the sun.
        Vec3 sn=n;
        if(dbl&&dot(sn,e.sun)<0)sn=sn*-1;
        v.nrm=octEncode(sn);
      }
    });
  }
  for(auto& cl:s.clusters){cl.pend.clear();cl.pend.shrink_to_fit();}
  lap("vertices lit");
}

} // namespace tp
