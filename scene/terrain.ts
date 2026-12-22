// The valley floor, rice fields to the west, and the forested mountains of
// the Furukawa basin all round (long north to south, closer east and west).
import * as T from 'three'
import { ground, mat, type Season } from './kit'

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
export function heightAt(x:number,z:number){
  const re=Math.hypot(x,z/2.4)
  const rise=Math.min(1,Math.max(0,(re-420)/1300))
  const s=rise*rise*(3-2*rise)
  const n=fbm(x*.0011+3.1,z*.0011+7.7)
  const ridge=1-Math.abs(fbm(x*.0024+11,z*.0024+5,4)*2-1)
  return s*(260+420*n+160*ridge)
}

export function buildTerrain(g:T.Group,season:Season){
  const snow=season==='winter'
  // Polar grid around the station, denser near the valley edge.
  const R=[]
  for(let i=0;i<=64;i++)R.push(300*Math.pow(6200/300,i/64))
  const A=220
  const pos:number[]=[],col:number[]=[],idx:number[]=[]
  const c=new T.Color()
  const forest=[new T.Color(0x24391f),new T.Color(0x34502b),new T.Color(0x4b6433),new T.Color(0x5d6f3c)]
  const white=new T.Color(0xf2f5fa),rock=new T.Color(0x56574f),field=new T.Color(0x6f8a45)
  for(let i=0;i<R.length;i++)for(let j=0;j<A;j++){
    const a=j/A*Math.PI*2
    const x=Math.cos(a)*R[i],z=Math.sin(a)*R[i]*1.0
    const y=heightAt(x,z)
    pos.push(x,y,z)
    const n=fbm(x*.004,z*.004,3)
    if(y<4){c.copy(snow?white:field).multiplyScalar(.85+.3*n)}
    else{
      const k=Math.min(3,Math.floor(n*4.2))
      c.copy(forest[Math.max(0,k)])
      if(n>.7)c.lerp(rock,.35)
      if(snow){
        // Snow lies on the slopes; dark cedar shows through in streaks.
        const trees=fbm(x*.02,z*.02,3)
        c.copy(white).lerp(forest[0],Math.max(0,Math.min(.75,(trees-.38)*2.2)))
      }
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
  geo.setIndex(idx)
  geo.computeVertexNormals()
  const m=new T.MeshStandardMaterial({vertexColors:true,roughness:1})
  g.add(new T.Mesh(geo,m))

  // Valley floor inside the ring.
  const grass=snow?mat(0xeef2f7,{rough:.95}):mat(0x5f7343,{rough:.95})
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
