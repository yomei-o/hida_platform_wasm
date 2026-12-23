// The station in the track frame (local x = v across, local z = u along).
// Positions from GSI / OSM (see frame.ts); looks from photos of the station.
import * as T from 'three'
import { recordFlipped, paintPatina, bunch, at, leafy, leafMat, SEASON, box, span, gable, mat, concrete, weeds, canvasMat, siding, plaster, checker, random, walkedAsphalt, paintedSteel, FONT, type Season } from '../scene/kit'
import { buildBuilding } from '../scene/building'
import { buildTrain } from '../scene/train'
import { BLD as OLD_BLD } from '../scene/layout'
import { toWorld, trackGroup, T1, T2, T3, P1, ISL, RAIL, PLAT, BLD, FB_U, NB, DECK } from './frame'

const shadows=(g:T.Object3D)=>g.traverse(o=>{if(o instanceof T.Mesh){o.castShadow=true;o.receiveShadow=true}})

function track(g:T.Group,v:number,u0:number,u1:number){
  const L=u1-u0,c=(u0+u1)/2
  // Trackbed y=0: ballast up to the sleeper tops, rails 0.16 m over it.
  // Rust-brown in the photo: iron dust from the brake shoes over grey stone.
  const ballast=mat(0x7d6c60,{map:'ballast_light',rough:.95})
  box(g,ballast,v,-.07,c,3.0,.14,L,{tile:1.2,step:4})
  box(g,ballast,v,-.12,c,3.8,.08,L,{tile:1.2,step:4})
  const rust=mat(0x6e4430,{rough:.75,metal:.3}),head=mat(0xc4c2be,{rough:.2,metal:.95})
  for(const s of [-1,1]){
    const x=v+s*.5335
    box(g,rust,x,.035,c,.13,.03,L,{step:8})
    box(g,rust,x,.09,c,.03,.08,L,{step:8})
    box(g,head,x,RAIL-.017,c,.066,.034,L,{step:8})
  }
  // Rail fasteners (clips and pads) on the sleepers near the station: rusty lumps that break
  // the clean lines of the rails.
  {
    const clip=new T.BoxGeometry(.16,.06,.12),fl:T.BufferGeometry[]=[]
    for(let uu=Math.max(u0,-110)+.3;uu<Math.min(u1,70);uu+=.6)for(const sx of [-.62,-.45,.45,.62])fl.push(at(clip,v+sx,.03,uu))
    bunch(g,mat(0x4a3326,{rough:.85,metal:.3}),fl)
  }
  // Sleepers every 0.6 m, their tops just showing through the ballast.
  const n=Math.floor(L/.6)
  const sl=new T.InstancedMesh(new T.BoxGeometry(2.0,.12,.24),concrete('#504842',false),n)
  const m=new T.Matrix4()
  for(let i=0;i<n;i++){m.makeTranslation(v,-.04,u0+.3+i*.6);sl.setMatrixAt(i,m)}
  sl.receiveShadow=true
  g.add(sl)
  if(SEASON==='winter'){
    // Snow fills the trackbed to a hand below the rail heads: the sleepers and clips vanish and
    // only the two steel lines show (the photos from the footbridge after a snowfall).
    const sn=mat(0xe9edf2,{rough:.95})
    box(g,sn,v,.06,c,.93,.1,L,{step:4})
    for(const s of [-1,1])box(g,sn,v+s*1.12,.045,c,1.05,.13,L,{step:4})
  }
}

function platform(g:T.Group,v0:number,v1:number,u0:number,u1:number,edges:number[]){
  // Platform tops are dark asphalt in the photos, with concrete edges.
  const top=walkedAsphalt('#d2c8b6'),side=concrete('#8e8a83')
  span(g,side,v0,0,u0,v1,PLAT-.1,u1,2)
  const lip=.1
  const a=edges.includes(v0)?v0-lip:v0,b=edges.includes(v1)?v1+lip:v1
  box(g,top,(a+b)/2,PLAT-.05,(u0+u1)/2,b-a,.1,u1-u0,{tile:5.5,step:1.6})   // large tile: the repairs must not repeat visibly
  const white=mat(0xc4c0b6,{rough:.9});white.userData.swept=true   // kept clear in winter: the lines show
  // the tactile strip, decades old: faded, grimy, tiles worn pale or missing in places
  const yellow=canvasMat(64,256,(c,w,h)=>{
    c.fillStyle='#b09848';c.fillRect(0,0,w,h)
    const r=random(77)
    for(let y=0;y<h;y+=16){c.fillStyle='rgba(40,35,25,.35)';c.fillRect(0,y,w,1)}
    for(let i=0;i<40;i++){c.fillStyle=r()<.6?`rgba(60,50,35,${.15+r()*.25})`:`rgba(220,210,180,${.15+r()*.2})`;c.fillRect(r()*w,r()*h,4+r()*20,3+r()*14)}
    paintPatina(c,w,h,{stains:1.5,gum:.8,seed:81})
  },{repeat:true,rough:.85})
  yellow.userData.swept=true
  for(const e of edges){
    const s=e===v0?1:-1,ex=e===v0?a:b
    box(g,white,ex+s*.12,PLAT+.004,(u0+u1)/2,.24,.01,u1-u0,{step:4})
    box(g,yellow,ex+s*.85,PLAT+.007,(u0+u1)/2,.22,.012,u1-u0,{step:4,tile:1.2})
  }
}

// Snow-melting trough between tracks 1 and 2 (the dark channel in the photo).
function trough(g:T.Group,v:number,u0:number,u1:number){
  // Open above the trackbed: a dark wet channel between two low concrete
  // walls, crossed by covers every couple of metres (the ladder in the photo).
  const c=concrete('#7c7871',false),water=mat(0x16130f,{rough:.7})
  const L=u1-u0,m=(u0+u1)/2
  box(g,water,v,-.07,m,1.1,.04,L,{step:4})
  for(const s of [-1,1])box(g,c,v+s*.62,-.02,m,.16,.24,L,{tile:2,step:4})
  const lid=concrete('#8a857c',false)
  for(let u=u0+1;u<u1;u+=2.2)box(g,lid,v,.06,u,1.36,.08,.32)
}

