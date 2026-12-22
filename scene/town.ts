// The town around the station. East of the tracks the land sits at the
// platform level (TOWN): the forecourt, roads and houses; west of the yard
// the fields at track level. Houses are two-storey with metal siding or
// plaster, coloured metal roofs with snow guards, aluminium windows, outdoor
// AC units and gas cylinders; concrete poles carry bundles of wires.
import * as T from 'three'
import { concrete, box, ground, gable, mat, rod, floor, random, canvasMat, siding, plaster, boards, paving, weeds,
  type Season } from './kit'
import { BLD, NB, TOWN } from './layout'

let r=random(20161)
const SNOW=0xf2f5f9
export const baseY=(x:number)=>x>7.3?TOWN:0

const WALLS=[
  ()=>siding('#d9d3c3',12),()=>siding('#c4c8c6',12),()=>siding('#e8e4d8',14),()=>siding('#9aa3a4',12),
  ()=>siding('#b9a98f',12),()=>plaster('#efe9dc'),()=>plaster('#e3dccb'),()=>boards('#5a4230'),()=>boards('#6e5640'),
]
const ROOFS=['#5b3a2e','#2f4a3a','#3a4656','#5f6366','#6e3b2b','#41494f','#7a5a3a']

let windowLit:T.Material,windowDark:T.Material,alu:T.Material,trim:T.Material
function fanFace(){
  return canvasMat(64,48,(c,w,h)=>{
    c.fillStyle='#e8e8e2';c.fillRect(0,0,w,h)
    c.fillStyle='#55595c';c.beginPath();c.arc(22,24,17,0,7);c.fill()
    c.strokeStyle='#999';c.lineWidth=1
    for(let i=0;i<8;i++){c.beginPath();c.moveTo(5,24+(i-4)*4);c.lineTo(39,24+(i-4)*4);c.stroke()}
    c.fillStyle='#ccc';c.fillRect(44,6,16,36)
  },{rough:.5})
}
let fan:T.Material

function windowSet(grp:T.Group,x:number,y:number,z:number,w:number,h:number,ry:number){
  const lit=r()<.4
  const wg=new T.Group()
  // Frame as a plate behind the glass, one mullion: few vertices, same look.
  box(wg,alu,0,0,-.01,w+.1,h+.1,.05)
  box(wg,lit?windowLit:windowDark,0,0,.02,w,h,.03)
  box(wg,alu,0,0,.04,.04,h,.02)
  if(r()<.35)box(wg,alu,w/2+.35,0,.03,.6,h+.1,.1)
  wg.position.set(x,y,z);wg.rotation.y=ry
  grp.add(wg)
}

