// Small building blocks for the station: textured boxes with world-scale UVs,
// materials, canvas textures, and the walking data (walkways, obstacles).
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

export type Season='summer'|'winter'
// The season the world is being built for (world/build.ts sets it before building).
export let SEASON:Season='summer'
export function setSeason(s:Season){SEASON=s}

// ---- surfaces (CC0 photos, loaded before the build starts)
const surfaces=new Map<string,T.Texture>()
export const SURFACES=['asphalt_02','ballast','ballast_light','concrete_floor','concrete_floor_worn_001','concrete_moss',
  'corrugated_iron','forest_floor','rusty_metal_04']
// Normal maps, for the WebGL viewer only (the software renderer lights per vertex).
export const NORMALS=['asphalt_02_nor','concrete_floor_nor','corrugated_iron_nor']
export async function loadSurfaces(read:(name:string)=>Promise<T.Texture>,normals=false){
  for(const n of SURFACES)if(!surfaces.has(n))surfaces.set(n,await read(n))
  if(normals)for(const n of NORMALS)if(!surfaces.has(n))surfaces.set(n,await read(n))
}
export function surface(name:string){
  const t=surfaces.get(name)
  if(!t)throw Error('surface not loaded: '+name)
  return t
}

// ---- materials, cached by their settings
const mats=new Map<string,T.MeshStandardMaterial>()
export type MatOpts={map?:string,rough?:number,metal?:number,emissive?:T.ColorRepresentation,glow?:number,
  side?:T.Side,lamp?:boolean,indoor?:boolean,opacity?:number,organic?:boolean,finish?:string}
export function mat(color:T.ColorRepresentation,o:MatOpts={}){
  const key=JSON.stringify([new T.Color(color).getHex(),o])
  let m=mats.get(key)
  if(!m){
    m=new T.MeshStandardMaterial({color,roughness:o.rough??.8,metalness:o.metal??0,
      map:o.map?surface(o.map):null,side:o.side??T.FrontSide})
    if(o.map&&surfaces.has(o.map+'_nor'))m.normalMap=surfaces.get(o.map+'_nor')!
    if(o.emissive!==undefined){m.emissive=new T.Color(o.emissive);m.emissiveIntensity=o.glow??1}
    if(o.opacity!==undefined&&o.opacity<1){m.transparent=true;m.opacity=o.opacity;m.depthWrite=false}
    if(o.lamp)m.userData.lamp=true
    if(o.indoor)m.userData.indoor=true
    if(o.organic)m.userData.organic=true
    if(o.finish)m.userData.finish=o.finish
    mats.set(key,m)
  }
  return m
}

// A material whose colour map is drawn on a 2D canvas (signs, plaster, tiles).
export const FONT='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif'

export function canvasMat(w:number,h:number,draw:(c:CanvasRenderingContext2D,w:number,h:number)=>void,
  o:{repeat?:boolean,glow?:number,lamp?:boolean,rough?:number,indoor?:boolean,clean?:boolean,metal?:number}={}){
  const cv=document.createElement('canvas') as HTMLCanvasElement
  cv.width=w;cv.height=h
  draw(cv.getContext('2d')!,w,h)
  const map=new T.CanvasTexture(cv)
  map.colorSpace=T.SRGBColorSpace
  if(o.repeat)map.wrapS=map.wrapT=T.RepeatWrapping
  const m=new T.MeshStandardMaterial({map,roughness:o.rough??.7})
  if(o.glow){m.emissive=new T.Color(0xffffff);m.emissiveMap=map;m.emissiveIntensity=o.glow}
  if(o.lamp)m.userData.lamp=true
  if(o.indoor)m.userData.indoor=true
  if(o.clean)m.userData.clean=true
  if(o.metal)m.metalness=o.metal
  return m
}

