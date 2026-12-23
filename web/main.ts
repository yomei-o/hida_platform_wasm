// Page entry: build the station in TypeScript, stream it into the WASM
// renderer, then run the walk. No WebGL / WebGPU anywhere.
import { loadWorld, wasmLayout } from '../world/build'
import { walkScene, type Sink, type MeshData, type Obstacle, type Walkway } from '../bake/export'
import { browserIO } from './io'

declare const createHida:(opts?:object)=>Promise<any>
declare const HIDA_THREADS:number

// Views of the WASM memory. With threads it is a growable SharedArrayBuffer,
// so take the buffer fresh each time instead of trusting HEAPU8.
let M_:any=null
function heapBuffer():ArrayBuffer{return (M_.wasmMemory?.buffer??M_.HEAPU8.buffer) as ArrayBuffer}
let u8:Uint8Array|null=null,f32:Float32Array|null=null
function heapU8(){const b=heapBuffer();if(!u8||u8.buffer!==b)u8=new Uint8Array(b);return u8}
function heapF32(){const b=heapBuffer();if(!f32||f32.buffer!==b)f32=new Float32Array(b);return f32}

const $=(id:string)=>document.getElementById(id)!
const stage=document.getElementById('stage')!
function toggleFull(){
  const d=document as any,el=stage as any
  if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d)
  else (el.requestFullscreen||el.webkitRequestFullscreen).call(el)
}
const params=new URLSearchParams(location.search)
// ?season=winter (overcast after snowfall) or winter-clear (blue sky over fresh snow); the
// default is summer. Y or the button steps through them (the page reloads with the new world).
const SEASONS=['summer','winter','winter-clear']
const SEASON=SEASONS.includes(params.get('season')??'')?params.get('season')!:'summer'
const ERA=SEASON==='winter'?'snow':SEASON==='winter-clear'?'snowclear':'day'
const ERAS=[ERA]
const LABELS:Record<string,string>={day:'初夏の昼',snow:'冬・雪曇り',snowclear:'冬・雪晴れ'}
// Which panorama each era uses, and where its sun sits in it (tools/shot.cpp).
const SKIES:Record<string,[string,number]>={day:['data/sky_summer_2k.bin',.595],dusk:['sky_sunrise.bin',.60034],snow:['sky_overcast.bin',.5],snowclear:['data/sky_winter_2k.bin',.595]}
const startEra=ERA
const status=$('status'),bar=$('bar') as HTMLElement
let eraNames:string[]=[]

function progress(p:number,text?:string){
  bar.style.width=Math.round(p)+'%'
  if(text)status.textContent=text
}
const yieldPage=()=>new Promise<void>(r=>setTimeout(r,0))

async function fetchBytes(url:string){
  const r=await fetch(url)
  if(!r.ok)throw Error('読込エラー '+url)
  return new Uint8Array(await r.arrayBuffer())
}

class WasmSink implements Sink {
  constructor(private M:any,private skies:Record<string,Uint8Array>){}
  private put(a:ArrayBufferView|null){
    if(!a)return 0
    const b=new Uint8Array(a.buffer,a.byteOffset,a.byteLength)
    const p=this.M._malloc(Math.max(4,b.length))
    heapU8().set(b,p)
    return p
  }
  begin(eras:string[]){
    this.M.ccall('tp_begin',null,['string'],[eras.join(',')])
    eras.forEach((name,i)=>{
      const sky=SKIES[name]
      if(!sky)return
      const s=this.put(this.skies[name]);this.M._tp_sky(i,s,this.skies[name].length,sky[1]);this.M._free(s)
    })
  }
  texture(w:number,h:number,flags:number,name:string,rgba:Uint8Array){
    const p=this.put(rgba)
    this.M.ccall('tp_texture','number',['number','number','number','string','number'],[w,h,flags,name,p])
    this.M._free(p)
  }
  material(f:Float32Array,maps:Int32Array,flags:number,info:string){
    const fp=this.put(f),mp=this.put(maps)
    this.M.ccall('tp_material','number',['number','number','number','string'],[fp,mp,flags,info])
    this.M._free(fp);this.M._free(mp)
  }
  mesh(m:MeshData){
    const ptrs=[m.pos,m.nrm,m.uv,m.col,m.gain,m.idx].map(a=>this.put(a))
    this.M._tp_mesh(m.era,m.material,m.pos.length/3,m.idx.length,...ptrs)
    for(const p of ptrs)if(p)this.M._free(p)
  }
  obstacle(o:Obstacle){this.M._tp_obstacle(o.x,o.z,o.w,o.d,o.y0,o.y1)}
  walkway(w:Walkway){this.M._tp_walkway(w.x0,w.z0,w.x1,w.z1,w.y0,w.y1,w.axis)}
  layout(spawn:number[],view:number[]){this.M._tp_layout(spawn[0],spawn[1],spawn[2],spawn[3],view[0],view[1],view[2],view[3])}
}

