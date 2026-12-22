// Node bake: build the real-ground scene and write it as one TKPS file.
import { writeFileSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { readTexture } from './stubs/surfaces'
import { loadWorld, wasmLayout, type IO } from '../world/build'
import { walkScene, FileSink } from './export'

const data=resolve(__dirname,'../../assets/data')   // __dirname is bake/.cache
const io:IO={
  bin:async n=>{const b=readFileSync(resolve(data,n));return b.buffer.slice(b.byteOffset,b.byteOffset+b.length)},
  json:async n=>JSON.parse(readFileSync(resolve(data,n),'utf8')),
  image:async n=>{const im=await loadImage(readFileSync(resolve(data,n)));const c=createCanvas(im.width,im.height);c.getContext('2d').drawImage(im,0,0);return c as any},
  texture:readTexture,
}

export async function bake(out:string) {
  const t0=Date.now()
  const log=(s:string)=>console.log(((Date.now()-t0)/1000).toFixed(1)+'s',s)
  // SEASON=winter bakes the snow scene; ERA names its era (snow = overcast, snowclear = blue sky).
  const season=process.env.SEASON==='winter'?'winter':'summer'
  const era=process.env.ERA??(season==='winter'?'snow':'day')
  const {world,train,walkways,obstacles}=await loadWorld(io,log,{season})
  const sink=new FileSink()
  await walkScene({[era]:world,train},{obstacles,walkways,layout:wasmLayout()},sink)
  const bytes=sink.bytes()
  writeFileSync(out,bytes)
  log(`written: ${sink.nMesh} meshes, ${sink.stats.vertices} vertices, ${sink.stats.triangles} triangles, `+
    `${sink.nTex} textures, ${sink.nMat} materials, ${(bytes.length/1048576).toFixed(1)} MiB`)
}
