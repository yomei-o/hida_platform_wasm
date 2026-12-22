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
import { loadSurfaces } from '../scene/kit'
import { readTexture } from '../web/surfaces'
import { Ground, parseDem, buildGround } from '../world/ground'
import { buildTown, buildTrees } from '../world/town'
import { buildStation } from '../world/station'
import { toWorld, toTrack, NB, DECK, T1, T2, P1, BLD } from '../world/frame'

const params=new URLSearchParams(location.search)
const status=document.getElementById('status')!
const say=(s:string)=>{status.textContent=s}
const bin=async(u:string)=>{const r=await fetch(u);if(!r.ok)throw Error(u);return r.arrayBuffer()}
const img=async(u:string)=>{const r=await fetch(u);if(!r.ok)throw Error(u);return createImageBitmap(await r.blob())}

// The sky: an RGBE panorama (bake/sky.mjs) as a float texture.
function skyTexture(b:ArrayBuffer){
  const dv=new DataView(b),w=dv.getUint32(4,true),h=dv.getUint32(8,true),q=new Uint8Array(b,12)
  const f=new Float32Array(w*h*4)
  for(let i=0;i<w*h;i++){
    const e=q[i*4+3],s=e?Math.pow(2,e-136):0
    f[i*4]=(q[i*4]+.5)*s;f[i*4+1]=(q[i*4+1]+.5)*s;f[i*4+2]=(q[i*4+2]+.5)*s;f[i*4+3]=1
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

async function main(){
  const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:true})
  renderer.setPixelRatio(Math.min(devicePixelRatio,2))
  renderer.setSize(innerWidth,innerHeight)
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=Number(params.get('exposure')??.85)
  renderer.shadowMap.enabled=true
  renderer.shadowMap.type=T.PCFSoftShadowMap
  document.body.prepend(renderer.domElement)

  say('地形と建物のデータを読み込み中')
  const [nearB,farB,town,nearP,farP,skyB]=await Promise.all([
    bin('data/dem_near.bin'),bin('data/dem_far.bin'),fetch('data/town.json').then(r=>r.json()),
    img('data/photo_near.jpg'),img('data/photo_far.jpg'),bin('data/sky_summer_2k.bin')])
  await loadSurfaces(readTexture,true)
  const ground=new Ground(parseDem(nearB),parseDem(farB))

  const scene=new T.Scene()
  const sky=skyTexture(skyB)
  // Turn the panorama so its sun (48 deg up) stands in the south-south-west.
  const SUN_U=.5952,SUN_EL=48*Math.PI/180
  const srcAz=(SUN_U-.5)*Math.PI*2
  const want=Math.atan2(.94,-.34)           // azimuth of the wanted sun direction (x,z)
  const rot=srcAz-want
  scene.background=sky;scene.environment=sky
  scene.backgroundRotation.set(0,rot,0);scene.environmentRotation.set(0,rot,0)
  scene.backgroundIntensity=1;scene.environmentIntensity=.75
  const sunDir=new T.Vector3(Math.cos(want)*Math.cos(SUN_EL),Math.sin(SUN_EL),Math.sin(want)*Math.cos(SUN_EL))
  const sun=new T.DirectionalLight(0xfff1df,3.2)
  sun.castShadow=params.get('shadow')!=='0'
  sun.shadow.mapSize.set(4096,4096)
  const S=140
  Object.assign(sun.shadow.camera,{left:-S,right:S,top:S,bottom:-S,near:1,far:900})
  sun.shadow.bias=-.0005;sun.shadow.normalBias=.08
  scene.add(sun,sun.target)
  scene.fog=new T.FogExp2(0xb4c4d4,.00016)

  say('地面と町を組み立て中')
  const toTex=(b:ImageBitmap)=>{const t=new T.Texture(b);t.needsUpdate=true;t.flipY=true;return t}
  scene.add(buildGround(ground,toTex(nearP),toTex(farP)))
  // Keep GSI buildings out of the station: the yard, the building, the footbridges.
  const skip=(x:number,z:number)=>{
    const {u,v}=toTrack(x,z)
    if(Math.abs(u)<450&&v>P1.v0-1.5&&v<30)return true
    if(u>BLD.u0-14&&u<30&&v>-10&&v<P1.v0)return true
    if(Math.abs(u-NB.u)<14&&v>-8&&v<70)return true
    if(u>NB.u-12&&u<NB.u+32&&v>-8&&v<0)return true
    return false
  }
  scene.add(buildTown(town,ground,skip))
  {
    const c=document.createElement('canvas');c.width=nearP.width;c.height=nearP.height
    const g=c.getContext('2d')!;g.drawImage(nearP,0,0)
    scene.add(buildTrees(g.getImageData(0,0,c.width,c.height),640,ground,(x,z)=>skip(x,z)))
  }
  say('駅を組み立て中')
  scene.add(buildStation('summer'))

  const camera=new T.PerspectiveCamera(Number(params.get('fov')??(params.get('view')==='photo'||!params.get('view')?31:46)),innerWidth/innerHeight,.1,12000)
  const views:Record<string,{u:number,v:number,y:number,yaw:number,pitch:number}>={
    // From the public footbridge over the middle of the yard, down the line.
    photo:{u:NB.u+1.05,v:(T1+T2)/2+.3,y:DECK+1.62,yaw:-.01,pitch:-.115},
    platform:{u:-40,v:P1.v0+1.8,y:1.08+1.6,yaw:.03,pitch:-.02},
    front:{u:-3,v:-42,y:2.2,yaw:Math.PI/2,pitch:.06},
    aerial:{u:-160,v:-120,y:120,yaw:.75,pitch:-.45},
    tracks:{u:-50,v:11.4,y:3,yaw:0,pitch:-.35},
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
  composer.addPass(new UnrealBloomPass(new T.Vector2(innerWidth,innerHeight),.18,.6,.92))
  composer.addPass(new OutputPass())
  composer.addPass(new SMAAPass())

  addEventListener('resize',()=>{
    camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()
    renderer.setSize(innerWidth,innerHeight);composer.setSize(innerWidth,innerHeight)
  })
  for(const b of document.querySelectorAll<HTMLButtonElement>('#ui button'))b.onclick=()=>setView(b.dataset.view!)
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
    composer.render(dt)
    if(++frames===4){document.body.classList.add('ready');(window as any).__ready=true}
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}
main().catch(e=>{console.error(e);say('エラー: '+(e?.message??e))})