async function boot(){
  progress(1,'WASM を読み込み中')
  const [M,...skies]=await Promise.all([createHida(),...ERAS.map(e=>fetchBytes(SKIES[e][0]))])
  M_=M
  M._tp_threads(HIDA_THREADS)
  progress(5,'駅を組み立て中')
  await yieldPage()
  const steps=['data','ground','town','station']
  const winter=SEASON!=='summer'
  const {world,train,walkways,obstacles}=await loadWorld(browserIO,async what=>{
    const i=steps.indexOf(what)
    progress(5+(i+1)*9,(winter?'雪の駅と町を組み立て中: ':'駅と町を組み立て中: ')+what)
    await yieldPage()
  },{season:winter?'winter':'summer'})
  const eras:Record<string,any>={[ERA]:world,train}
  progress(42,'WASM に渡しています')
  await yieldPage()
  const sky:Record<string,Uint8Array>={}
  ERAS.forEach((e,i)=>sky[e]=skies[i])
  const sink=new WasmSink(M,sky)
  let last=performance.now()
  await walkScene(eras,{obstacles,walkways,layout:wasmLayout()},sink,async(done,total)=>{
    if(performance.now()-last>60){
      progress(42+40*done/total)
      last=performance.now()
      await yieldPage()
    }
  })
  // The baked clouds of the day sky (optional): light in the top half of the WebP, opacity
  // in the bottom half (bake/clouds-webp.mjs), unpacked to RGBA for tp_clouds.
  const CL=ERA==='day'?'clouds_day':'clouds_winter'   // the clear winter day has its own sky (no cumulus)
  if(ERA==='day'||ERA==='snowclear')try{
    const [meta,img,clear]=await Promise.all([fetch(`data/${CL}.json`).then(r=>r.json()),
      fetch(`data/${CL}.webp`).then(r=>r.blob()).then(b=>createImageBitmap(b)),fetchBytes(ERA==='day'?'data/clouds_clear.bin':'data/clouds_winter_clear.bin')])
    const w=meta.w,h=meta.h,cv=document.createElement('canvas');cv.width=w;cv.height=2*h
    const cx=cv.getContext('2d',{willReadFrequently:true})!;cx.drawImage(img,0,0)
    const px=cx.getImageData(0,0,w,2*h).data,rgba=new Uint8Array(w*h*4)
    for(let i=0;i<w*h;i++){const o=i*4;rgba[o]=px[o];rgba[o+1]=px[o+1];rgba[o+2]=px[o+2];rgba[o+3]=px[(w*h+i)*4]}
    const p=M._malloc(rgba.length),q=M._malloc(clear.length)
    heapU8().set(rgba,p);heapU8().set(clear,q)
    M.ccall('tp_clouds','number',['string','number','number','number','number','number','number','number','number'],[ERA,p,w,h,meta.e0,meta.e1,meta.scale,q,clear.length])
    M._free(p);M._free(q)
  }catch(e){console.warn('no clouds',e)}
  // Baked indirect light for the station area (optional).
  try{
    const gi=await fetchBytes(ERA==='day'?'data/gi.bin':ERA==='snowclear'?'data/gi_winter_clear.bin':'data/gi_winter.bin')
    const p=M._malloc(gi.length);heapU8().set(gi,p);M._tp_gi(p,gi.length);M._free(p)
  }catch(e){console.warn('no gi.bin',e)}
  progress(85,'光と影を計算中（事前計算した間接光と、空の見え具合）')
  await yieldPage()
  M.ccall('tp_finish',null,['string'],[startEra])
  progress(100,'')
  run(M)
}

