// The WASM entry points: the page streams the scene in, then calls tp_frame
// once per animation frame with the input it collected. Walking follows
// tokyo-platform's walk.ts (speeds, damping, head bob, obstacle push-out),
// on walkways with heights: platforms, stairs and the footbridges.
#include "hida.h"
#include <algorithm>
#include <cmath>
#include <cstring>
#include <string>
#ifdef __EMSCRIPTEN__
#include <emscripten/emscripten.h>
#define API extern "C" EMSCRIPTEN_KEEPALIVE
#else
#define API extern "C"
#endif

using namespace tp;

namespace {

struct Walk {
  float px=0,pz=0,floor=0,feet=0;
  float vx=0,vz=0;
  float yaw=0,pitch=0,aim=0,tilt=0;
  float height=1.564f,roll=0,cycle=0,weight=0,crouch=0;
  int on=-1;   // walkway under the feet
  bool keys[16]={};
  bool crouchToggle=false;
};

struct App {
  Scene scene;
  Frame frame;
  Camera cam;
  Walk walk;
  int era=0;         // index into scene.eras
  int target=0;      // era being travelled to
  float fade=0;      // 0..1..0 white-out while crossing years
  bool crossing=false;
  double time=0,rail=16;   // start with the train standing at platform 1
  float scale=1;
  bool snowfall=false;   // falling snow in eras that have it (the page turns it off in speed mode)
  DrawStats stats;
  float info[16];
} *app=nullptr;

float damp(float x,float y,float lambda,float dt){return x+(y-x)*(1-std::exp(-lambda*dt));}

int eraIndex(const char* name){
  for(size_t i=0;i<app->scene.eras.size();i++)if(app->scene.eras[i].name==name)return (int)i;
  return 0;
}

// The walkway at (x,z) whose height continues from y; -1 if none. The one
// underfoot (`current`) is kept while it still fits; a flight of stairs or a
// slope is taken from a floor only at its foot, so paths can run past them.
int walkwayAt(float x,float z,float y,int current=-1){
  int best=-1;float bd=1e9f;
  const auto& ws=app->scene.walkways;
  for(int i=0;i<(int)ws.size();i++){
    const Walkway& w=ws[i];
    if(x<std::min(w.x0,w.x1)||x>std::max(w.x0,w.x1)||z<std::min(w.z0,w.z1)||z>std::max(w.z0,w.z1))continue;
    float d=std::fabs(w.heightAt(x,z)-y);
    if(d>=.5f)continue;
    // Precedence: the stairs underfoot > stairs at their foot > the floor underfoot.
    if(i==current)d-=w.axis>=0?2.f:1.f;
    else if(w.axis>=0&&d<.22f)d-=1.5f;
    if(d<bd){bd=d;best=i;}
  }
  return best;
}

// Walkways and obstacles are in the track frame (x = across, z = along the
// line, see world/frame.ts); the walker moves in world space.
inline void toLocal(float x,float z,float& lx,float& lz){
  const float dx=app->scene.view[0],dz=app->scene.view[1];
  lx=x*dz-z*dx;lz=x*dx+z*dz;
}
inline void toWorld(float lx,float lz,float& x,float& z){
  const float dx=app->scene.view[0],dz=app->scene.view[1];
  x=lz*dx+lx*dz;z=lz*dz-lx*dx;
}

// Move from (x,z) by (dx,dz): stay on the walkways, slide along their edges,
// and keep out of obstacles on level floors.
void move(Walk& w,float dx,float dz){
  const auto& ws=app->scene.walkways;
  if(ws.empty()){w.px+=dx;w.pz+=dz;return;}
  float px,pz,ldx,ldz;
  toLocal(w.px,w.pz,px,pz);
  ldx=dx*app->scene.view[1]-dz*app->scene.view[0];ldz=dx*app->scene.view[0]+dz*app->scene.view[1];
  auto tryAt=[&](float x,float z)->bool{
    int i=walkwayAt(x,z,w.floor,w.on);
    if(i<0)return false;
    float y=ws[i].heightAt(x,z);
    if(ws[i].axis<0){
      const float r=.25f;
      for(const Obstacle& o:app->scene.obstacles){
        if(y<o.y0-.05f||y>o.y1)continue;
        float ox=x-std::clamp(x,o.x-o.w,o.x+o.w);
        float oz=z-std::clamp(z,o.z-o.d,o.z+o.d);
        float d2=ox*ox+oz*oz;
        if(d2>=r*r)continue;
        if(d2==0)return false;
        float push=r/std::sqrt(d2)-1;
        x+=ox*push;z+=oz*push;
        int j=walkwayAt(x,z,w.floor,i);
        if(j<0)return false;
        i=j;y=ws[i].heightAt(x,z);
      }
    }
    px=x;pz=z;w.floor=y;w.on=i;
    return true;
  };
  if(!tryAt(px+ldx,pz+ldz)){
    if(!(std::fabs(ldx)>1e-6f&&tryAt(px+ldx,pz)))
      if(std::fabs(ldz)>1e-6f)tryAt(px,pz+ldz);
  }
  toWorld(px,pz,w.px,w.pz);
}

enum Key { K_W,K_A,K_S,K_D,K_SHIFT,K_C,K_LEFT,K_RIGHT,K_UP,K_DOWN,K_Q,K_E };

void step(float dt){
  Walk& w=app->walk;
  float t=(float)app->time;
  auto down=[&](int k){return w.keys[k]?1.f:0.f;};
  // Arrow keys turn like the mouse (walk.ts move()).
  float dx=857*dt*(down(K_RIGHT)-down(K_LEFT)),dy=631*dt*(down(K_DOWN)-down(K_UP));
  w.aim-=std::clamp(dx,-350.f,350.f)*.00192f;
  w.tilt=std::clamp(w.tilt-std::clamp(dy,-350.f,350.f)*.00192f,-1.42f,1.42f);
  float strafe=std::clamp(down(K_D)-down(K_A),-1.f,1.f);
  float forward=std::clamp(down(K_W)-down(K_S),-1.f,1.f);
  w.yaw=damp(w.yaw,w.aim,26,dt);
  w.pitch=damp(w.pitch,w.tilt,25,dt);
  w.crouch=damp(w.crouch,std::max(down(K_C),w.crouchToggle?1.f:0.f),10,dt);
  bool fast=w.keys[K_SHIFT];
  float pace=(fast?3.12f:1.69f)*(1-w.crouch*.58f);
  float mag=std::min(1.f,std::sqrt(strafe*strafe+forward*forward));
  float sn=std::sin(w.yaw),cs=std::cos(w.yaw);
  float tx=strafe*cs-forward*sn,tz=-forward*cs-strafe*sn;
  float tl=std::sqrt(tx*tx+tz*tz);
  if(tl>0){tx*=pace*mag/tl;tz*=pace*mag/tl;}
  float k=1-std::exp(-dt*(tl>0?10.f:14.f));
  w.vx+=(tx-w.vx)*k;w.vz+=(tz-w.vz)*k;
  float lx=w.px,lz=w.pz;
  move(w,w.vx*dt,w.vz*dt);
  // Free camera (no walkways): Q / E move down and up.
  if(app->scene.walkways.empty())w.floor+=(down(K_E)-down(K_Q))*pace*dt;
  // Feet follow the floor quickly but not instantly (stairs, kerbs).
  w.feet=damp(w.feet,w.floor,18,dt);
  float traveled=std::sqrt((w.px-lx)*(w.px-lx)+(w.pz-lz)*(w.pz-lz));
  float speed=traveled/std::max(.0001f,dt);
  float stride=.632f+.086f*speed;
  w.cycle+=traveled*3.14159265f/stride;
  w.weight=damp(w.weight,std::clamp(speed/1.67f,0.f,1.39f),12,dt);
  float shift=std::sin(w.cycle),bob=-std::cos(w.cycle*2);
  float sway=w.weight*.04f*shift+.002f*std::sin(t*1.4f);
  float breath=.0039f*std::sin(t*1.74f);
  float y=w.feet+1.563f-.603f*w.crouch+w.weight*(bob*.026f+std::sin(w.cycle*4)*.004f)+breath;
  w.height=damp(w.height,y,39,dt);
  w.roll=damp(w.roll,std::clamp((w.yaw-w.aim)*.087f,-.048f,.048f)-.013f*strafe-.014f*w.weight*shift,12,dt);
  Camera& c=app->cam;
  c.pitch=w.pitch+w.weight*(bob*.005f+.0037f*std::sin(w.cycle*4))+breath*.41f;
  c.yaw=w.yaw+.007f*shift*w.weight+.0014f*std::sin(t*1.22f);
  c.roll=w.roll+.0018f*std::cos(t*.84f);
  c.pos={w.px+cs*sway,w.height,w.pz-sn*sway};
}

} // namespace