function canopy(g:T.Group,v0:number,v1:number,u0:number,u1:number,posts:number[],y:number,roof:T.Material){
  const steel=paintedSteel('#6d7678')
  const rustM=mat(0x5a3422,{rough:.9})
  for(const pv of posts)for(let u=u0+1.5;u<=u1-1.4;u+=6.5){box(g,steel,pv,(PLAT+y)/2,u,.18,y-PLAT,.18);box(g,rustM,pv,PLAT+.18,u,.2,.36,.2);box(g,mat(0x3e3a35,{rough:.9}),pv,PLAT+.03,u,.32,.06,.32)}   // rusted foot on its base plate
  for(let u=u0+1.5;u<=u1-1.4;u+=6.5)box(g,steel,(v0+v1)/2,y-.1,u,v1-v0,.18,.12)
  box(g,roof,(v0+v1)/2,y+.05,(u0+u1)/2,v1-v0,.07,u1-u0,{tile:1.6,step:2,rz:.04})
  box(g,mat(0xdcdad2,{rough:.8}),(v0+v1)/2,y-.02,(u0+u1)/2,v1-v0-.1,.02,u1-u0-.1,{step:2})
  const tube=mat(0xf4f1e6,{emissive:0xfff1d6,glow:2.2,lamp:true})
  for(let u=u0+2;u<u1-1;u+=4)box(g,tube,(v0+v1)/2,y-.08,u,.12,.05,1.2)
}

function stairs(g:T.Group,v:number,uTop:number,uBot:number,yTop:number,yBot:number,w:number,m:T.Material){
  const n=Math.round((yTop-yBot)/.17),run=(uBot-uTop)/n,rise=(yTop-yBot)/n
  for(let i=0;i<n;i++)box(g,m,v,yTop-rise*i-.085,uTop+run*(i+.5),w,.17,Math.abs(run)+.01)
  const L=Math.hypot(uBot-uTop,yTop-yBot),ang=Math.atan2(yTop-yBot,Math.abs(uBot-uTop))*Math.sign(uBot-uTop)
  box(g,m,v,(yTop+yBot)/2-.3,(uTop+uBot)/2,w,.18,L,{rx:ang})
}

// The footbridge between platform 1 and the island, roofed and glazed.
function stationBridge(g:T.Group){
  const wall=siding('#ded8c6',14),frame=paintedSteel('#4a4f52')
  const glass=mat(0x8c948e,{opacity:.45,rough:.2,metal:.1})   // dusty, rain-marked
  const roof=siding('#5f6b66',10,{roof:true}),floorM=checker('#5b4636','#cdbf9f')
  const v0=P1.v0+.6,v1=ISL.v1-1.2,u0=FB_U-1.4,u1=FB_U+1.4
  span(g,frame,v0,DECK-.5,u0,v1,DECK-.12,u1)
  span(g,floorM,v0,DECK-.12,u0+.05,v1,DECK,u1-.05,.9)
  const top=DECK+2.6
  for(const u of [u0,u1]){
    span(g,wall,v0,DECK,u-.04,v1,DECK+1.1,u+.04,1.5)
    span(g,wall,v0,DECK+2.15,u-.04,v1,top,u+.04,1.5)
    box(g,glass,(v0+v1)/2,DECK+1.62,u,v1-v0,1.05,.02)
    for(let v=v0;v<=v1+.01;v+=1.6)box(g,frame,v,DECK+1.62,u,.06,1.05,.08)
  }
  for(const v of [v0,v1])span(g,wall,v-.04,DECK,u0,v+.04,top,u1,1.5)
  box(g,roof,(v0+v1)/2,top+.06,FB_U,v1-v0+.5,.1,3.3,{tile:1.6})
  // Columns down between the tracks and on the platforms.
  for(const v of [P1.v1-.4,(T1+T2)/2,ISL.v0+.4])for(const u of [u0+.2,u1-.2])box(g,frame,v,(DECK-.5)/2,u,.25,DECK-.5,.25)
  // Signs over the stair heads: which platform is down there.
  const sign=(t:string,sub:string)=>canvasMat(256,64,(c,w,h)=>{
    c.fillStyle='#1f2a36';c.fillRect(0,0,w,h)
    c.fillStyle='#fff';c.font=`700 30px ${FONT}`;c.textBaseline='middle';c.fillText(t,14,32)
    c.font=`500 20px ${FONT}`;c.fillText(sub,110,34)
  },{glow:.7,clean:true})
  for(const [v,t,sub] of [[P1.v0+1.6,'1','富山方面 ↓'],[ISL.v1-2.0,'2・3','高山方面 ↓']] as [number,string,string][]){
    const p=new T.Mesh(new T.PlaneGeometry(1.4,.35),sign(t,sub));p.position.set(v,DECK+2.3,u0+.05);p.rotation.y=Math.PI;g.add(p)
  }
  // Stairs down to each platform toward the building (north-west), roofed.
  const stepM=concrete('#a8a59e',false)
  for(const v of [P1.v0+1.6,ISL.v1-2.0]){
    stairs(g,v,u0,u0-8.2,DECK,PLAT,1.8,stepM)
    const L=Math.hypot(8.2,DECK-PLAT),ang=Math.atan2(DECK-PLAT,8.2)
    for(const s of [-1,1])box(g,wall,v+s*.95,(DECK+PLAT)/2+.6,u0-4.1,.06,1.2,L,{rx:-ang})
    box(g,roof,v,(DECK+PLAT)/2+2.4,u0-4.1,2.4,.08,L,{rx:-ang})
  }
}