// ---- patina: the marks of use and weather, painted over a surface
// (after tokyo-platform's patina/surface: stains, streaks, cracks, gum, rust).
export type Patina={streaks?:number,stains?:number,cracks?:number,gum?:number,rust?:number,moss?:number,seed?:number}
export function paintPatina(c:CanvasRenderingContext2D,w:number,h:number,p:Patina){
  const r=random(p.seed??97)
  // Broad blotches: damp, dirt, uneven cure.
  for(let i=0;i<(p.stains??0)*18;i++){
    const x=r()*w,y=r()*h,rx=6+r()*w*.18,ry=4+r()*h*.12
    const g=c.createRadialGradient(x,y,0,x,y,Math.max(rx,ry))
    const a=.04+r()*.08
    g.addColorStop(0,`rgba(40,34,28,${a})`);g.addColorStop(1,'rgba(40,34,28,0)')
    c.fillStyle=g;c.beginPath();c.ellipse(x,y,rx,ry,r()*3,0,7);c.fill()
  }
  // Rain streaks running down from the top of the tile.
  for(let i=0;i<(p.streaks??0)*30;i++){
    const x=r()*w,len=h*(.2+r()*.8),wd=1+r()*3
    const g=c.createLinearGradient(0,0,0,len)
    g.addColorStop(0,`rgba(30,28,24,${.10+r()*.14})`);g.addColorStop(1,'rgba(30,28,24,0)')
    c.fillStyle=g;c.fillRect(x,0,wd,len)
  }
  // Hairline cracks: short random walks.
  c.lineCap='round'
  for(let i=0;i<(p.cracks??0)*8;i++){
    let x=r()*w,y=r()*h,a=r()*6.28
    c.strokeStyle=`rgba(25,22,20,${.25+r()*.25})`;c.lineWidth=.6+r()*.8
    c.beginPath();c.moveTo(x,y)
    for(let k=0;k<6+r()*14;k++){a+=(r()-.5)*1.2;x+=Math.cos(a)*(3+r()*6);y+=Math.sin(a)*(3+r()*6);c.lineTo(x,y)}
    c.stroke()
  }
  // Flattened chewing gum: small pale-dark dots on walked floors.
  for(let i=0;i<(p.gum??0)*60;i++){
    const x=r()*w,y=r()*h,s=1+r()*2.2
    c.fillStyle=r()<.7?`rgba(40,38,36,${.35+r()*.3})`:`rgba(210,205,195,${.3+r()*.3})`
    c.beginPath();c.ellipse(x,y,s,s*(.7+r()*.3),r()*3,0,7);c.fill()
  }
  // Rust: spots and short runs.
  for(let i=0;i<(p.rust??0)*24;i++){
    const x=r()*w,y=r()*h,s=1+r()*4
    c.fillStyle=`rgba(${120+r()*40|0},${60+r()*20|0},${30+r()*15|0},${.25+r()*.35})`
    c.beginPath();c.ellipse(x,y,s,s*.7,r()*3,0,7);c.fill()
    if(r()<.5){const g=c.createLinearGradient(0,y,0,y+12+r()*30);g.addColorStop(0,'rgba(120,60,30,.25)');g.addColorStop(1,'rgba(120,60,30,0)');c.fillStyle=g;c.fillRect(x-1,y,2,40)}
  }
  // Moss / algae along the bottom of the tile.
  if(p.moss){
    const g=c.createLinearGradient(0,h*.7,0,h)
    g.addColorStop(0,'rgba(60,80,40,0)');g.addColorStop(1,`rgba(60,80,40,${.25*p.moss})`)
    c.fillStyle=g;c.fillRect(0,h*.7,w,h*.3)
    for(let i=0;i<40*p.moss;i++){c.fillStyle=`rgba(${50+r()*30|0},${80+r()*30|0},${35+r()*15|0},${.2+r()*.3})`;c.beginPath();c.ellipse(r()*w,h*(.8+r()*.2),2+r()*6,1+r()*3,0,0,7);c.fill()}
  }
}

