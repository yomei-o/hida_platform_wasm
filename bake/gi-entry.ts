// Gather the station's triangles with their colours for the GI bake.
import * as T from 'three'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { readTexture } from './stubs/surfaces'
import { loadWorld, type IO } from '../world/build'
import { toTrack, GI } from '../world/frame'

const data=resolve(__dirname,'../../assets/data')
const io:IO={
  bin:async n=>{const b=readFileSync(resolve(data,n));return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)},
  json:async n=>JSON.parse(readFileSync(resolve(data,n),'utf8')),
  image:async n=>{const im=await loadImage(readFileSync(resolve(data,n)));const c=createCanvas(im.width,im.height);c.getContext('2d').drawImage(im,0,0);return c as any},
  texture:readTexture,
}
const lin=(v:number)=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}

export async function gather(){
  const winter=process.env.SEASON==='winter'
  const {world}=await loadWorld(io,()=>{},{season:winter?'winter':'summer'})
  world.updateMatrixWorld(true)
  // Small copies of every texture, to read a triangle's colour.
  const small=new Map<any,{w:number,h:number,d:Uint8ClampedArray}|null>()
  const texPix=(t:T.Texture|null)=>{
    if(!t)return null
    if(small.has(t))return small.get(t)!
    const img:any=t.image
    let r=null
    if(img&&img.width){
      const S=t.name?.startsWith('photo')?1024:64
      const c=createCanvas(S,S),x=c.getContext('2d');x.drawImage(img,0,0,S,S)
      r={w:S,h:S,d:x.getImageData(0,0,S,S).data as any}
    }
    small.set(t,r);return r
  }
  const pos:number[]=[],alb:number[]=[]
  const m4=new T.Matrix4(),im=new T.Matrix4(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3()
  const lo={u:GI.u0-120,v:GI.v0-120},hi={u:GI.u0+GI.nu*GI.pu+120,v:GI.v0+GI.nv*GI.pv+120}
  world.traverse(o=>{
    if(!(o instanceof T.Mesh))return
    const m=o.material as T.MeshStandardMaterial
    if(Array.isArray(m)||m.transparent||m.alphaTest>0||(m.map&&m.map.name==='photo_far'))return
    const g=o.geometry,p=g.attributes.position,uv=g.attributes.uv,col=g.attributes.color,ix=g.index
    const tex=texPix(m.map)
    const base=m.color??new T.Color(1,1,1)
    const metalLoss=1-.5*(m.metalness??0)
    const count=o instanceof T.InstancedMesh?o.count:1
    for(let inst=0;inst<count;inst++){
      m4.copy(o.matrixWorld)
      let tint:T.Color|null=null
      if(o instanceof T.InstancedMesh){o.getMatrixAt(inst,im);m4.multiply(im);if(o.instanceColor){tint=new T.Color();o.getColorAt(inst,tint)}}
      const n=ix?ix.count:p.count
      for(let k=0;k<n;k+=3){
        const i0=ix?ix.getX(k):k,i1=ix?ix.getX(k+1):k+1,i2=ix?ix.getX(k+2):k+2
        a.fromBufferAttribute(p,i0).applyMatrix4(m4);b.fromBufferAttribute(p,i1).applyMatrix4(m4);c.fromBufferAttribute(p,i2).applyMatrix4(m4)
        const cx=(a.x+b.x+c.x)/3,cz=(a.z+b.z+c.z)/3
        const t=toTrack(cx,cz)
        if(t.u<lo.u||t.u>hi.u||t.v<lo.v||t.v>hi.v||(a.y+b.y+c.y)/3>80)continue
        pos.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z)
        let r=base.r,gg=base.g,bb=base.b
        if(col){r*=(col.getX(i0)+col.getX(i1)+col.getX(i2))/3;gg*=(col.getY(i0)+col.getY(i1)+col.getY(i2))/3;bb*=(col.getZ(i0)+col.getZ(i1)+col.getZ(i2))/3}
        if(tint){r*=tint.r;gg*=tint.g;bb*=tint.b}
        if(tex&&uv){
          let u=(uv.getX(i0)+uv.getX(i1)+uv.getX(i2))/3,v=(uv.getY(i0)+uv.getY(i1)+uv.getY(i2))/3
          u-=Math.floor(u);v-=Math.floor(v)
          const x=Math.min(tex.w-1,Math.floor(u*tex.w)),y=Math.min(tex.h-1,Math.floor((1-v)*tex.h)),q=(y*tex.w+x)*4
          r*=lin(tex.d[q]);gg*=lin(tex.d[q+1]);bb*=lin(tex.d[q+2])
        }
        // winter: what faces up is under snow (as render.cpp draws it), walked ground half
        if(winter&&(m.metalness??0)<.5){const nY=new T.Vector3().subVectors(b,a).cross(new T.Vector3().subVectors(c,a)).normalize().y
          if(nY>.6){const k=m.userData.cleared?.4:.85;r+=(.85-r)*k;gg+=(.87-gg)*k;bb+=(.9-bb)*k}}
        alb.push(Math.min(.9,r*metalLoss),Math.min(.9,gg*metalLoss),Math.min(.9,bb*metalLoss))
      }
    }
  })
  return {pos:new Float32Array(pos),alb:new Float32Array(alb)}
}
