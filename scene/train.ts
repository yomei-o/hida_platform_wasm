// A two-car local diesel set of the kind that runs through Hida-Furukawa
// (stainless body with JR Central's orange stripes, a cab at each end of the
// set, two doors a side). Built with the front of the set at z=0 facing -z,
// rails at y=0 and the track centre at x=0.
//
// The body is a cross-section (slightly bulging sides, rounded roof) swept
// along the car; windows, doors, stripes and lettering are painted on canvas
// textures, so the shape stays light for the software renderer.
import * as T from 'three'
import { mat, canvasMat, paintPatina, FONT, SEASON } from './kit'

const CAR=21.3, BODY=20.8, GAP=CAR-BODY
const FLOOR=1.13       // floor over the rail top
const ORANGE='#ea6d16'

// Half cross-section (x, y over the rail), bottom of the side to the roof ridge.
const PROFILE:[number,number][]=[
  [1.38,.98],[1.44,1.08],[1.465,1.45],[1.47,1.95],[1.462,2.55],[1.44,3.0],[1.39,3.22],[1.28,3.40],[1.08,3.53],[.7,3.62],[.3,3.66],[0,3.67]]

function profileLength(){let s=0;for(let i=1;i<PROFILE.length;i++)s+=Math.hypot(PROFILE[i][0]-PROFILE[i-1][0],PROFILE[i][1]-PROFILE[i-1][1]);return s}

// Side livery: u along the car (0 = front end), v up the profile (0 = bottom).
function sideTexture(cab:'front'|'rear'|'both'|'none',flip:boolean){
  const W=2048,H=512
  return canvasMat(W,H,(c)=>{
    const L=profileLength()
    const vy=(y:number)=>{ // height over rail -> texture row (top = roof)
      let s=0
      for(let i=1;i<PROFILE.length;i++){
        const [x0,y0]=PROFILE[i-1],[x1,y1]=PROFILE[i],seg=Math.hypot(x1-x0,y1-y0)
        if(y<=y1){s+=seg*Math.max(0,Math.min(1,(y-y0)/(y1-y0)));break}
        s+=seg
      }
      return H-s/L*H
    }
    const ux=(z:number)=>(flip?BODY-z:z)/BODY*W
    // Stainless with fine vertical beads, and a slight sheen band.
    const g=c.createLinearGradient(0,vy(3.3),0,vy(1.0))
    g.addColorStop(0,'#d6d9db');g.addColorStop(.45,'#c3c7ca');g.addColorStop(.55,'#d0d3d6');g.addColorStop(1,'#a9adb0')
    c.fillStyle=g;c.fillRect(0,0,W,H)
    for(let x=0;x<W;x+=6){c.fillStyle='rgba(255,255,255,.10)';c.fillRect(x,vy(3.0),2,vy(1.25)-vy(3.0));c.fillStyle='rgba(0,0,0,.06)';c.fillRect(x+3,vy(3.0),1,vy(1.25)-vy(3.0))}
    // Roof (grey) above the gutter.
    c.fillStyle='#8f9396';c.fillRect(0,0,W,vy(3.24))
    c.fillStyle='#6d7174';c.fillRect(0,vy(3.24),W,3)
    // Orange stripes: a broad one under the windows, a thin one over them.
    c.fillStyle=ORANGE;c.fillRect(0,vy(1.86),W,vy(1.62)-vy(1.86))
    c.fillStyle=ORANGE;c.fillRect(0,vy(2.92),W,vy(2.86)-vy(2.92))
    // Doors: two a side, 3.4 m from each end.
    const door=(z:number)=>{
      const x0=ux(z-.65),x1=ux(z+.65),a=Math.min(x0,x1),b=Math.max(x0,x1)
      c.fillStyle='#b6babd';c.fillRect(a,vy(3.0),b-a,vy(1.05)-vy(3.0))
      c.strokeStyle='#5d6164';c.lineWidth=3;c.strokeRect(a,vy(3.0),b-a,vy(1.05)-vy(3.0))
      c.beginPath();c.moveTo((a+b)/2,vy(3.0));c.lineTo((a+b)/2,vy(1.05));c.stroke()
      for(const s of [-1,1]){
        const wx=(a+b)/2+s*(b-a)*.25
        c.fillStyle='#1f262b';c.fillRect(wx-(b-a)*.17,vy(2.75),(b-a)*.34,vy(1.85)-vy(2.75))
      }
      c.fillStyle=ORANGE;c.fillRect(a,vy(1.86),b-a,vy(1.62)-vy(1.86))
    }
    door(3.4);door(BODY-3.4)
    // Windows between the doors, and small ones by the cab.
    const win=(z0:number,z1:number)=>{
      const a=Math.min(ux(z0),ux(z1)),b=Math.max(ux(z0),ux(z1))
      c.fillStyle='#14191d';c.fillRect(a-4,vy(2.82)-4,b-a+8,vy(1.92)-vy(2.82)+8)
      const gr=c.createLinearGradient(0,vy(2.8),0,vy(1.95))
      gr.addColorStop(0,'#5c6a73');gr.addColorStop(.35,'#26323a');gr.addColorStop(1,'#1a2228')
      c.fillStyle=gr;c.fillRect(a,vy(2.8),b-a,vy(1.95)-vy(2.8))
      c.fillStyle='rgba(255,255,255,.12)';c.fillRect(a,vy(2.8),b-a,4)
    }
    for(let k=0;k<5;k++){const z=5.0+k*2.25;win(z,z+1.9)}
    win(.9,2.3);win(BODY-2.3,BODY-.9)
    // Lettering under the windows: car number, "one-man" mark.
    c.fillStyle='#2b2f33';c.font=`600 22px ${FONT}`;c.textBaseline='middle'
    c.fillText(cab==='front'?'キハ25-1012':'キハ25-1512',ux(flip?BODY-5.6:5.6)-40,vy(1.4))
    c.fillStyle='#e8e2c8';c.fillRect(ux(flip?BODY-6.8:6.8)-30,vy(2.55),60,22)
    c.fillStyle='#1d4f9c';c.font=`700 15px ${FONT}`;c.fillText('ワンマン',ux(flip?BODY-6.8:6.8)-28,vy(2.55)+11)
    // Grime toward the bottom.
    const d=c.createLinearGradient(0,vy(1.5),0,vy(.98))
    d.addColorStop(0,'rgba(80,70,60,0)');d.addColorStop(1,'rgba(70,60,50,.35)')
    c.fillStyle=d;c.fillRect(0,vy(1.5),W,vy(.98)-vy(1.5))
    // years of service: brake dust low down, streaks from the roof, a dull film
    c.fillStyle='rgba(90,80,70,.10)';c.fillRect(0,0,W,H)
    paintPatina(c,W,H,{streaks:1.2,stains:1,rust:.3,seed:66})
  },{rough:.6,metal:.35,clean:true})
}