// Walked asphalt (platform tops): the photo with gum, stains, patches, cracks.
export function walkedAsphalt(tone='#77736d'){
  return cached('wa'+tone,()=>canvasMat(512,512,(c,w,h)=>{
    const src=surfaces.get('asphalt_02')?.image as any
    if(src)c.drawImage(src,0,0,w,h);else{c.fillStyle='#555';c.fillRect(0,0,w,h)}
    c.globalCompositeOperation='multiply';c.fillStyle=tone;c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over'
    // Two rectangular repairs in fresher, darker asphalt.
    const r=random(5)
    // Decades of repairs: patches of fresher and of older asphalt, sealed crack lines.
    for(let i=0;i<5;i++){c.fillStyle=`rgba(${r()<.5?'25,25,25':'120,112,100'},${.07+r()*.08})`;c.fillRect(r()*w*.8,r()*h*.8,30+r()*140,20+r()*90)}
    paintPatina(c,w,h,{stains:1.6,cracks:2.2,gum:1,moss:.3,seed:31})
    // oil and water marks (dark), a lighter worn path where people walk
    for(let i=0;i<7;i++){const x=r()*w,y=r()*h,rr=20+r()*60,gg=c.createRadialGradient(x,y,0,x,y,rr);gg.addColorStop(0,`rgba(15,14,12,${.25+r()*.25})`);gg.addColorStop(1,'rgba(15,14,12,0)');c.fillStyle=gg;c.fillRect(x-rr,y-rr,2*rr,2*rr)}
    {const gw=c.createLinearGradient(w*.3,0,w*.7,0);gw.addColorStop(0,'rgba(230,225,215,0)');gw.addColorStop(.5,'rgba(230,225,215,.12)');gw.addColorStop(1,'rgba(230,225,215,0)');c.fillStyle=gw;c.fillRect(0,0,w,h)}
  },{repeat:true,rough:.85}),true)
}
// Painted steel: faded paint, rust at the edges and bolts.
export function paintedSteel(tone='#6d7678'){
  return cached('ps'+tone,()=>canvasMat(128,128,(c,w,h)=>{
    c.fillStyle=tone;c.fillRect(0,0,w,h)
    speckle(c,w,h,600,.06,13)
    paintPatina(c,w,h,{stains:.8,rust:1.4,streaks:.6,seed:17})
  },{repeat:true,rough:.72,metal:.25}))   // old matte paint, not a mirror
}

