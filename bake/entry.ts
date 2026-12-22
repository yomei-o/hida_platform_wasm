// Node bake: build the scene and write it as one TKPS file.
import { writeFileSync } from 'node:fs'
import { readTexture } from './stubs/surfaces'
import { buildEras } from '../scene/build'
import { walkScene, FileSink } from './export'

export async function bake(out:string) {
  const t0=Date.now()
  const log=(s:string)=>console.log(((Date.now()-t0)/1000).toFixed(1)+'s',s)
  const {eras,obstacles,walkways,layout}=await buildEras(readTexture,log)
  const sink=new FileSink()
  await walkScene(eras,{obstacles,walkways,layout},sink)
  const bytes=sink.bytes()
  writeFileSync(out,bytes)
  log(`written: ${sink.nMesh} meshes, ${sink.stats.vertices} vertices, ${sink.stats.triangles} triangles, `+
    `${sink.nTex} textures, ${sink.nMat} materials, ${walkways.length} walkways, ${(bytes.length/1048576).toFixed(1)} MiB`)
}
