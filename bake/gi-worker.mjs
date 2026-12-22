// Worker for bake/gi.mjs: trace rays from probes through the station's BVH.
import { workerData, parentPort } from 'node:worker_threads'
import * as T from 'three'
import { MeshBVH } from 'three-mesh-bvh'

const {pos,alb,sky,skyW,skyH,P,out,prev,counter}=workerData
const position=new Float32Array(pos),albedo=new Float32Array(alb),skyRGB=new Float32Array(sky)
const result=new Float32Array(out),first=prev?new Float32Array(prev):null
const next=new Int32Array(counter)
const geo=new T.BufferGeometry()
geo.setAttribute('position',new T.BufferAttribute(position,3))
const bvh=new MeshBVH(geo,{maxLeafSize:8})
const {nu,nv,ny,pu,pv,py,u0,v0,y0,D,N,sun,sunE,skyGain,uSun,elevSun,rays,pass,ambient}=P
const toWorld=(u,v)=>[u*D[0]+v*N[0],u*D[1]+v*N[1]]
// Face axes in world space: +v, -v, +y, -y, +u, -u.
const AX=[[N[0],0,N[1]],[-N[0],0,-N[1]],[0,1,0],[0,-1,0],[D[0],0,D[1]],[-D[0],0,-D[1]]]

function skyAt(d){
  // As src/scene.cpp Sky::at: turn the panorama so its sun sits at `sun`.
  let elev=Math.asin(Math.max(-1,Math.min(1,d[1])))
  if(elev<0)elev=0
  const sh=Math.asin(sun[1])
  const t=Math.max(0,Math.min(1,(elev-sh)/(1.55-sh)));const s=t*t*(3-2*t)
  elev-=(sh-elevSun)*(1-s)
  let u=uSun+(Math.atan2(d[2],d[0])-Math.atan2(sun[2],sun[0]))/(2*Math.PI);u-=Math.floor(u)
  const v=Math.max(0,Math.min(1,.5+elev/Math.PI))
  const x=Math.min(skyW-1,Math.floor(u*skyW)),y=Math.min(skyH-1,Math.floor((1-v)*skyH))
  const i=(y*skyW+x)*3
  let r=skyRGB[i],g=skyRGB[i+1],b=skyRGB[i+2]
  const m=Math.max(r,g,b);if(m>2.5){r*=2.5/m;g*=2.5/m;b*=2.5/m}   // the sun arrives as direct light
  return [r*skyGain,g*skyGain,b*skyGain]
}
// Pass-1 probes, sampled at a hit (trilinear, six-axis).
function probeAt(x,y,z,n){
  const u=x*D[0]+z*D[1],v=x*N[0]+z*N[1]
  const fu=(u-u0)/pu,fv=(v-v0)/pv,fy=(y-y0)/py
  if(fu<0||fv<0||fy<0||fu>nu-1.001||fv>nv-1.001||fy>ny-1.001)return null
  const iu=Math.floor(fu),iv=Math.floor(fv),iy=Math.floor(fy),au=fu-iu,av=fv-iv,ay=fy-iy
  const nl=[n[0]*N[0]+n[2]*N[1],n[1],n[0]*D[0]+n[2]*D[1]]   // normal in (v,y,u)
  const faces=[nl[0]>=0?0:1,nl[1]>=0?2:3,nl[2]>=0?4:5],w=[nl[0]*nl[0],nl[1]*nl[1],nl[2]*nl[2]]
  const r=[0,0,0];let wsum=0
  for(let c=0;c<8;c++){
    const du=c&1,dv=(c>>1)&1,dy=(c>>2)&1
    const k=((iy+dy)*nv+(iv+dv))*nu+(iu+du)
    if(first[k*18]<0)continue
    const wt=(du?au:1-au)*(dv?av:1-av)*(dy?ay:1-ay)
    for(let a=0;a<3;a++)for(let q=0;q<3;q++)r[q]+=wt*w[a]*first[k*18+faces[a]*3+q]
    wsum+=wt
  }
  return wsum>.05?r.map(x=>x/wsum):null
}