// ---- surface patterns drawn on canvases (cached by their arguments)
const pats=new Map<string,T.MeshStandardMaterial>()
function cached(key:string,make:()=>T.MeshStandardMaterial,cleared=false){
  let m=pats.get(key);if(!m){m=make();if(cleared)m.userData.cleared=true;pats.set(key,m)}return m
}
function speckle(c:CanvasRenderingContext2D,w:number,h:number,n:number,a:number,seed:number){
  const r=random(seed)
  for(let i=0;i<n;i++){
    c.fillStyle=r()<.5?`rgba(0,0,0,${a*r()})`:`rgba(255,255,255,${a*r()})`
    c.fillRect(r()*w,r()*h,1+r()*2,1+r()*2)
  }
}
// Plaster / stucco in a given tone, with soft blotches.
export function plaster(tone='#ece6d6',o:{indoor?:boolean}={}){
  return cached('pl'+tone+o.indoor,()=>canvasMat(256,256,(c,w,h)=>{
    c.fillStyle=tone;c.fillRect(0,0,w,h)
    const r=random(11)
    for(let i=0;i<14;i++){c.fillStyle=`rgba(90,80,60,${.02+r()*.03})`;c.beginPath();c.ellipse(r()*w,r()*h,8+r()*30,6+r()*20,r()*3,0,7);c.fill()}
    speckle(c,w,h,1500,.06,3)
    if(!o.indoor)paintPatina(c,w,h,{streaks:1.1,stains:1.1,cracks:.5,seed:41})
  },{repeat:true,rough:.92,indoor:o.indoor}))
}
// Namako-kabe: black tiles set on the diagonal with raised white joints.
export function namako(){
  return cached('namako',()=>canvasMat(128,128,(c,w,h)=>{
    c.fillStyle='#2c3034';c.fillRect(0,0,w,h)
    speckle(c,w,h,800,.08,5)
    c.strokeStyle='#e9e6dc';c.lineWidth=7;c.lineCap='round'
    c.beginPath()
    for(let i=-w;i<=w*2;i+=w/2){c.moveTo(i,0);c.lineTo(i+h,h);c.moveTo(i,h);c.lineTo(i+h,0)}
    c.stroke()
  },{repeat:true,rough:.5}))
}
// Corrugated or ribbed metal siding / roofing in a paint colour, a bit faded.
export function siding(tone:string,ribs=8,o:{roof?:boolean}={}){
  return cached('sd'+tone+ribs+o.roof,()=>canvasMat(128,128,(c,w,h)=>{
    c.fillStyle=tone;c.fillRect(0,0,w,h)
    const step=w/ribs
    for(let x=0;x<w;x+=step){
      // On roofs the ribs run down the slope: across v instead of u.
      const g=o.roof?c.createLinearGradient(0,x,0,x+step):c.createLinearGradient(x,0,x+step,0)
      g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(.5,'rgba(0,0,0,.14)');g.addColorStop(1,'rgba(255,255,255,.12)')
      c.fillStyle=g;if(o.roof)c.fillRect(0,x,w,step);else c.fillRect(x,0,step,h)
    }
    // Rust and chalking.
    const r=random(tone.length*7+ribs)
    for(let i=0;i<10;i++){c.fillStyle=`rgba(${o.roof?110:90},${o.roof?60:70},40,${.03+r()*.05})`;c.fillRect(r()*w,r()*h,2+r()*6,10+r()*40)}
    speckle(c,w,h,600,.05,9)
    // Decades on: chalky fading, a patched sheet in another shade, rust runs from the laps.
    c.fillStyle=`rgba(255,250,240,${.05+r()*.05})`;c.fillRect(0,0,w,h)
    {const px=Math.floor(r()*4)*w/4;c.fillStyle=`rgba(${r()<.5?'40,30,25':'150,140,125'},${.12+r()*.1})`;c.fillRect(px,r()*h*.5,w/4,h*.5)}
    paintPatina(c,w,h,{rust:1.2,streaks:.6,stains:.7,seed:tone.length*5+ribs})
  },{repeat:true,rough:.74,metal:.2}))   // chalky old sheet
}
// Clapboard / vertical boards for old wooden houses.
export function boards(tone='#5a4230',vertical=true){
  return cached('bd'+tone+vertical,()=>canvasMat(128,128,(c,w,h)=>{
    c.fillStyle=tone;c.fillRect(0,0,w,h)
    const r=random(21)
    for(let i=0;i<w;i+=16){
      c.fillStyle=`rgba(0,0,0,${.25+r()*.1})`
      if(vertical)c.fillRect(i,0,1.5,h);else c.fillRect(0,i,w,1.5)
      c.fillStyle=`rgba(255,230,200,${r()*.06})`
      if(vertical)c.fillRect(i+3,0,10,h);else c.fillRect(0,i+3,w,10)
    }
    speckle(c,w,h,900,.08,4)
  },{repeat:true,rough:.85}))
}
// The forecourt: brown square pavers with white bands on a 3 m grid.
export function paving(){
  return cached('paving',()=>canvasMat(512,512,(c,w,h)=>{
    const r=random(31)
    const n=12,s=w/n
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const v=r()
      c.fillStyle=`rgb(${112+v*26|0},${94+v*20|0},${80+v*16|0})`;c.fillRect(x*s,y*s,s,s)
      c.fillStyle='rgba(40,30,25,.4)';c.fillRect(x*s,y*s,s,1.2);c.fillRect(x*s,y*s,1.2,s)
    }
    speckle(c,w,h,6000,.08,6)
    // Light granite bands, thin, on a 4 m grid.
    c.fillStyle='#a49e93';c.fillRect(0,0,w,s*.3);c.fillRect(0,0,s*.3,h)
    // Worn in: tyre and foot grime, damp patches, gum.
    paintPatina(c,w,h,{stains:1.2,gum:.6,cracks:.3,seed:57})
  },{repeat:true,rough:.8}))
}
// Unkempt ground: gravel and earth with clumps of weeds (or plain grass).
export function weeds(grass=false){
  return cached('weeds'+grass,()=>canvasMat(256,256,(c,w,h)=>{
    const r=random(grass?41:43)
    c.fillStyle=grass?'#5b6b3c':'#857b6a';c.fillRect(0,0,w,h)
    for(let i=0;i<30;i++){
      c.fillStyle=grass?`rgba(${70+r()*40|0},${90+r()*40|0},${40+r()*20|0},.18)`:`rgba(${70+r()*40|0},${85+r()*35|0},${50+r()*20|0},.28)`
      c.beginPath();c.ellipse(r()*w,r()*h,10+r()*40,8+r()*30,r()*3,0,7);c.fill()
    }
    for(let i=0;i<4000;i++){
      const v=r()
      c.fillStyle=grass?`rgba(${40+v*60|0},${60+v*70|0},${25+v*30|0},.6)`:(v<.6?`rgba(${120+v*80|0},${110+v*70|0},${95+v*60|0},.6)`:`rgba(60,80,40,.5)`)
      if(grass)c.fillRect(r()*w,r()*h,1,3+r()*4);else c.fillRect(r()*w,r()*h,1+r()*2,1+r()*2)
    }
  },{repeat:true,rough:.95}))
}

