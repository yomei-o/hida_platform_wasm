// A two-car local diesel train (stainless body, orange stripe), built where it
// stops at platform 1; the renderer slides it along z.
import * as T from 'three'
import { box, mat, canvasMat } from './kit'
import { RAIL, T1, TRAIN } from './layout'

function car(g:T.Group,z0:number,len:number,frontN:boolean,frontS:boolean){
  const W=2.92,floorY=RAIL+1.15,H=2.6
  const body=mat(0xc9ccce,{rough:.32,metal:.75})
  const ribs=canvasMat(64,64,(c,w,h)=>{
    c.fillStyle='#c6c9cb';c.fillRect(0,0,w,h)
    for(let x=0;x<w;x+=8){c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x,0,3,h);c.fillStyle='rgba(0,0,0,.12)';c.fillRect(x+4,0,1,h)}
  },{repeat:true,rough:.3})
  ribs.metalness=.7
  const orange=mat(0xe8701a,{rough:.4})
  const glass=mat(0x1d2730,{rough:.08,metal:.4,emissive:0xf2e8d0,glow:.25})
  const dark=mat(0x2a2c2e,{rough:.6,metal:.3})
  const zc=z0+len/2,x=T1
  // Body shell: lower ribbed panels, window band, upper band, roof.
  const lower=box(g,ribs,x,floorY+.5,zc,W,1.0,len,{step:3})
  const uv=lower.geometry.attributes.uv,p=lower.geometry.attributes.position
  for(let i=0;i<uv.count;i++)uv.setXY(i,p.getZ(i)/.5,p.getY(i))
  box(g,orange,x,floorY+1.06,zc,W+.01,.14,len,{step:3})
  box(g,body,x,floorY+1.62,zc,W,1.0,len,{step:3})
  box(g,body,x,floorY+2.36,zc,W,.48,len,{step:3})
  const roof=new T.Mesh(new T.CylinderGeometry(2.2,2.2,len,24,1,false,-.72,1.44),mat(0x9b9fa2,{rough:.5,metal:.5}))
  roof.rotation.x=Math.PI/2;roof.position.set(x,floorY+H-1.78,zc);g.add(roof)
  // Windows and doors on both sides.
  for(const s of [-1,1]){
    const fx=x+s*(W/2+.012)
    for(let i=0;i<7;i++){
      const zz=z0+2.6+i*2.7
      if(i===0||i===6)continue
      box(g,glass,fx,floorY+1.6,zz,.02,.9,1.5)
    }
    for(const dz of [3.4,len-3.4])box(g,dark,fx,floorY+1.0,z0+dz,.03,1.95,1.3)
    for(const dz of [3.4,len-3.4])box(g,glass,fx+s*.005,floorY+1.45,z0+dz,.02,.8,.5)
  }
  // Under the floor: engine, tanks, bogies.
  box(g,dark,x,floorY-.35,zc,2.4,.6,len-6)
  for(const dz of [3,len-3]){
    box(g,dark,x,RAIL+.42,z0+dz,2.3,.5,2.6)
    for(const w of [-1,1])for(const s of [-1,1]){
      const wh=new T.Mesh(new T.CylinderGeometry(.43,.43,.12,14),mat(0x35302c,{rough:.5,metal:.6}))
      wh.rotation.z=Math.PI/2;wh.position.set(x+s*.75,RAIL+.43,z0+dz+w*1.05);g.add(wh)
    }
  }
  // Ends: cab windows, head and tail lights.
  const end=(z:number,s:number,cab:boolean)=>{
    box(g,body,x,floorY+1.25,z,W,2.5,.06)
    if(cab){
      box(g,glass,x,floorY+1.75,z+s*.035,2.3,.95,.02)
      box(g,orange,x,floorY+1.06,z+s*.035,W,.18,.02)
      const head=mat(0xfff6e0,{emissive:0xfff6e0,glow:4})
      const tail=mat(0x8a1010,{emissive:0xff2a1a,glow:2.5})
      for(const k of [-1,1]){
        box(g,s<0?head:tail,x+k*1.05,floorY+.55,z+s*.04,.28,.18,.03)
      }
      box(g,dark,x,floorY+.25,z+s*.05,1.2,.25,.1)
    }else box(g,dark,x,floorY+1.0,z+s*.05,1.0,2.0,.05)
  }
  end(z0,-1,frontN);end(z0+len,1,frontS)
}

export function buildTrain(){
  const g=new T.Group()
  for(let i=0;i<TRAIN.cars;i++){
    const z0=TRAIN.front+i*TRAIN.car
    car(g,z0+.15,TRAIN.car-.3,i===0,i===TRAIN.cars-1)
  }
  return g
}
