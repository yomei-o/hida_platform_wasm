// Small building blocks for the station: textured boxes with world-scale UVs,
// materials, canvas textures, and the walking data (walkways, obstacles).
import * as T from 'three'

export type Season='summer'|'winter'

// ---- surfaces (CC0 photos, loaded before the build starts)
const surfaces=new Map<string,T.Texture>()
export const SURFACES=['asphalt_02','ballast','concrete_floor','concrete_floor_worn_001','concrete_moss',
  'corrugated_iron','forest_floor','rusty_metal_04']
export async function loadSurfaces(read:(name:string)=>Promise<T.Texture>){
  for(const n of SURFACES)if(!surfaces.has(n))surfaces.set(n,await read(n))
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
export function canvasMat(w:number,h:number,draw:(c:CanvasRenderingContext2D,w:number,h:number)=>void,
  o:{repeat?:boolean,glow?:number,lamp?:boolean,rough?:number,indoor?:boolean}={}){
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
  return m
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
export function floor(x0:number,z0:number,x1:number,z1:number,y:number){
  if(recording)walkways.push({x0:Math.min(x0,x1),z0:Math.min(z0,z1),x1:Math.max(x0,x1),z1:Math.max(z0,z1),y0:y,y1:y,axis:-1})
}
// Stairs or a ramp: height ya at the (xa|za) end, yb at the (xb|zb) end.
export function stairsX(xa:number,xb:number,z0:number,z1:number,ya:number,yb:number){
  if(recording)walkways.push({x0:xa,z0:Math.min(z0,z1),x1:xb,z1:Math.max(z0,z1),y0:ya,y1:yb,axis:0})
}
export function stairsZ(x0:number,x1:number,za:number,zb:number,ya:number,yb:number){
  if(recording)walkways.push({x0:Math.min(x0,x1),z0:za,x1:Math.max(x0,x1),z1:zb,y0:ya,y1:yb,axis:1})
}
export function block(x0:number,z0:number,x1:number,z1:number,y0:number,y1:number){
  if(recording)obstacles.push({x:(x0+x1)/2,z:(z0+z1)/2,w:Math.abs(x1-x0)/2,d:Math.abs(z1-z0)/2,y0,y1})
}