const ray=new T.Ray(),o=new T.Vector3(),dv=new T.Vector3()
const sunV=new T.Vector3(sun[0],sun[1],sun[2])
function shadowed(p,n){
  o.set(p[0]+n[0]*.03,p[1]+n[1]*.03,p[2]+n[2]*.03);ray.set(o,sunV)
  return !!bvh.raycastFirst(ray,T.DoubleSide)
}
let seed=12345
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)

const total=nu*nv*ny
for(;;){
  const k=Atomics.add(next,0,1)
  if(k>=total)break
  const iu=k%nu,iv=Math.floor(k/nu)%nv,iy=Math.floor(k/(nu*nv))
  const [x,z]=toWorld(u0+iu*pu,v0+iv*pv),y=y0+iy*py
  let back=0,count=0
  const acc=new Float32Array(18)
  for(let f=0;f<6;f++){
    const a=AX[f]
    // Tangent frame around the face axis.
    const t=Math.abs(a[1])>.9?[1,0,0]:[0,1,0]
    let b1=[a[1]*t[2]-a[2]*t[1],a[2]*t[0]-a[0]*t[2],a[0]*t[1]-a[1]*t[0]]
    const l=Math.hypot(...b1);b1=b1.map(c=>c/l)
    const b2=[a[1]*b1[2]-a[2]*b1[1],a[2]*b1[0]-a[0]*b1[2],a[0]*b1[1]-a[1]*b1[0]]
    for(let r=0;r<rays;r++){
      // Cosine-weighted direction (stratified).
      const s1=(r+rnd())/rays,s2=rnd(),rr=Math.sqrt(s1),ph=2*Math.PI*s2
      const lx=rr*Math.cos(ph),ly=rr*Math.sin(ph),lz=Math.sqrt(Math.max(0,1-s1))
      const d=[b1[0]*lx+b2[0]*ly+a[0]*lz,b1[1]*lx+b2[1]*ly+a[1]*lz,b1[2]*lx+b2[2]*ly+a[2]*lz]
      o.set(x,y,z);dv.set(d[0],d[1],d[2]);ray.set(o,dv)
      const hit=bvh.raycastFirst(ray,T.DoubleSide)
      count++
      let L
      if(!hit||hit.distance>900){L=d[1]>0?skyAt(d):[ambient[0]*.3,ambient[1]*.3,ambient[2]*.3]}
      else{
        const tri=hit.faceIndex,fn=hit.face.normal
        let n=[fn.x,fn.y,fn.z]
        if(n[0]*d[0]+n[1]*d[1]+n[2]*d[2]>0){
          // A back face close by: this probe sits inside something.
          if(hit.distance<1.2)back++
          n=n.map(c=>-c)
        }
        const p=[hit.point.x,hit.point.y,hit.point.z]
        const ndl=n[0]*sun[0]+n[1]*sun[1]+n[2]*sun[2]
        let E=[0,0,0]
        if(ndl>0&&!shadowed(p,n))E=[sunE[0]*ndl,sunE[1]*ndl,sunE[2]*ndl]
        const ind=pass>1?probeAt(p[0]+n[0]*.3,p[1]+n[1]*.3,p[2]+n[2]*.3,n):null
        const amb=ind?[ind[0]*Math.PI,ind[1]*Math.PI,ind[2]*Math.PI]:ambient
        L=[0,1,2].map(q=>albedo[tri*3+q]/Math.PI*(E[q]+amb[q]))
      }
      acc[f*3]+=L[0];acc[f*3+1]+=L[1];acc[f*3+2]+=L[2]
    }
  }
  if(back>count*.18){result[k*18]=-1;continue}
  for(let q=0;q<18;q++)result[k*18+q]=acc[q]/rays
}
parentPort.postMessage('done')
