// three.js (WebGL) viewer of Hida-Furukawa Station on the real ground:
// GSI elevation and aerial photo, GSI building footprints, the station
// modelled in its surveyed place. This is the reference look; the WASM
// software renderer follows it.
import * as T from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js'
import { loadWorld, PHOTO_VIEW } from '../world/build'
import { browserIO } from '../web/io'
import { base } from '../web/surfaces'
import { parseGI, applyGI, snowOn } from '../world/gi'
import { toWorld, P1 } from '../world/frame'

const params=new URLSearchParams(location.search)
const status=document.getElementById('status')!
const say=(s:string)=>{status.textContent=s}
const bin=async(u:string)=>{const r=await fetch(u);if(!r.ok)throw Error(u);return r.arrayBuffer()}

// The sky: an RGBE panorama (bake/sky.mjs) as a float texture.
// `sat` > 1 makes it bluer (for the backdrop only, as WASM's skySat).
// `polar`: a polariser (as WASM's skyPolar) for a sun at (sunU, sunEl).
function skyTexture(b:ArrayBuffer,sat=1,polar=0,sunU=0,sunEl=0){
  const dv=new DataView(b),w=dv.getUint32(4,true),h=dv.getUint32(8,true),q=new Uint8Array(b,12)
  const f=new Float32Array(w*h*4)
  for(let i=0;i<w*h;i++){
    const e=q[i*4+3],s=e?Math.pow(2,e-136):0
    let r=(q[i*4]+.5)*s,g=(q[i*4+1]+.5)*s,bl=(q[i*4+2]+.5)*s
    const l=r*.2126+g*.7152+bl*.0722
    if(polar>0){
      const x=i%w,y=Math.floor(i/w),el=(.5-(y+.5)/h)*Math.PI,daz=((x+.5)/w-sunU)*2*Math.PI
      const ca=Math.sin(el)*Math.sin(sunEl)+Math.cos(el)*Math.cos(sunEl)*Math.cos(daz)
      const blue=Math.min(1,Math.max(0,(bl-r)/(bl+1e-4)*2.5))
      let eh=Math.min(1,Math.max(0,Math.sin(el)/.3));eh=eh*eh*(3-2*eh)
      const k=1-polar*(1-ca*ca)*blue*eh;r*=k;g*=k;bl*=k
      // Cloud relief (WASM cloudContrast .8): lit tops up, grey bases down.
      const lc=Math.max(1e-3,r*.2126+g*.7152+bl*.0722)
      const kc=1+(Math.min(1.6,Math.max(.55,Math.pow(lc/1.1,.8)))-1)*(1-blue)*eh
      r*=kc;g*=kc;bl*=kc
    }
    r=l+(r-l)*sat;g=l+(g-l)*sat;bl=l+(bl-l)*sat
    // The backdrop clips the panorama's sun (it stands higher than our light).
    if(sat!==1){const m=Math.max(r,g,bl);if(m>4){r*=4/m;g*=4/m;bl*=4/m}}
    f[i*4]=Math.max(0,r);f[i*4+1]=Math.max(0,g);f[i*4+2]=Math.max(0,bl);f[i*4+3]=1
  }
  // Row 0 is the top: flip so three's equirect sees the sky up.
  const g=new Float32Array(w*h*4)
  for(let y=0;y<h;y++)g.set(f.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4)
  const t=new T.DataTexture(g,w,h,T.RGBAFormat,T.FloatType)
  t.mapping=T.EquirectangularReflectionMapping
  t.colorSpace=T.LinearSRGBColorSpace
  t.magFilter=T.LinearFilter;t.minFilter=T.LinearFilter;t.generateMipmaps=false
  t.needsUpdate=true
  return t
}

