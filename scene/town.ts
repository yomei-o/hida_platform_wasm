// The town around the station: the forecourt and roads on the east side,
// houses with white plaster and dark wood, utility poles, cedar groves.
import * as T from 'three'
import { concrete, box, ground, gable, mat, rod, floor, random, canvasMat, type Season } from './kit'
import { BLD, NB } from './layout'

let r=random(20161)

function wallMats(){
  return [
    mat(0xeeeae0,{rough:.9}),   // white plaster
    mat(0xe6dfcf,{rough:.9}),
    mat(0x5b4231,{rough:.8}),   // dark cedar
    mat(0x7a6048,{rough:.8}),
    mat(0xcfc6b2,{rough:.9}),   // beige siding
    mat(0xb8bec0,{rough:.7,metal:.2}),
  ]
}
function roofMats(season:Season){
  if(season==='winter')return [mat(0xf4f7fb,{rough:.95})]
  return [
    mat(0x3c4148,{rough:.55}),  // kawara grey
    mat(0x2f3a4a,{rough:.5,metal:.3}),  // painted tin, blue
    mat(0x6a3b2c,{rough:.5,metal:.3}),  // painted tin, red-brown
    mat(0x4a4f46,{rough:.5,metal:.3}),
  ]
}

let windowLit:T.Material, windowDark:T.Material
function house(g:T.Group,x:number,z:number,w:number,d:number,floors:number,ry:number,season:Season,walls:T.Material[],roofs:T.Material[]){
  const h=floors*2.8
  const grp=new T.Group()
  const wm=walls[Math.floor(r()*walls.length)],rm=roofs[Math.floor(r()*roofs.length)]
  box(grp,mat(0x8e8a84,{rough:.9}),0,.2,0,w+.1,.4,d+.1)
  box(grp,wm,0,.4+h/2,0,w,h,d,{step:2})
  // Dark timber band between floors.
  if(floors>1)box(grp,mat(0x3d2c20,{rough:.8}),0,.4+2.8,0,w+.04,.18,d+.04)
  // Windows on the long sides, some lit after dark.
  for(let f=0;f<floors;f++)for(let k=-1;k<=1;k+=2)for(let i=0;i<Math.max(1,Math.floor(d/3.2));i++){
    const zz=-d/2+1.6+i*3.2
    if(zz>d/2-1)continue
    const lit=r()<.45
    box(grp,lit?windowLit:windowDark,k*(w/2+.02),.4+1.0+f*2.8+.6,zz,.04,1.1,1.3)
  }
  const pitch=.45+r()*.25
  gable(grp,rm,0,.4+h,0,w+1.0,d+1.0,w/2*pitch,{under:wm,thick:season==='winter'?.35:.12})
  grp.position.set(x,0,z);grp.rotation.y=ry
  g.add(grp)
}

// A white-walled storehouse (kura): black lower wall, small windows, heavy roof.
function kura(g:T.Group,x:number,z:number,ry:number,season:Season){
  const grp=new T.Group()
  const w=4.5,d=6.5,h=5
  box(grp,mat(0x8e8a84,{rough:.9}),0,.25,0,w+.2,.5,d+.2)
  box(grp,mat(0xf3f0e8,{rough:.95}),0,.5+h/2,0,w,h,d,{step:2})
  const namako=canvasMat(64,64,(c,W,H)=>{
    c.fillStyle='#2a2b2d';c.fillRect(0,0,W,H)
    c.strokeStyle='#e8e6df';c.lineWidth=4
    c.beginPath();c.moveTo(0,0);c.lineTo(W,H);c.moveTo(W,0);c.lineTo(0,H);c.stroke()
  },{repeat:true,rough:.6})
  const b=box(grp,namako,0,.5+.8,0,w+.04,1.6,d+.04)
  const uv=b.geometry.attributes.uv,p=b.geometry.attributes.position,n=b.geometry.attributes.normal
  for(let i=0;i<uv.count;i++)uv.setXY(i,(Math.abs(n.getX(i))>.5?p.getZ(i):p.getX(i))/.5,p.getY(i)/.5)
  for(const s of [-1,1])box(grp,mat(0x222222,{rough:.6}),s*(w/2+.03),.5+3.6,0,.06,.8,.8)
  gable(grp,season==='winter'?mat(0xf4f7fb,{rough:.95}):mat(0x34383d,{rough:.55}),0,.5+h,0,w+1.2,d+1.0,1.6,{under:mat(0xf3f0e8),thick:season==='winter'?.4:.2})
  grp.position.set(x,0,z);grp.rotation.y=ry
  g.add(grp)
}

