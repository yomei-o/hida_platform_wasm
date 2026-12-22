// The station: wooden building with a tiled gable roof, platform canopies,
// the footbridge to the island platform, and the public footbridge to the north.
import * as T from 'three'
import { concrete, box, span, gable, mat, canvasMat, floor, stairsX, stairsZ, block, ground, type Season } from './kit'
import { PLAT, DECK, P1, ISL, BLD, FB, FB_P1X, FB_ISLX, NB, T1 } from './layout'

const FONT='"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif'

type Opening={a:number,b:number,y0:number,y1:number}
// A wall along z (at x) or along x (at z), from y0 to y1, with openings
// (a..b along the wall, y0..y1 above the wall's foot). Glass fills windows.
function wall(g:T.Group,m:T.Material,alongZ:boolean,at:number,a:number,b:number,y0:number,y1:number,t:number,
  open:Opening[],glass?:T.Material){
  const piece=(p:number,q:number,ya:number,yb:number,mm:T.Material,th=t)=>{
    if(q-p<.01||yb-ya<.01)return
    if(alongZ)box(g,mm,at,(ya+yb)/2,(p+q)/2,th,yb-ya,q-p,{tile:1.5})
    else box(g,mm,(p+q)/2,(ya+yb)/2,at,q-p,yb-ya,th,{tile:1.5})
  }
  const os=[...open].sort((x,y)=>x.a-y.a)
  let p=a
  for(const o of os){
    piece(p,o.a,y0,y1,m)
    piece(o.a,o.b,y0,y0+o.y0,m)
    piece(o.a,o.b,y0+o.y1,y1,m)
    if(glass&&o.y0>.05)piece(o.a,o.b,y0+o.y0,y0+o.y1,glass,.03)
    p=o.b
  }
  piece(p,b,y0,y1,m)
}

function tileRoof(season:Season){
  if(season==='winter')return mat(0xf3f6fa,{rough:.95})
  // Dark grey kawara: rows of rounded tiles.
  return canvasMat(128,128,(c,w,h)=>{
    c.fillStyle='#3b3f45';c.fillRect(0,0,w,h)
    for(let y=0;y<h;y+=16){
      const g=c.createLinearGradient(0,y,0,y+16)
      g.addColorStop(0,'#5a5f66');g.addColorStop(.7,'#3a3e44');g.addColorStop(1,'#25282c')
      c.fillStyle=g;c.fillRect(0,y,w,16)
    }
    c.fillStyle='rgba(0,0,0,.25)'
    for(let x=0;x<w;x+=16)c.fillRect(x,0,2,h)
  },{repeat:true,rough:.55})
}

function plaster(){
  return canvasMat(64,64,(c,w,h)=>{
    c.fillStyle='#ece8de';c.fillRect(0,0,w,h)
    for(let i=0;i<300;i++){c.fillStyle=`rgba(${120+Math.random()*60|0},${110+Math.random()*50|0},90,.05)`;c.fillRect(Math.random()*w,Math.random()*h,2,2)}
  },{repeat:true,rough:.9})
}

function boards(){
  // Dark stained cedar boards (lower walls, fascia).
  return canvasMat(64,128,(c,w,h)=>{
    c.fillStyle='#4a3626';c.fillRect(0,0,w,h)
    for(let x=0;x<w;x+=16){c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x,0,1.5,h);c.fillStyle='rgba(255,220,180,.06)';c.fillRect(x+3,0,4,h)}
  },{repeat:true,rough:.8})
}

function stationName(){
  // The board over the entrance: the station's name, as on the building.
  return canvasMat(1024,192,(c,w,h)=>{
    c.fillStyle='#2e2219';c.fillRect(0,0,w,h)
    c.strokeStyle='#b8925a';c.lineWidth=6;c.strokeRect(10,10,w-20,h-20)
    c.fillStyle='#f4ead2';c.textAlign='center';c.textBaseline='middle'
    c.font=`600 118px ${FONT}`
    c.fillText('飛驒古川駅',w/2,h/2+6)
  },{rough:.6})
}

