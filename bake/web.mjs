// node web.mjs — bundle web/main.ts (with the scene sources) into docs/app.js.
import { build } from 'esbuild'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here=dirname(fileURLToPath(import.meta.url))
await build({
  entryPoints:[resolve(here,'../web/main.ts')],
  bundle:true,format:'iife',platform:'browser',target:'es2020',
  outfile:resolve(here,'../docs/app.js'),
  nodePaths:[resolve(here,'node_modules')],
  define:{'process.env.MAX_TEX':'"2048"'},
  minify:true,sourcemap:false,legalComments:'none',
  logLevel:'warning',
})
console.log('built docs/app.js')