// The public footbridge north-west of the station: open, with steel mesh
// fences, a long ramp and stairs down to the station side, stairs on the far side.
function publicBridge(g:T.Group){
  const steel=paintedSteel('#6d7f7c'),deckM=mat(0x7d7a74,{map:'asphalt_02',rough:.9})
  const paint=mat(0xb5bfbb,{rough:.5,metal:.3})
  const mesh=canvasMat(64,64,(c,w,h)=>{
    c.clearRect(0,0,w,h);c.strokeStyle='rgba(80,96,94,1)';c.lineWidth=2.4
    for(let i=-w;i<w*2;i+=12){c.beginPath();c.moveTo(i,0);c.lineTo(i+h,h);c.stroke();c.beginPath();c.moveTo(i,h);c.lineTo(i+h,0);c.stroke()}
  },{repeat:true})
  mesh.transparent=true;mesh.alphaTest=.3;mesh.side=T.DoubleSide
  const u=NB.u,w=2.6,{v0,v1}=NB
  span(g,steel,v0,DECK-.9,u-w/2,v1,DECK-.12,u+w/2)
  span(g,deckM,v0,DECK-.12,u-w/2+.05,v1,DECK,u+w/2-.05,2)
  // Piers between the tracks.
  for(const v of [v0+.4,(T1+T2)/2+.3,(ISL.v0+ISL.v1)/2,T3+2.6,v1-.4])box(g,steel,v,(DECK-.9)/2,u,.45,DECK-.9,1.4)
  const fence=(a:T.Vector3Like,b:T.Vector3Like,h:number)=>{
    const L=Math.hypot(b.x-a.x,b.y-a.y,b.z-a.z)
    const grp=new T.Group()
    box(grp,paint,0,.35,0,L,.7,.04,{tile:2})
    box(grp,steel,0,h,0,L,.06,.1)
    const m=box(grp,mesh,0,(h+.7)/2,0,L,h-.7,.01)
    const uv=m.geometry.attributes.uv,p=m.geometry.attributes.position
    for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/.3,p.getY(i)/.3)
    for(let x=-L/2;x<=L/2+.01;x+=2)box(grp,steel,x,h/2,0,.07,h,.07)
    grp.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)
    grp.rotation.order='YZX'
    grp.rotation.y=Math.atan2(-(b.z-a.z),b.x-a.x)
    grp.rotation.z=Math.atan2(b.y-a.y,Math.hypot(b.x-a.x,b.z-a.z))
    g.add(grp)
  }
  for(const s of [-1,1])fence({x:v0,y:DECK,z:u+s*(w/2-.05)},{x:v1,y:DECK,z:u+s*(w/2-.05)},1.25)
  const stepM=concrete('#9d9a93',false)
  // Station side: stairs to the north-west, a long ramp toward the station.
  const sv=v0-1.3
  span(g,deckM,sv-1.3,DECK-.12,u-w/2,v0,DECK,u+w/2,2)
  stairs(g,sv,u-w/2,u-w/2-10,DECK,0,2.2,stepM)
  const rampL=29,ang=Math.atan2(DECK,rampL)
  box(g,deckM,sv,DECK/2-.06,u+w/2+rampL/2,2.2,.12,Math.hypot(rampL,DECK),{rx:ang,tile:2})
  for(const s of [-1,1]){
    fence({x:sv+s*1.1,y:DECK,z:u+w/2},{x:sv+s*1.1,y:0,z:u+w/2+rampL},1.2)
    fence({x:sv+s*1.1,y:DECK,z:u-w/2},{x:sv+s*1.1,y:0,z:u-w/2-10},1.2)
  }
  for(let k=1;k<5;k++)box(g,steel,sv,(DECK*(1-k/5))/2,u+w/2+rampL*k/5,.3,DECK*(1-k/5),.3)
  // Far side: two flights along v with a landing.
  const mid=DECK/2
  const q0=v1,q1=v1+9.5,q2=q1+1.6,q3=q2+9.5
  const run=(a:number,b:number,ya:number,yb:number)=>{
    const n=Math.round((ya-yb)/.17),r=(b-a)/n,rs=(ya-yb)/n
    for(let i=0;i<n;i++)box(g,stepM,a+r*(i+.5),ya-rs*i-.085,u,Math.abs(r)+.01,.17,2.2)
  }
  run(q0,q1,DECK,mid);span(g,stepM,q1,mid-.2,u-1.1,q2,mid,u+1.1);run(q2,q3,mid,0)
  for(const s of [-1,1]){fence({x:q0,y:DECK,z:u+s*1.1},{x:q1,y:mid,z:u+s*1.1},1.2);fence({x:q2,y:mid,z:u+s*1.1},{x:q3,y:0,z:u+s*1.1},1.2)}
  box(g,steel,(q1+q2)/2,(mid-.2)/2,u,.4,mid-.2,1.4)
}

function nameBoard(){
  return canvasMat(1024,448,(c,w,h)=>{
    c.fillStyle='#fbfbf8';c.fillRect(0,0,w,h)
    c.fillStyle='#e8701a';c.fillRect(0,0,w,22)
    c.fillStyle='#1d1d1d';c.textAlign='center';c.textBaseline='middle'
    c.font=`700 150px ${FONT}`;c.fillText('ひだふるかわ',w/2,140)
    c.font=`500 56px ${FONT}`;c.fillText('飛驒古川',w/2,250)
    c.font=`400 40px ${FONT}`;c.fillText('Hida-Furukawa',w/2,305)
    c.fillStyle='#e8701a';c.fillRect(0,340,w,62)
    c.fillStyle='#fff';c.font=`600 38px ${FONT}`
    c.textAlign='left';c.fillText('◀ すぎさき',24,372);c.textAlign='right';c.fillText('ひだこくふ ▶',w-24,372)
  },{rough:.5,clean:true})
}

// The train at rest on track 1 (front toward the footbridge, north-west).
export function stationTrain(){
  const g=trackGroup()
  const tr=buildTrain()
  tr.position.set(T1,RAIL,TRAIN_REST)
  g.add(tr)
  shadows(g)
  return g
}
export const TRAIN_REST=-32   // the front of the set, stopped at platform 1

