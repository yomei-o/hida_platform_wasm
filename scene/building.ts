// The station building, after photos of the real one: a cream stucco hall
// with a green metal hipped roof, a cross gable over the entrance with a
// curved (gambrel) profile and paired arched windows, an arched porch,
// namako-kabe (black and white diagonal tiles) along the foot of the walls,
// a brown pent roof over the ground-floor windows, a low annex to the south
// with the station's name board on its roof, and the paved forecourt.
import * as T from 'three'
import { box, span, ground, mat, canvasMat, floor, block, plaster, namako, siding, paving, hipRoof, archWall, concrete, random, leafy, bunch, leafMat, walkedAsphalt, paintPatina,
  FONT, type Season } from './kit'
import { PLAT, TOWN, BLD, P1 } from './layout'

const SNOW=0xf2f5f9
function lampMat(){return mat(0xf4f1e6,{emissive:0xfff1d6,glow:2.6,lamp:true,rough:.4})}

type Opening={a:number,b:number,y0:number,y1:number}
// A wall along z (at x) or along x (at z), from y0 to y1, with openings.
export function wall(g:T.Group,m:T.Material,alongZ:boolean,at:number,a:number,b:number,y0:number,y1:number,t:number,open:Opening[]){
  const piece=(p:number,q:number,ya:number,yb:number)=>{
    if(q-p<.01||yb-ya<.01)return
    if(alongZ)box(g,m,at,(ya+yb)/2,(p+q)/2,t,yb-ya,q-p,{tile:3.2})
    else box(g,m,(p+q)/2,(ya+yb)/2,at,q-p,yb-ya,t,{tile:3.2})   // large: the stains must not repeat visibly
  }
  let p=a
  for(const o of [...open].sort((x,y)=>x.a-y.a)){
    piece(p,o.a,y0,y1);piece(o.a,o.b,y0,y0+o.y0);piece(o.a,o.b,y0+o.y1,y1)
    p=o.b
  }
  piece(p,b,y0,y1)
}

// A window: aluminium frame, mullion, glass that glows warm after dark.
function windowAt(g:T.Group,alongZ:boolean,at:number,s:number,a:number,b:number,y0:number,y1:number,frameM:T.Material,glassM:T.Material){
  const c=(a+b)/2,w=b-a,h=y1-y0,yc=(y0+y1)/2
  const put=(off:number,ww:number,hh:number,dd:number,m:T.Material,dy=0)=>{
    if(alongZ)box(g,m,at+s*off,yc+dy,c,dd,hh,ww);else box(g,m,c,yc+dy,at+s*off,ww,hh,dd)
  }
  // Set back 0.15 m in the wall: the reveal and the sill throw a shadow
  // line under a low sun, so the walls are not flat paint.
  put(-.16,w,h,.02,glassM)
  put(-.13,w+.1,.07,.08,frameM,h/2);put(-.13,w+.1,.07,.08,frameM,-h/2)
  const side=(d:number)=>{if(alongZ)box(g,frameM,at-s*.13,yc,c+d,.08,h,.06);else box(g,frameM,c+d,yc,at-s*.13,.06,h,.08)}
  side(-w/2);side(w/2);side(0)
  put(.06,w+.2,.06,.14,frameM,-h/2-.04)   // sill
}

// An arched window (for the gable): glass with a round top in a white frame.
function archWindow(g:T.Group,x:number,y:number,z:number,w:number,h:number,glassM:T.Material,frameM:T.Material){
  const shape=(ww:number,hh:number)=>{
    const s=new T.Shape(),r=ww/2
    s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,hh-r);s.absarc(0,hh-r,r,0,Math.PI,false);s.closePath()
    return new T.ShapeGeometry(s,10)
  }
  const f=new T.Mesh(shape(w+.18,h+.09),frameM);f.position.set(x+.04,y-.09,z);f.rotation.y=Math.PI/2;g.add(f)
  const q=new T.Mesh(shape(w,h),glassM);q.position.set(x+.06,y,z);q.rotation.y=Math.PI/2;g.add(q)
  box(g,frameM,x+.07,y+(h-w/2)/2,z,.03,h-w/2,.05)
  box(g,frameM,x+.07,y+h*.45,z,.03,.05,w)
}

