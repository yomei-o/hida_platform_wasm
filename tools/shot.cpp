// Native check of the renderer: load a baked scene and write a PNG view.
//   shot <scene.bin> <docs dir> <out.png> [era] [x y z yaw pitch] [w h] [trainDz]
//   shot <scene.bin> <docs dir> <out.png> <era> <w> <h>   (start view at w×h)
// era: day | dusk | snow.  docs dir holds sky_*.bin. y is the eye height.
#include "hida.h"
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <cmath>
#include <fstream>
#include <string>
#include <thread>
#define STB_IMAGE_WRITE_IMPLEMENTATION
#include "stb_image_write.h"

static std::vector<uint8_t> readFile(const std::string& p) {
  std::ifstream f(p,std::ios::binary);
  return std::vector<uint8_t>((std::istreambuf_iterator<char>(f)),std::istreambuf_iterator<char>());
}

// Which panorama each era uses, and where its sun sits (web/main.ts SKIES).
static const char* skyFile(const std::string& era,float& u){
  if(era=="dusk"){u=.60034f;return "sky_sunrise.bin";}
  if(era=="snow"){u=.5f;return "sky_overcast.bin";}
  if(era=="snowclear"){u=.595f;return "data/sky_winter_2k.bin";}
  u=.595f;return "data/sky_summer_2k.bin";   // the 2k one: the backdrop is magnified a lot
}