// The cab end: black mask over the windows, the gangway door in the middle,
// head and tail lights, orange band, a number board.
function frontTexture(){
  return canvasMat(512,512,(c,w,h)=>{
    const X=(x:number)=>(x/2.94+.5)*w,Y=(y:number)=>h-(y-.95)/2.75*h
    c.fillStyle='#c9cdd0';c.fillRect(0,0,w,h)
    // Black mask around the cab windows and the door window.
    c.fillStyle='#15191c'
    c.beginPath();c.moveTo(X(-1.36),Y(1.98));c.lineTo(X(1.36),Y(1.98));c.lineTo(X(1.30),Y(3.18));c.lineTo(X(-1.30),Y(3.18));c.closePath();c.fill()
    // Windows (with sky reflection).
    for(const [a,b] of [[-1.25,-.47],[.47,1.25]]){
      const g=c.createLinearGradient(0,Y(3.1),0,Y(2.1))
      g.addColorStop(0,'#6b7a84');g.addColorStop(.5,'#2a363e');g.addColorStop(1,'#1b2329')
      c.fillStyle=g;c.fillRect(X(a),Y(3.08),X(b)-X(a),Y(2.12)-Y(3.08))
    }
    // Gangway door.
    c.fillStyle='#bfc3c6';c.fillRect(X(-.4),Y(3.15),X(.4)-X(-.4),Y(1.0)-Y(3.15))
    c.strokeStyle='#4f5357';c.lineWidth=3;c.strokeRect(X(-.4),Y(3.15),X(.4)-X(-.4),Y(1.0)-Y(3.15))
    c.fillStyle='#1d252b';c.fillRect(X(-.3),Y(3.0),X(.3)-X(-.3),Y(2.2)-Y(3.0))
    // Orange band, lights, number.
    c.fillStyle=ORANGE;c.fillRect(0,Y(1.9),w,Y(1.62)-Y(1.9))
    c.fillStyle='#2a2d30'
    for(const s of [-1,1]){c.fillRect(X(s*1.05)-26,Y(1.5)-14,52,28)}
    c.fillStyle='#111';c.font=`700 26px ${FONT}`;c.textAlign='center';c.fillText('普通',X(0),Y(3.35))
    // Lower panel grime.
    const d=c.createLinearGradient(0,Y(1.6),0,Y(.95))
    d.addColorStop(0,'rgba(60,50,40,0)');d.addColorStop(1,'rgba(60,50,40,.4)')
    c.fillStyle=d;c.fillRect(0,Y(1.6),w,Y(.95)-Y(1.6))
    paintPatina(c,w,h,{streaks:1,stains:1,seed:67})
  },{rough:.55,metal:.4,clean:true})
}