// The day sky as WASM draws it: clear sky (polariser) under the cloud layer, the panorama
// above it, then saturation 1.35 and brightness 1.4 (src/scene.cpp skySat, skyView).
async function cloudSky(pano:T.Texture,sun:T.Vector3,name='clouds_day',clearName='clouds_clear'){
  const meta=await (await fetch(`../data/${name}.json`)).json()
  const layer=await new T.TextureLoader().loadAsync(`../data/${name}.webp`)
  layer.colorSpace=T.NoColorSpace;layer.premultiplyAlpha=false;layer.generateMipmaps=false
  layer.minFilter=layer.magFilter=T.LinearFilter;layer.wrapS=T.RepeatWrapping
  const cb=await bin(`../data/${clearName}.bin`),dv=new DataView(cb)
  const qw=dv.getUint32(4,true),qh=dv.getUint32(8,true),q=new Float32Array(cb,12,qw*qh*3)
  const qa=new Float32Array(qw*qh*4);for(let i=0;i<qw*qh;i++){qa[i*4]=q[i*3];qa[i*4+1]=q[i*3+1];qa[i*4+2]=q[i*3+2];qa[i*4+3]=1}
  const clear=new T.DataTexture(qa,qw,qh,T.RGBAFormat,T.FloatType)
  clear.magFilter=clear.minFilter=T.LinearFilter;clear.wrapS=T.RepeatWrapping;clear.needsUpdate=true
  const m=new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,fog:false,
    uniforms:{pano:{value:pano},layer:{value:layer},clear:{value:clear},sun:{value:sun},
      uSun:{value:.595},e0:{value:meta.e0},e1:{value:meta.e1},S:{value:meta.scale}},
    vertexShader:`varying vec3 vDir;void main(){vDir=(modelMatrix*vec4(position,0.)).xyz;
      vec4 p=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
    fragmentShader:`precision highp float;varying vec3 vDir;
      uniform sampler2D pano,layer,clear;uniform vec3 sun;uniform float uSun,e0,e1,S;
      void main(){
        vec3 d=normalize(vDir);float el=asin(clamp(d.y,-1.,1.));
        float u=fract(uSun+(atan(d.z,d.x)-atan(sun.z,sun.x))/6.2831853);
        vec3 v=texture2D(pano,vec2(u,.5+el/3.14159265)).rgb;
        float wt=smoothstep(e1-.06,e1,el);
        if(d.y>0.&&wt<1.)v=mix(texture2D(clear,vec2(u,1.-el/1.5707963)).rgb,v,wt);
        float m=max(v.r,max(v.g,v.b));if(m>4.)v*=4./m;
        float ca=dot(d,sun),pol=1.-ca*ca;
        float blue=clamp((v.b-v.r)/(v.b+1e-4)*2.5,0.,1.);
        float eh=smoothstep(0.,1.,clamp(d.y/.3,0.,1.));
        v*=1.-.5*pol*blue*eh;
        if(el>=e0&&el<=e1){
          float f=(el-e0)/(e1-e0);   // light in the top half of the image, opacity below
          vec3 c=texture2D(layer,vec2(u,.5+.5*f)).rgb;float a=texture2D(layer,vec2(u,.5*f)).r;
          float k=1.-wt;
          v=v*(1.-a*k)+pow(c,vec3(2.2))*S*k;
        }
        float l=dot(v,vec3(.2126,.7152,.0722));
        v=(vec3(l)+(v-vec3(l))*1.6)*1.0;   // WASM: 1.45 under AgX; ACES here clips sooner
        gl_FragColor=vec4(v,1.);
      }`})
  const mesh=new T.Mesh(new T.SphereGeometry(9000,64,32),m)
  mesh.frustumCulled=false;mesh.renderOrder=-1
  return mesh
}

async function main(){
  const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.setSize(innerWidth,innerHeight)
  renderer.toneMapping=T.ACESFilmicToneMapping
  // ?season=winter (overcast after snowfall) / winter-clear (blue sky over snow), as the WASM page.
  const SEASONS=['summer','winter','winter-clear']
  const SEASON=SEASONS.includes(params.get('season')??'')?params.get('season')!:'summer'
  const winter=SEASON!=='summer',overcast=SEASON==='winter'
  renderer.toneMappingExposure=Number(params.get('exposure')??(overcast?1.6:winter?1.5:1.9))
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  document.body.prepend(renderer.domElement)

  say('地形と建物のデータを読み込み中')
  base.path='../'   // data/ and textures/ are shared with the WASM page
  const SEASONp=params.get('season')
  const skyB=await bin(SEASONp==='winter-clear'?'../data/sky_winter_2k.bin':'../data/sky_summer_2k.bin')
  const {world,train,ground}=await loadWorld(browserIO,s=>say('組み立て中: '+s),{normals:true,season:winter?'winter':'summer'})
  snowOn.value=winter?1:0
  const scene=new T.Scene()
  const sky=skyTexture(skyB)
  sky.wrapS=T.RepeatWrapping
  // Turn the panorama so its sun stands in the south-west (bearing 235).
  // (The panorama's sun is 48 deg up; the light comes lower, 24 deg, as in WASM.)
  const SUN_U=.5952,SUN_EL=24*Math.PI/180
  const srcAz=(SUN_U-.5)*Math.PI*2
  const want=Math.atan2(.524,-.748)           // azimuth of the wanted sun direction (x,z)
  const rot=srcAz-want
  // overcast: the CIE overcast sky (bake/sky.mjs) as backdrop and light, a faint sun
  const ovc=overcast?skyTexture(await bin('../sky_overcast.bin')):null
  // (winter-clear: the sky light less blue, so shaded snow stays a pale grey-blue)
  if(winter&&!overcast){const ws=skyTexture(skyB,.45);ws.wrapS=T.RepeatWrapping;scene.environment=ws}else scene.environment=ovc??sky
  scene.environmentRotation.set(0,rot,0)
  scene.environmentIntensity=overcast?1.0:.72
  const sunDir=new T.Vector3(Math.cos(want)*Math.cos(SUN_EL),Math.sin(SUN_EL),Math.sin(want)*Math.cos(SUN_EL))
  // The backdrop: the baked clouds (tools/clouds.cpp) over their clear sky, the panorama
  // (which carries the same clouds, softer) above the layer. As src/render.cpp.
  const skyDome=overcast?new T.Group():winter?await cloudSky(sky,sunDir,'clouds_winter','clouds_winter_clear'):await cloudSky(sky,sunDir)
  if(ovc){scene.background=ovc;scene.backgroundIntensity=1.7;scene.backgroundRotation.set(0,rot,0)}
  scene.add(skyDome)
  const sun=new T.DirectionalLight(overcast?0xe8eef5:winter?0xffe6cc:0xffdab4,overcast?.45:3.5)
  sun.castShadow=params.get('shadow')!=='0'
  sun.shadow.mapSize.set(4096,4096)
  const S=140
  Object.assign(sun.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:1,far:900})
  sun.shadow.bias=-.0005;sun.shadow.normalBias=.08
  scene.add(sun,sun.target)
  scene.fog=overcast?new T.FogExp2(0xbcc2cc,.00045):new T.FogExp2(0xa6b4c8,.00019)   // aerial perspective (snow haze in winter)

  scene.add(world,train)
  // Falling snow on the overcast day (as src/render.cpp snowfall): flakes in a 30 m box of air
  // that follows the camera and wraps, falling about 1 m/s with a sway. ?snowfall=0 turns it off.
  const flakes=overcast&&params.get('snowfall')!=='0'?snowfall():null
  if(flakes)scene.add(flakes)
  if(params.get('gi')!=='0'){
    const gi=parseGI(await bin(overcast?'../data/gi_winter.bin':winter?'../data/gi_winter_clear.bin':'../data/gi.bin'))
    console.log('gi materials',applyGI(scene,gi,Number(params.get('gis')??1.8)))
  }
  world.traverse(o=>{if(o instanceof T.Mesh){o.receiveShadow=true;o.castShadow=o.castShadow||!(o.material as any).map?.name?.startsWith('photo')}})

  const camera=new T.PerspectiveCamera(Number(params.get('fov')??(params.get('view')==='photo'||!params.get('view')?PHOTO_VIEW.fov:46)),innerWidth/innerHeight,.1,12000)
  const views:Record<string,{u:number,v:number,y:number,yaw:number,pitch:number}>={
    // From the public footbridge over the middle of the yard, down the line.
    photo:PHOTO_VIEW,
    platform:{u:-40,v:P1.v0+1.8,y:1.08+1.6,yaw:.03,pitch:-.02},
    front:{u:-3,v:-42,y:2.2,yaw:Math.PI/2,pitch:.06},
    aerial:{u:-160,v:-120,y:120,yaw:.75,pitch:-.45},
    tracks:{u:-50,v:11.4,y:3,yaw:0,pitch:-.35},
    train:{u:-44,v:P1.v0+1.2,y:1.08+1.6,yaw:.42,pitch:-.03},
    trainside:{u:-20,v:P1.v0+.8,y:1.08+1.6,yaw:1.25,pitch:-.02},
    top:{u:-30,v:10,y:90,yaw:0,pitch:-1.3},
  }
  // yaw 0 looks along +u (toward Takayama); positive yaw turns toward +v.
  const look={yaw:0,pitch:0}
  const along=new T.Vector3(),across=new T.Vector3()
  {const a=toWorld(1,0),b=toWorld(0,1);along.set(a.x,0,a.z);across.set(b.x,0,b.z)}
  function setView(name:string){
    const p=views[name]??views.photo
    const w=toWorld(p.u,p.v)
    camera.position.set(w.x,p.y+(name==='front'?ground.height(w.x,w.z):0),w.z)
    look.yaw=p.yaw;look.pitch=p.pitch
  }
  function applyLook(){
    const d=along.clone().multiplyScalar(Math.cos(look.yaw)).addScaledVector(across,Math.sin(look.yaw))
    d.multiplyScalar(Math.cos(look.pitch)).setY(Math.sin(look.pitch))
    camera.lookAt(camera.position.clone().add(d))
  }
  setView(params.get('view')??'photo')

  const composer=new EffectComposer(renderer)
  composer.addPass(new RenderPass(scene,camera))
  const gtao=new GTAOPass(scene,camera,innerWidth,innerHeight)
  gtao.updateGtaoMaterial({radius:1.2,distanceExponent:1.4,thickness:1.2,scale:1.0,samples:16})
  gtao.blendIntensity=.9
  if(params.get('ao')!=='0')composer.addPass(gtao)
  composer.addPass(new UnrealBloomPass(new T.Vector2(innerWidth,innerHeight),.14,.6,2.5))   // the lit clouds must not bleed
  composer.addPass(new OutputPass())
  composer.addPass(new SMAAPass())

  addEventListener('resize',()=>{
    camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
    renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight)
  })
  for(const b of document.querySelectorAll<HTMLButtonElement>('#ui button[data-view]'))b.onclick=()=>setView(b.dataset.view!)
  const nextSeason=()=>{const p=new URLSearchParams(location.search),n=SEASONS[(SEASONS.indexOf(SEASON)+1)%SEASONS.length];if(n==='summer')p.delete('season');else p.set('season',n);location.search=p.toString()}
  const sb=document.getElementById('season')
  if(sb){sb.textContent=SEASON==='summer'?'冬にする (Y)':SEASON==='winter'?'雪晴れにする (Y)':'夏にする (Y)';sb.onclick=nextSeason}
  addEventListener('keydown',e=>{if(e.code==='KeyY')nextSeason()})
  const keys=new Set<string>()
  addEventListener('keydown',e=>keys.add(e.code));addEventListener('keyup',e=>keys.delete(e.code))
  renderer.domElement.addEventListener('click',()=>renderer.domElement.requestPointerLock?.())
  addEventListener('mousemove',e=>{
    if(document.pointerLockElement!==renderer.domElement)return
    look.yaw-=e.movementX*.0022;look.pitch=Math.max(-1.4,Math.min(1.4,look.pitch-e.movementY*.0022))
  })

  let last=performance.now(),frames=0
  function frame(now:number){
    const dt=Math.min(.05,(now-last)/1000);last=now
    const sp=(keys.has('ShiftLeft')?14:4)*dt
    const f=along.clone().multiplyScalar(Math.cos(look.yaw)).addScaledVector(across,Math.sin(look.yaw))
    const r=new T.Vector3(-f.z,0,f.x)
    if(keys.has('KeyW'))camera.position.addScaledVector(f,sp)
    if(keys.has('KeyS'))camera.position.addScaledVector(f,-sp)
    if(keys.has('KeyD'))camera.position.addScaledVector(r,sp)
    if(keys.has('KeyA'))camera.position.addScaledVector(r,-sp)
    if(keys.has('KeyE'))camera.position.y+=sp
    if(keys.has('KeyQ'))camera.position.y-=sp
    applyLook()
    // The shadow box follows what the camera looks at.
    const c=camera.position.clone().addScaledVector(f,S*.7)
    sun.target.position.copy(c);sun.position.copy(c).addScaledVector(sunDir,400)
    skyDome.position.copy(camera.position)
    if(flakes){const u=(flakes.material as T.ShaderMaterial).uniforms;u.uTime.value=now/1000;u.uCam.value.copy(camera.position);u.uScale.value=renderer.domElement.height*.5/Math.tan(camera.fov*Math.PI/360)}
    composer.render(dt)
    if(++frames===4){document.body.classList.add('ready');(window as any).__ready=true}
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
function snowfall(){
  const N=7000,pos=new Float32Array(N*3),seed=new Float32Array(N)
  for(let i=0;i<N;i++){pos[i*3]=Math.random()*30;pos[i*3+1]=Math.random()*16;pos[i*3+2]=Math.random()*30;seed[i]=Math.random()}
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('seed',new T.BufferAttribute(seed,1))
  const m=new T.ShaderMaterial({
    uniforms:{uTime:{value:0},uCam:{value:new T.Vector3()},uScale:{value:500}},
    transparent:true,depthWrite:false,fog:false,
    vertexShader:`attribute float seed;uniform float uTime,uScale;uniform vec3 uCam;varying float vA;
      void main(){
        vec3 B=vec3(30.,16.,30.);float ph=seed*40.;
        vec3 p=position+vec3(.35*sin(uTime*(.6+seed)+ph)+.25*uTime,-(.75+.6*seed)*uTime,.3*cos(uTime*(.5+seed*.7)+ph*1.3));
        vec3 w=p-uCam;w-=B*floor(w/B+.5);
        vec4 mv=viewMatrix*vec4(uCam+w,1.);
        float z=-mv.z,r=(.006+.008*seed)*uScale/max(z,.01);
        vA=.85*clamp((15.-length(w))/4.,0.,1.)*clamp((z-.35)/.6,0.,1.);
        if(r<.7){vA*=r*r/.49;r=.7;}
        gl_PointSize=2.*min(r,7.)+1.;gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`varying float vA;
      void main(){vec2 d=gl_PointCoord*2.-1.;float q=1.-dot(d,d);if(q<=0.)discard;
        gl_FragColor=vec4(vec3(.8,.81,.84),vA*q*q);}`,
  })
  const p=new T.Points(g,m);p.frustumCulled=false;p.renderOrder=10
  return p
}
main().catch(e=>{console.error(e);say('エラー: '+(e?.message??e))})
