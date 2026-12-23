// hida_platform_wasm — software renderer for Hida-Furukawa Station.
// The scene is built in TypeScript (scene/) with three.js and arrives as one
// TKPS buffer (bake/export.ts). Nothing here needs a GPU.
// The rasterizer comes from yomei-o/tokyo_platform_wasm (MIT).
#pragma once
#include <cmath>
#include <cstdint>
#include <functional>
#include <string>
#include <vector>

namespace tp {

struct Vec3 {
  float x=0,y=0,z=0;
  Vec3() {}
  Vec3(float a,float b,float c):x(a),y(b),z(c) {}
  Vec3 operator+(Vec3 o) const { return {x+o.x,y+o.y,z+o.z}; }
  Vec3 operator-(Vec3 o) const { return {x-o.x,y-o.y,z-o.z}; }
  Vec3 operator*(float s) const { return {x*s,y*s,z*s}; }
  Vec3 operator*(Vec3 o) const { return {x*o.x,y*o.y,z*o.z}; }
};
inline float dot(Vec3 a,Vec3 b) { return a.x*b.x+a.y*b.y+a.z*b.z; }
inline Vec3 cross(Vec3 a,Vec3 b) { return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x}; }
Vec3 normalize(Vec3 v);

inline uint16_t octEncode(Vec3 n) {
  float s=std::fabs(n.x)+std::fabs(n.y)+std::fabs(n.z);
  float x=n.x/s,y=n.y/s;
  if(n.z<0){float ox=x;x=(1-std::fabs(y))*(ox>=0?1:-1);y=(1-std::fabs(ox))*(y>=0?1:-1);}
  int qx=(int)std::lround((x*.5f+.5f)*255),qy=(int)std::lround((y*.5f+.5f)*255);
  return (uint16_t)(qx|(qy<<8));
}
inline Vec3 octDecode(uint16_t e) {
  float x=(e&255)/255.f*2-1,y=(e>>8)/255.f*2-1;
  float z=1-std::fabs(x)-std::fabs(y);
  if(z<0){float ox=x;x=(1-std::fabs(y))*(ox>=0?1:-1);y=(1-std::fabs(ox))*(y>=0?1:-1);}
  float l=std::sqrt(x*x+y*y+z*z);
  return {x/l,y/l,z/l};
}

// Texture: RGBA8, row 0 = top of the image, with a full mip chain.
struct Texture {
  int w=0,h=0;
  bool repeatS=false,repeatT=false,srgb=true,flipY=true;
  std::string name;
  std::vector<std::vector<uint32_t>> mips;  // mips[0] is w*h
  std::vector<int> mw,mh;
  bool hasAlpha=false;
  void buildMips();
};

enum MatFlags : uint32_t {
  M_TRANSPARENT=1, M_DOUBLE=2, M_BACK=4, M_VCOLOR=8, M_BASIC=16, M_NODEPTHWRITE=32, M_ADDITIVE=64
};

struct Material {
  Vec3 color{1,1,1},emissive{0,0,0};
  int map=-1,emap=-1,amap=-1;
  float rough=1,metal=0,opacity=1,alphaTest=0;
  uint32_t flags=0;
  std::string info,finish;
  bool organic=false;
  bool thin=false;     // grass: thinned with distance
  bool indoor=false;   // lit by the room lights as well as the sky
  bool canopy=false;   // aerial photo: forest pixels get tree crowns (render.cpp canopyShade)
  bool snowpile=false; // a heap or slab of snow itself: keep its smooth vertex light, add the grain
  bool swept=false;    // the platform lines: kept clear, only a little slush
  bool cleared=false;  // walked and ploughed (platforms, forecourt): only patches of snow and slush
  bool cutout() const { return alphaTest>0; }
  bool blend() const { return (flags&M_TRANSPARENT)!=0; }
};

// Run-time vertex: everything static about lighting is folded in at load.
struct Vtx {
  float x,y,z;
  float u,v;
  uint16_t amb[3];   // indirect light * albedo, fixed point 1/2048
  uint16_t dir[3];   // sun irradiance * albedo / pi (before shadow), 1/2048
  uint16_t em;       // emissive gain, 1/2048
  uint16_t nrm;      // octahedral normal, 8+8 bits (shadow normal offset)
};
static_assert(sizeof(Vtx)==36,"Vtx layout");

struct Cluster {
  int material=0;
  int era=0;          // index into Scene::eras
  bool train=false;   // moves with the train
  Vec3 bmin,bmax;
  std::vector<Vtx> v;
  std::vector<uint32_t> idx;
  // Until finishScene lights the vertices: albedo rgb and normal xyz.
  std::vector<float> pend;
};