// Sweep the profile along z from z0 to z1, the side texture on it.
function shell(right:T.Material,left:T.Material,roof:T.Material,z0:number,z1:number){
  const L=profileLength()
  const sideG:number[]=[],roofG:number[]=[],sideU:number[]=[],roofU:number[]=[],leftG:number[]=[],leftU:number[]=[]
  const pts:{x:number,y:number,s:number}[]=[]
  let s=0;pts.push({x:PROFILE[0][0],y:PROFILE[0][1],s:0})
  for(let i=1;i<PROFILE.length;i++){s+=Math.hypot(PROFILE[i][0]-PROFILE[i-1][0],PROFILE[i][1]-PROFILE[i-1][1]);pts.push({x:PROFILE[i][0],y:PROFILE[i][1],s})}
  const segs=12
  for(const sign of [1,-1]){
    for(let i=0;i+1<pts.length;i++){
      const a=pts[i],b=pts[i+1]
      const onRoof=a.y>=3.22
      for(let k=0;k<segs;k++){
        const za=z0+(z1-z0)*k/segs,zb=z0+(z1-z0)*(k+1)/segs
        const quad=[[a,za],[b,za],[b,zb],[a,zb]] as [typeof a,number][]
        const order=sign>0?[0,1,2,0,2,3]:[0,2,1,0,3,2]
        for(const o of order){
          const [p,z]=quad[o]
          const arr=onRoof?roofG:sign>0?sideG:leftG,uv=onRoof?roofU:sign>0?sideU:leftU
          arr.push(sign*p.x,p.y,z)
          // v up the profile; u along the car so lettering reads left to
          // right from outside: seen from +x, z runs right to left.
          const f=(z-z0)/(z1-z0)
          uv.push(onRoof||sign<0?f:1-f,p.s/L)
        }
      }
    }
  }
  const mk=(pos:number[],uv:number[],m:T.Material)=>{
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.computeVertexNormals()
    return new T.Mesh(g,m)
  }
  return [mk(sideG,sideU,right),mk(leftG,leftU,left),mk(roofG,roofU,roof)]
}

function profileShape(inset=0){
  const s=new T.Shape()
  s.moveTo(-(PROFILE[0][0]-inset),PROFILE[0][1])
  for(const [x,y] of PROFILE)s.lineTo(-(x-inset),y-inset*.3)
  for(let i=PROFILE.length-2;i>=0;i--)s.lineTo(PROFILE[i][0]-inset,PROFILE[i][1]-inset*.3)
  s.closePath()
  return s
}

function box(g:T.Object3D,m:T.Material,x:number,y:number,z:number,w:number,h:number,d:number){
  const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);g.add(b);return b
}
function cyl(g:T.Object3D,m:T.Material,x:number,y:number,z:number,r:number,len:number,axis:'x'|'y'|'z',sides=14){
  const c=new T.Mesh(new T.CylinderGeometry(r,r,len,sides),m)
  if(axis==='x')c.rotation.z=Math.PI/2;else if(axis==='z')c.rotation.x=Math.PI/2
  c.position.set(x,y,z);g.add(c);return c
}

function bogie(g:T.Group,z:number){
  const iron=mat(0x2d2b29,{rough:.6,metal:.5}),wheel=mat(0x3a3430,{rough:.4,metal:.7}),tread=mat(0x9a9896,{rough:.25,metal:.9})
  const spring=mat(0x4a4744,{rough:.5,metal:.5}),yellow=mat(0xc8a21e,{rough:.5})
  for(const s of [-1,1]){
    // Side frame: a bent beam with the axle boxes and coil springs.
    box(g,iron,s*1.02,.62,z,.14,.22,2.6)
    box(g,iron,s*1.02,.48,z,.12,.12,1.2)
    for(const w of [-1.05,1.05]){
      box(g,iron,s*1.02,.46,z+w,.2,.24,.36)
      cyl(g,spring,s*1.02,.66,z+w,.09,.22,'y',10)
      // Wheels: web, and the bright tread on the rail.
      cyl(g,wheel,s*.72,.43,z+w,.43,.1,'x',20)
      cyl(g,tread,s*.70,.43,z+w,.43,.05,'x',20)
      cyl(g,yellow,s*1.14,.46,z+w,.07,.04,'x',10)
    }
  }
  for(const w of [-1.05,1.05])cyl(g,iron,0,.43,z+w,.08,1.5,'x',10)
  box(g,iron,0,.78,z,2.0,.16,.5)              // bolster
  box(g,mat(0x1d1c1b,{rough:.7}),0,.95,z,2.2,.14,2.8)  // shadowed space under the body
}