// Along the line, as in the photo from the footbridge: concrete poles beside track 3 with
// crossarms, insulators and many sagging wires, equipment boxes on pads, a cable trough with
// its lids out of line, small signs, uneven fence posts, weeds in the ballast, and a ragged
// hedge of leafy clumps on the bank.
function lineside(g:T.Group){
  const r=random(911)
  const pole=concrete('#a29f98',false),steel=mat(0x5d6164,{rough:.5,metal:.5}),ins=mat(0x8a5a40,{rough:.4})
  const wire=mat(0x26292b,{rough:.6,metal:.3})
  const poles:{u:number,top:number,arms:number[]}[]=[]
  const pg:T.BufferGeometry[]=[],sg:T.BufferGeometry[]=[],ig:T.BufferGeometry[]=[],wg:T.BufferGeometry[]=[]
  const cyl=new T.CylinderGeometry(.12,.17,1,8),box1=new T.BoxGeometry(1,1,1)
  for(let u=-260;u<=150;u+=27+r()*8){
    const h=10.2+r()*1.2,v=T3+2.6+(r()-.5)*.3,tilt=(r()-.5)*.03
    pg.push(at(cyl,v,h/2,u,1,h,1,0,tilt))
    const arms=[h-.5,h-1.4,...(r()<.5?[h-2.6]:[])]
    for(const ay of arms){
      const L=ay===h-.5?1.6:1.1
      sg.push(at(box1,v,ay,u,L,.08,.08))
      for(const dx of [-L/2+.1,-.2,.2,L/2-.1])ig.push(at(cyl,v+dx,ay+.1,u,.4,.14,.4))
    }
    if(r()<.3){sg.push(at(new T.CylinderGeometry(.3,.3,.9,10),v-.4,h-3.6,u+.3));sg.push(at(box1,v-.25,h-3.6,u+.3,.2,.06,.06))}
    poles.push({u,top:h,arms})
  }
  bunch(g,pole,pg);bunch(g,steel,sg);bunch(g,ins,ig)
  // Wires: catenary-ish sag between neighbouring insulators, thin tubes.
  const tube=new T.CylinderGeometry(.013,.013,1,4,1,true)
  for(let i=0;i+1<poles.length;i++){
    const a=poles[i],b=poles[i+1]
    const n=Math.min(a.arms.length,b.arms.length)
    for(let k=0;k<n;k++)for(const dx of [-.55,-.2,.2,.55]){
      const L=b.u-a.u,sag=.25+L*.012+r()*.1,seg=10
      const v0=T3+2.6+dx
      let p0=new T.Vector3(v0,a.arms[k]+.18,a.u)
      for(let j=1;j<=seg;j++){
        const t=j/seg,y=a.arms[k]+(b.arms[k]-a.arms[k])*t+.18-4*sag*t*(1-t)
        const p1=new T.Vector3(v0,y,a.u+L*t)
        const d=p1.clone().sub(p0),len=d.length()
        const m=new T.Mesh(tube);m.position.copy(p0).add(p1).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());m.scale.set(1,len,1);m.updateMatrix()
        wg.push(tube.clone().applyMatrix4(m.matrix))
        p0=p1
      }
    }
  }
  bunch(g,wire,wg)
  // Equipment boxes (signal relays, power) on concrete pads by the line.
  const grey=paintedSteel('#9aa0a0'),padM=concrete('#9c978e',false)
  for(const [v,u] of [[T3+2.0,-58],[T3+2.0,-12],[T3+2.1,36],[P1.v0-.6,-80],[ISL.v1+.9,-76]]){
    const w=.7+r()*.5,h=1.1+r()*.5
    box(g,padM,v,.08,u,w+.3,.16,.8)
    box(g,grey,v,.16+h/2,u,w,h,.55,{ry:(r()-.5)*.04})
    box(g,steel,v,.2+h,u,w+.08,.05,.62)
  }
  // Cable trough beside track 3: concrete lids, 1 m each, a little out of line.
  const lid=mat(0x6a655d,{rough:.9}),tg:T.BufferGeometry[]=[]
  for(let u=-240;u<140;u+=1){
    if(r()<.03)continue
    tg.push(at(box1,T3+1.85+(r()-.5)*.03,.06+(r()-.5)*.02,u+.5,.32,.12,.97,(r()-.5)*.02,(r()-.5)*.03))
  }
  bunch(g,lid,tg)
  // Small lineside signs: posts with white boards (speed, km posts).
  const white=mat(0xe8e6de,{rough:.6})
  for(const u of [-140,-96,-40,60,110]){box(g,steel,T3+2.3,.7,u,.06,1.4,.06);box(g,white,T3+2.3,1.35,u,.04,.35,.45)}
  // Weeds: sparse grass tufts of thin blades (two-sided), yellow-green and dry brown, along the
  // ballast shoulders, between the sleepers here and there, and at the bank's foot.
  const wd:T.BufferGeometry[][]=[[],[],[],[]]
  const blade=new T.BufferGeometry()
  blade.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0, .5,0,0, 0,1,0],3))
  blade.setAttribute('normal',new T.Float32BufferAttribute([0,.3,1, 0,.3,1, 0,.3,1],3))
  for(let i=0;i<(SEASON==='winter'?0:1400);i++){
    const u=-200+r()*320,band=r()
    const v=band<.3?T3+1.6+r()*.6:band<.45?T1-1.9-r()*.3:band<.6?T3+3.0+r()*.6:band<.8?[T1,T2,T3][Math.floor(r()*3)]+(r()<.5?-1:1)*(.75+r()*.5):(T1+T2)/2+(r()<.5?-1:1)*(.75+r()*.15)
    const inTrack=band>=.6,h=inTrack?.07+r()*.13:.12+r()*.28,n=inTrack?5+Math.floor(r()*6):8+Math.floor(r()*10)
    const dry=r()<.35
    for(let k=0;k<n;k++){
      const a=r()*6.283,lean=(r()-.2)*.7
      wd[dry?3:Math.floor(r()*3)].push(at(blade,v+(r()-.5)*.16,-.01,u+(r()-.5)*.16,.03+r()*.03,h*(.6+r()*.7),1,a,0,lean))
    }
  }
  // A ragged hedge of leafy clumps on the bank, with gaps; now and then a young tree.
  const hedge:T.BufferGeometry[][]=[[],[],[],[]]
  for(let u=-160;u<90;u+=1.6+r()*2.4){
    if(r()<.2||(u>-64&&u<-45))continue   // (the white building, leftside)
    const tree=r()<.06
    leafy(hedge,r,T3+4.6+r()*2,.5,u,tree?2.6+r()*1.2:1.2+r()*1.2,tree?3+r()*1.5:.5+r()*.9,tree?2.6+r():1.3+r()*1.2)
  }
  const greens=[0x284020,0x34502a,0x446632,0x587c3c]
  for(let k=0;k<4;k++){
    bunch(g,leafMat(greens[k]),hedge[k])
    bunch(g,mat([0x3d4a20,0x55602a,0x6a6e32,0x8a7650][k],{rough:.95,organic:true,side:T.DoubleSide}),wd[k])
  }
}