// Station name board (駅名標), seen from the track side; left/right are the
// neighbouring stations as a person facing the board sees them.
function nameBoard(left:[string,string],right:[string,string]){
  return canvasMat(1024,448,(c,w,h)=>{
    c.fillStyle='#fbfbf8';c.fillRect(0,0,w,h)
    c.fillStyle='#e8701a';c.fillRect(0,0,w,22)            // JR Central orange
    c.fillStyle='#1d1d1d';c.textAlign='center';c.textBaseline='middle'
    c.font=`700 150px ${FONT}`;c.fillText('ひだふるかわ',w/2,140)
    c.font=`500 56px ${FONT}`;c.fillText('飛驒古川',w/2,250)
    c.font=`400 40px ${FONT}`;c.fillText('Hida-Furukawa',w/2,305)
    c.fillStyle='#e8701a';c.fillRect(0,340,w,62)
    c.fillStyle='#ffffff';c.font=`600 38px ${FONT}`
    c.textAlign='left';c.fillText('◀ '+left[0],24,372)
    c.textAlign='right';c.fillText(right[0]+' ▶',w-24,372)
    c.fillStyle='#333';c.font=`400 26px ${FONT}`
    c.textAlign='left';c.fillText(left[1],40,425)
    c.textAlign='right';c.fillText(right[1],w-40,425)
  },{rough:.5})
}

function hangingSign(text:string,sub:string){
  return canvasMat(512,128,(c,w,h)=>{
    c.fillStyle='#22262b';c.fillRect(0,0,w,h)
    c.fillStyle='#f6f6f2';c.beginPath();c.arc(64,64,44,0,7);c.fill()
    c.fillStyle='#22262b';c.font=`700 64px ${FONT}`;c.textAlign='center';c.textBaseline='middle';c.fillText(text,64,68)
    c.fillStyle='#f6f6f2';c.textAlign='left';c.font=`600 46px ${FONT}`;c.fillText(sub,130,66)
  },{glow:.6,rough:.5})
}

function lampMat(){return mat(0xf4f1e6,{emissive:0xfff1d6,glow:2.6,lamp:true,rough:.4})}