// A box the walker cannot enter while standing on a level floor in [y0,y1].
struct Obstacle { float x,z,w,d,y0,y1; };
// Where the walker's feet may be: a rectangle at height y0, or a ramp (stairs)
// from y0 at its low edge to y1 at its high edge along x (axis 0) or z (axis 1).
// axis 0/1: y0 at x0 (z0), y1 at x1 (z1). axis -1: flat at y0.
struct Walkway { float x0,z0,x1,z1,y0,y1;int axis; float heightAt(float x,float z) const; };

struct Sky {
  int w=0,h=0;
  std::vector<float> rgb;
  float uSun=.595f;  // where the sun's azimuth sits in the panorama
  float elevSun=-9;  // the sun's elevation in the panorama (found at load)
  // tilt: lift the panorama so its sun sits at our sun's height (for light).
  // The backdrop is drawn untilted (its clouds where the photographer saw
  // them) with the panorama's own sun disc clipped.
  Vec3 at(Vec3 ray,Vec3 sun,bool tilt=true) const;
  // Volumetric clouds baked offline (tools/clouds.cpp) for the backdrop: a layer of opacity
  // and in-scattered light from elevation ce0 to ce1, over the clear sky they were lit by.
  // The panorama above already carries the same clouds (for light); this is the sharp copy.
  int cw=0,ch=0;float ce0=0,ce1=0,cS=1;
  std::vector<uint8_t> layer;     // RGBA8: A opacity, RGB = (light / cS)^(1/2.2)
  int qw=0,qh=0;std::vector<float> clear;   // upper half, rows 90..0 deg, columns u
  bool hasClouds() const {return cw>0&&qw>0;}
  float uOf(Vec3 ray,Vec3 sun) const;
  Vec3 clearAt(Vec3 ray,Vec3 sun) const;
  float cloudAt(Vec3 ray,Vec3 sun,Vec3& light) const;   // opacity; light = in-scattered
};
bool loadClouds(Sky& sky,const uint8_t* rgba,int w,int h,float e0,float e1,float scale,
                const uint8_t* clear,size_t clearSize);

struct Shadow {
  int w=0,h=0;
  float m[12];            // world -> light (x,y in [0,w)x[0,h), z depth)
  std::vector<float> depth;
};

struct Era {
  std::string name;
  Vec3 sun,sunPower,fog;
  float fogDensity=.0006f,exposure=1.08f,grade=0;
  float groundAlbedo=.2f;
  float skyGain=1;          // scales the sky's light on surfaces (not the sky itself)
  float skyView=1,skySat=1; // the sky as seen: brightness and colour of the backdrop
  float skyPolar=0;         // polariser: how much the blue 90 deg from the sun darkens
  float cloudContrast=0;    // exponent stretching the clouds' brightness about a mid grey
  // AgX tone curve and auto exposure (from kamakura_crossing_wasm). With
  // autoExposure the exposure meters the frame (centre-weighted, sky counted
  // less) to mid-grey, times 2^aeBias; `exposure` is then unused.
  // Winter: fresh snow on every surface facing up (render.cpp), lit by the sun and skyUp.
  float snow=0;Vec3 skyUp;
  float snowfall=0;         // flakes falling (drawn over the frame by snowfall(), when switched on)
  bool agx=false,autoExposure=false;
  float aeBias=0;
  // The look: sunlit haze toward the sun, bloom, and a colour grade.
  Vec3 glow{0,0,0};         // in-scattered sunlight at full haze, looking at the sun
  float hazeDist=900;       // metres for the haze to reach 63 %
  float bloom=.1f,sat=1.1f,contrast=1.05f;
  Vec3 shadowTint{.94f,.98f,1.06f},lightTint{1.05f,1.f,.93f};
  Vec3 indoor{0,0,0};       // room lights, added to indoor materials
  bool lampsOn=false;
  Sky sky;
  Shadow shadow;
  std::vector<int> clusters;
};

// Baked indirect light (bake/gi.mjs): a probe grid in the track frame
// (u along view[0..1], v across), six directions per probe, irradiance / pi
// in the 'day' era's units.
struct GIGrid {
  int nu=0,nv=0,ny=0;
  float u0=0,v0=0,y0=0,pu=1,pv=1,py=1;
  std::vector<float> d;   // [iy][iv][iu][face 6][rgb]
  bool ok=false;
  // Radiance-equivalent light arriving at p for normal n; `inside` goes to 0
  // near the grid's edges (blend with the sky-visibility estimate there).
  Vec3 sample(Vec3 p,Vec3 n,float dx,float dz,float& inside) const;
};
bool loadGI(const uint8_t* data,size_t size,GIGrid& g);