function house(g:T.Group,x:number,z:number,w:number,d:number,floors:number,ry:number,season:Season){
  const winter=season==='winter'
  const h=floors*2.75+.3
  const grp=new T.Group()
  const wm=WALLS[Math.floor(r()*WALLS.length)]()
  const tone=ROOFS[Math.floor(r()*ROOFS.length)]
  const rm=winter?mat(SNOW,{rough:.95}):siding(tone,10,{roof:true})
  // Concrete footing, body, corner trims.
  box(grp,concrete('#9b978f',false),0,.25,0,w+.08,.5,d+.08)
  box(grp,wm,0,.5+h/2,0,w,h,d,{tile:1.2})
  for(const [sx,sz] of [[-1,-1],[1,-1],[-1,1],[1,1]])box(grp,trim,sx*w/2,.5+h/2,sz*d/2,.09,h,.09)
  if(floors>1)box(grp,trim,0,.5+2.9,0,w+.06,.08,d+.06)
  // Windows on the long sides and the front; a door with a little canopy.
  for(let f=0;f<floors;f++){
    const y=.5+1.0+f*2.75+.55
    for(const s of [-1,1]){
      const n=Math.max(1,Math.floor(d/3.4))
      for(let i=0;i<n;i++){
        if(r()<.2)continue
        const zz=-d/2+d*(i+.5)/n
        windowSet(grp,s*(w/2+.02),y,zz,1.2+r()*.6,1.0+r()*.3,s>0?Math.PI/2:-Math.PI/2)
      }
    }
    if(r()<.7)windowSet(grp,(r()-.5)*w*.4,y,d/2+.02,1.4,1.0,0)
  }
  const dx=(r()<.5?-1:1)*w*.25
  box(grp,mat(0x6b5845,{rough:.5}),dx,.5+1.05,d/2+.03,.95,2.1,.05)
  box(grp,alu,dx,.5+2.35,d/2+.45,1.6,.06,.9,{rx:.12})
  // Roof: coloured metal, with a ridge cap and rows of snow guards.
  const pitch=.38+r()*.2
  const rise=w/2*pitch
  gable(grp,rm,0,.5+h,0,w+1.1,d+1.0,rise,{under:wm,thick:winter?.4:.1,overhang:.5})
  if(!winter){
    box(grp,mat(0x3a3c3e,{rough:.5,metal:.4}),0,.5+h+rise+.12,0,.25,.1,d+1.0)
    const ang=Math.atan2(rise,w/2)
    for(const s of [-1,1])for(const k of [.45]){
      const t=k*(w/2+.55)
      box(grp,mat(0x2e3032,{rough:.5,metal:.5}),s*(w/2+.55-t),.5+h+rise*(1-(w/2+.55-t)/(w/2+.55))+.14,0,.05,.08,d+.8,{rz:-s*ang})
    }
  }
  // Outside things: an AC unit, gas cylinders, a downpipe.
  if(r()<.75){
    const ax=(r()-.5)*w*.6
    box(grp,mat(0xe3e3dc,{rough:.5}),ax,.5+.32,-d/2-.25,.8,.6,.3)
    const f=new T.Mesh(new T.PlaneGeometry(.78,.58),fan);f.position.set(ax,.5+.32,-d/2-.41);f.rotation.y=Math.PI;grp.add(f)
  }
  if(r()<.5)for(const k of [0,.4]){
    const c=new T.Mesh(new T.CylinderGeometry(.16,.16,1.2,10),mat(0x9aa0a2,{rough:.4,metal:.6}))
    c.position.set(w/2+.3,.5+.6,-d/4+k);grp.add(c)
  }
  box(grp,mat(0x8a8e90,{rough:.5,metal:.4}),w/2+.08,.5+h/2,d/2-.2,.07,h,.07)
  grp.position.set(x,baseY(x),z);grp.rotation.y=ry
  g.add(grp)
}

// A sheet-metal shed or garage.
function shed(g:T.Group,x:number,z:number,ry:number,season:Season){
  const grp=new T.Group()
  const w=3+r()*2,d=4+r()*3,h=2.6
  const wm=siding(['#8d9496','#a7957a','#6f7a72'][Math.floor(r()*3)],10)
  box(grp,wm,0,h/2,0,w,h,d,{tile:1.2})
  box(grp,season==='winter'?mat(SNOW,{rough:.95}):siding('#6a5a4a',10,{roof:true}),0,h+.15,0,w+.5,.12,d+.5,{rz:.12})
  grp.position.set(x,baseY(x),z);grp.rotation.y=ry
  g.add(grp)
}

// A white-walled storehouse (kura): namako lower wall, small windows, heavy roof.
function kura(g:T.Group,x:number,z:number,ry:number,season:Season){
  const grp=new T.Group()
  const w=4.5,d=6.5,h=5
  box(grp,concrete('#8e8a84',false),0,.25,0,w+.2,.5,d+.2)
  box(grp,plaster('#f3f0e8'),0,.5+h/2,0,w,h,d,{step:2,tile:1.5})
  const namako=canvasMat(64,64,(c,W,H)=>{
    c.fillStyle='#2a2b2d';c.fillRect(0,0,W,H)
    c.strokeStyle='#e8e6df';c.lineWidth=4
    c.beginPath();c.moveTo(0,0);c.lineTo(W,H);c.moveTo(W,0);c.lineTo(0,H);c.stroke()
  },{repeat:true,rough:.6})
  const b=box(grp,namako,0,.5+.8,0,w+.04,1.6,d+.04)
  const uv=b.geometry.attributes.uv,p=b.geometry.attributes.position,n=b.geometry.attributes.normal
  for(let i=0;i<uv.count;i++)uv.setXY(i,(Math.abs(n.getX(i))>.5?p.getZ(i):p.getX(i))/.5,p.getY(i)/.5)
  for(const s of [-1,1])box(grp,mat(0x222222,{rough:.6}),s*(w/2+.03),.5+3.6,0,.06,.8,.8)
  gable(grp,season==='winter'?mat(SNOW,{rough:.95}):mat(0x34383d,{rough:.55}),0,.5+h,0,w+1.2,d+1.0,1.6,{under:plaster('#f3f0e8'),thick:season==='winter'?.4:.2})
  grp.position.set(x,baseY(x),z);grp.rotation.y=ry
  g.add(grp)
}