// The station's name over the annex (as on the building: white board, dark letters).
function nameBoardMat(){
  return canvasMat(1024,224,(c,w,h)=>{
    c.fillStyle='#f6f6f2';c.fillRect(0,0,w,h)
    c.fillStyle='#1f2226';c.textAlign='center';c.textBaseline='middle'
    c.font=`800 128px ${FONT}`;c.fillText('飛 騨 古 川 駅',w/2+40,88)
    c.font=`600 40px ${FONT}`;c.fillText('H I D A F U R U K A W A   S T A T I O N',w/2+40,182)
  },{rough:.5,clean:true})
}

// Main hall roof with the cross gable at the front (gambrel profile).
function crossGable(g:T.Group,roofM:T.Material,wallM:T.Material,xBack:number,xFront:number,zc:number,eave:number,winter:boolean){
  // Profile (z offset, height over the eave), symmetric.
  const prof:[number,number][]=[[-3.9,-.1],[-3.45,1.35],[-1.9,2.75],[0,3.25],[1.9,2.75],[3.45,1.35],[3.9,-.1]]
  const len=xFront-xBack
  for(let i=0;i+1<prof.length;i++){
    const [za,ya]=prof[i],[zb,yb]=prof[i+1]
    const dz=zb-za,dy=yb-ya,L=Math.hypot(dz,dy)
    const m=box(g,roofM,(xBack+xFront)/2,eave+(ya+yb)/2+.07,zc+(za+zb)/2,len,.12,L+.04,{rx:-Math.atan2(dy,dz)})
    void m
    if(winter&&Math.abs(dy/dz)<1.2)box(g,mat(SNOW,{rough:.95}),(xBack+xFront)/2,eave+(ya+yb)/2+.22,zc+(za+zb)/2,len,.2,L,{rx:-Math.atan2(dy,dz)})
  }
  // The gable wall, inset under the roof's edge.
  const s=new T.Shape()
  const k=.92
  s.moveTo(prof[0][0]*k,-.6)
  for(const [z,y] of prof)s.lineTo(z*k,Math.max(-.6,y-.12))
  s.lineTo(prof[prof.length-1][0]*k,-.6);s.closePath()
  const gw=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:false}),wallM)
  gw.rotation.y=Math.PI/2;gw.position.set(xFront-.35,eave,zc);g.add(gw)
  // Bargeboards: dark brown trim following the curve.
  const trim=mat(0x4a3324,{rough:.7})
  for(let i=0;i+1<prof.length;i++){
    const [za,ya]=prof[i],[zb,yb]=prof[i+1]
    const dz=zb-za,dy=yb-ya,L=Math.hypot(dz,dy)
    box(g,trim,xFront+.02,eave+(ya+yb)/2,zc+(za+zb)/2,.08,.22,L,{rx:-Math.atan2(dy,dz)})
  }
}