struct Scene {
  std::vector<Texture> textures;
  std::vector<Material> materials;
  std::vector<Cluster> clusters;
  std::vector<Era> eras;
  std::vector<Obstacle> obstacles;
  std::vector<Walkway> walkways;
  GIGrid gi;
  float spawn[4]={0,0,3.14159f,0};   // x z yaw pitch
  // view[0..1]: the direction the train runs (x,z; it moves by dz along it),
  // view[2]: eye height when there are no walkways (free camera), view[3]: fovY.
  float view[4]={0,1,1.6f,0};
  int trainEra=-1;
  std::string error;
  size_t triangles=0,vertices=0;
};

// Building a scene: begin, then textures / materials / meshes in any order
// (a mesh after its material), then finish. Skies must be set before finish:
// the vertices are lit there, from the sky the geometry lets them see.
void beginScene(Scene& s,const std::vector<std::string>& eraNames);
int addTexture(Scene& s,int w,int h,uint32_t flags,const std::string& name,const uint32_t* rgba);
int addMaterial(Scene& s,const float f[10],const int maps[3],uint32_t flags,const std::string& info);
void addMesh(Scene& s,int era,int material,size_t nv,size_t ni,const float* pos,const float* nrm,
             const float* uv,const float* col,const float* gain,const uint32_t* idx);
void finishScene(Scene& s);   // shadow maps, sky visibility, vertex lighting

bool loadSky(const uint8_t* data,size_t size,Sky& sky);
// TKPS file (bake/export.ts FileSink). onEras runs after the era names are known.
bool parseScene(const uint8_t* data,size_t size,Scene& s,void (*onEras)(Scene&,void*),void* user);
// Orthographic depth map looking along -dir, fitted around the box [lo,hi].
void renderDepth(const Scene& s,int era,Vec3 dir,Vec3 lo,Vec3 hi,int w,int h,Shadow& out,bool withCutouts);

struct Camera {
  Vec3 pos{0,7.3f,-80};
  float yaw=3.14159f,pitch=-.05f,roll=0;
  float fovY=61;  // degrees
  float nearZ=.045f,farZ=9000;   // the ranges beyond the valley, as blue silhouettes
};

struct Frame {
  int w=0,h=0;
  std::vector<float> color;   // linear RGB
  std::vector<float> depth;   // 1/w, 0 = empty
  std::vector<uint32_t> rgba; // final, for the canvas
  // Ambient occlusion (GTAO in screen space, from kamakura_crossing_wasm): the
  // indirect light of each opaque pixel (after fog), its normal, the occlusion.
  std::vector<float> amb;      // linear RGB
  std::vector<uint16_t> nrm;   // octahedral world normal, 0 = none
  std::vector<float> ao,aoTmp;
  float aoStrength=1,aoRadius=.9f;
  // Temporal anti-aliasing: sub-pixel jitter each frame, then blend with the
  // previous frame reprojected through the depth.
  bool taa=true;
  std::vector<float> history,scratch,histW;   // histW: view depth of the history, 0 = sky
  std::vector<uint8_t> dyn,histDyn;            // pixel shows the moving train
  int era=-1;
  struct View { Vec3 pos,right,up,back; float fx=1,fy=1,jx=0,jy=0; bool valid=false; } cur,prev;
  unsigned frameNo=0;
  float ev=0; int evEra=-1;    // auto exposure (log gain), smoothed over frames
  void resize(int W,int H);
};

struct DrawStats { int clusters=0,triangles=0,setup=0,occluded=0; double ms=0; long long pixels=0,tested=0,vertices=0; };

// Render one era (the train shifted by trainDz along z when shown) into
// f.color, then tone map into f.rgba.
DrawStats render(const Scene& s,int era,const Camera& cam,Frame& f,float trainDz,bool train);
void tonemap(const Scene& s,int era,Frame& f);
// Falling snow over a tone-mapped frame: flakes fixed in a box of air around the camera, falling
// and swaying with time, depth-tested against the frame (behind a wall they are hidden).
void snowfall(const Scene& s,int era,Frame& f,float time,float density);
void setThreads(int n);   // render / tonemap workers, including the caller
int threadCount();
void parallelFor(int n,const std::function<void(int)>& f);   // f(0..n-1) on the workers

} // namespace tp