// Winter: ploughed and shovelled snow heaped along the platforms' back edges, beside the
// tracks and on the bank, in lumpy ridges of rounded heaps.
function snowBanks(g:T.Group){
  // Continuous ploughed banks: a ridge swept along the line, its height and width wandering,
  // shovel cuts where it drops away, lumps of thrown snow; grey and gritty at the foot.
  const r=random(1717),geos:T.BufferGeometry[]=[]
  const vn=(x:number,s:number)=>{const i=Math.floor(x),f=x-i,h=(k:number)=>{const t=Math.sin((k+s)*127.1)*43758.5453;return t-Math.floor(t)},a=h(i),b=h(i+1),t=f*f*(3-2*f);return a+(b-a)*t}
  // a clod of snow: a subdivided ball pushed in and out, smooth normals (no cubes)
  const block=new T.IcosahedronGeometry(.5,1)
  {const p=block.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=1+.18*Math.sin(x*9.1+y*5.3)+.12*Math.sin(z*11.7-x*3.1);p.setXYZ(i,x*k,y*k*.8,z*k)};block.computeVertexNormals()}
  const bank=(v:number,u0:number,u1:number,y:number,w:number,h:number,seed:number)=>{
    // section: a broad foot, flat shovelled faces, a ragged crest; height 0.3-1.2 m, wandering
    const PX=[-1,-.82,-.5,-.15,.2,.55,.85,1],PY=[0,.45,.85,1,.95,.75,.35,0]
    const PF=[0,.62,.93,1,1,.95,.6,0]   // a flat-topped, shovelled section
    const NU=Math.max(2,Math.round((u1-u0)/.3)),NA=PX.length-1
    const pos:number[]=[],col:number[]=[],idx:number[]=[]
    for(let i=0;i<=NU;i++){
      const u=u0+(u1-u0)*i/NU
      // thin runs a hand high, knee-high stretches and the odd heap where a cart was emptied
      // (on the ground beside the tracks the ploughed ridge never drops below a third)
      let hh=h*(y>0?.1:.4)+h*(y>0?1.35:.9)*vn(u*.13,seed)**2+h*(.35*(vn(u*.37,seed+3)-.5)+.18*(vn(u*1.4,seed+23)-.5))
      const heap=vn(u*.06,seed+21);hh*=1+6*Math.max(0,heap-.55)**1.5
      {const e=Math.min(u-u0,u1-u)/1.6;if(e<1)hh*=.25+.75*e*e*(3-2*e)}   // ends slumped, not sawn off
      const cut=vn(u*.22,seed+9);if(cut>.8)hh*=Math.max(.05,1-(cut-.8)*12)   // shovel cuts and gaps
      hh=Math.max(.04,hh)
      const ww=w*(.6+.5*vn(u*.25,seed+5))*(.65+.45*Math.min(2,hh/h)),off=(vn(u*.15,seed+7)-.5)*w*.5
      const lean=(vn(u*.4,seed+13)-.5)*.5                                      // collapsed to one side
      const flat=vn(u*.2,seed+19)
      for(let j=0;j<=NA;j++){
        const jit=j>0&&j<NA?(vn(u*.9+j*.45,seed+11)-.5)*.22:0   // smooth across and along: lumps, not crumpled paper
        const py=PY[j]+(PF[j]-PY[j])*flat
        pos.push(v+off+(PX[j]+lean*py+jit*.4)*ww,y+py*hh*(1+jit)-.02,u)
        const c=.55+.42*Math.min(1,py*1.4)*(.85+.3*vn(u*1.1+j,seed+17))
        col.push(c*.97,c*.975,c)
      }
    }
    for(let i=0;i<NU;i++)for(let j=0;j<NA;j++){const a=i*(NA+1)+j,b=a+NA+1;idx.push(a,b,a+1,a+1,b,b+1)}
    const gi=new T.BufferGeometry()
    gi.setAttribute('position',new T.Float32BufferAttribute(pos,3));gi.setAttribute('color',new T.Float32BufferAttribute(col,3))
    gi.setIndex(idx);gi.computeVertexNormals();geos.push(gi)   // smooth normals: rounded, not faceted
    // a few thrown chunks at the foot, half sunk into the trodden snow (none perched on the crest)
    for(let u=u0;u<u1;u+=1.5+r()*3.5){
      const sz=.1+r()*.2,side=r()<.5?-1:1
      const gb=at(block,v+side*w*(.95+r()*.5),y-sz*.18,u,sz*(.9+r()*.7),sz*(.35+r()*.25),sz*(.9+r()*.7),r()*3,(r()-.5)*.3,(r()-.5)*.3)
      const n=gb.attributes.position.count,cc=new Float32Array(n*3),cv=.72+r()*.18
      for(let i=0;i<n;i++){cc[i*3]=cv*.97;cc[i*3+1]=cv*.98;cc[i*3+2]=cv}
      gb.setAttribute('color',new T.BufferAttribute(cc,3));if(gb.index){const ni=gb.toNonIndexed();geos.push(ni)}else geos.push(gb)
    }
  }
  bank(P1.v0+.55,P1.u0+2,P1.u1-2,PLAT,.55,.8,1)        // platform 1, against the fence
  bank((ISL.v0+ISL.v1)/2,ISL.u0+3,-2,PLAT,.5,.6,2)      // the island, down the middle
  bank(T3+2.4,-160,90,0,.8,.9,3)                        // beyond track 3
  bank(P1.v0-.8,-100,P1.u0,0,.9,1.0,4)                  // along the path by the yard
  void r
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.95});m.userData.snowpile=true
  bunch(g,m,geos)
}