// ---- the building
function building(g:T.Group,season:Season){
  const {x0,x1,z0,z1}=BLD
  const pl=plaster(),wood=boards(),beam=mat(0x3a2a1e,{rough:.75})
  const stone=concrete('#a3a09a')
  const glass=mat(0x9fb6c4,{opacity:.32,rough:.1,metal:.2,emissive:0xffd9a0,glow:.9,lamp:true})
  // Foundation up to the floor (level with platform 1).
  span(g,stone,x0,0,z0,x1,PLAT,z1,2)
  const top=PLAT+3.6, t=.2
  // West wall: the gate to platform 1; east: the entrance; windows all round.
  const W=(a:number,b:number):Opening=>({a,b,y0:.95,y1:2.25})
  wall(g,pl,true,x0+t/2,z0,z1,PLAT,top,t,[W(-7.5,-4.5),{a:-2.2,b:2.2,y0:0,y1:2.7},W(4.5,7.5)],glass)
  wall(g,pl,true,x1-t/2,z0,z1,PLAT,top,t,[W(-7.5,-4.5),{a:-2.6,b:2.6,y0:0,y1:2.7},W(4.5,7.5)],glass)
  wall(g,pl,false,z0+t/2,x0+t,x1-t,PLAT,top,t,[W(10,13),W(14.5,17.5)],glass)
  wall(g,pl,false,z1-t/2,x0+t,x1-t,PLAT,top,t,[W(9,12),W(14,17)],glass)
  // Half-timbering: dark posts and beams, cedar boards below the windows.
  for(const x of [x0-.02,x1+.02])for(let z=z0;z<=z1+.01;z+=3){
    if(Math.abs(z)<2.7)continue
    box(g,beam,x,PLAT+1.8,z,.08,3.6,.16)
  }
  for(const z of [z0-.02,z1+.02])for(let x=x0;x<=x1+.01;x+=3)box(g,beam,x,PLAT+1.8,z,.16,3.6,.08)
  for(const [x,y] of [[x0-.03,top-.1],[x1+.03,top-.1],[x0-.03,PLAT+.9],[x1+.03,PLAT+.9]])
    for(const [a,b] of [[z0,-2.6],[2.6,z1]])box(g,beam,x,y,(a+b)/2,.08,.16,b-a)
  for(const z of [z0-.03,z1+.03]){box(g,beam,(x0+x1)/2,top-.1,z,x1-x0,.16,.08);box(g,beam,(x0+x1)/2,PLAT+.9,z,x1-x0,.16,.08)}
  for(const x of [x0-.025,x1+.025])for(const [a,b] of [[z0,-2.6],[2.6,z1]])
    box(g,wood,x,PLAT+.45,(a+b)/2,.05,.9,b-a,{tile:1})
  for(const z of [z0-.025,z1+.025])box(g,wood,(x0+x1)/2,PLAT+.45,z,x1-x0,.9,.05,{tile:1})
  // Roof: ridge along the tracks, deep eaves.
  const roof=tileRoof(season)
  gable(g,roof,(x0+x1)/2,top,(z0+z1)/2,x1-x0+2.0,z1-z0+2.0,2.7,{under:pl,overhang:1,thick:season==='winter'?.3:.14})
  box(g,season==='winter'?roof:mat(0x2a2d31,{rough:.5}),(x0+x1)/2,top+2.78,(z0+z1)/2,.35,.22,z1-z0+2.0)
  // Soffit under the eaves.
  for(const s of [-1,1])box(g,wood,s<0?x0-.5:x1+.5,top-.02,(z0+z1)/2,1.0,.04,z1-z0+2,{tile:1})
  // Entrance porch with the name board.
  const px0=x1,px1=x1+3.2
  for(const z of [-3.2,3.2])box(g,beam,px1-.2,PLAT/2+1.55,z,.22,PLAT+3.1,.22)
  gable(g,roof,(px0+px1)/2+.2,PLAT+3.1,0,7.6,4.0,1.3,{alongX:true,under:pl,overhang:.1})
  box(g,stationName(),x1+.12,top-.62,0,.05,.95,5.0)
  // Steps from the porch down to the forecourt.
  const stepM=concrete('#b2afa9',false)
  const nS=7
  for(let i=0;i<nS;i++){
    const h=PLAT*(nS-i)/nS
    box(g,stepM,x1+.15+i*.32+.16,h/2,0,.32,h,5.6,{tile:2})
  }
  stairsX(x1,x1+.3+nS*.32,-2.5,2.5,PLAT,0)
  block(x1,-2.8,x1+.3+(nS-1)*.32,2.8,-.1,.1)
  // Inside: one waiting room. Floor tiles, ceiling, lights, ticket window.
  const tiles=canvasMat(128,128,(c,w,h)=>{
    c.fillStyle='#b9b2a6';c.fillRect(0,0,w,h)
    c.fillStyle='#a59d90';c.fillRect(0,0,w/2,h/2);c.fillRect(w/2,h/2,w/2,h/2)
    c.strokeStyle='#8c8578';c.lineWidth=2;c.strokeRect(0,0,w,h)
  },{repeat:true,rough:.5,indoor:true})
  const fl=ground(g,tiles,x0+t,z0+t,x1-t,z1-t,PLAT+.005,1.2,1)
  void fl
  const ceil=mat(0xe9e6df,{rough:.9,indoor:true,side:T.BackSide})
  box(g,ceil,(x0+x1)/2,top-.25,(z0+z1)/2,x1-x0-.4,.06,z1-z0-.4)
  const tube=lampMat()
  for(let x=x0+2.5;x<x1-1;x+=3.5)for(let z=z0+3;z<z1-1;z+=4)box(g,tube,x,top-.3,z,.18,.05,1.3)
  // Inner wall faces: lit by the room lights.
  const inner=mat(0xe4dfd4,{rough:.9,indoor:true})
  void inner
  const counter=mat(0x6a4d36,{rough:.6,indoor:true})
  box(g,counter,x0+3.2,PLAT+.55,z0+1.1,4.5,1.1,1.6)
  box(g,mat(0xdcd6c8,{rough:.6,indoor:true}),x0+3.2,PLAT+2.0,z0+.35,4.5,1.8,.1)
  block(x0+.9,z0,x0+5.5,z0+2.0,PLAT-.1,PLAT+.1)
  // Benches along the north and south walls.
  const seat=mat(0x8a6a48,{rough:.6,indoor:true})
  for(const z of [z0+.6,z1-.6]){
    if(z<0)continue
    box(g,seat,(x0+x1)/2+2,PLAT+.42,z,6,.08,.45);box(g,seat,(x0+x1)/2+2,PLAT+.21,z,5.8,.42,.3)
    block((x0+x1)/2-1.2,z-.4,(x0+x1)/2+5.2,z+.4,PLAT-.1,PLAT+.1)
  }
  // Timetable board and a clock over the platform gate.
  box(g,canvasMat(256,192,(c,w,h)=>{
    c.fillStyle='#1c2a3a';c.fillRect(0,0,w,h)
    c.fillStyle='#f0e6c8';c.font=`600 22px ${FONT}`;c.fillText('時刻表  高山本線',12,30)
    c.font=`400 16px ${FONT}`
    const rows=['6:12 普通 富山','7:03 特急ひだ 名古屋','8:41 普通 猪谷','10:15 特急ひだ 富山','12:30 普通 高山','15:02 特急ひだ 大阪']
    rows.forEach((r,i)=>c.fillText(r,16,62+i*21))
  },{indoor:true,glow:.25}),x0+.24,PLAT+2.0,-4.0,.04,1.2,1.6)
  // Walking: the room, the gate to platform 1, the entrance.
  floor(x0+.35,z0+.35,x1-.35,z1-.35,PLAT)
  floor(P1.x1-.5,-2.0,x0+.5,2.0,PLAT)
  floor(x1-.5,-2.4,x1+.45,2.4,PLAT)
}