// Checkerboard vinyl tiles (the footbridge corridor).
export function checker(a:string,b:string,o:{indoor?:boolean}={}){
  return cached('ck'+a+b,()=>canvasMat(128,128,(c,w,h)=>{
    for(let y=0;y<2;y++)for(let x=0;x<2;x++){c.fillStyle=(x+y)%2?a:b;c.fillRect(x*w/2,y*h/2,w/2,h/2)}
    speckle(c,w,h,500,.06,2)
  },{repeat:true,rough:.35,indoor:o.indoor}))
}

// Plain grey concrete with fine speckle and faint form joints (the photo
// textures read brown in this light).
const concretes=new Map<string,T.MeshStandardMaterial>()
export function concrete(tone='#bdbab3',joint=true){
  const key=tone+joint
  let m=concretes.get(key)
  if(!m){
    const r=random(7)
    m=canvasMat(256,256,(c,w,h)=>{
      c.fillStyle=tone;c.fillRect(0,0,w,h)
      for(let i=0;i<5000;i++){
        const v=r()
        c.fillStyle=v<.5?`rgba(0,0,0,${.03+r()*.05})`:`rgba(255,255,255,${.03+r()*.05})`
        c.fillRect(r()*w,r()*h,1+r()*2,1+r()*2)
      }
      for(let i=0;i<8;i++){
        c.fillStyle=`rgba(80,70,60,${.03+r()*.04})`
        c.beginPath();c.ellipse(r()*w,r()*h,20+r()*50,10+r()*30,r()*3,0,7);c.fill()
      }
      if(joint){c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,0,w,2);c.fillRect(0,0,2,h)}
      // Weather: damp patches, hairline cracks, streaks from the top, a little moss at the foot.
      paintPatina(c,w,h,{stains:2,cracks:1.2,streaks:1.3,moss:1.2,seed:tone.length*13+(joint?1:0)})
      // chipped edges and spalls: small pale and dark flecks
      for(let i=0;i<60;i++){c.fillStyle=r()<.5?`rgba(225,220,210,${.25+r()*.3})`:`rgba(40,36,32,${.25+r()*.3})`;c.fillRect(r()*w,r()*h,1+r()*4,1+r()*3)}
    },{repeat:true,rough:.85})
    concretes.set(key,m)
  }
  return m
}

// ---- geometry
// UVs from the local position on each face, in metres / tile: textures keep
// their real size however the box is stretched.
export function worldUV(g:T.BufferGeometry,tile:number){
  const p=g.attributes.position,n=g.attributes.normal
  const uv=new Float32Array(p.count*2)
  for(let i=0;i<p.count;i++){
    const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i))
    let u,v
    if(ay>=ax&&ay>=az){u=p.getX(i);v=p.getZ(i)}
    else if(ax>=az){u=p.getZ(i);v=p.getY(i)}
    else{u=p.getX(i);v=p.getY(i)}
    uv[i*2]=u/tile;uv[i*2+1]=v/tile
  }
  g.setAttribute('uv',new T.BufferAttribute(uv,2))
  return g
}

// A box, subdivided so per-vertex sky light has some resolution on big faces.
export function boxGeo(w:number,h:number,d:number,tile=0,step=1.6){
  const s=(x:number)=>Math.max(1,Math.min(48,Math.ceil(x/step)))
  const g=new T.BoxGeometry(w,h,d,s(w),s(h),s(d))
  if(tile>0)worldUV(g,tile)
  return g
}

export function box(parent:T.Object3D,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number,
  o:{tile?:number,ry?:number,rx?:number,rz?:number,step?:number}={}){
  const mesh=new T.Mesh(boxGeo(w,h,d,o.tile??0,o.step),m)
  mesh.position.set(x,y,z)
  mesh.rotation.set(o.rx??0,o.ry??0,o.rz??0)
  parent.add(mesh)
  return mesh
}
// Box from its two corners (axis aligned).
export function span(parent:T.Object3D,m:T.Material,x0:number,y0:number,z0:number,x1:number,y1:number,z1:number,tile=0){
  return box(parent,m,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0),{tile})
}

