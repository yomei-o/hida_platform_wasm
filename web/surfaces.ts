// Browser: the surface photos from docs/textures (copied by bake/assets.mjs).
import * as T from 'three'

export async function readTexture(name:string):Promise<T.Texture>{
  const r=await fetch('textures/'+name+'.jpg')
  if(!r.ok)throw Error('読込エラー textures/'+name+'.jpg')
  const img=await createImageBitmap(await r.blob())
  const c=document.createElement('canvas')
  c.width=img.width;c.height=img.height
  c.getContext('2d',{willReadFrequently:true})!.drawImage(img,0,0)
  const map=new T.Texture(c)
  map.name=name
  map.colorSpace=T.SRGBColorSpace
  map.wrapS=map.wrapT=T.RepeatWrapping
  return map
}