// Concrete pole: crossarms, insulators, a transformer on some.
const poles:[number,number][]=[]
function pole(g:T.Group,x:number,z:number,h=10.5){
  const y0=baseY(x)
  const c=concrete('#a6a39c',false)
  const m=new T.Mesh(new T.CylinderGeometry(.12,.19,h,8),c)
  m.position.set(x,y0+h/2,z);g.add(m)
  const arm=mat(0x5d6164,{rough:.5,metal:.5}),ins=mat(0x6d4a3a,{rough:.3})
  for(const [y,w] of [[h-.4,1.6],[h-1.2,1.3],[h-2.6,1.0]]){
    box(g,arm,x,y0+y,z,w,.07,.07)
    for(const s of [-1,0,1])box(g,ins,x+s*w*.42,y0+y+.09,z,.07,.12,.07)
  }
  if(r()<.45){box(g,mat(0x8f979a,{rough:.5,metal:.4}),x+.38,y0+h-3.6,z,.5,.75,.5)}
  box(g,mat(0x5a5e60,{rough:.5}),x,y0+3.2,z+.14,.22,.4,.06)   // a small plate
  poles.push([x,z])
}
function wires(g:T.Group,line:[number,number][],h=10.5){
  const wm=mat(0x1b1b1b,{rough:.6})
  for(let i=0;i+1<line.length;i++){
    const [ax,az]=line[i],[bx,bz]=line[i+1]
    const ya=baseY(ax),yb=baseY(bx)
    const L=Math.hypot(bx-ax,bz-az),nx=-(bz-az)/L,nz=(bx-ax)/L
    for(const [y,o] of [[h-.4,-.67],[h-.4,0],[h-.4,.67],[h-1.2,-.55],[h-1.2,.55],[h-2.6,0],[h-2.6,.42]]){
      const sag=.35+.004*L
      let prev={x:ax+nx*o,y:ya+y+.1,z:az+nz*o}
      for(let k=1;k<=4;k++){
        const t=k/4
        const p={x:ax+(bx-ax)*t+nx*o,y:ya+(yb-ya)*t+y+.1-sag*4*t*(1-t),z:az+(bz-az)*t+nz*o}
        rod(g,wm,prev,p,.011,3);prev=p
      }
    }
  }
}

export function cedar(g:T.Group,x:number,z:number,h:number,season:Season,y=baseY(x)){
  const trunk=mat(0x4b3626,{rough:.9})
  const leaf=mat(season==='winter'?0x243326:0x22351f,{rough:.95,organic:true})
  box(g,trunk,x,y+h*.15,z,.4,h*.3,.4)
  for(const [k,s] of [[.25,1],[.5,.78],[.72,.52]]){
    const c=new T.Mesh(new T.ConeGeometry(h*.2*s,h*.42,7),leaf)
    c.position.set(x,y+h*k+h*.2,z);g.add(c)
  }
  if(season==='winter'){
    const s=new T.Mesh(new T.ConeGeometry(h*.12,h*.22,7),mat(SNOW,{rough:.95}))
    s.position.set(x,y+h*.92,z);g.add(s)
  }
}
function broadleaf(g:T.Group,x:number,z:number,h:number,season:Season){
  const y=baseY(x)
  const trunk=mat(0x5a4636,{rough:.9})
  box(g,trunk,x,y+h*.25,z,.3,h*.5,.3)
  const pick=Math.floor(r()*3)
  if(season==='winter'){
    for(let i=0;i<5;i++){const a=i*1.26;rod(g,trunk,{x,y:y+h*.45,z},{x:x+Math.cos(a)*h*.25,y:y+h*.85,z:z+Math.sin(a)*h*.25},.05,4)}
    return
  }
  const leaf=mat([0x4d6b34,0x587a3a,0x3f5d2e][pick],{rough:.95,organic:true})
  for(let i=0;i<3;i++){
    const s=new T.Mesh(new T.IcosahedronGeometry(h*(.22+.06*i),1),leaf)
    s.position.set(x+(i-1)*h*.12,y+h*(.62+.08*i),z+(i%2-.5)*h*.15);s.scale.set(1,.8,1);g.add(s)
  }
}

