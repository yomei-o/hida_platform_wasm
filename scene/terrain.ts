// The valley floor, rice fields to the west, and the forested mountains of
// the Furukawa basin all round (long north to south, closer east and west).
import * as T from 'three'
import { ground, mat, canvasMat, random, weeds, type Season } from './kit'

// Cedar forest seen from afar: crowded dark crowns with lighter tips.
function forestMat(winter:boolean){
  const m=canvasMat(256,256,(c,w,h)=>{
    const r=random(77)
    c.fillStyle=winter?'#d9dee4':'#3b4d33';c.fillRect(0,0,w,h)
    for(let i=0;i<900;i++){
      const x=r()*w,y=r()*h,s=4+r()*9,v=r()
      if(winter){
        c.fillStyle=v<.55?`rgba(${40+v*40|0},${55+v*40|0},${45+v*30|0},.85)`:`rgba(245,248,252,.9)`
      }else c.fillStyle=`rgb(${44+v*46|0},${62+v*54|0},${38+v*30|0})`
      c.beginPath();c.moveTo(x,y-s);c.lineTo(x+s*.7,y+s*.6);c.lineTo(x-s*.7,y+s*.6);c.closePath();c.fill()
      c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-s*.5,y+s*.6,s,2)
    }
  },{repeat:true,rough:1})
  m.vertexColors=true
  m.userData.weather=.4
  return m
}

function hash(x:number,y:number){
  const s=Math.sin(x*127.1+y*311.7)*43758.5453
  return s-Math.floor(s)
}
function vnoise(x:number,y:number){
  const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi
  const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf)
  const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1)
  return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v
}
function fbm(x:number,y:number,oct=5){
  let s=0,a=.5,f=1
  for(let i=0;i<oct;i++){s+=a*vnoise(x*f,y*f);a*=.5;f*=2.03}
  return s
}

// Mountain height at (x,z): flat valley, then ridges rising to 400-700 m.
// The Furukawa basin is narrow: steep forested slopes rise a few hundred
// metres from the town on both sides, more open to the north and south.
export function heightAt(x:number,z:number){
  const re=Math.hypot(x*(x<0?1.1:1),z/2.0)
  const rise=Math.min(1,Math.max(0,(re-340)/1150))
  const s=rise*rise*(3-2*rise)*.7+rise*.3
  const n=fbm(x*.0013+3.1,z*.0013+7.7)
  const ridge=1-Math.abs(fbm(x*.0028+11,z*.0028+5,4)*2-1)
  return s*(190+300*n+140*ridge)+Math.max(0,re-340)*.012*fbm(x*.02,z*.02,2)
}

export function buildTerrain(g:T.Group,season:Season){
  const snow=season==='winter'
  // Polar grid around the station, denser near the valley edge.
  const R=[]
  for(let i=0;i<=64;i++)R.push(300*Math.pow(6200/300,i/64))
  const A=220
  const pos:number[]=[],col:number[]=[],idx:number[]=[],uvs:number[]=[]
  const c=new T.Color()
  const forest=[new T.Color(0x2c4224),new T.Color(0x34502b),new T.Color(0x41582f),new T.Color(0x4d6135)]
  const white=new T.Color(0xf2f5fa),rock=new T.Color(0x56574f),field=new T.Color(0x6f8a45)
  for(let i=0;i<R.length;i++)for(let j=0;j<A;j++){
    const a=j/A*Math.PI*2
    const x=Math.cos(a)*R[i],z=Math.sin(a)*R[i]*1.0
    const y=heightAt(x,z)
    pos.push(x,y,z)
    uvs.push(x/26,z/26)
    const n=fbm(x*.004,z*.004,3)
    if(y<4){c.copy(snow?white:field).multiplyScalar(.85+.3*n)}
    else{
      // The forest texture carries the detail; vertex colour varies the stands.
      const k=Math.min(3,Math.floor(n*4.2))
      c.copy(forest[Math.max(0,k)]).multiplyScalar(2.6)
      if(n>.72)c.lerp(rock,.25)
      if(snow)c.setRGB(1,1,1).multiplyScalar(.85+.2*n)
    }
    col.push(c.r,c.g,c.b)
  }
  for(let i=0;i<R.length-1;i++)for(let j=0;j<A;j++){
    const a=i*A+j,b=i*A+(j+1)%A,cc=(i+1)*A+j,d=(i+1)*A+(j+1)%A
    idx.push(a,b,cc,b,d,cc)
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(col,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  g.add(new T.Mesh(geo,forestMat(snow)))
  // Real trees along the foot of the slopes, where they meet the town.
  const r=random(404)
  const cone=new T.ConeGeometry(1,1,7);cone.translate(0,.5,0)
  const n=2600
  const trees=new T.InstancedMesh(cone,mat(snow?0x2c3a2e:0x1f321d,{rough:.95,organic:true}),n)
  const tops=snow?new T.InstancedMesh(cone,mat(0xf2f5f9,{rough:.95}),n):null
  const m4=new T.Matrix4(),q=new T.Quaternion(),sc=new T.Vector3(),p=new T.Vector3()
  let k2=0
  for(let i=0;i<n*6&&k2<n;i++){
    const a=r()*Math.PI*2,d=300+r()*520
    const x=Math.cos(a)*d,z=Math.sin(a)*d*1.9
    const y=heightAt(x,z)
    if(y<3)continue
    const h=14+r()*12
    p.set(x,y-1,z);sc.set(h*.22,h,h*.22);m4.compose(p,q,sc);trees.setMatrixAt(k2,m4)
    if(tops){p.set(x,y-1+h*.55,z);sc.set(h*.13,h*.46,h*.13);m4.compose(p,q,sc);tops.setMatrixAt(k2,m4)}
    k2++
  }
  trees.count=k2;g.add(trees)
  if(tops){tops.count=k2;g.add(tops)}

  // Valley floor inside the ring.
  const grass=snow?mat(0xeef2f7,{rough:.95}):weeds(true)
  ground(g,grass,-310,-310,310,310,-.03,6,10)
  // Rice fields west of the yard: water-green squares on low banks.
  const paddy=snow?[mat(0xf0f4f9,{rough:.95}),mat(0xe8edf3,{rough:.95})]
    :[mat(0x6f9a3e,{rough:.85}),mat(0x7fa748,{rough:.85}),mat(0x5f8c38,{rough:.85})]
  const bank=snow?mat(0xe2e7ee,{rough:.95}):mat(0x8a7a5a,{rough:.95})
  let k=0
  for(let x=-60;x>-240;x-=34)for(let z=-260;z<260;z+=26){
    if(x>-240&&z>-40&&z<40&&x>-120)continue   // houses there
    k++
    ground(g,paddy[k%paddy.length],x-32,z,x,z+24,.02,4,8)
    ground(g,bank,x-33,z-1,x+1,z,.06,2,8)
  }
}