// ---- loading

API void tp_begin(const char* names) {
  delete app;
  app=new App();
  std::vector<std::string> list;
  std::string s=names;
  size_t a=0;
  while(a<=s.size()){
    size_t b=s.find(',',a);
    if(b==std::string::npos)b=s.size();
    if(b>a)list.push_back(s.substr(a,b-a));
    a=b+1;
  }
  beginScene(app->scene,list);
}
API int tp_sky(int era,const uint8_t* data,int size,float uSun) {
  Sky& k=app->scene.eras[era].sky;
  if(!loadSky(data,size,k))return 0;
  k.uSun=uSun;
  return 1;
}
// The baked clouds for an era's backdrop (tools/clouds.cpp; web/main.ts unpacks the WebP).
API int tp_clouds(const char* era,const uint8_t* rgba,int w,int h,float e0,float e1,float S,const uint8_t* clear,int clearSize) {
  for(auto& e:app->scene.eras)if(e.name==era)return loadClouds(e.sky,rgba,w,h,e0,e1,S,clear,clearSize)?1:0;
  return 0;
}
API int tp_gi(const uint8_t* data,int size) { return app&&loadGI(data,size,app->scene.gi)?1:0; }
API int tp_era_count() { return app?(int)app->scene.eras.size():0; }
API int tp_texture(int w,int h,int flags,const char* name,const uint32_t* rgba) {
  return addTexture(app->scene,w,h,flags,name,rgba);
}
API int tp_material(const float* f,const int* maps,int flags,const char* info) {
  return addMaterial(app->scene,f,maps,flags,info);
}
API void tp_mesh(int era,int material,int nv,int ni,const float* pos,const float* nrm,const float* uv,
                 const float* col,const float* gain,const uint32_t* idx) {
  addMesh(app->scene,era,material,nv,ni,pos,nrm,uv,col,gain,idx);
}
API void tp_obstacle(float x,float z,float w,float d,float y0,float y1) {
  app->scene.obstacles.push_back({x,z,w,d,y0,y1});
}
API void tp_walkway(float x0,float z0,float x1,float z1,float y0,float y1,int axis) {
  app->scene.walkways.push_back({x0,z0,x1,z1,y0,y1,axis});
}
API void tp_layout(float sx,float sz,float syaw,float spitch,float dx,float dz,float eye,float fov) {
  Scene& s=app->scene;
  s.spawn[0]=sx;s.spawn[1]=sz;s.spawn[2]=syaw;s.spawn[3]=spitch;
  s.view[0]=dx;s.view[1]=dz;s.view[2]=eye;s.view[3]=fov;
}
void spawnWalker(){
  Walk& w=app->walk;
  const Scene& s=app->scene;
  w.px=s.spawn[0];w.pz=s.spawn[1];w.yaw=w.aim=s.spawn[2];w.pitch=w.tilt=s.spawn[3];
  // Start on the highest walkway under the spawn point (a footbridge deck).
  float best=-1e9f,lx,lz;
  toLocal(w.px,w.pz,lx,lz);
  for(int i=0;i<(int)s.walkways.size();i++){
    const Walkway& k=s.walkways[i];
    if(lx<std::min(k.x0,k.x1)||lx>std::max(k.x0,k.x1)||lz<std::min(k.z0,k.z1)||lz>std::max(k.z0,k.z1))continue;
    float y=k.heightAt(lx,lz);
    if(y>best){best=y;w.on=i;}
  }
  w.floor=w.feet=best>-1e8f?best:s.view[2]-1.563f;
  w.height=w.feet+1.563f;
}
API void tp_finish(const char* startEra) {
  finishScene(app->scene);
  app->era=app->target=eraIndex(startEra);
  spawnWalker();
}