const Y=new T.Vector3(0,1,0)
export function rod(parent:T.Object3D,m:T.Material,a:T.Vector3Like,b:T.Vector3Like,r:number,sides=8){
  const v=new T.Vector3(b.x-a.x,b.y-a.y,b.z-a.z)
  const mesh=new T.Mesh(new T.CylinderGeometry(r,r,v.length(),sides,1,true),m)
  mesh.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)
  mesh.quaternion.setFromUnitVectors(Y,v.normalize())
  parent.add(mesh)
  return mesh
}

// A flat grid in the xz plane at height y (top facing up).
export function ground(parent:T.Object3D,m:T.Material,x0:number,z0:number,x1:number,z1:number,y:number,tile:number,step=2){
  const w=x1-x0,d=z1-z0
  const g=new T.PlaneGeometry(w,d,Math.max(1,Math.ceil(w/step)),Math.max(1,Math.ceil(d/step)))
  g.rotateX(-Math.PI/2)
  g.translate((x0+x1)/2,y,(z0+z1)/2)
  // UVs in world metres so neighbouring patches line up.
  const p=g.attributes.position,uv=g.attributes.uv
  for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/tile,-p.getZ(i)/tile)
  const mesh=new T.Mesh(g,m)
  parent.add(mesh)
  return mesh
}

// A hipped roof over [x0,x1]x[z0,z1] from eaves height y, ridge along the
// longer side. Top faces only; an underside soffit can be added with `under`.
export function hipRoof(parent:T.Object3D,m:T.Material,x0:number,z0:number,x1:number,z1:number,y:number,rise:number,
  under?:T.Material,thick=.12){
  const w=x1-x0,d=z1-z0,cx=(x0+x1)/2,cz=(z0+z1)/2
  const alongZ=d>=w
  const h=(alongZ?w:d)/2
  // Ridge end points.
  const ra=alongZ?[cx,z0+h]:[x0+h,cz],rb=alongZ?[cx,z1-h]:[x1-h,cz]
  const top=y+rise
  const P=(x:number,yy:number,z:number)=>new T.Vector3(x,yy,z)
  const A=P(x0,y,z0),B=P(x1,y,z0),C=P(x1,y,z1),D=P(x0,y,z1)
  const R1=P(ra[0],top,ra[1]),R2=P(rb[0],top,rb[1])
  const tris:T.Vector3[][]=alongZ
    ?[[A,R1,B],[B,R1,R2],[B,R2,C],[C,R2,D],[D,R2,R1],[D,R1,A]]
    :[[A,R1,D],[A,B,R2],[A,R2,R1],[B,C,R2],[C,D,R1],[C,R1,R2]]
  const pos:number[]=[],uv:number[]=[]
  for(const t of tris){
    // Make every face look up.
    const n=new T.Vector3().subVectors(t[1],t[0]).cross(new T.Vector3().subVectors(t[2],t[0]))
    const tt=n.y<0?[t[0],t[2],t[1]]:t
    for(const p of tt){pos.push(p.x,p.y+thick,p.z)
      // UVs along the slope: x/z along the eave, the other across.
      uv.push((Math.abs(n.x)>Math.abs(n.z)?p.z:p.x)/2,(p.y-y)/1.2+(Math.abs(n.x)>Math.abs(n.z)?p.x:p.z)/2*0)}
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.computeVertexNormals()
  parent.add(new T.Mesh(g,m))
  // Fascia all round and a soffit underneath.
  const fascia=under??m
  box(parent,fascia,cx,y+thick/2,z0,w,thick+.04,.04);box(parent,fascia,cx,y+thick/2,z1,w,thick+.04,.04)
  box(parent,fascia,x0,y+thick/2,cz,.04,thick+.04,d);box(parent,fascia,x1,y+thick/2,cz,.04,thick+.04,d)
  if(under)box(parent,under,cx,y-.01,cz,w-.05,.02,d-.05,{step:2})
}

// A flat slab with an arched opening (for porches): width w, height h, the
// opening ow x oh with round top corners of radius r, extruded by depth.
export function archWall(parent:T.Object3D,m:T.Material,w:number,h:number,ow:number,oh:number,r:number,depth:number){
  const s=new T.Shape()
  s.moveTo(-w/2,0);s.lineTo(-ow/2,0);s.lineTo(-ow/2,oh-r)
  s.quadraticCurveTo(-ow/2,oh,-ow/2+r,oh);s.lineTo(ow/2-r,oh);s.quadraticCurveTo(ow/2,oh,ow/2,oh-r)
  s.lineTo(ow/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);s.closePath()
  const g=new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:8})
  g.translate(0,0,-depth/2)
  worldUV(g,1.5)
  const mesh=new T.Mesh(g,m)
  parent.add(mesh)
  return mesh
}