int main(int argc,char** argv) {
  if(argc<4){fprintf(stderr,"shot <scene.bin> <docs> <out.png> [era] [x y z yaw pitch] [w h] [trainDz]\n");return 1;}
  std::string docs=argv[2];
  std::string era=argc>4?argv[4]:"day";
  tp::setThreads(getenv("TP_THREADS")?atoi(getenv("TP_THREADS")):(int)std::thread::hardware_concurrency());
  auto t0=std::chrono::steady_clock::now();
  auto lap=[&](const char* what){
    double s=std::chrono::duration<double>(std::chrono::steady_clock::now()-t0).count();
    printf("%6.2fs %s\n",s,what);fflush(stdout);
  };
  std::vector<uint8_t> data=readFile(argv[1]);
  tp::Scene scene;
  struct Ctx{std::string docs,scene;} ctx{docs,argv[1]};
  auto onEras=[](tp::Scene& sc,void* u){
    const std::string& d=((Ctx*)u)->docs;
    for(auto& e:sc.eras){
      if(e.name=="train")continue;
      float us;
      auto sk=readFile(d+"/"+skyFile(e.name,us));
      if(!tp::loadSky(sk.data(),sk.size(),e.sky))fprintf(stderr,"sky %s?\n",e.name.c_str());
      e.sky.uSun=us;
      if((e.name=="day"||e.name=="snowclear")&&!getenv("NOCLOUDS")){
        // The baked clouds: the raw layer (.cache, next to scene.bin) and the clear sky.
        std::string sb=((Ctx*)u)->scene;
        std::string dir=sb.find('/')==std::string::npos?".":sb.substr(0,sb.rfind('/'));
        bool wc=e.name=="snowclear";
        auto L=readFile(dir+(wc?"/clouds_winter.rgba":"/clouds_day.rgba")),C=readFile(d+(wc?"/data/clouds_winter_clear.bin":"/data/clouds_clear.bin"));
        if(L.size()>24&&!C.empty()){
          uint32_t w,h;float e0,e1,S;memcpy(&w,&L[4],4);memcpy(&h,&L[8],4);memcpy(&e0,&L[12],4);memcpy(&e1,&L[16],4);memcpy(&S,&L[20],4);
          if(tp::loadClouds(e.sky,L.data()+24,w,h,e0,e1,S,C.data(),C.size()))printf("clouds %ux%u\n",w,h);
        }
      }
    }
  };
  if(!tp::parseScene(data.data(),data.size(),scene,onEras,&ctx)){fprintf(stderr,"%s\n",scene.error.c_str());return 1;}
  data.clear();data.shrink_to_fit();
  {auto g=readFile(docs+(era=="snowclear"?"/data/gi_winter_clear.bin":era=="snow"?"/data/gi_winter.bin":"/data/gi.bin"));if(!g.empty()&&tp::loadGI(g.data(),g.size(),scene.gi))printf("gi grid %dx%dx%d\n",scene.gi.nu,scene.gi.nv,scene.gi.ny);}
  lap("parsed, clustered");
  printf("%zu clusters, %zu triangles, %zu vertices (%.0f MiB)\n",scene.clusters.size(),scene.triangles,
    scene.vertices,scene.vertices*sizeof(tp::Vtx)/1048576.0);
  tp::finishScene(scene);
  lap("lit");
  tp::Camera cam;
  cam.pos={scene.spawn[0],scene.view[2],scene.spawn[1]};cam.yaw=scene.spawn[2];cam.pitch=scene.spawn[3];
  if(argc>9){cam.pos={(float)atof(argv[5]),(float)atof(argv[6]),(float)atof(argv[7])};cam.yaw=(float)atof(argv[8]);cam.pitch=(float)atof(argv[9]);}
  int W=argc>11?atoi(argv[10]):960,H=argc>11?atoi(argv[11]):540;
  if(argc==7){W=atoi(argv[5]);H=atoi(argv[6]);}   // shot scene docs out era W H
  float dz=argc>12?(float)atof(argv[12]):0;
  int ei=0;
  for(size_t i=0;i<scene.eras.size();i++)if(scene.eras[i].name==era)ei=(int)i;
  tp::Frame f;f.resize(W,H);
  float aspect=(float)W/H;
  cam.fovY=aspect<1?60:std::max(44.f,std::min(56.f,56-(aspect-1)*8));
  if(scene.view[3]>0)cam.fovY=scene.view[3]*std::min(1.2f,std::max(.8f,1.333f/aspect));
  tp::DrawStats st;
  for(int k=0;k<6;k++)st=tp::render(scene,ei,cam,f,dz,dz>-400&&dz<400);
  f.frameNo=0;
  tp::tonemap(scene,ei,f);
  if(getenv("SNOWFALL"))tp::snowfall(scene,ei,f,(float)atof(getenv("SNOWFALL")),scene.eras[ei].snowfall);
  if(getenv("FRAMES")){
    // FRAMES=n: n more frames as the page draws them (TAA jitter, grain), out_0.png .. out_<n-1>.png,
    // to look for flicker between frames.
    int n=atoi(getenv("FRAMES"));std::string base=argv[3];base=base.substr(0,base.rfind('.'));
    for(int k=0;k<n;k++){
      tp::render(scene,ei,cam,f,dz,dz>-400&&dz<400);tp::tonemap(scene,ei,f);
      std::vector<uint8_t> px((size_t)W*H*3);
      for(size_t i=0;i<(size_t)W*H;i++){px[i*3]=f.rgba[i]&255;px[i*3+1]=(f.rgba[i]>>8)&255;px[i*3+2]=(f.rgba[i]>>16)&255;}
      stbi_write_png((base+"_"+std::to_string(k)+".png").c_str(),W,H,3,px.data(),W*3);
    }
  }
  printf("render %.1f ms: %d clusters (%d occluded), %lld vertices, %d triangles, %lld px shaded\n",
    st.ms,st.clusters,st.occluded,st.vertices,st.triangles,st.pixels);
  std::vector<uint8_t> px((size_t)W*H*3);
  for(size_t i=0;i<(size_t)W*H;i++){px[i*3]=f.rgba[i]&255;px[i*3+1]=(f.rgba[i]>>8)&255;px[i*3+2]=(f.rgba[i]>>16)&255;}
  stbi_write_png(argv[3],W,H,3,px.data(),W*3);
  lap("written");
  return 0;
}