const KEYS:Record<string,number>={KeyW:0,KeyA:1,KeyS:2,KeyD:3,ShiftLeft:4,ShiftRight:4,KeyC:5,
  ArrowLeft:6,ArrowRight:7,ArrowUp:8,ArrowDown:9,KeyQ:10,KeyE:11}

function nextSeason(){
  const p=new URLSearchParams(location.search),n=SEASONS[(SEASONS.indexOf(SEASON)+1)%SEASONS.length]
  if(n==='summer')p.delete('season');else p.set('season',n)
  location.search=p.toString()
}

function run(M:any){
  const view=$('view') as HTMLCanvasElement
  const ctx=view.getContext('2d')!
  // Say plainly how the picture is made: the view canvas is a plain 2D
  // canvas fed by the C++ rasterizer; WebGL/WebGPU are never requested.
  const probe=document.createElement('canvas')
  const glAvail=!!(probe.getContext('webgl2')||probe.getContext('webgl'))
  let gpuAvail=false
  ;(navigator as any).gpu?.requestAdapter().then((a:any)=>{gpuAvail=!!a},()=>{})
  const engine=$('engine')
  let engineAt=0
  document.body.classList.add('ready')
  const info=$('info')
  const STEPS=[.25,.33,.4,.5,.6,.75,1]
  let scale=Number(params.get('scale')??0)||.5
  let lastScale=0
  const adaptive=!params.get('scale')
  // Two modes (as in kamakura_crossing_wasm). Resolution (the default; G or the
  // button): draw every device pixel (up to 2x) while standing still, dropping
  // to the speed resolution only while walking or looking around. Speed
  // (?quality=0): the resolution steps down to keep a frame near 30 ms.
  const saved=(()=>{try{return localStorage.getItem('hida_quality')}catch{return null}})()
  let quality=params.has('quality')?params.get('quality')!=='0':saved!=='0'
  const fullRes=()=>Math.min(2,window.devicePixelRatio||1)
  let lastInput=-1e9,moveScale=.5
  const held=new Set<string>()
  function setQuality(on:boolean){
    quality=on
    scale=on?fullRes():moveScale
    lastScale=performance.now()
    try{localStorage.setItem('hida_quality',on?'1':'0')}catch{}
    // Falling snow (the overcast winter only) in the resolution mode; off in speed mode or with ?snowfall=0.
    M._tp_snowfall(on&&params.get('snowfall')!=='0'?1:0)
    $('quality').textContent=on?'速度優先にする (G)':'画質優先にする (G)'
  }
  setQuality(quality)
  $('quality').addEventListener('click',e=>{e.stopPropagation();setQuality(!quality)})
  $('season').textContent=SEASON==='summer'?'冬にする (Y)':SEASON==='winter'?'雪晴れにする (Y)':'夏にする (Y)'
  $('season').addEventListener('click',e=>{e.stopPropagation();nextSeason()})
  // Only movement keys count as moving (Shift alone, e.g. for Cmd+Shift+4
  // screenshots, must not drop the resolution).
  const MOVE=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','KeyQ','KeyE'])
  window.addEventListener('keydown',e=>{if(MOVE.has(e.code)&&!e.metaKey&&!e.ctrlKey&&!e.altKey)held.add(e.code)})
  window.addEventListener('keyup',e=>held.delete(e.code))
  window.addEventListener('blur',()=>held.clear())
  window.addEventListener('mousemove',()=>{if(document.pointerLockElement===view)lastInput=performance.now()})
  window.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')lastInput=performance.now()})
  let showInfo=params.get('perf')==='1'
  info.hidden=!showInfo

  const start=()=>{
    document.body.classList.remove('help')
    view.requestPointerLock?.()
  }
  view.addEventListener('click',start)
  $('help').addEventListener('click',start)
  window.addEventListener('mousemove',e=>{
    if(document.pointerLockElement===view)M._tp_look(e.movementX,e.movementY)
  })
  window.addEventListener('keydown',e=>{
    if(e.metaKey||e.ctrlKey||e.altKey)return
    if(e.code in KEYS){e.preventDefault();M._tp_key(KEYS[e.code],1);return}
    if(e.repeat)return
    if(e.code==='KeyT')M._tp_travel()
    else if(e.code==='KeyR')M._tp_restart()
    else if(e.code==='KeyH')document.body.classList.toggle('help')
    else if(e.code==='KeyF')toggleFull()
    else if(e.code==='KeyP'){showInfo=!showInfo;info.hidden=!showInfo}
    else if(e.code==='KeyG')setQuality(!quality)
    else if(e.code==='KeyY')nextSeason()
    else if(e.code==='Escape')document.body.classList.add('help')
  })
  window.addEventListener('keyup',e=>{if(e.code in KEYS)M._tp_key(KEYS[e.code],0)})
  window.addEventListener('blur',()=>{for(const k of Object.values(KEYS))M._tp_key(k,0)})
  $('full').addEventListener('click',e=>{e.stopPropagation();toggleFull()})

  // Touch: drag to look, hold a second finger to walk forward.
  const touches=new Map<number,{x:number,y:number}>()
  view.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse')return
    touches.set(e.pointerId,{x:e.clientX,y:e.clientY})
    document.body.classList.remove('help')
    if(touches.size>=2)M._tp_key(0,1)
  })
  view.addEventListener('pointermove',e=>{
    const t=touches.get(e.pointerId)
    if(!t)return
    M._tp_look((e.clientX-t.x)*1.6,(e.clientY-t.y)*1.6)
    t.x=e.clientX;t.y=e.clientY
  })
  const end=(e:PointerEvent)=>{touches.delete(e.pointerId);if(touches.size<2)M._tp_key(0,0)}
  view.addEventListener('pointerup',end)
  view.addEventListener('pointercancel',end)

  let prev=performance.now(),avg=40
  let img:ImageData|null=null
  function frame(now:number){
    const dt=Math.min(.072,(now-prev)/1000)
    prev=now
    if(held.size)lastInput=now
    if(quality)scale=now-lastInput<400?moveScale:fullRes()
    const cw=Math.max(1,Math.round(stage.clientWidth*scale)),ch=Math.max(1,Math.round(stage.clientHeight*scale))
    if(view.width!==cw||view.height!==ch){view.width=cw;view.height=ch}
    const t0=performance.now()
    const ptr=M._tp_frame(dt,cw,ch)
    // ImageData cannot wrap shared memory: copy the frame out.
    if(!img||img.width!==cw||img.height!==ch)img=new ImageData(cw,ch)
    img.data.set(heapU8().subarray(ptr,ptr+cw*ch*4))
    ctx.putImageData(img,0,0)
    const ms=performance.now()-t0
    avg=avg*.9+ms*.1
    if(adaptive&&!quality&&now-lastScale>1500){
      // Keep the frame near 30 ms with a few fixed resolution steps, changed
      // at most every 1.5 s. Rescaling every frame made the picture shimmer.
      const i=STEPS.indexOf(scale)
      if(avg>42&&i>0){scale=STEPS[i-1];lastScale=now}
      else if(avg<20&&i<STEPS.length-1){scale=STEPS[i+1];lastScale=now}
      moveScale=scale
    }
    const p=M._tp_info()>>2,f=heapF32()
    if(showInfo){
      info.textContent=`${cw}x${ch}  ${avg.toFixed(1)} ms  ${HIDA_THREADS} threads  `+
        `${f[p+1]} clusters  ${f[p+2]} tris  ${(f[p+3]/1000).toFixed(0)}k px  `+
        `x ${f[p+4].toFixed(2)} y ${f[p+10].toFixed(2)} z ${f[p+5].toFixed(2)}  scene ${f[p+9].toFixed(2)}M tris`
    }
    if(now-engineAt>500){
      engineAt=now
      engine.innerHTML=`描画: <b>WebGL・WebGPU なし</b> — CPU（C++→WASM, ${HIDA_THREADS} スレッド）で描いて Canvas 2D に転送 · `+
        `${quality?'画質優先':'速度優先'} ${cw}×${ch} ${avg.toFixed(0)} ms · このブラウザの WebGL ${glAvail?'あり':'なし'} / WebGPU ${gpuAvail?'あり':'なし'}（どちらも未使用）`
    }
    $('year').textContent=LABELS[eraNames[f[p+6]]]??''
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

boot().catch(e=>{
  console.error(e)
  status.textContent='エラー: '+(e?.message??e)
  document.body.classList.add('failed')
})