// The left foreground of the photo from the footbridge: a white two-storey building with its
// grey gable toward the camera, a tree before it, and cars parked on the lot behind the bank.
function leftside(g:T.Group,ground:{height:(x:number,z:number)=>number}){
  const hAt=(u:number,v:number)=>{const w=toWorld(u,v);return ground.height(w.x,w.z)}
  const r=random(4242)
  const u0=-62,u1=-47,v0=26.5,v1=36.5,y=Math.min(hAt(u0,v0),hAt(u1,v1),hAt(u0,v1),hAt(u1,v0))
  const wall=plaster('#cdc8bb'),dark=mat(0x2a2e31,{rough:.15,metal:.4}),trim=mat(0x55504a,{rough:.6})
  const eave=y+6.6
  span(g,wall,v0,y-1.2,u0,v1,eave,u1,1.5)
  gable(g,siding('#4a4d4f',10,{roof:true}),(v0+v1)/2,eave,(u0+u1)/2,v1-v0+1.2,u1-u0+1.2,2.6,{under:wall,overhang:.6})
  // a darker plinth, windows on the track side and on the gable end facing the camera
  box(g,mat(0x7d7a74,{rough:.9}),(v0+v1)/2,y+.35,(u0+u1)/2,v1-v0+.06,.7,u1-u0+.06)
  for(const fy of [1.1,3.9])for(let u=u0+1.2;u<u1-1;u+=2.6){
    box(g,dark,v0-.02,y+fy+.65,u+.6,.03,1.3,1.2);box(g,trim,v0-.06,y+fy-.02,u+.6,.1,.06,1.35)
  }
  for(const fy of [1.1,3.9])for(const v of [v0+2.2,v1-2.2]){box(g,dark,v,y+fy+.65,u0-.02,1.3,1.3,.03);box(g,trim,v,y+fy-.02,u0-.06,1.45,.06,.1)}
  box(g,mat(0x3c3f41,{rough:.5,metal:.3}),v0-.55,eave-.05,(u0+u1)/2,.14,.12,u1-u0+1.2)   // gutter
  for(const u of [u0+.3,u1-.3])box(g,mat(0x3c3f41,{rough:.5,metal:.3}),v0-.5,y+3.2,u,.08,6.6,.08)
  // the tree before it, on the bank
  {
    const out:T.BufferGeometry[][]=[[],[],[],[]],tv=24.6,tu=-64.5,ty=hAt(tu,tv)
    const trunk=mat(0x4a3a2e,{rough:.9})
    box(g,trunk,tv,ty+1.4,tu,.25,2.8,.25,{rz:.05})
    leafy(out,r,tv,ty+1.8,tu,4.2,4.2,4)
    const greens=[0x2a4220,0x36522a,0x466a32,0x5a7e3c]
    for(let k=0;k<4;k++)bunch(g,leafMat(greens[k]),out[k])
  }
  // cars on the lot behind the bank (in rows, a few gaps, the colours of Japanese cars)
  const cols=[0xf2f2f0,0xe8e8e6,0x9ea3a8,0x2b2d30,0x6b7178,0x7a2a26,0x2f4a6a,0xd8d0bc]
  // the lot itself: worn dark asphalt (the aerial photo left a pale blank there)
  {
    const lot=walkedAsphalt('#6a665f'),pv0=28.5,pv1=60,pu0=-80,pu1=80
    const geo=new T.PlaneGeometry(pv1-pv0,pu1-pu0,14,23);geo.rotateX(-Math.PI/2)
    const p=geo.attributes.position,uv=geo.attributes.uv
    for(let i=0;i<p.count;i++){
      const u=(pu0+pu1)/2+p.getZ(i),v=(pv0+pv1)/2+p.getX(i)
      p.setXYZ(i,v,hAt(u,v)+.04,u);uv.setXY(i,v/5,u/5)
    }
    geo.computeVertexNormals()
    g.add(new T.Mesh(geo,lot))
  }
  for(let row=0;row<3;row++)for(let i=0;i<12;i++){
    if(r()<.3)continue
    const v=36+row*7,u=-42+i*2.6+(r()-.5)*.3,yy=hAt(u,v)
    const c=mat(cols[Math.floor(r()*cols.length)],{rough:.3,metal:.5}),glass=mat(0x1d2328,{rough:.1,metal:.5})
    box(g,c,v,yy+.55,u,4.2,.7,1.7,{ry:Math.PI/2+(r()-.5)*.08})
    box(g,glass,v,yy+1.15,u-.2,2.2,.55,1.55,{ry:Math.PI/2})
    box(g,c,v,yy+1.45,u-.2,2.0,.06,1.5,{ry:Math.PI/2})
  }
}

