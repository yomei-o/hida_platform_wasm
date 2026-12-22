// Browser: the surface photos from docs/textures (copied by bake/assets.mjs).
import * as T from 'three'

// Where the pages find their files (the WebGL viewer lives one folder down).
export const base={path:''}

export async function readTexture(name:string):Promise<T.Texture>{
  const r=await fetch(base.path+'textures/'+name+'.jpg')
  if(!r.ok)throw Error('読込エラー textures/'+name+'.jpg')
  const img=await createImageBitmap(await r.blob())
  const c=document.createElement('canvas')
  c.width=img.width;c.height=img.height
  c.getContext('2d',{willReadFrequently:true})!.drawImage(img,0,0)
  const map=new T.Texture(c)
  map.name=name
  map.colorSpace=name.endsWith('_nor')?T.NoColorSpace:T.SRGBColorSpace
  map.anisotropy=8
  map.wrapS=map.wrapT=T.RepeatWrapping
  map.needsUpdate=true   // a plain Texture over a canvas is not uploaded otherwise
  return map
}