// ---- canopies over the platforms
function canopy(g:T.Group,x0:number,x1:number,z0:number,z1:number,posts:number[],y:number,season:Season){
  const steel=mat(0x6d7a7c,{rough:.5,metal:.5})
  const sheet=season==='winter'?mat(0xf2f5f9,{rough:.95}):mat(0x8d9798,{map:'corrugated_iron',rough:.5,metal:.4})
  const under=mat(0xd6d6cf,{rough:.8})
  for(const px of posts)for(let z=z0+2;z<=z1-1.9;z+=6){
    box(g,steel,px,(PLAT+y)/2,z,.2,y-PLAT,.2)
    block(px-.2,z-.2,px+.2,z+.2,PLAT-.1,PLAT+.1)
  }
  box(g,steel,(x0+x1)/2,y-.15,(z0+z1)/2,.14,.3,z1-z0,{step:6})
  for(let z=z0+2;z<=z1-1.9;z+=6)box(g,steel,(x0+x1)/2,y-.12,z,x1-x0,.24,.14)
  box(g,sheet,(x0+x1)/2,y+.06,(z0+z1)/2,x1-x0,.08,z1-z0,{tile:1.6,step:1.5})
  box(g,under,(x0+x1)/2,y-.02,(z0+z1)/2,x1-x0-.1,.03,z1-z0-.1,{step:1.5})
  // Fluorescent tubes.
  const tube=lampMat()
  for(let z=z0+1;z<z1-1;z+=4)for(const px of posts)box(g,tube,px+(px<(x0+x1)/2?.7:-.7),y-.33,z+2,.1,.06,1.2)
  // Snow on the canopy builds up into a thick cornice.
  if(season==='winter')box(g,sheet,(x0+x1)/2,y+.2,(z0+z1)/2,x1-x0+.1,.22,z1-z0,{step:1.5})
}

// ---- stairs and enclosures, from (zTop,yTop) down to (zBot,yBot) at x
function stairFlight(g:T.Group,axis:'x'|'z',c:number,a:number,b:number,ya:number,yb:number,w:number,
  stepM:T.Material,sideM:T.Material|null){
  const n=Math.round(Math.abs(ya-yb)/.17)
  const run=(b-a)/n, rise=(yb-ya)/n
  for(let i=0;i<n;i++){
    // Step i: tread at the height after i+1 rises, from a+i*run to a+(i+1)*run.
    const hTop=ya+rise*(i+(rise>0?1:0))
    const p=a+run*(i+.5)
    const h=.17
    if(axis==='z')box(g,stepM,c,hTop-h/2,p,w,h,Math.abs(run)+.01)
    else box(g,stepM,p,hTop-h/2,c,Math.abs(run)+.01,h,w)
  }
  // Underside slab.
  const L=Math.hypot(b-a,yb-ya),ang=Math.atan2(yb-ya,b-a)
  const mid=(a+b)/2,my=(ya+yb)/2-.25
  if(axis==='z')box(g,sideM??stepM,c,my,mid,w,.2,L,{rx:-ang})
  else box(g,sideM??stepM,mid,my,c,L,.2,w,{rz:ang})
}