// ---- running

API void tp_threads(int n) { setThreads(n); }
API void tp_snowfall(int on) { if(app)app->snowfall=on!=0; }

API void tp_key(int key,int down) {
  if(!app||key<0||key>=16)return;
  app->walk.keys[key]=down!=0;
}
API void tp_look(float dx,float dy) {
  if(!app)return;
  Walk& w=app->walk;
  w.aim-=std::clamp(dx,-350.f,350.f)*.00192f;
  w.tilt=std::clamp(w.tilt-std::clamp(dy,-350.f,350.f)*.00192f,-1.42f,1.42f);
}
API void tp_crouch_toggle() { if(app)app->walk.crouchToggle=!app->walk.crouchToggle; }
API void tp_travel() {
  if(!app||app->crossing)return;
  int n=(int)app->scene.eras.size(),t=app->era;
  do t=(t+1)%n; while(t==app->scene.trainEra&&n>1);
  if(t==app->era)return;
  app->crossing=true;
  app->target=t;
}
API void tp_restart() {
  if(!app)return;
  bool c=app->walk.crouchToggle;
  app->walk=Walk();
  app->walk.crouchToggle=c;
  spawnWalker();
}

// Advance by dt seconds and render a w x h frame. Returns the RGBA pixels.
API uint32_t* tp_frame(float dt,int w,int h) {
  if(!app)return nullptr;
  dt=std::clamp(dt,0.f,.072f);
  app->time+=dt;
  app->rail+=dt;
  step(dt);
  if(app->crossing){
    // White-out over 0.45 s, switch, back over 0.6 s.
    if(app->era!=app->target){
      app->fade=std::min(1.f,app->fade+dt/.45f);
      if(app->fade>=1)app->era=app->target;
    }else{
      app->fade=std::max(0.f,app->fade-dt/.6f);
      if(app->fade<=0)app->crossing=false;
    }
  }
  Frame& f=app->frame;
  f.resize(w,h);
  Camera& c=app->cam;
  float aspect=(float)w/h;
  // A longer lens than a game's: the mountains stand up behind the station.
  c.fovY=aspect<1?std::clamp(60+(1-aspect)*28,60.f,78.f):std::clamp(56-(aspect-1)*8,44.f,56.f);
  // A scene may ask for its own lens (the photo's, about 40 degrees across).
  if(app->scene.view[3]>0)c.fovY=aspect<1?app->scene.view[3]*1.6f:app->scene.view[3]*std::clamp(1.333f/aspect,.8f,1.2f);
  // A local train from Takayama (south, +z) runs in on track 1, stops at the
  // platform for 40 s and leaves for Toyama (north): every 150 s.
  float t=(float)std::fmod(app->rail+20,150.0),dz;
  if(t<12)dz=160+16*(12-t);
  else if(t<32){float u=t-12;dz=160-16*u+.4f*u*u;}
  else if(t<72)dz=0;
  else{float u=t-72;dz=-.35f*u*u;}
  bool train=dz>-400&&dz<400;
  app->stats=render(app->scene,app->era,c,f,dz,train);
  tonemap(app->scene,app->era,f);
  if(app->snowfall)snowfall(app->scene,app->era,f,(float)app->time,app->scene.eras[app->era].snowfall);
  if(app->fade>0){
    float a=app->fade*app->fade*(3-2*app->fade);
    int add=(int)(a*255);
    for(auto& p:f.rgba){
      uint32_t r=p&255,g=(p>>8)&255,b=(p>>16)&255;
      r+=((255-r)*add)>>8;g+=((255-g)*add)>>8;b+=((255-b)*add)>>8;
      p=0xff000000u|r|(g<<8)|(b<<16);
    }
  }
  return f.rgba.data();
}

// [ms, clusters, triangles, pixels, x, z, era index, crossing, vertices(M), tris in scene(M), y]
API float* tp_info() {
  if(!app)return nullptr;
  float* i=app->info;
  i[0]=(float)app->stats.ms;i[1]=(float)app->stats.clusters;i[2]=(float)app->stats.triangles;
  i[3]=(float)app->stats.pixels;i[4]=app->walk.px;i[5]=app->walk.pz;
  i[6]=(float)app->era;i[7]=app->crossing?1.f:0.f;
  i[8]=app->scene.vertices/1e6f;i[9]=app->scene.triangles/1e6f;i[10]=app->walk.feet;
  return i;
}