function pole(g:T.Group,x:number,z:number,h=9){
  const c=mat(0x9a968e,{rough:.85})
  const m=new T.Mesh(new T.CylinderGeometry(.13,.18,h,8),c)
  m.position.set(x,h/2,z);g.add(m)
  box(g,mat(0x6b6b66,{rough:.6,metal:.4}),x,h-.6,z,1.4,.08,.08)
  box(g,mat(0x6a6e70,{rough:.6,metal:.3}),x+.35,h-2.0,z,.45,.6,.45)  // transformer
}
function wires(g:T.Group,pts:[number,number][],h=9){
  const wm=mat(0x1e1e1e,{rough:.6})
  for(let i=0;i+1<pts.length;i++){
    const [ax,az]=pts[i],[bx,bz]=pts[i+1]
    for(const o of [-.6,0,.6]){
      // A little sag: two segments meeting below the straight line.
      const mx=(ax+bx)/2,mz=(az+bz)/2
      const ox=o*Math.abs(bz-az)/Math.hypot(bx-ax,bz-az),oz=o*Math.abs(bx-ax)/Math.hypot(bx-ax,bz-az)
      rod(g,wm,{x:ax+ox,y:h-.6,z:az+oz},{x:mx+ox,y:h-1.0,z:mz+oz},.012,3)
      rod(g,wm,{x:mx+ox,y:h-1.0,z:mz+oz},{x:bx+ox,y:h-.6,z:bz+oz},.012,3)
    }
  }
}

export function cedar(g:T.Group,x:number,z:number,h:number,season:Season){
  const trunk=mat(0x4b3626,{rough:.9})
  const leaf=mat(season==='winter'?0x2b3b2c:0x2c4630,{rough:.95,organic:true})
  box(g,trunk,x,h*.15,z,.35,h*.3,.35)
  const c=new T.Mesh(new T.ConeGeometry(h*.2,h*.85,7),leaf)
  c.position.set(x,h*.2+h*.42,z);g.add(c)
  if(season==='winter'){
    const s=new T.Mesh(new T.ConeGeometry(h*.14,h*.35,7),mat(0xeef2f6,{rough:.95}))
    s.position.set(x,h*.2+h*.67,z);g.add(s)
  }
}
function broadleaf(g:T.Group,x:number,z:number,h:number,season:Season){
  const trunk=mat(0x5a4636,{rough:.9})
  box(g,trunk,x,h*.25,z,.3,h*.5,.3)
  const pick=Math.floor(r()*3)
  if(season==='winter'){
    // Bare branches.
    for(let i=0;i<5;i++){const a=i*1.26;rod(g,trunk,{x,y:h*.45,z},{x:x+Math.cos(a)*h*.25,y:h*.85,z:z+Math.sin(a)*h*.25},.05,4)}
    return
  }
  const leaf=mat([0x4d6b34,0x587a3a,0x3f5d2e][pick],{rough:.95,organic:true})
  const s=new T.Mesh(new T.IcosahedronGeometry(h*.32,1),leaf)
  s.position.set(x,h*.68,z);s.scale.set(1,.8,1);g.add(s)
}