// A gable roof: ridge along z (or x when alongX), from eaves height y.
export function gable(parent:T.Object3D,m:T.Material,x:number,y:number,z:number,w:number,d:number,rise:number,
  o:{alongX?:boolean,thick?:number,under?:T.Material,overhang?:number}={}){
  const g=new T.Group()
  const t=o.thick??.12
  const half=w/2,slope=Math.hypot(half,rise),ang=Math.atan2(rise,half)
  for(const s of [-1,1]){
    const b=box(g,m,s*half/2,rise/2+t/2,0,slope,t,d,{rz:-s*ang,tile:2})
    b.userData.roof=s
  }
  // Gable ends (triangles), plastered.
  const tri=new T.Shape([new T.Vector2(-half,0),new T.Vector2(half,0),new T.Vector2(0,rise)])
  const tg=new T.ShapeGeometry(tri)
  for(const s of [-1,1]){
    const e=new T.Mesh(tg,o.under??m)
    e.position.set(0,0,s*(d/2-(o.overhang??.5)))
    if(s<0)e.rotation.y=Math.PI
    g.add(e)
  }
  g.position.set(x,y,z)
  if(o.alongX)g.rotation.y=Math.PI/2
  parent.add(g)
  return g
}

export function random(seed:number){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
}

// ---- walking
export type Walkway={x0:number,z0:number,x1:number,z1:number,y0:number,y1:number,axis:number}
export type Obstacle={x:number,z:number,w:number,d:number,y0:number,y1:number}
export const walkways:Walkway[]=[]
export const obstacles:Obstacle[]=[]
let recording=true
export function record(on:boolean){recording=on}
// While a part is built in its own frame and then turned half round (the
// station building), map its walkways into the caller's frame: (x,z) -> (ax-x, az-z).
let flip:{ax:number,az:number}|null=null
export function recordFlipped(f:{ax:number,az:number}|null){flip=f}
const fx=(x:number)=>flip?flip.ax-x:x, fz=(z:number)=>flip?flip.az-z:z
export function floor(x0:number,z0:number,x1:number,z1:number,y:number){
  x0=fx(x0);x1=fx(x1);z0=fz(z0);z1=fz(z1)
  if(recording)walkways.push({x0:Math.min(x0,x1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),z1:Math.max(z0,z1),y0:y,y1:y,axis:-1})
}
// Stairs or a ramp: height ya at the (xa|za) end, yb at the (xb|zb) end.
export function stairsX(xa:number,xb:number,z0:number,z1:number,ya:number,yb:number){
  xa=fx(xa);xb=fx(xb);z0=fz(z0);z1=fz(z1)
  if(recording)walkways.push({x0:xa,z0:Math.min(z0,z1),x1:xb,z1:Math.max(z0,z1),y0:ya,y1:yb,axis:0})
}
export function stairsZ(x0:number,x1:number,za:number,zb:number,ya:number,yb:number){
  x0=fx(x0);x1=fx(x1);za=fz(za);zb=fz(zb)
  if(recording)walkways.push({x0:Math.min(x0,x1),z0:za,x1:Math.max(x0,x1),z1:zb,y0:ya,y1:yb,axis:1})
}
export function block(x0:number,z0:number,x1:number,z1:number,y0:number,y1:number){
  x0=fx(x0);x1=fx(x1);z0=fz(z0);z1=fz(z1)
  if(recording)obstacles.push({x:(x0+x1)/2,z:(z0+z1)/2,w:Math.abs(x1-x0)/2,d:Math.abs(z1-z0)/2,y0,y1})
}

