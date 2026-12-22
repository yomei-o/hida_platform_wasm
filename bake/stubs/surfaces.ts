// Node: read the surface photos straight from assets/surfaces.
import * as T from 'three'
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { resolve } from 'node:path'
import { readFileSync } from 'node:fs'

const root=resolve(__dirname,'../../assets/surfaces') // __dirname is bake/.cache

export async function readTexture(name:string):Promise<T.Texture>{
  const img=await loadImage(readFileSync(resolve(root,name+'.jpg')))
  const c=createCanvas(img.width,img.height)
  c.getContext('2d').drawImage(img,0,0)
  const map=new T.Texture(c as unknown as HTMLCanvasElement)
  map.name=name
  map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  return map
}
