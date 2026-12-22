// Tracks, trackbed and the two platforms.
import * as T from 'three'
import { concrete, box, span, ground, mat, floor, block, canvasMat, random, type Season } from './kit'
import { RAIL, PLAT, T1, T2, T3, SIDINGS, P1, ISL } from './layout'

function track(g:T.Group,x:number,z0:number,z1:number,season:Season,sleepers:[number,number]){
  const snow=season==='winter'
  const ballast=snow?mat(0xe9edf3,{rough:.95}):mat(0xc4a58c,{map:'ballast',rough:.95})
  // Ballast shoulder: a low bank, a little wider at the foot.
  box(g,ballast,x,.07,(z0+z1)/2,3.1,.16,z1-z0,{tile:1.6,step:3})
  box(g,ballast,x,.01,(z0+z1)/2,3.7,.06,z1-z0,{tile:1.6,step:3})
  const steel=mat(0x6a4532,{rough:.85,metal:.2})   // rusted web and foot
  const head=mat(0xa9a7a3,{rough:.25,metal:.9})
  for(const s of [-1,1]){
    const rx=x+s*.5335
    box(g,steel,rx,RAIL-.09,(z0+z1)/2,.13,.06,z1-z0,{step:6})
    box(g,steel,rx,RAIL-.04,(z0+z1)/2,.03,.08,z1-z0,{step:6})
    box(g,head,rx,RAIL-.015,(z0+z1)/2,.065,.03,z1-z0,{step:6})
  }
  // Concrete sleepers every 0.6 m (the far ends show the ballast only).
  const sl=mat(snow?0xd9dde3:0x8f8172,{rough:.9})
  const geo=new T.BoxGeometry(2.0,.16,.22)
  const n=Math.floor((sleepers[1]-sleepers[0])/.6)
  const inst=new T.InstancedMesh(geo,sl,n)
  const m=new T.Matrix4()
  for(let i=0;i<n;i++){m.makeTranslation(x,RAIL-.15-.08+(snow?.05:0),sleepers[0]+i*.6);inst.setMatrixAt(i,m)}
  g.add(inst)
}

function tactile(len:number){
  // Yellow warning tiles with the raised dots drawn in.
  return canvasMat(64,64,(c,w,h)=>{
    c.fillStyle='#e7b923';c.fillRect(0,0,w,h)
    c.fillStyle='#f3cd4a'
    for(let y=0;y<4;y++)for(let x=0;x<4;x++){c.beginPath();c.arc(8+x*16,8+y*16,5,0,7);c.fill()}
    c.strokeStyle='rgba(120,90,10,.35)';c.strokeRect(0,0,w,h)
  },{repeat:true,rough:.6})
}

function platform(g:T.Group,x0:number,x1:number,z0:number,z1:number,edges:number[],season:Season){
  const top=concrete('#a9a6a0')
  const side=concrete('#9c9993')
  // Body and its walls along the tracks.
  span(g,side,x0,0,z0,x1,PLAT-.12,z1,2)
  // Deck slab, with a small overhang at the track edges.
  const lip=.12
  const xa=edges.includes(x0)?x0-lip:x0,xb=edges.includes(x1)?x1+lip:x1
  const deck=box(g,top,(xa+xb)/2,PLAT-.06,(z0+z1)/2,xb-xa,.12,z1-z0,{tile:2.2,step:1.5})
  deck.userData.platformTop=true
  const white=mat(0xe8e6e0,{rough:.6})
  const tm=tactile(1)
  const tex=tm.map!;tex.repeat.set(1,1)
  for(const e of edges){
    const s=e===x0?1:-1, ex=e===x0?xa:xb
    // White edge line, then the yellow tactile strip 0.8-1.1 m in.
    box(g,white,ex+s*.15,PLAT+.003,(z0+z1)/2,.3,.008,z1-z0,{step:3})
    const strip=box(g,tm,ex+s*.95,PLAT+.006,(z0+z1)/2,.3,.012,z1-z0,{step:3})
    // Tile UVs: one tile per 0.3 m.
    const uv=strip.geometry.attributes.uv,p=strip.geometry.attributes.position
    for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/.3+.5,p.getZ(i)/.3)
    tex.wrapS=tex.wrapT=T.RepeatWrapping
  }
  // Snow on the open ends of the platforms is pushed to the edges of the walk.
  if(season==='winter'){
    const sn=mat(0xf2f5fa,{rough:.95})
    const r=random(Math.round(x0*100))
    for(let z=z0+.5;z<z1-1;z+=3){
      if(z>-32&&z<20)continue   // under the canopies
      const h=.06+r()*.05
      box(g,sn,x0+(x1-x0)*.5,PLAT+h/2,z+1.5,(x1-x0)*.35,h,3,{step:1})
    }
  }
}

export function buildTracks(g:T.Group,season:Season){
  // Gravel between and around the tracks, and the yard.
  const gravel=season==='winter'?mat(0xe6eaf0,{rough:.95}):mat(0xae9a86,{map:'ballast',rough:.95})
  ground(g,gravel,-27,-420,P1.x0,420,.0,1.8,4)
  for(const x of [T1,T2,T3])track(g,x,-420,420,season,[-220,220])
  for(const x of SIDINGS)track(g,x,-90,70,season,[-90,70])
  // Bumpers at the yard ends.
  const red=mat(0xa8322a,{rough:.6})
  for(const x of SIDINGS){box(g,red,x,.6,-90.2,2.2,.5,.3);box(g,red,x,.6,70.2,2.2,.5,.3)}

  platform(g,P1.x0,P1.x1,P1.z0,P1.z1,[P1.x0],season)
  platform(g,ISL.x0,ISL.x1,ISL.z0,ISL.z1,[ISL.x0,ISL.x1],season)
  // Walk on the platforms, 0.4 m back from the edges.
  floor(P1.x0+.4,P1.z0+.3,P1.x1-.2,P1.z1-.3,PLAT)
  floor(ISL.x0+.4,ISL.z0+.3,ISL.x1-.4,ISL.z1-.3,PLAT)
  // Platform ends: a low fence.
  const fence=mat(0xd8d4c8,{rough:.6,metal:.3})
  for(const [x0,x1,z] of [[P1.x0,P1.x1,P1.z0],[P1.x0,P1.x1,P1.z1],[ISL.x0,ISL.x1,ISL.z0],[ISL.x0,ISL.x1,ISL.z1]]){
    const s=z<0?1:-1
    box(g,fence,(x0+x1)/2,PLAT+1.0,z+s*.15,x1-x0-.2,.05,.05)
    box(g,fence,(x0+x1)/2,PLAT+.5,z+s*.15,x1-x0-.2,.04,.04)
    for(let x=x0+.2;x<=x1-.1;x+=1.2)box(g,fence,x,PLAT+.5,z+s*.15,.05,1,.05)
  }
  void block
}