export function buildTown(g:T.Group,season:Season){
  r=random(20161)   // the same town in every season
  windowLit=mat(0x6b5a40,{emissive:0xffd49a,glow:1.4,lamp:true,rough:.2})
  windowDark=mat(0x2a3036,{rough:.15,metal:.3})
  const walls=wallMats(),roofs=roofMats(season)
  const snow=season==='winter'
  const asphalt=snow?mat(0xe3e8ee,{rough:.9}):mat(0x8a8780,{map:'asphalt_02',rough:.9})
  const pave=snow?mat(0xe9edf2,{rough:.9}):concrete('#8f8c86')
  // Forecourt and roads.
  ground(g,pave,BLD.x1,-24,48,24,.01,3,2)
  ground(g,asphalt,27.6,-130,36,-24,.01,4,2)
  ground(g,asphalt,27.6,24,36,150,.01,4,3)
  ground(g,asphalt,48,-6,260,6,.01,4,4)
  if(snow){
    // Wheel tracks and a cleared footpath show through.
    const wet=mat(0x6d6c69,{map:'asphalt_02',rough:.5})
    for(const x of [30.2,33.4])ground(g,wet,x-.35,-130,x+.35,-24,.015,4,3)
    for(const z of [-2.2,2.2])ground(g,wet,48,z-.35,260,z+.35,.015,4,4)
    ground(g,concrete('#8a8781'),21.7,-1.6,46,1.6,.015,3,2)
  }
  // Walking: the forecourt, the road north to the footbridge, the east road.
  floor(21.75,-23.5,47.5,23.5,0)
  floor(27.8,-130,35.8,-23,0)
  floor(47,-5.5,90,5.5,0)
  floor(27.8,23,35.8,60,0)
  // The west end of the footbridge comes down by the fields.
  const west=NB.x0-2*NB.flight-NB.landing
  floor(west-12,-104,west+.05,-86,0)
  ground(g,asphalt,west-14,-98,west+2,-92,.01,4,2)
  // A taxi stand roof and a few things on the forecourt.
  const steel=mat(0x7d8689,{rough:.5,metal:.5})
  for(const z of [-14,-8])box(g,steel,40,1.6,z,.15,3.2,.15)
  box(g,snow?mat(0xf3f6fa,{rough:.95}):mat(0x5b6568,{rough:.5,metal:.4}),40,3.25,-11,3,.12,8)
  box(g,mat(0xc8c2b4,{rough:.9}),44,.3,10,4,.6,6)            // planter
  for(const [x,z] of [[43,8.5],[45,11.5]])broadleaf(g,x,z,4,season)

  // Houses: east of the forecourt, along the roads, and across the tracks.
  const place=(x:number,z:number,ry:number)=>{
    const w=6+r()*3.5,d=7+r()*5,f=r()<.6?2:1
    house(g,x,z,w,d,f,ry,season,walls,roofs)
  }
  for(let x=54;x<250;x+=11+r()*4){place(x,-14-r()*3,0);place(x,14+r()*3,0)}
  for(let z=-130;z<-30;z+=12+r()*3)place(43+r()*2,z,Math.PI/2)
  for(let z=30;z<150;z+=12+r()*3)place(43+r()*2,z,Math.PI/2)
  for(let z=-130;z<150;z+=13+r()*4){if(Math.abs(z)<30||(z>-108&&z<-82))continue;place(22-r()*1.5,z,Math.PI/2)}
  for(let k=0;k<70;k++){
    const x=60+r()*240,z=-260+r()*520
    if(Math.abs(z)<24)continue
    place(x,z,Math.floor(r()*2)*Math.PI/2)
  }
  for(let k=0;k<40;k++){
    const x=-70-r()*160,z=-220+r()*440
    place(x,z,Math.floor(r()*2)*Math.PI/2)
  }
  for(let z=-70;z<80;z+=14+r()*6)place(-36-r()*4,z,0)
  kura(g,52,26,0,season);kura(g,58,27,0,season);kura(g,52,-27,Math.PI,season)
  // Utility poles and wires along the roads.
  const north:[number,number][]=[];for(let z=-130;z<=-25;z+=30)north.push([36.4,z])
  const east:[number,number][]=[];for(let x=50;x<=260;x+=30)east.push([x,-6.6])
  for(const p of [...north,...east])pole(g,p[0],p[1])
  wires(g,north);wires(g,east)
  // Groves: cedars behind the houses, a few broadleaf trees.
  for(let k=0;k<70;k++){
    const a=r()*Math.PI*2,d=180+r()*170
    const x=Math.cos(a)*d*1.0,z=Math.sin(a)*d*1.4
    if(x>-30&&x<10)continue
    cedar(g,x,z,12+r()*10,season)
  }
  for(let k=0;k<22;k++)cedar(g,-48-r()*10,-130-r()*40,14+r()*8,season)
  for(let k=0;k<14;k++)broadleaf(g,-40-r()*20,-60+r()*40,5+r()*3,season)
}