// Many small pieces of one material merged into one mesh (fewer draw calls / clusters).
// Pieces with their own UVs (leaf cards) keep them; others get zero UVs.
export function bunch(g:T.Group,m:T.Material,geos:T.BufferGeometry[]){
  if(!geos.length)return
  const mg=mergeGeometries(geos.map(x=>{
    if(!x.userData.keepUV){x.deleteAttribute('uv');x.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(x.attributes.position.count*2),2))}
    return x.index?x.toNonIndexed():x}),false)
  if(mg)g.add(new T.Mesh(mg,m))
}
export const at=(geo:T.BufferGeometry,x:number,y:number,z:number,sx=1,sy=1,sz=1,ry=0,rz=0,rx=0)=>{
  const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz))
  const c=geo.clone().applyMatrix4(m);c.userData={...geo.userData};return c
}

// Foliage as alpha-tested cards (both renderers cut them out): a texture of needle tufts
// (pine) or small leaves (azalea, hedge, broadleaf), tinted per shade class.
const leafTex=new Map<string,T.MeshStandardMaterial>()
export function leafMat(tone:number,kind:'needle'|'leaf'='leaf'){
  const key=tone+kind
  let m=leafTex.get(key)
  if(!m){
    const r=random(kind==='needle'?5:9)
    m=canvasMat(128,128,(c,w,h)=>{
      c.clearRect(0,0,w,h)
      const col=new T.Color(tone)
      const shade=(k:number)=>`rgb(${Math.min(255,col.r*255*k)|0},${Math.min(255,col.g*255*k)|0},${Math.min(255,col.b*255*k)|0})`
      if(kind==='needle'){
        // tufts of needles radiating from small centres
        for(let t=0;t<9;t++){
          const cx=16+r()*96,cy=16+r()*96
          for(let i=0;i<40;i++){const a=r()*6.283,L=8+r()*16;c.strokeStyle=shade(.6+r()*.7);c.lineWidth=1.2+r()*.8
            c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*L,cy+Math.sin(a)*L);c.stroke()}
        }
      }else{
        for(let i=0;i<70;i++){
          const x=12+r()*104,y=12+r()*104,a=r()*6.283,L=5+r()*7
          c.fillStyle=shade(.55+r()*.8)
          c.beginPath();c.ellipse(x,y,L,L*.5,a,0,7);c.fill()
        }
      }
    },{rough:.9})
    m.alphaTest=.5;m.side=T.DoubleSide;m.userData.organic=true
    // no mip-maps: the transparent (black) texels would bleed in and grey the leaves at a distance
    m.map!.generateMipmaps=false;m.map!.minFilter=T.LinearFilter
    leafTex.set(key,m)
  }
  return m
}

// Leafy clump: many small crossed cards in a ragged mound, with normals pointing out of the
// clump (so it shades as a volume), sorted into shade classes: interior / middle / crown.
export function leafy(out:T.BufferGeometry[][],r:()=>number,x:number,y:number,z:number,w:number,h:number,d:number){
  const card=new T.PlaneGeometry(1,1);card.userData.keepUV=true
  const n=Math.round(8+w*d*h*7)
  const cy=y+h*.45
  for(let k=0;k<n;k++){
    const a=r()*6.283,b=Math.acos(1-r()*1.6),rr=.5+.5*Math.sqrt(r())
    const px=Math.sin(b)*Math.cos(a)*rr,py=Math.cos(b)*rr,pz=Math.sin(b)*Math.sin(a)*rr
    const s=(.35+r()*.35)*Math.min(w,d,1.6)
    const shade=py<.3?0:py<.7?1:2
    const X=x+px*w*.5,Y=y+py*h,Z=z+pz*d*.5
    for(const extra of [0,1.5708]){
      const gq=at(card,X,Y,Z,s,s,s,r()*6.283+extra,(r()-.5)*1.2,(r()-.5)*1.2)
      const nrm=new T.Vector3(X-x,(Y-cy)*1.5,Z-z).normalize(),na=gq.attributes.normal
      for(let i=0;i<na.count;i++)na.setXYZ(i,nrm.x,nrm.y,nrm.z)
      out[Math.min(3,shade+(r()<.25?1:0))].push(gq)
    }
  }
}
