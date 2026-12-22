// Native check of walking: load a baked scene, then drive tp_key / tp_frame
// like the page does and print where the walker goes.
//   walk <scene.bin> <docs dir> [script]   script: e.g. "L330 W6000 T0"
#include "../src/app.cpp"
#include <cstdio>
#include <fstream>
#include <sstream>

static std::vector<uint8_t> readFile(const std::string& p) {
  std::ifstream f(p,std::ios::binary);
  return std::vector<uint8_t>((std::istreambuf_iterator<char>(f)),std::istreambuf_iterator<char>());
}

int main(int argc,char** argv){
  if(argc<3){fprintf(stderr,"walk <scene.bin> <docs> [script]\n");return 1;}
  std::vector<uint8_t> data=readFile(argv[1]);
  tp_begin("");
  std::string docs=argv[2];
  auto onEras=[](Scene& sc,void* u){
    const std::string& d=*(std::string*)u;
    for(auto& e:sc.eras){
      const char* f=e.name=="dusk"?"/sky_sunrise.bin":e.name=="snow"?"/sky_overcast.bin":"/data/sky_summer_2k.bin";
      auto sk=readFile(d+f);loadSky(sk.data(),sk.size(),e.sky);
    }
  };
  if(!parseScene(data.data(),data.size(),app->scene,onEras,&docs)){fprintf(stderr,"%s\n",app->scene.error.c_str());return 1;}
  tp_threads(4);
  tp_finish("day");
  printf("spawn x %.2f y %.2f z %.2f\n",app->walk.px,app->walk.feet,app->walk.pz);
  if(getenv("WALKDBG")){
    // List the walkways under a local (x=across, z=along) point.
    float lx=0,lz=0;sscanf(getenv("WALKDBG"),"%f,%f",&lx,&lz);
    for(size_t i=0;i<app->scene.walkways.size();i++){const Walkway& k=app->scene.walkways[i];
      if(lx<std::min(k.x0,k.x1)||lx>std::max(k.x0,k.x1)||lz<std::min(k.z0,k.z1)||lz>std::max(k.z0,k.z1))continue;
      printf("  #%zu x %.2f..%.2f z %.2f..%.2f y %.2f..%.2f axis %d h=%.2f\n",i,k.x0,k.x1,k.z0,k.z1,k.y0,k.y1,k.axis,k.heightAt(lx,lz));}
    return 0;
  }
  int W=argc>5?atoi(argv[4]):160,H=argc>5?atoi(argv[5]):90;
  if(argc>3&&argv[3][0]=='@'){
    // Route mode: "@x,z x,z ..." — aim at each point and walk; report stalls.
    std::istringstream rt(argv[3]+1);std::string pt;int bad=0;
    while(rt>>pt){
      float tx=(float)atof(pt.c_str()),tz=(float)atof(strchr(pt.c_str(),',')+1);
      tp_key(K_W,1);
      int f=0;float best=1e9f,stall=0;
      for(;f<2400;f++){
        Walk& w=app->walk;
        float dx=tx-w.px,dz=tz-w.pz,d=std::sqrt(dx*dx+dz*dz);
        if(d<.35f)break;
        if(d<best-.01f){best=d;stall=0;}else if(++stall>90)break;
        w.aim=std::atan2(-dx,-dz);
        tp_frame(.033f,W,H);
      }
      tp_key(K_W,0);
      Walk& w=app->walk;
      float d=std::hypot(tx-w.px,tz-w.pz);
      printf("%-12s -> x %7.2f y %5.2f z %7.2f %s\n",pt.c_str(),w.px,w.feet,w.pz,d<.35f?"ok":"STUCK");
      if(d>=.35f)bad++;
    }
    return bad?2:0;
  }
  std::istringstream in(argc>3?argv[3]:"W3000");
  std::string tok;
  const char keys[]="WASD";
  while(in>>tok){
    char k=tok[0];int ms=atoi(tok.c_str()+1);
    int key=k=='L'?K_LEFT:k=='R'?K_RIGHT:k=='T'?-2:(int)(strchr(keys,k)?strchr(keys,k)-keys:-1);
    if(key==-2){tp_travel();key=-1;}
    if(key>=0)tp_key(key,1);
    for(int t=0;t<ms;t+=33){
      tp_frame(.033f,W,H);
    }
    if(key>=0)tp_key(key,0);
    printf("%s -> x %.2f y %.2f z %.2f yaw %.2f era %d\n",tok.c_str(),app->walk.px,app->walk.feet,app->walk.pz,app->walk.yaw,app->era);
  }
  return 0;
}