function footbridge(g:T.Group,season:Season){
  const panel=mat(0xd9dccd,{rough:.6,metal:.2})
  const frame=mat(0x58656a,{rough:.5,metal:.5})
  const glass=mat(0xa8bcc8,{opacity:.28,rough:.08,metal:.2})
  const floorM=concrete('#9a9893',false)
  const roof=season==='winter'?mat(0xf2f5f9,{rough:.95}):mat(0x5a6466,{map:'corrugated_iron',rough:.5,metal:.4})
  const xa=FB_ISLX-1.2,xb=FB_P1X+1.2,{z0,z1}=FB
  // Deck and girders.
  span(g,frame,xa,DECK-.45,z0,xb,DECK-.12,z1)
  span(g,floorM,xa,DECK-.12,z0+.05,xb,DECK,z1-.05,1.5)
  // Walls: solid below, windows above, a shallow gable on top.
  const top=DECK+2.6
  for(const z of [z0,z1]){
    const open:Opening[]=[]
    for(let x=xa+.6;x<xb-1;x+=1.8)open.push({a:x,b:x+1.4,y0:1.1,y1:2.15})
    // Stair openings on the south side.
    const stairs=z===z1?[{a:FB_P1X-1,b:FB_P1X+1,y0:0,y1:2.4},{a:FB_ISLX-1,b:FB_ISLX+1,y0:0,y1:2.4}]:[]
    const os=open.filter(o=>!stairs.some(s=>o.b>s.a-.1&&o.a<s.b+.1)).concat(stairs)
    wall(g,panel,false,z,xa,xb,DECK,top,.08,os,glass)
  }
  wall(g,panel,true,xa,z0,z1,DECK,top,.08,[{a:-24.6,b:-23.4,y0:1.1,y1:2.15}],glass)
  wall(g,panel,true,xb,z0,z1,DECK,top,.08,[{a:-24.6,b:-23.4,y0:1.1,y1:2.15}],glass)
  gable(g,roof,(xa+xb)/2,top,(z0+z1)/2,z1-z0+.6,xb-xa+.4,.5,{alongX:true,under:panel,overhang:.2})
  box(g,mat(0xe2e2dc,{rough:.8}),(xa+xb)/2,top-.02,(z0+z1)/2,xb-xa-.1,.03,z1-z0-.1)
  const tube=lampMat()
  for(let x=xa+1.5;x<xb-1;x+=3)box(g,tube,x,top-.06,(z0+z1)/2,1.1,.05,.12)
  // Columns down to the platforms.
  for(const x of [P1.x0+1.1,P1.x1-.3,ISL.x0+.6,ISL.x1-.6])for(const z of [z0+.15,z1-.15]){
    box(g,frame,x,(PLAT+DECK)/2,z,.25,DECK-PLAT,.25)
    block(x-.2,z-.2,x+.2,z+.2,PLAT-.1,PLAT+.1)
  }
  // Stairs down to each platform, roofed.
  const stepM=concrete('#b2afa9',false)
  for(const cx of [FB_P1X,FB_ISLX]){
    const zt=z1,zb=z1+FB.stairLen
    stairFlight(g,'z',cx,zt,zb,DECK,PLAT,FB.stairW,stepM,frame)
    const L=Math.hypot(FB.stairLen,DECK-PLAT),ang=Math.atan2(DECK-PLAT,FB.stairLen)
    for(const s of [-1,1]){
      // Side walls: a solid sloping panel and a glazed band over it.
      box(g,panel,cx+s*(FB.stairW/2+.04),(DECK+PLAT)/2+.45,(zt+zb)/2,.08,1.1,L,{rx:ang})
      box(g,glass,cx+s*(FB.stairW/2+.04),(DECK+PLAT)/2+1.55,(zt+zb)/2,.03,1.1,L,{rx:ang})
      box(g,frame,cx+s*(FB.stairW/2+.04),(DECK+PLAT)/2+2.15,(zt+zb)/2,.1,.1,L,{rx:ang})
      // Handrails.
      box(g,frame,cx+s*(FB.stairW/2-.06),(DECK+PLAT)/2+.85,(zt+zb)/2,.05,.05,L,{rx:ang})
    }
    box(g,roof,cx,(DECK+PLAT)/2+2.25,(zt+zb)/2,FB.stairW+.5,.08,L+.3,{rx:ang})
    // Walk: stair, its landing, and keep platform walkers out of the stair body.
    stairsZ(cx-.7,cx+.7,zt,zb,DECK,PLAT)
    floor(cx-.7,zt-.5,cx+.7,zt+.1,DECK)
    block(cx-FB.stairW/2-.1,zt,cx+FB.stairW/2+.1,zb-.45,PLAT-.1,PLAT+.1)
  }
  floor(xa+.3,z0+.3,xb-.3,z1-.3,DECK)
}

