// node clouds-webp.mjs <in TKCL .rgba> <out .webp> — the cloud layer as a WebP for the page.
// The header (size, elevation range, scale) goes in a sidecar JSON.
import { createCanvas } from '@napi-rs/canvas'
import { readFileSync, writeFileSync } from 'node:fs'
const b=readFileSync(process.argv[2]),dv=new DataView(b.buffer,b.byteOffset)
if(b.toString('latin1',0,4)!=='TKCL')throw Error('not TKCL')
const w=dv.getUint32(4,true),h=dv.getUint32(8,true)
const meta={w,h,e0:dv.getFloat32(12,true),e1:dv.getFloat32(16,true),scale:dv.getFloat32(20,true)}
// No alpha channel (canvases premultiply it and lose the faint edges): the light in the
// top half, the opacity in the bottom half, both opaque.
const src=new Uint8Array(b.buffer,b.byteOffset+24,w*h*4)
const c=createCanvas(w,2*h),x=c.getContext('2d'),im=x.createImageData(w,2*h)
for(let i=0;i<w*h;i++){
  const o=i*4,p=(w*h+i)*4
  im.data[o]=src[o];im.data[o+1]=src[o+1];im.data[o+2]=src[o+2];im.data[o+3]=255
  im.data[p]=im.data[p+1]=im.data[p+2]=src[o+3];im.data[p+3]=255
}
x.putImageData(im,0,0)
const out=c.toBuffer('image/webp',100)
writeFileSync(process.argv[3],out)
writeFileSync(process.argv[3].replace(/\.webp$/,'.json'),JSON.stringify(meta)+'\n')
console.log('clouds',w,h,(out.length/1048576).toFixed(2),'MiB')