export function buildTown(g:T.Group,season:Season){
  r=random(20161)   // the same town in every season
  poles.length=0
  const winter=season==='winter'
  windowLit=mat(0x6b5a40,{emissive:0xffd49a,glow:1.4,lamp:true,rough:.2})
  windowDark=mat(0x28323a,{rough:.08,metal:.5})
  alu=mat(0xb8bcbd,{rough:.35,metal:.7})
  trim=mat(0x6b6660,{rough:.6})
  fan=fanFace()
  const asphalt=winter?mat(0xe3e8ee,{rough:.9}):mat(0x7d7a74,{map:'asphalt_02',rough:.9})
  const kerb=concrete('#a7a39b',false)
  // The raised land east of the tracks, with a retaining wall to the trackbed.
  ground(g,winter?mat(SNOW,{rough:.95}):weeds(),7.3,-320,320,320,TOWN-.04,5,8)
  box(g,concrete('#8f8c85'),7.35,TOWN/2,0,.3,TOWN,640,{tile:2,step:4})
  // Forecourt: brown pavers with white bands; roads with kerbs and lines.
  ground(g,winter?mat(0xe9edf2,{rough:.9}):paving(),BLD.x1,-24,48,24,TOWN+.01,4,1.5)
  const road=(x0:number,z0:number,x1:number,z1:number)=>{
    ground(g,asphalt,x0,z0,x1,z1,TOWN+.005,4,3)
    const alongZ=z1-z0>x1-x0
    if(alongZ){for(const x of [x0-.1,x1+.1])box(g,kerb,x,TOWN+.08,(z0+z1)/2,.2,.16,z1-z0,{step:4})}
    else for(const z of [z0-.1,z1+.1])box(g,kerb,(x0+x1)/2,TOWN+.08,z,x1-x0,.16,.2,{step:4})
    if(!winter){
      const line=mat(0xe8e6de,{rough:.6})
      if(alongZ)for(let z=z0+2;z<z1-2;z+=8)box(g,line,(x0+x1)/2,TOWN+.012,z,.15,.01,4)
      else for(let x=x0+2;x<x1-2;x+=8)box(g,line,x,TOWN+.012,(z0+z1)/2,4,.01,.15)
    }
  }
  road(27.6,-130,36,-24);road(27.6,24,36,150);road(48,-6,300,6)
  if(winter){
    // Wheel tracks and a cleared footpath show through; ploughed banks.
    const wet=mat(0x5d5c59,{map:'asphalt_02',rough:.35})
    for(const x of [30.2,33.4])ground(g,wet,x-.4,-130,x+.4,-24,TOWN+.015,4,3)
    for(const z of [-2.2,2.2])ground(g,wet,48,z-.4,300,z+.4,TOWN+.015,4,4)
    ground(g,paving(),BLD.x1+2.6,-1.8,46,1.8,TOWN+.015,3,1.5)
    for(const x of [26.6,37])box(g,mat(SNOW,{rough:.95}),x,TOWN+.35,-77,1.4,.7,106,{step:2})
    for(const z of [-7.2,7.2])box(g,mat(SNOW,{rough:.95}),174,TOWN+.35,z,250,.7,1.4,{step:2})
  }
  // Crosswalk from the forecourt to the east road.
  if(!winter)for(let z=-5;z<=5;z+=1)box(g,mat(0xeceae2,{rough:.6}),49.5,TOWN+.013,z,2.4,.01,.5)
  // Walking: the forecourt, the road north to the footbridge, the east road.
  floor(BLD.x1+2.7,-23.5,47.5,23.5,TOWN)
  floor(27.8,-130,35.8,-23,TOWN)
  floor(47,-5.5,90,5.5,TOWN)
  floor(27.8,23,35.8,60,TOWN)
  // The west end of the footbridge comes down by the fields.
  const west=NB.x0-2*NB.flight-NB.landing
  floor(west-12,-104,west+.05,-86,0)
  ground(g,asphalt,west-14,-98,west+2,-92,.01,4,2)
  // Taxi shelter and bicycle racks by the forecourt.
  const steel=mat(0x6d7578,{rough:.5,metal:.5})
  for(const z of [-16,-9])box(g,steel,40,TOWN+1.6,z,.15,3.2,.15)
  box(g,winter?mat(SNOW,{rough:.95}):siding('#4f7a62',10,{roof:true}),40,TOWN+3.25,-12.5,3,.12,9)
  for(let z=12;z<22;z+=.7){box(g,steel,21.2,TOWN+.4,z,.04,.6,.04)}
  box(g,steel,21.2,TOWN+.7,17,.05,.05,10)
  box(g,winter?mat(SNOW,{rough:.95}):siding('#7a7f80',10,{roof:true}),21.2,TOWN+2.5,17,2.6,.08,10.4,{rz:.08})
  for(const z of [12,22])box(g,steel,21.9,TOWN+1.25,z,.08,2.5,.08)
  broadleaf(g,44,10,5,season);broadleaf(g,45,-18,4.5,season)

  // Houses: east of the forecourt, along the roads, and across the tracks.
  const place=(x:number,z:number,ry:number)=>{
    const w=6+r()*3.5,d=7+r()*5,f=r()<.7?2:1
    house(g,x,z,w,d,f,ry,season)
    if(r()<.35)shed(g,x+(r()-.5)*6,z+(d/2+3)*(r()<.5?1:-1),ry,season)
  }
  for(let x=56;x<300;x+=11+r()*4){place(x,-14-r()*3,0);place(x,14+r()*3,Math.PI)}
  for(let z=-130;z<-30;z+=12+r()*3)place(43+r()*2,z,Math.PI/2)
  for(let z=30;z<150;z+=12+r()*3)place(43+r()*2,z,Math.PI/2)
  for(let z=-130;z<150;z+=13+r()*4){if(Math.abs(z)<32||(z>-125&&z<-45))continue;place(21-r()*1.5,z,-Math.PI/2)}
  // By the footbridge: a grove instead of houses, framing the view down the line.
  for(let z=-118;z<-50;z+=4.5+r()*3){
    if(z>-99&&z<-91)continue
    const x=19+r()*7
    if(r()<.8)broadleaf(g,x,z,6+r()*4,season);else cedar(g,x+4,z,12+r()*7,season)
  }
  for(let k=0;k<110;k++){
    const x=62+r()*250,z=-280+r()*560
    if(Math.abs(z)<24)continue
    place(x,z,Math.floor(r()*4)*Math.PI/2)
  }
  for(let k=0;k<50;k++){
    const x=-70-r()*170,z=-240+r()*480
    place(x,z,Math.floor(r()*4)*Math.PI/2)
  }
  for(let z=-70;z<80;z+=13+r()*5)place(-37-r()*4,z,Math.PI/2)
  kura(g,54,26,0,season);kura(g,60,27,0,season);kura(g,52,-27,Math.PI,season)
  // Poles and wires along the roads.
  const north:[number,number][]=[];for(let z=-140;z<=-22;z+=29)north.push([37,z])
  const south:[number,number][]=[];for(let z=24;z<=160;z+=29)south.push([37,z])
  const east:[number,number][]=[];for(let x=50;x<=300;x+=30)east.push([x,-7])
  const westL:[number,number][]=[];for(let z=-110;z<=90;z+=30)westL.push([-33,z])
  for(const line of [north,south,east,westL]){for(const p of line)pole(g,p[0],p[1]);wires(g,line)}
  // Groves: cedars behind the houses and by the shrine to the north-west.
  for(let k=0;k<90;k++){
    const a=r()*Math.PI*2,d=170+r()*150
    const x=Math.cos(a)*d,z=Math.sin(a)*d*1.5
    if(x>-30&&x<10)continue
    cedar(g,x,z,14+r()*10,season)
  }
  for(let k=0;k<30;k++)cedar(g,-48-r()*14,-130-r()*45,16+r()*9,season)
  for(let k=0;k<16;k++)broadleaf(g,-40-r()*20,-60+r()*40,5+r()*3,season)
}