// ---- the public footbridge north of the station (open sides, mesh fence)
function northBridge(g:T.Group,season:Season){
  const steel=mat(0x6f8a86,{rough:.5,metal:.45})
  const deckM=mat(0x8a857d,{map:'asphalt_02',rough:.9})
  const mesh=canvasMat(64,64,(c,w,h)=>{
    c.clearRect(0,0,w,h);c.strokeStyle='rgba(70,90,88,1)';c.lineWidth=3
    for(let i=-w;i<w*2;i+=16){c.beginPath();c.moveTo(i,0);c.lineTo(i+h,h);c.stroke();c.beginPath();c.moveTo(i,h);c.lineTo(i+h,0);c.stroke()}
  },{repeat:true})
  mesh.transparent=true;mesh.opacity=.9;mesh.depthWrite=false;mesh.side=T.DoubleSide
  const parapet=mat(0xa9b8b2,{rough:.55,metal:.3})
  const {x0,x1,z0,z1,flight,landing}=NB
  const zc=(z0+z1)/2
  // Deck, girders and piers between the tracks.
  span(g,steel,x0,DECK-.75,z0,x1,DECK-.12,z1)
  span(g,deckM,x0,DECK-.12,z0+.05,x1,DECK,z1-.05,2)
  if(season==='winter')span(g,mat(0xf3f6fa,{rough:.95}),x0,DECK,z0+.35,x1,DECK+.05,z0+.7)
  for(const x of [x0+.5,-27,-20.75,-9.1,4.0,x1-.5]){
    box(g,steel,x,(DECK-.75)/2,zc,.5,DECK-.75,1.6)
  }
  // Fences: posts, rails, mesh panels.
  const ends:[number,number][]=[[x0,x1]]
  for(const z of [z0+.05,z1-.05]){
    for(const [a,b] of ends){
      // A parapet of steel panels with a handrail: low enough to look over.
      for(let x=a;x<=b+.01;x+=2)box(g,steel,x,DECK+.58,z,.1,1.16,.1)
      box(g,steel,(a+b)/2,DECK+1.18,z,b-a,.07,.14)
      box(g,parapet,(a+b)/2,DECK+.55,z,b-a,1.1,.04,{tile:2})
    }
  }
  // Stairs at both ends, two flights each with a landing.
  const stepM=concrete('#a3a09a')
  const flights=(dir:number)=>{
    const a0=dir>0?x1:x0
    const a1=a0+dir*flight,b0=a1+dir*landing,b1=b0+dir*flight
    const mid=DECK/2
    stairFlight(g,'x',zc,a0,a1,DECK,mid,2.2,stepM,steel)
    span(g,stepM,a1,mid-.2,z0+.1,b0,mid,z1-.1)
    stairFlight(g,'x',zc,b0,b1,mid,0,2.2,stepM,steel)
    box(g,steel,(a1+b0)/2,(mid-.2)/2,zc,.4,mid-.2,1.6)
    for(const z of [z0+.08,z1-.08]){
      const L=Math.hypot(flight,mid),ang=Math.atan2(-dir*mid,flight)
      for(const [p,q,y] of [[a0,a1,DECK-mid/2],[b0,b1,mid/2]] as [number,number,number][]){
        box(g,steel,(p+q)/2,y+1.0,z,L,.06,.08,{rz:ang})
        const m=box(g,mesh,(p+q)/2,y+.55,z,L,1.0,.01,{rz:ang})
        const uv=m.geometry.attributes.uv,pp=m.geometry.attributes.position
        for(let i=0;i<uv.count;i++)uv.setXY(i,pp.getX(i)/.25,pp.getY(i)/.25)
      }
      box(g,steel,(a1+b0)/2,mid+1.0,z,landing,.06,.08)
    }
    stairsX(a0,a1,z0+.4,z1-.4,DECK,mid)
    floor(Math.min(a1,b0)-.05,z0+.4,Math.max(a1,b0)+.05,z1-.4,mid)
    stairsX(b0,b1,z0+.4,z1-.4,mid,0)
  }
  flights(1);flights(-1)
  floor(x0-.05,z0+.35,x1+.05,z1-.35,DECK)
  // Two lamps on the bridge.
  const lamp=lampMat()
  for(const x of [-18,6]){
    box(g,steel,x,DECK+1.6,z0+.1,.1,3.2,.1)
    box(g,lamp,x,DECK+3.1,z0+.45,.25,.12,.6)
  }
}

