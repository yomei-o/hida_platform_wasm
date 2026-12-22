// Browser IO for world/build.ts: files under data/ and textures/.
import type { IO } from '../world/build'
import { readTexture, base } from './surfaces'

export const browserIO:IO={
  bin:async n=>{const r=await fetch(base.path+'data/'+n);if(!r.ok)throw Error('読込エラー '+n);return r.arrayBuffer()},
  json:async n=>{const r=await fetch(base.path+'data/'+n);if(!r.ok)throw Error('読込エラー '+n);return r.json()},
  image:async n=>{
    const r=await fetch(base.path+'data/'+n);if(!r.ok)throw Error('読込エラー '+n)
    const b=await createImageBitmap(await r.blob())
    const c=document.createElement('canvas');c.width=b.width;c.height=b.height
    c.getContext('2d',{willReadFrequently:true})!.drawImage(b,0,0)
    return c
  },
  texture:readTexture,
}
