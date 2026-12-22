// node assets.mjs — copy the surface photos the page fetches into docs/textures.
import { mkdirSync, copyFileSync, readdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
const here=dirname(fileURLToPath(import.meta.url))
const src=resolve(here,'../assets/surfaces'),out=resolve(here,'../docs/textures')
mkdirSync(out,{recursive:true})
for(const f of readdirSync(src))if(f.endsWith('.jpg'))copyFileSync(resolve(src,f),resolve(out,f))
console.log('copied textures')
