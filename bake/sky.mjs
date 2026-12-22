// node sky.mjs [out] — the sky panoramas, box-filtered to 1024x512, as RGBE:
// summer (day) and sunrise (dusk) from the Poly Haven HDRs, and a made-up
// overcast winter sky (CIE overcast distribution) scaled to the summer one.
// File: 'TKSK' u32 w u32 h, then w*h*4 bytes (R,G,B,E; value = m/256 * 2^(E-128)), row 0 = top.
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js'
import * as T from 'three'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const here=dirname(fileURLToPath(import.meta.url))
const src=resolve(here,'../assets/sky')
const out=resolve(here,process.argv[2]??'../docs')
mkdirSync(out,{recursive:true})
let W=1024,H=512

function write(name,px){
  const o=new Uint8Array(12+W*H*4)
  o.set([84,75,83,75]);const dv=new DataView(o.buffer);dv.setUint32(4,W,true);dv.setUint32(8,H,true)
  for(let i=0;i<W*H;i++){
    const r=px[i*3],g=px[i*3+1],b=px[i*3+2],m=Math.max(r,g,b),j=12+i*4
    if(m<1e-32){o[j]=o[j+1]=o[j+2]=o[j+3]=0;continue}
    const e=Math.ceil(Math.log2(m)+1e-9),s=256/Math.pow(2,e)
    o[j]=Math.min(255,Math.floor(r*s));o[j+1]=Math.min(255,Math.floor(g*s));o[j+2]=Math.min(255,Math.floor(b*s));o[j+3]=e+128
  }
  writeFileSync(resolve(out,'sky_'+name+'.bin'),o)
}
// Mean radiance of the upper hemisphere (solid-angle weighted), sun clipped.
function upperMean(px){
  let s=0,n=0
  for(let y=0;y<H/2;y++){
    const elev=(.5-(y+.5)/H)*Math.PI,w=Math.cos(elev)
    for(let x=0;x<W;x++){const i=(y*W+x)*3;s+=Math.min(8,(px[i]+px[i+1]+px[i+2])/3)*w;n+=w}
  }
  return s/n
}
let summerMean=1
for(const [name,file,size] of [['summer','kloofendal_48d_partly_cloudy_puresky_4k.hdr',1024],['sunrise','qwantani_sunrise_puresky.hdr',1024],['summer_2k','kloofendal_48d_partly_cloudy_puresky_4k.hdr',2048]]){
  W=size;H=size/2
  const b=readFileSync(resolve(src,file))
  const loader=new HDRLoader(); loader.setDataType(T.FloatType)
  const t=loader.parse(b.buffer.slice(b.byteOffset,b.byteOffset+b.length))
  const {width:w,height:h,data}=t
  const fx=w/W,fy=h/H
  const px=new Float32Array(W*H*3)
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    let r=0,g=0,bl=0,n=0
    for(let sy=Math.floor(y*fy);sy<Math.floor((y+1)*fy);sy++)for(let sx=Math.floor(x*fx);sx<Math.floor((x+1)*fx);sx++){
      const i=(sy*w+sx)*4;r+=data[i];g+=data[i+1];bl+=data[i+2];n++
    }
    const i=(y*W+x)*3;px[i]=r/n;px[i+1]=g/n;px[i+2]=bl/n
  }
  const m=upperMean(px)
  if(name==='summer')summerMean=m
  if(name==='summer_2k'){write(name,px);console.log(name,'->',W,H);continue}
  write(name,px)
  console.log(name,w,h,'->',W,H,'upper mean',m.toFixed(3))
}
{
  W=1024;H=512
  const px=new Float32Array(W*H*3)
  const Lz=summerMean*1.05
  for(let y=0;y<H;y++){
    const elev=(.5-(y+.5)/H)*Math.PI
    for(let x=0;x<W;x++){
      const u=x/W
      // Soft cloud banks: a little brightness variation along the horizon.
      const bank=1+.06*Math.sin(u*Math.PI*6+1.3)+.04*Math.sin(u*Math.PI*14)
      let L
      if(elev>=0)L=Lz*(1+2*Math.sin(elev))/3*bank
      else L=Lz*.34
      const i=(y*W+x)*3
      px[i]=L*.93;px[i+1]=L*.96;px[i+2]=L*1.03
    }
  }
  write('overcast',px)
  console.log('overcast upper mean',upperMean(px).toFixed(3))
}