function underfloor(g:T.Group,z0:number,len:number){
  const dark=mat(0x2a2928,{rough:.7,metal:.3}),grey=mat(0x5d5f60,{rough:.6,metal:.4}),black=mat(0x18191a,{rough:.8})
  box(g,black,0,.96,z0+len/2,2.6,.12,len-6.4)
  // Engine and transmission, fuel tank, radiator, boxes along both sides.
  box(g,dark,.1,.7,z0+len*.45,1.3,.62,3.2)
  box(g,grey,-.55,.72,z0+len*.62,.9,.5,2.2)
  cyl(g,dark,.85,.74,z0+len*.32,.34,2.6,'z',16)
  for(const [x,z,w,d] of [[-.95,.3,.5,1.2],[.95,.55,.4,1.0],[-.9,.7,.5,.9],[.9,.78,.5,1.4]] as [number,number,number,number][])
    box(g,grey,x,.74,z0+len*z,w,.42,d)
  box(g,mat(0x3d3f40,{rough:.6}),-.7,.68,z0+len*.36,1.0,.5,1.6)   // radiator
  for(let k=0;k<8;k++)box(g,black,-.7,.68,z0+len*.36-.7+k*.2,1.02,.42,.04)
}

function roofKit(g:T.Group,z0:number,len:number){
  const ac=mat(0xb9bdc0,{rough:.45,metal:.6}),grill=mat(0x4a4e51,{rough:.6,metal:.4}),dark=mat(0x2b2d2f,{rough:.6})
  for(const z of [z0+len*.3,z0+len*.7]){
    box(g,ac,0,3.78,z,1.9,.26,2.4)
    for(let k=-4;k<=4;k++)box(g,grill,0,3.92,z+k*.24,1.6,.02,.1)
    for(const s of [-1,1])cyl(g,grill,s*.5,3.93,z,.32,.04,'y',16)
  }
  // Exhaust stack and radiator fan over the engine.
  cyl(g,dark,.35,3.86,z0+len*.45,.12,.4,'y',10)
  cyl(g,grill,-.35,3.74,z0+len*.45,.45,.1,'y',18)
  // Antennas and the horn by the cab.
  box(g,dark,0,3.8,z0+1.6,.06,.3,.5)
  box(g,dark,.5,3.74,z0+2.6,.25,.12,.6)
  // Rain gutters along the roof edges.
  for(const s of [-1,1])box(g,mat(0x7b7f82,{rough:.5,metal:.6}),s*1.40,3.24,z0+len/2,.05,.05,len)
}