// What a real platform carries besides benches: lamp posts, boarding-position
// marks, bins, extinguishers, a notice board, speakers and cameras on the
// posts, a clock, cable troughs, departure signals, and signs over the stairs.
function clutter(g:T.Group){
  const pole=paintedSteel('#5f6568'),dark=mat(0x2b2e31,{rough:.5,metal:.4})
  const led=mat(0xf6f3ea,{emissive:0xfff4e2,glow:2.4,lamp:true,rough:.3})
  // Lamp posts on the open lengths of both platforms.
  const lamp=(v:number,u:number,s:number)=>{
    box(g,pole,v,PLAT+2.4,u,.12,4.8,.12)
    box(g,pole,v+s*.35,PLAT+4.75,u,.8,.07,.1)
    box(g,dark,v+s*.7,PLAT+4.68,u,.42,.1,.2);box(g,led,v+s*.7,PLAT+4.62,u,.36,.02,.15)
  }
  for(const u of [-66,-54,-42,-30,30,44,58])lamp(P1.v0+.45,u,1)
  for(const u of [-66,-54,-42,-30,-18,32])lamp((ISL.v0+ISL.v1)/2,u,1)
  // Boarding-position marks on the floor near the edges (triangles every 21 m).
  const mark=canvasMat(64,64,(c,w,h)=>{
    c.clearRect(0,0,w,h);c.fillStyle='#e8e4d8';c.beginPath();c.moveTo(4,60);c.lineTo(60,60);c.lineTo(32,8);c.closePath();c.fill()
    c.fillStyle='#2a6fb0';c.font='bold 26px sans-serif';c.textAlign='center';c.fillText('1',32,52)
  },{clean:true})
  mark.transparent=true;mark.alphaTest=.4
  for(const [v,us] of [[P1.v1-1.45,[-50,-29,-8,13]],[ISL.v0+1.45,[-50,-29,-8,13]],[ISL.v1-1.45,[-50,-29,-8,13]]] as [number,number[]][])
    for(const u of us){const m=new T.Mesh(new T.PlaneGeometry(.5,.5),mark);m.rotation.x=-Math.PI/2;m.position.set(v,PLAT+.012,u);g.add(m)}
  // Three bins (cans/bottles, paper, other), a red extinguisher box.
  const bins=(v:number,u:number)=>{
    for(let i=0;i<3;i++){
      box(g,mat([0x3c6e9c,0x4f8a4a,0x8a8f93][i],{rough:.4,metal:.2}),v,PLAT+.45,u+i*.48,.4,.9,.42)
      box(g,dark,v-.21,PLAT+.75,u+i*.48,.02,.08,.22)
    }
  }
  bins(P1.v0+.5,-21);bins((ISL.v0+ISL.v1)/2+.9,-3)
  for(const [v,u] of [[P1.v0+.3,-12],[(ISL.v0+ISL.v1)/2,6]])box(g,mat(0xc0261f,{rough:.4}),v,PLAT+.55,u,.3,.9,.35)
  // Notice board on the platform 1 fence: posters of the town.
  const board=canvasMat(512,192,(c,w,h)=>{
    c.fillStyle='#d8d3c6';c.fillRect(0,0,w,h)
    const cols=['#c43c2a','#2f5d8a','#e0a32a','#3f7a4a','#8a5a9a']
    for(let i=0;i<5;i++){
      const x=10+i*100;c.fillStyle='#fbfaf6';c.fillRect(x,14,88,164)
      c.fillStyle=cols[i];c.fillRect(x+6,20,76,90)
      c.fillStyle='rgba(255,255,255,.85)';c.fillRect(x+12,30,40,8);c.fillRect(x+12,44,56,5)
      c.fillStyle='#333';for(let k=0;k<5;k++)c.fillRect(x+8,120+k*10,70-k*6,3)
    }
  },{rough:.6,clean:true})
  const nb=new T.Mesh(new T.PlaneGeometry(3.2,1.2),board);nb.position.set(P1.v0+.03,PLAT+1.5,-28);nb.rotation.y=Math.PI/2;g.add(nb)
  box(g,dark,P1.v0+.01,PLAT+1.5,-28,.04,1.3,3.3)
  for(const s of [-1,1])box(g,pole,P1.v0+.05,PLAT+.75,-28+s*1.6,.08,1.5,.08)
  // Speakers and cameras on the canopy posts, a clock under the canopy.
  for(let u=BLD.u0+1.5;u<=21;u+=13){
    box(g,mat(0xe6e6e0,{rough:.5}),P1.v0+.8,PLAT+2.85,u+.15,.22,.3,.22)
    box(g,mat(0xd8d8d2,{rough:.4}),P1.v0+.8,PLAT+2.6,u-.2,.12,.12,.28).rotation.x=.3
  }
  const clock=canvasMat(128,128,(c,w,h)=>{
    c.fillStyle='#f8f8f4';c.beginPath();c.arc(64,64,62,0,7);c.fill()
    c.strokeStyle='#222';c.lineWidth=3;c.stroke()
    c.fillStyle='#222';for(let i=0;i<12;i++){const a=i/12*6.283;c.fillRect(64+Math.sin(a)*50-2,64-Math.cos(a)*50-2,4,4)}
    c.lineWidth=5;c.beginPath();c.moveTo(64,64);c.lineTo(64+Math.sin(5.5)*30,64-Math.cos(5.5)*30);c.stroke()
    c.lineWidth=3;c.beginPath();c.moveTo(64,64);c.lineTo(64+Math.sin(2.1)*44,64-Math.cos(2.1)*44);c.stroke()
  },{rough:.4,clean:true})
  for(const ry of [Math.PI/2,-Math.PI/2]){const ck=new T.Mesh(new T.CircleGeometry(.3,24),clock);ck.position.set((P1.v0+P1.v1)/2+(ry>0?.03:-.03),PLAT+2.75,2);ck.rotation.y=ry;g.add(ck)}
  box(g,dark,(P1.v0+P1.v1)/2,PLAT+2.75,2,.05,.64,.64)
  box(g,pole,(P1.v0+P1.v1)/2,PLAT+3.05,2,.04,.3,.04)
  // Cable troughs: concrete channels with lids along the back of platform 1
  // and along the bank beyond track 3.
  const lid=concrete('#9b978f',false)
  box(g,lid,T3+2.0,.12,0,.5,.24,800,{tile:2,step:6})
  for(let u=-400;u<400;u+=1)box(g,mat(0x6f6b65,{rough:.9}),T3+2.0,.245,u,.52,.01,.02)
  // Departure signals beyond the south-east ends of the platforms.
  const signal=(v:number,u:number)=>{
    box(g,pole,v,1.9,u,.14,3.8,.14)
    box(g,dark,v,3.85,u,.42,.95,.25)
    for(let i=0;i<3;i++){
      const lit=i===2
      box(g,lit?mat(0x30ff90,{emissive:0x40ff9a,glow:3}):mat(0x1a1d1f,{rough:.3}),v,4.15-i*.3,u-.13,.2,.2,.02)
    }
  }
  // (Toward Takayama: the view from the north-west footbridge has none in front.)
  signal(P1.v1+.6,P1.u1+8);signal(ISL.v0-.6,ISL.u1+8)
}