// ---- furniture on the platforms
function platformThings(g:T.Group,season:Season){
  const post=mat(0x5d666a,{rough:.5,metal:.5})
  // Name boards: on platform 1 facing the track (west), on the island both ways.
  const north:[string,string]=['すぎさき','Sugisaki'],south:[string,string]=['ひだこくふ','Hida-Kokufu']
  const facingWest=nameBoard(south,north)   // facing -x: left is south
  const facingEast=nameBoard(north,south)
  const board=(x:number,z:number,m:T.Material,ry:number)=>{
    for(const s of [-1,1])box(g,post,x,PLAT+1.1,z+s*.9,.08,2.2,.08)
    const b=new T.Mesh(new T.PlaneGeometry(2.0,.875),m)
    b.position.set(x,PLAT+1.75,z);b.rotation.y=ry;g.add(b)
    box(g,post,x,PLAT+1.75,z,.04,.92,2.04)
    block(x-.15,z-1.05,x+.15,z+1.05,PLAT-.1,PLAT+.1)
  }
  board(P1.x0+2.6,30,facingWest,-Math.PI/2)
  board(P1.x0+2.6,-42,facingWest,-Math.PI/2)
  for(const z of [24,-36]){
    const x=(ISL.x0+ISL.x1)/2
    for(const s of [-1,1])box(g,post,x,PLAT+1.1,z+s*.9,.08,2.2,.08)
    const a=new T.Mesh(new T.PlaneGeometry(2.0,.875),facingWest);a.position.set(x+.05,PLAT+1.75,z);a.rotation.y=Math.PI/2;g.add(a)
    const b=new T.Mesh(new T.PlaneGeometry(2.0,.875),facingEast);b.position.set(x-.05,PLAT+1.75,z);b.rotation.y=-Math.PI/2;g.add(b)
    box(g,post,x,PLAT+1.75,z,.06,.92,2.04)
    block(x-.15,z-1.05,x+.15,z+1.05,PLAT-.1,PLAT+.1)
  }
  // Hanging platform signs under the canopies.
  const s1=hangingSign('1','富山 方面'),s2=hangingSign('2','高山 方面'),s3=hangingSign('3','高山 方面')
  const hang=(x:number,z:number,m:T.Material,ry:number)=>{
    const p=new T.Mesh(new T.PlaneGeometry(1.6,.4),m);p.position.set(x,PLAT+2.55,z);p.rotation.y=ry;g.add(p)
    const q=new T.Mesh(new T.PlaneGeometry(1.6,.4),m);q.position.set(x,PLAT+2.55,z-.001);q.rotation.y=ry+Math.PI;g.add(q)
    for(const s of [-.6,.6])box(g,post,x+(ry===0?s:0),PLAT+2.95,z+(ry===0?0:s),.03,.4,.03)
  }
  hang(4.6,-4,s1,0);hang(4.6,10,s1,0)
  hang(ISL.x1-1.4,-2,s2,0);hang(ISL.x0+1.4,-2,s3,0)
  // Benches: orange seats on steel frames.
  const seat=mat(season==='winter'?0xd96a25:0xe0742a,{rough:.45})
  const bench=(x:number,z:number)=>{
    for(let i=0;i<4;i++)box(g,seat,x,PLAT+.45,z-.75+i*.5,.42,.06,.44)
    for(let i=0;i<4;i++)box(g,seat,x+.19,PLAT+.7,z-.75+i*.5,.05,.45,.44)
    box(g,post,x,PLAT+.21,z-.9,.4,.42,.06);box(g,post,x,PLAT+.21,z+.9,.4,.42,.06)
    block(x-.3,z-1.05,x+.3,z+1.05,PLAT-.1,PLAT+.1)
  }
  bench(P1.x1-.6,-6);bench(P1.x1-.6,13)
  bench((ISL.x0+ISL.x1)/2+1.0,-6);bench((ISL.x0+ISL.x1)/2+1.0,6)
  // Lamp posts on the open parts of the platforms.
  const lamp=lampMat()
  const lampPost=(x:number,z:number)=>{
    box(g,post,x,PLAT+2.0,z,.1,4.0,.1)
    box(g,post,x-.3,PLAT+4.0,z,.7,.06,.1)
    box(g,lamp,x-.55,PLAT+3.93,z,.4,.08,.18)
    block(x-.15,z-.15,x+.15,z+.15,PLAT-.1,PLAT+.1)
  }
  for(const z of [-50,-38,28,40,52])lampPost(P1.x1-.5,z)
  for(const z of [-46,-34,22,34,44])lampPost((ISL.x0+ISL.x1)/2,z)
  // A drinks machine by the gate (lit day and night).
  const front=canvasMat(128,256,(c,w,h)=>{
    c.fillStyle='#f2f2ee';c.fillRect(0,0,w,h)
    for(let r=0;r<3;r++)for(let k=0;k<5;k++){
      c.fillStyle=['#c33','#258','#e93','#3a5','#eee'][(r+k)%5];c.fillRect(10+k*22,20+r*46,16,34)
    }
    c.fillStyle='#ccc';c.fillRect(0,170,w,86);c.fillStyle='#333';c.fillRect(30,200,70,20)
  },{glow:.9,rough:.4})
  const vm=box(g,mat(0xd4d4d0,{rough:.4}),P1.x1-.45,PLAT+.92,-3.4,.75,1.84,1.0)
  void vm
  const vf=new T.Mesh(new T.PlaneGeometry(.95,1.8),front);vf.position.set(P1.x1-.84,PLAT+.92,-3.4);vf.rotation.y=-Math.PI/2;g.add(vf)
  block(P1.x1-.9,-4,P1.x1,-2.8,PLAT-.1,PLAT+.1)
  // Fence along the back of platform 1 beyond the building.
  const fence=mat(0x737d7f,{rough:.5,metal:.4})
  for(const [a,b] of [[P1.z0,BLD.z0],[BLD.z1,P1.z1]]){
    box(g,fence,P1.x1-.05,PLAT+1.1,(a+b)/2,.05,.05,b-a);box(g,fence,P1.x1-.05,PLAT+.6,(a+b)/2,.04,.04,b-a)
    for(let z=a;z<=b;z+=2)box(g,fence,P1.x1-.05,PLAT+.55,z,.05,1.1,.05)
  }
  void T1
}

export function buildStation(g:T.Group,season:Season){
  building(g,season)
  canopy(g,P1.x0+.3,BLD.x0,-12,20,[P1.x0+2.0],PLAT+3.3,season)
  canopy(g,ISL.x0+.2,ISL.x1-.2,-12,12,[(ISL.x0+ISL.x1)/2],PLAT+3.3,season)
  footbridge(g,season)
  northBridge(g,season)
  platformThings(g,season)
}