// One car from z0 (front end) to z0+BODY; cabFront / cabRear for its ends.
function car(g:T.Group,z0:number,cabFront:boolean,cabRear:boolean,index:number){
  const sideA=sideTexture(index===0?'front':'rear',false),sideB=sideTexture(index===0?'front':'rear',true)
  const roof=mat(0x6c6a66,{rough:.75,metal:.2})   // a dirty roof
  // The +x side is painted back to front (its u runs from the rear).
  for(const m of shell(sideB,sideA,roof,z0,z0+BODY))g.add(m)
  // Ends: a cab face or a plain end with the gangway.
  const front=frontTexture(),endM=mat(0xb4b8bb,{rough:.45,metal:.6})
  for(const [z,cab,dir] of [[z0,cabFront,-1],[z0+BODY,cabRear,1]] as [number,boolean,number][]){
    const face=new T.Mesh(new T.ShapeGeometry(profileShape(0),8),cab?front:endM)
    // UVs for the cab face: x, y over the profile's box.
    const p=face.geometry.attributes.position,uv=face.geometry.attributes.uv
    for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/2.94+.5,(p.getY(i)-.95)/2.75)
    face.position.z=z;if(dir<0)face.rotation.y=Math.PI
    // (the face turned round for the front end already reads left to right from outside)
    g.add(face)
    if(cab){
      const lens=mat(0xfff8e8,{emissive:0xfff3d8,glow:5}),tail=mat(0x5a0d0d,{emissive:0xff2a14,glow:3})
      const lit=dir<0
      for(const s of [-1,1]){
        // Head lights high on the corners of the face, tail lights below.
        cyl(g,lit?lens:mat(0xd9d6cc,{rough:.2,metal:.5}),s*1.05,3.32,z+dir*.03,.11,.06,'z',16)
        box(g,lit?mat(0x3b1010,{rough:.3}):tail,s*1.05,1.5,z+dir*.03,.34,.17,.05)
        // Wiper.
        box(g,mat(0x111111),s*.86,2.15,z+dir*.03,.03,.5,.02).rotation.z=s*.4
      }
      // Skirt (snow plough), coupler, the step and hand rails.
      const skirt=mat(0x2f3133,{rough:.6,metal:.4})
      const sk=new T.Mesh(new T.BoxGeometry(2.5,.55,.12),skirt);sk.position.set(0,.55,z+dir*.35);sk.rotation.x=dir*.35;g.add(sk)
      for(const s of [-1,1]){const w=new T.Mesh(new T.BoxGeometry(.9,.55,.12),skirt);w.position.set(s*1.0,.55,z+dir*.2);w.rotation.y=s*dir*.5;g.add(w)}
      box(g,mat(0x3c3a38,{rough:.5,metal:.6}),0,.82,z+dir*.45,.3,.22,.5)
      box(g,mat(0x6b6d6e,{rough:.4,metal:.7}),0,1.02,z+dir*.08,1.0,.05,.18)
      for(const s of [-1,1])box(g,mat(0xd5d7d8,{rough:.3,metal:.8}),s*.55,2.1,z+dir*.06,.03,.9,.03)
    }else{
      // Gangway bellows between the cars.
      box(g,mat(0x1e1f20,{rough:.9}),0,2.05,z+dir*GAP/2,1.2,2.2,GAP+.02)
    }
  }
  roofKit(g,z0,BODY)
  underfloor(g,z0,BODY)
  bogie(g,z0+3.2);bogie(g,z0+BODY-3.2)
  if(SEASON==='winter')winterCar(g,z0,cabFront,cabRear)
}

// Winter: a snow cap over the rounded roof, and the powder snow a train picks up on the run caked
// on the bogie frames, under the floor and on the skirts.
function winterCar(g:T.Group,z0:number,cabFront:boolean,cabRear:boolean){
  const sn=mat(0xeef2f6,{rough:.95}),dirty=mat(0xc9ccd0,{rough:.95})
  {
    const half=PROFILE.filter(p=>p[1]>=3.38),xs=[...half.map(p=>-p[0]).reverse(),...half.slice(1).map(p=>p[0])]
    const ys=[...half.map(p=>p[1]).reverse(),...half.slice(1).map(p=>p[1])]
    const N=10,pos:number[]=[],idx:number[]=[]
    for(let k=0;k<=N;k++){
      const z=z0+.5+(BODY-1)*k/N
      for(let i=0;i<xs.length;i++){const t=Math.abs(xs[i])/1.3,th=.015+.075*(1-t*t)*(.8+.4*Math.abs(Math.sin(z*1.7+i)));pos.push(xs[i]*.99,ys[i]+th,z)}
    }
    const M=xs.length
    for(let k=0;k<N;k++)for(let i=0;i+1<M;i++){const a=k*M+i,b=a+M;idx.push(a,a+1,b,a+1,b+1,b)}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals()
    g.add(new T.Mesh(geo,sn))
  }
  for(const zb of [z0+3.2,z0+BODY-3.2])for(const s of [-1,1]){
    box(g,dirty,s*1.02,.76,zb,.16,.06,2.5)                 // on the side frames
    for(const w of [-1.05,1.05])box(g,dirty,s*1.02,.6,zb+w,.22,.05,.38)   // on the axle boxes
  }
  box(g,dirty,0,.9,z0+BODY/2,2.5,.05,BODY-7)              // packed under the floor
  for(const [z,cab,dir] of [[z0,cabFront,-1],[z0+BODY,cabRear,1]] as [number,boolean,number][])
    if(cab){const b=box(g,sn,0,.84,z+dir*.42,2.3,.06,.22);b.rotation.x=dir*.35}   // on the skirt's top edge
}

export const TRAIN_CARS=2, TRAIN_LENGTH=TRAIN_CARS*CAR
export function buildTrain(){
  const g=new T.Group()
  for(let i=0;i<TRAIN_CARS;i++)car(g,i*CAR+GAP/2,i===0,i===TRAIN_CARS-1,i)
  return g
}