export function buildStation(season:Season,withTrain=true,ground?:{height:(x:number,z:number)=>number}){
  const g=trackGroup()
  // Trackbed: dark gravel from the platform 1 wall to the bank beyond track 3.
  const gravel=mat(0x8f735e,{map:'ballast_light',rough:.95})
  box(g,gravel,(P1.v0+T3+3)/2,-.2,0,T3+3-P1.v0+6,.2,840,{tile:1.4,step:6})
  for(const v of [T1,T2,T3])track(g,v,-420,420)
  trough(g,(T1+T2)/2,-75,75)
  platform(g,P1.v0,P1.v1,P1.u0,P1.u1,[P1.v1])
  platform(g,ISL.v0,ISL.v1,ISL.u0,ISL.u1,[ISL.v0,ISL.v1])
  // Platform 1's north-west end: a short flight of steps down to the path,
  // with handrails (bottom right in the photo from the footbridge).
  const stepM=concrete('#9c9993',false),rail=paintedSteel('#c2c0b6')   // white paint gone chalky, rust at the joints
  for(let i=0;i<6;i++)box(g,stepM,P1.v0+1.0,PLAT-.09-i*.18,P1.u0-.15-i*.3,1.4,.18,.3)
  for(const v of [P1.v0+.25,P1.v0+1.75])box(g,rail,v,PLAT+.45,P1.u0-.9,.05,.05,1.9,{rx:-.5})
  for(const u of [P1.u0+.2,P1.u0+6])box(g,rail,(P1.v0+P1.v1)/2,PLAT+1.0,u,P1.v1-P1.v0-.3,.05,.05)
  for(const [v,u] of [[P1.v0+.2,P1.u0+.2],[P1.v1-.2,P1.u0+.2],[P1.v0+.2,P1.u0+6],[P1.v1-.2,P1.u0+6]])box(g,rail,v,PLAT+.5,u,.06,1,.06)
  // Canopies (GSI open-sided structures): over platform 1, a short one on the island.
  const roof=siding('#5e6a6a',10,{roof:true}),green=siding('#56766a',10,{roof:true})
  canopy(g,P1.v0,P1.v1+.2,BLD.u0,21,[P1.v0+.8],PLAT+3.1,roof)
  canopy(g,ISL.v0+.3,ISL.v1-.3,0,22,[(ISL.v0+ISL.v1)/2],PLAT+3.0,green)
  // A waiting shelter on the island under the canopy.
  const sh=plaster('#ece7da')
  span(g,sh,ISL.v0+1.5,PLAT,8,ISL.v1-1.5,PLAT+2.4,13,1.5)
  box(g,mat(0x2a3238,{rough:.1,metal:.4}),ISL.v0+1.48,PLAT+1.5,10.5,.03,1,3.5)
  // Benches, name boards.
  const seat=mat(0xe0742a,{rough:.45}),post=mat(0x5d666a,{rough:.5,metal:.5})
  for(const [v,u] of [[P1.v0+.6,-6],[P1.v0+.6,4],[(ISL.v0+ISL.v1)/2,-6],[(ISL.v0+ISL.v1)/2,16]])
    for(let i=0;i<4;i++)box(g,seat,v,PLAT+.45,u-.75+i*.5,.42,.08,.44)
  const nb=nameBoard()
  for(const [v,u,ry] of [[P1.v0+1.2,40,Math.PI/2],[(ISL.v0+ISL.v1)/2+.05,-30,Math.PI/2],[(ISL.v0+ISL.v1)/2-.05,-30,-Math.PI/2]] as [number,number,number][]){
    // The face a few mm in front of a grey backing board; its edges tucked into the posts (a
    // plane's free edge, a sub-pixel sliver beside a post, blinked under the TAA jitter).
    const b=new T.Mesh(new T.PlaneGeometry(2,.875),nb);b.position.set(v+Math.sin(ry)*.022,PLAT+1.75,u+Math.cos(ry)*.022);b.rotation.y=ry;g.add(b)
    box(g,post,v,PLAT+1.75,u,.035,.9,2.02)
    for(const s of [-1,1])box(g,post,v,PLAT+1.1,u+s*1.0,.08,2.2,.08)
  }
  // Fence along the back of platform 1 beyond the building, and along the bank.
  const fm=paintedSteel('#767a70')
  for(const [a,b] of [[P1.u0,BLD.u0-10],[21,P1.u1]]){
    box(g,fm,P1.v0-.05,PLAT+1.1,(a+b)/2,.05,.05,b-a);for(let u=a;u<=b;u+=2)box(g,fm,P1.v0-.05,PLAT+.55,u,.05,1.1,.05)
  }
  // The grassy bank and its fence beyond track 3; poles along the line.
  const grass=weeds(true)
  box(g,grass,T3+5.5,.25,0,5,.5,840,{tile:3,step:4})
  for(let u=-400;u<=400;u+=3)box(g,fm,T3+3.2,.8,u,.05,1.2,.05)
  box(g,fm,T3+3.2,1.35,0,.05,.05,800)
  lineside(g)
  // Old enamel and tin signs, faded and rust-edged, on the fences.
  for(const [v,u,ry,txt,bg] of [[P1.v0+.02,-60,Math.PI/2,'危険','#c9c2b0'],[P1.v0+.02,-48,Math.PI/2,'立入禁止','#d0c8b4'],[T3+3.15,-70,-Math.PI/2,'線路内立入禁止','#cfc6ae'],[T3+3.15,-30,-Math.PI/2,'飛騨古川駅','#c7beac']] as [number,number,number,string,string][]){
    const sg=canvasMat(256,128,(c,w,h)=>{
      c.fillStyle=bg;c.fillRect(0,0,w,h)
      c.fillStyle='#8a2a22';c.font=`bold ${txt.length>5?34:52}px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h/2)
      c.strokeStyle='rgba(60,40,30,.6)';c.lineWidth=6;c.strokeRect(3,3,w-6,h-6)
      paintPatina(c,w,h,{rust:2,streaks:1.2,stains:1,seed:txt.length*7})
    },{rough:.7})
    const m=new T.Mesh(new T.PlaneGeometry(.9,.45),sg);m.position.set(v,v<P1.v1?PLAT+.85:1.05,u);m.rotation.y=ry;g.add(m)
  }
  if(ground)leftside(g,ground)
  if(season==='winter')snowBanks(g)
  stationBridge(g)
  publicBridge(g)
  clutter(g)
  // The station building (scene/building.ts builds it facing +x along z):
  // turn it to face the forecourt (south-west, -v) along the platform.
  const bg=new T.Group()
  const ax=BLD.v1+OLD_BLD.x0,az=(BLD.u0+BLD.u1)/2
  recordFlipped({ax,az})
  buildBuilding(bg,season)
  recordFlipped(null)
  bg.rotation.y=Math.PI
  bg.position.set(ax,0,az)
  g.add(bg)
  // The train: three cars on track 2, as in the photo from the footbridge.
  if(withTrain)g.add(stationTrain())
  shadows(g)
  void random;void T1
  return g
}