export function buildBuilding(g:T.Group,season:Season){
  const winter=season==='winter'
  const {x0,x1,z0,z1}=BLD
  const cream=plaster('#bdb4a0'),inner=plaster('#efe9d9',{indoor:true})
  const brown=mat(0x4d3526,{rough:.7})
  const frameM=mat(0x5a4636,{rough:.45,metal:.4})
  const glassM=mat(0x22303a,{rough:.06,metal:.5,emissive:0xffdcaa,glow:.55,lamp:true})
  const roofGreen=winter?mat(SNOW,{rough:.95}):siding('#56766a',10,{roof:true})
  const roofBrown=winter?mat(SNOW,{rough:.95}):siding('#4a3a31',10,{roof:true})
  const white=mat(0xf3f1ea,{rough:.6})
  const nk=namako()
  const F=PLAT,eave=F+4.3,t=.22
  // Foundation to the platform / forecourt level.
  span(g,concrete('#857f75',false),x0,0,z0,x1,F,z1,2)   // an old stained foundation
  // ---- walls of the main hall
  const W=(a:number,b:number):Opening=>({a,b,y0:1.0,y1:2.4})
  const front=[W(-8.9,-6.9),W(-6.2,-4.4),{a:-2.2,b:2.2,y0:0,y1:2.6},W(4.4,6.2),W(6.9,8.9)]
  const back=[W(-8.6,-6.6),{a:-2.0,b:2.0,y0:0,y1:2.6},W(5.0,7.0)]
  wall(g,cream,true,x1-t/2,z0,z1,F,eave,t,front)
  wall(g,cream,true,x0+t/2,z0,z1,F,eave,t,back)
  wall(g,cream,false,z0+t/2,x0+t,x1-t,F,eave,t,[W(9.0,11.0),W(13.5,15.5)])
  wall(g,cream,false,z1-t/2,x0+t,x1-t,F,eave,t,[{a:13.6,b:15.4,y0:0,y1:2.3}])
  for(const o of front)if(o.y0>0)windowAt(g,true,x1,1,o.a,o.b,F+o.y0,F+o.y1,frameM,glassM)
  for(const o of back)if(o.y0>0)windowAt(g,true,x0,-1,o.a,o.b,F+o.y0,F+o.y1,frameM,glassM)
  windowAt(g,false,z0,-1,9.0,11.0,F+1.0,F+2.4,frameM,glassM);windowAt(g,false,z0,-1,13.5,15.5,F+1.0,F+2.4,frameM,glassM)
  // Inside faces, lit by the room lights.
  for(const z of [z0+t+.01,z1-t-.01])box(g,inner,(x0+x1)/2,F+2.0,z,x1-x0-2*t,4.0,.02)
  // Namako-kabe along the foot of the front and the ends, with a white cap.
  const skirt=(alongZ:boolean,at:number,a:number,b:number,s:number)=>{
    if(b-a<.1)return
    const m=alongZ?box(g,nk,at+s*.03,F+.5,(a+b)/2,.04,1.0,b-a):box(g,nk,(a+b)/2,F+.5,at+s*.03,b-a,1.0,.04)
    const uv=m.geometry.attributes.uv,p=m.geometry.attributes.position
    for(let i=0;i<uv.count;i++)uv.setXY(i,(alongZ?p.getZ(i):p.getX(i))/.5,p.getY(i)/.5)
    if(alongZ)box(g,white,at+s*.06,F+1.02,(a+b)/2,.08,.07,b-a);else box(g,white,(a+b)/2,F+1.02,at+s*.06,b-a,.07,.08)
  }
  for(const [a,b] of [[z0,-2.2],[2.2,z1]])skirt(true,x1,a,b,1)
  skirt(false,z0,x0,x1,-1)
  // Brown pent roof over the ground-floor windows, either side of the porch.
  for(const [a,b] of [[z0-.3,-3.1],[3.1,z1+.3]]){
    box(g,winter?mat(SNOW,{rough:.95}):brown,x1+.45,F+3.05,(a+b)/2,1.0,.08,b-a,{rz:-.22})
    box(g,brown,x1+.92,F+2.94,(a+b)/2,.06,.16,b-a)
  }
  // Main roof (hipped, green) and the cross gable over the entrance.
  hipRoof(g,roofGreen,x0-.6,z0-.6,x1+.6,z1+.6,eave,3.3,brown,.12)
  crossGable(g,roofGreen,cream,x1-5.5,x1+.55,0,eave,winter)
  archWindow(g,x1-.12,eave+.35,-.65,1.0,1.45,glassM,white)
  archWindow(g,x1-.12,eave+.35,.65,1.0,1.45,glassM,white)
  box(g,brown,x1+.03,eave-.05,0,.1,.18,7.3)
  // Small upper windows under the eaves of the ends.
  for(const z of [z0-.02,z1+.02])for(const x of [9.5,15.0])box(g,glassM,x,eave-.55,z,1.1,.5,.03)
  // ---- the arched porch
  const pz=3.2,px=x1+2.6
  const pg=new T.Group()
  const aw=archWall(pg,cream,2*pz,3.55,4.3,2.95,1.1,.32)
  void aw
  pg.position.set(px,F,0);pg.rotation.y=Math.PI/2;g.add(pg)
  for(const s of [-1,1]){
    box(g,cream,(x1+px)/2,F+1.78,s*(pz-.16),px-x1,3.55,.32,{tile:1.5})
    // Namako on the pillar fronts and sides.
    const m=box(g,nk,px+.17,F+.55,s*(pz-.47),.04,1.1,.95)
    const uv=m.geometry.attributes.uv,p=m.geometry.attributes.position
    for(let i=0;i<uv.count;i++)uv.setXY(i,p.getZ(i)/.5,p.getY(i)/.5)
    box(g,white,px+.2,F+1.12,s*(pz-.47),.08,.07,1.0)
    const m2=box(g,nk,(x1+px)/2,F+.55,s*(pz+.03),px-x1-.1,1.1,.04)
    const uv2=m2.geometry.attributes.uv,p2=m2.geometry.attributes.position
    for(let i=0;i<uv2.count;i++)uv2.setXY(i,p2.getX(i)/.5,p2.getY(i)/.5)
  }
  // Flat porch roof with a brown fascia; the ceiling inside.
  box(g,winter?mat(SNOW,{rough:.95}):mat(0x6d6a64,{rough:.8}),(x1+px)/2+.1,F+3.62,0,px-x1+.4,.14,2*pz+.4)
  box(g,brown,px+.27,F+3.55,0,.08,.26,2*pz+.4)
  box(g,mat(0xe9e4d6,{rough:.9}),(x1+px)/2,F+3.42,0,px-x1,.04,2*pz-.6)
  box(g,lampMat(),(x1+px)/2,F+3.38,0,.5,.04,.5)
  // Glass doors in the facade.
  const door=mat(0x2a3540,{rough:.05,metal:.4,opacity:.45})
  box(g,door,x1-.05,F+1.3,0,.03,2.6,4.2)
  box(g,frameM,x1-.04,F+1.3,0,.06,2.6,.08);box(g,frameM,x1-.04,F+2.6,0,.08,.1,4.4)
  // ---- the annex to the south: one storey, brown hipped roof, the name board
  const ax0=x0+1.0,ax1=x1-.6,az0=z1,az1=z1+12,aeave=F+3.2
  const AW=(a:number,b:number):Opening=>({a,b,y0:.95,y1:2.25})
  const afront=[AW(12.8,15.4),AW(16.4,19.6),{a:20.4,b:21.3,y0:0,y1:2.2}]
  wall(g,cream,true,ax1-t/2,az0,az1,F,aeave,t,afront)
  wall(g,cream,true,ax0+t/2,az0,az1,F,aeave,t,[AW(14,17)])
  wall(g,cream,false,az1-t/2,ax0,ax1,F,aeave,t,[AW(10.5,13)])
  for(const o of afront)if(o.y0>0)windowAt(g,true,ax1,1,o.a,o.b,F+o.y0,F+o.y1,frameM,glassM)
  box(g,mat(0x5b4232,{rough:.6}),ax1+.03,F+1.1,20.85,.06,2.2,.9)
  for(const [a,b] of [[az0,12.8],[15.4,16.4],[19.6,20.4],[21.3,az1]])skirt(true,ax1,a,b,1)
  skirt(false,az1,ax0,ax1,1)
  hipRoof(g,roofBrown,ax0-.5,az0,ax1+.6,az1+.5,aeave,1.5,brown,.1)
  // Name board on posts above the annex roof, facing the forecourt.
  const nb=new T.Mesh(new T.PlaneGeometry(7.2,1.58),nameBoardMat())
  nb.position.set(ax1-1.2,aeave+2.15,(az0+az1)/2);nb.rotation.y=Math.PI/2;g.add(nb)
  box(g,mat(0x8a8d8f,{rough:.5,metal:.5}),ax1-1.24,aeave+2.15,(az0+az1)/2,.05,1.64,7.28)
  for(const s of [-1,1])box(g,mat(0x6e7173,{rough:.5,metal:.5}),ax1-1.3,aeave+.8,(az0+az1)/2+s*2.6,.12,2.0,.12)
  // ---- inside: brown tile floor, cream walls with brown trim, ticket window
  const tiles=canvasMat(128,128,(c,w,h)=>{
    c.fillStyle='#7a5a44';c.fillRect(0,0,w,h)
    for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.fillStyle=`rgba(${(x*7+y*3)%5*6+100},${70+(x+y)%3*6},50,.35)`;c.fillRect(x*32+1,y*32+1,30,30)}
    c.strokeStyle='rgba(30,20,15,.5)';c.lineWidth=1.5
    for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,h);c.moveTo(0,i*32);c.lineTo(w,i*32);c.stroke()}
  },{repeat:true,rough:.4,indoor:true})
  ground(g,tiles,x0+t,z0+t,x1-t,z1-t,F+.005,1.2,1)
  ground(g,tiles,ax0+t,az0,ax1-t,az1-t,F+.005,1.2,1)
  const ceil=mat(0xece8dc,{rough:.9,indoor:true,side:T.BackSide})
  box(g,ceil,(x0+x1)/2,F+4.0,(z0+z1)/2,x1-x0-.4,.06,z1-z0-.4)
  box(g,ceil,(ax0+ax1)/2,F+2.9,(az0+az1)/2,ax1-ax0-.4,.06,az1-az0-.2)
  for(const y of [F+2.35,F+3.5])for(const x of [x0+t+.02,x1-t-.02])box(g,mat(0x5a3d2b,{rough:.6,indoor:true}),x,y,(z0+z1)/2,.03,.08,z1-z0-.5)
  const tube=lampMat()
  for(let x=x0+2.2;x<x1-1;x+=3)for(let z=z0+2.5;z<z1-1;z+=4.5)box(g,tube,x,F+3.95,z,.16,.05,1.25)
  // Station office (north part) with the ticket window facing the hall.
  const off=-4.6
  wall(g,inner,false,off,x0+3.4,x1-t,F,F+4.0,.15,[{a:x0+5.0,b:x0+7.6,y0:.95,y1:2.2}])
  wall(g,inner,true,x0+3.4,z0+t,off,F,F+4.0,.15,[])
  box(g,mat(0xd8d2c6,{rough:.5,indoor:true}),x0+6.3,F+.95,off+.25,3.0,.08,.5)
  box(g,mat(0x24303a,{rough:.05,metal:.4,opacity:.35,indoor:true}),x0+6.3,F+1.6,off,2.6,1.25,.03)
  box(g,canvasMat(256,64,(c,w,h)=>{
    c.fillStyle='#22a347';c.fillRect(0,0,w,h)
    c.fillStyle='#fff';c.font=`700 34px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText('きっぷうりば',w/2,h/2+2)
  },{indoor:true,glow:.5,clean:true}),x0+6.3,F+2.5,off+.09,1.6,.4,.03)
  block(x0+3.3,z0,x1,off+.6,F-.1,F+.1)
  // Benches in rows, vending machines along the back wall.
  const seatM=mat(0x8a5a3c,{rough:.5,indoor:true}),legM=mat(0x777b7e,{rough:.4,metal:.6,indoor:true})
  for(const z of [3.4,6.4])for(const x of [11.0,14.2]){
    box(g,seatM,x,F+.44,z,2.6,.06,.45);box(g,seatM,x,F+.72,z+.22,2.6,.45,.05)
    for(const d of [-1.1,1.1])box(g,legM,x+d,F+.22,z,.05,.44,.4)
    block(x-1.4,z-.35,x+1.4,z+.4,F-.1,F+.1)
  }
  const vend=(x:number,z:number,col:string)=>{
    box(g,mat(col==='red'?0xc6262e:0xe8e8e4,{rough:.4,indoor:true}),x,F+.92,z,.75,1.84,1.0)
    const face=canvasMat(96,192,(c,w,h)=>{
      c.fillStyle='#f4f4ef';c.fillRect(0,0,w,h)
      for(let r=0;r<4;r++)for(let k=0;k<5;k++){c.fillStyle=['#c33','#258','#e93','#3a5','#ddd','#933'][(r*2+k)%6];c.fillRect(6+k*17,10+r*30,12,24)}
      c.fillStyle=col==='red'?'#c6262e':'#888';c.fillRect(0,130,w,62)
    },{glow:.8,clean:true})
    const p=new T.Mesh(new T.PlaneGeometry(.95,1.8),face);p.position.set(x+.38,F+.92,z);p.rotation.y=Math.PI/2;g.add(p)
    block(x-.4,z-.5,x+.4,z+.5,F-.1,F+.1)
  }
  vend(x0+.62,4.0,'red');vend(x0+.62,5.1,'white');vend(x0+.62,6.2,'white')
  // Walking: the hall, the annex, the gate to platform 1, the porch.
  floor(x0+.4,z0+.4,x1-.4,z1-.2,F)
  floor(ax0+.4,az0-.3,ax1-.4,az1-.4,F)
  floor(P1.x1-.5,-1.8,x0+.6,1.8,F)
  floor(x1-.6,-2.8,px+.2,2.8,F)
  // ---- forecourt props: lanterns, postbox, phone booth, a pine in a planter
  const post=mat(0x3b2f27,{rough:.6,metal:.3})
  const lantern=mat(0xf6f0dc,{emissive:0xffe2b0,glow:2.2,lamp:true,rough:.5})
  const lamp=(x:number,z:number)=>{
    box(g,post,x,TOWN+1.6,z,.14,3.2,.14)
    box(g,post,x,TOWN+3.25,z,.5,.08,.5);box(g,lantern,x,TOWN+3.55,z,.38,.52,.38);box(g,post,x,TOWN+3.86,z,.5,.08,.5)
    block(x-.15,z-.15,x+.15,z+.15,TOWN-.1,TOWN+.1)
  }
  for(const [x,z] of [[24,-8],[24,8],[33,-14],[33,14],[42,-4],[42,6]])lamp(x,z)
  const red=mat(0xc8201c,{rough:.4})
  const pb=new T.Mesh(new T.CylinderGeometry(.24,.24,1.15,16),red);pb.position.set(px+.7,TOWN+.62,4.4);g.add(pb)
  box(g,red,px+.7,TOWN+1.27,4.4,.56,.14,.56);box(g,mat(0x222222),px+.95,TOWN+.95,4.4,.02,.04,.22)
  block(px+.4,4.1,px+1.0,4.7,TOWN-.1,TOWN+.1)
  // Phone booth: grey frame, glass, a light in the roof.
  const bx=px+.9,bz=-4.6
  for(const [dx,dz] of [[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]])box(g,mat(0x8c9294,{rough:.4,metal:.5}),bx+dx,TOWN+1.1,bz+dz,.06,2.2,.06)
  box(g,mat(0x7d8486,{rough:.4,metal:.5}),bx,TOWN+2.25,bz,1.0,.12,1.0)
  box(g,mat(0x9eb4bf,{opacity:.3,rough:.05}),bx,TOWN+1.1,bz,.92,2.1,.92)
  box(g,mat(0x3a8a4a,{rough:.5}),bx,TOWN+1.1,bz,.25,.4,.2)
  block(bx-.55,bz-.55,bx+.55,bz+.55,TOWN-.1,TOWN+.1)
  // The forecourt itself: pavers (it was the blurred aerial photo).
  // An old forecourt: a pavement of grey concrete slabs along the building, a kerb, then worn
  // asphalt with faded taxi and parking marks, drains, bollards, a bus-stop sign and bicycles.
  ground(g,winter?mat(0xe9edf2,{rough:.9}):concrete('#9a958b'),23.4,-27.5,27.4,30.5,TOWN+.012,.9,1)
  ground(g,winter?mat(0xe9edf2,{rough:.9}):walkedAsphalt('#8c877e'),27.4,-27.5,51,30.5,TOWN+.008,11,2)
  if(!winter){
    const kerb=concrete('#8f8a80',false)
    box(g,kerb,27.45,TOWN+.06,1.5,.18,.14,58)
    const paint=mat(0xbdb8ab,{rough:.9}),ypaint=mat(0xb79d4a,{rough:.9})
    // taxi bays along the kerb (faded yellow), parking bays farther out (faded white)
    for(let z=-24;z<=-6;z+=5.5)box(g,ypaint,29.9,TOWN+.016,z,5,.004,.12)
    box(g,ypaint,32.4,TOWN+.016,-15,.12,.004,19)
    for(let z=8;z<=28;z+=2.6)box(g,paint,46,TOWN+.016,z,5,.004,.1)
    for(const z of [-26,-12,4,18])box(g,mat(0x2a2826,{rough:.6,metal:.3}),27.75,TOWN+.014,z,.4,.01,.9)   // drains
    const bol=concrete('#a29d93',false)
    for(let z=-6;z<=6;z+=1.6)if(Math.abs(z)>2.2){const m=new T.Mesh(new T.CylinderGeometry(.09,.11,.75,10),bol);m.position.set(27.2,TOWN+.38,z);g.add(m)}
    // bus stop: a pole with a round sign and a timetable board
    const pole=mat(0x6e7072,{rough:.6,metal:.3})
    box(g,pole,28,TOWN+1.3,20,.07,2.6,.07)
    const bs=canvasMat(128,128,(c,w,h)=>{c.fillStyle='#c8c2b2';c.beginPath();c.arc(64,64,62,0,7);c.fill();c.fillStyle='#3b6a3c';c.beginPath();c.arc(64,64,50,0,7);c.fill()
      c.fillStyle='#e8e4d8';c.font=`bold 34px ${FONT}`;c.textAlign='center';c.fillText('バス',64,76);paintPatina(c,w,h,{rust:1,stains:1,seed:5})},{rough:.6})
    const disc=new T.Mesh(new T.CircleGeometry(.3,20),bs);disc.position.set(28,TOWN+2.5,20);disc.rotation.y=-Math.PI/2;g.add(disc)
    box(g,mat(0xd8d2c0,{rough:.7}),28,TOWN+1.5,20,.04,.6,.45)
    // bicycles parked by the annex (a frame of tubes, two wheels, a saddle)
    const tube=mat(0x5a5e62,{rough:.5,metal:.5}),tyre=mat(0x1c1c1c,{rough:.8})
    const br=random(31),cols=[0x9a2a24,0x30425a,0xc8c4b8,0x2d2d2d,0x4a6a40]
    for(let i=0;i<7;i++){
      const bz=6.6+i*.62,bx=24.4+(br()-.5)*.2,ry=Math.PI/2+(br()-.5)*.15,fc=mat(cols[Math.floor(br()*cols.length)],{rough:.4,metal:.4})
      const bk=new T.Group();bk.position.set(bx,TOWN,bz);bk.rotation.y=ry
      for(const wx of [-.55,.55]){const w=new T.Mesh(new T.TorusGeometry(.32,.025,6,20),tyre);w.position.set(wx,.34,0);bk.add(w)}
      const rod=(x0:number,y0:number,x1:number,y1:number,m:T.Material)=>{const L=Math.hypot(x1-x0,y1-y0),c=new T.Mesh(new T.CylinderGeometry(.018,.018,L,5),m);c.position.set((x0+x1)/2,(y0+y1)/2,0);c.rotation.z=Math.atan2(x0-x1,y1-y0);bk.add(c)}
      rod(-.55,.34,-.05,.36,fc);rod(-.05,.36,.35,.8,fc);rod(-.55,.34,-.15,.8,fc);rod(-.15,.8,.35,.8,fc);rod(.55,.34,.35,.8,fc);rod(.35,.8,.3,1.0,tube)
      box(bk,tyre,-.2,.86,0,.22,.05,.1);box(bk,tube,.3,1.0,0,.05,.03,.5)
      g.add(bk)
    }
  }
  // Planter: a low curb of grey granite, dark soil, and clipped azaleas as
  // separate rounded mounds of two greens (the solid green box read as a
  // painted slab), with a few garden stones.
  const curb=concrete('#8f8a80',false)
  span(g,curb,26,TOWN,-3.2,36,TOWN+.42,-2.9,1);span(g,curb,26,TOWN,2.9,36,TOWN+.42,3.2,1)
  span(g,curb,26,TOWN,-2.9,26.3,TOWN+.42,2.9,1);span(g,curb,35.7,TOWN,-2.9,36,TOWN+.42,2.9,1)
  box(g,winter?mat(SNOW,{rough:.95}):mat(0x3b2e24,{rough:1}),31,TOWN+.36,0,9.4,.04,5.8,{step:1})
  {
    const rr=random(77)
    const greens=[mat(winter?0xdfe6ec:0x22361c,{rough:.95,organic:true}),mat(winter?0xe8edf2:0x324a24,{rough:.95,organic:true})]
    // clipped azaleas: leafy mounds of small tufts (not smooth balls), darker inside
    const out:T.BufferGeometry[][]=[[],[],[],[]]
    for(let i=0;i<14;i++){
      const x=27.2+rr()*7.6,z=-2.1+rr()*4.2
      if(Math.hypot(x-30.4,z-.4)<1.1)continue   // the pine's foot
      leafy(out,rr,x,TOWN+.3,z,.9+rr()*.7,.5+rr()*.35,.9+rr()*.7)
    }
    const ag=winter?[0xdfe6ec,0xe4eaef,0xe8edf2,0xecf0f4]:[0x2a4020,0x385228,0x4a6632,0x5e7a3c]
    for(let k=0;k<4;k++)bunch(g,leafMat(ag[k]),out[k])
    void greens
    const stoneM=concrete('#7d776d',false)
    for(const [x,z,r] of [[27.6,1.9,.35],[34.4,-1.8,.42],[32.2,2.2,.28]]){
      const st=new T.Mesh(new T.DodecahedronGeometry(r,0),stoneM);st.position.set(x,TOWN+.4,z);st.scale.set(1.3,.6,1);g.add(st)
    }
  }
  // A garden pine (matsu): a trunk bent this way and that, with plated bark, and cloud-pruned
  // pads in layers at the ends of the branches, each a flat mat of needle tufts.
  const bark=canvasMat(64,128,(c,w,h)=>{
    c.fillStyle='#4d3a2e';c.fillRect(0,0,w,h)
    const r=random(23)
    for(let i=0;i<60;i++){c.fillStyle=`rgba(${r()<.5?'25,18,14':'120,95,75'},${.3+r()*.4})`;const x=r()*w,y=r()*h;c.fillRect(x,y,4+r()*10,6+r()*18)}
    for(let x=0;x<w;x+=6+r()*6){c.fillStyle='rgba(15,10,8,.6)';c.fillRect(x,0,1.5,h)}
  },{repeat:true,rough:.95})
  const tr=(a:T.Vector3Like,b:T.Vector3Like,r0:number,r1:number)=>{
    const v=new T.Vector3(b.x-a.x,b.y-a.y,b.z-a.z)
    const geo=new T.CylinderGeometry(r1,r0,v.length(),9)
    const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*2,uv.getY(i)*v.length()/1.2)
    const m=new T.Mesh(geo,bark)
    m.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)
    m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());g.add(m)
  }
  const spine=[[30.5,TOWN+.4,.5,.26],[30.9,TOWN+1.8,.2,.23],[30.2,TOWN+3.2,-.3,.2],[29.6,TOWN+4.6,.1,.17],[30.1,TOWN+6.0,.4,.14],[29.8,TOWN+7.4,-.1,.11],[29.9,TOWN+8.6,0,.08]]
  for(let i=0;i+1<spine.length;i++){const [x0,y0,z0,r0]=spine[i],[x1,y1,z1,r1]=spine[i+1];tr({x:x0,y:y0,z:z0},{x:x1,y:y1,z:z1},r0,r1)}
  const needleTones=winter?[0x34423a,0x3c4b3a,0x46564a,0x55665a]:[0x2c4326,0x3a522c,0x4a6634,0x5c7a3e]
  const pads=[[27.6,TOWN+4.4,-1.8,1.5,3],[33.0,TOWN+5.2,1.6,1.4,2],[28.2,TOWN+6.3,1.5,1.2,4],[31.8,TOWN+6.9,-1.4,1.1,3],[29.0,TOWN+8.0,-.6,1.0,5],[30.8,TOWN+8.4,.9,.8,5],[29.9,TOWN+9.3,0,.75,6]]
  const po:T.BufferGeometry[][]=[[],[],[],[]],pr=random(808)
  for(const [x,y,z,r,si] of pads){
    const [sx,sy,sz]=spine[si]
    // a branch from the trunk out to the pad, kinked once
    const mid={x:(sx+x)/2+(pr()-.5)*.4,y:(sy+y)/2+.2,z:(sz+z)/2+(pr()-.5)*.4}
    tr({x:sx,y:sy,z:sz},mid,.08,.06);tr(mid,{x,y:y-.1,z},.06,.04)
    leafy(po,pr,x,y-.2*r,z,2.2*r,.5*r,2.2*r)
    if(winter){const sn=new T.Mesh(new T.SphereGeometry(r*.85,8,4),mat(SNOW,{rough:.95}));sn.position.set(x,y+.18,z);sn.scale.set(1,.22,1);g.add(sn)}
  }
  for(let k=0;k<4;k++)bunch(g,leafMat(needleTones[k],'needle'),po[k])
  block(26,-3.2,36,3.2,TOWN-.1,TOWN+.1)
}
