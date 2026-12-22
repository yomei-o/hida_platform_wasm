// node viewer.mjs — the three.js viewer into docs/three/: bundle, page, data.
//   node viewer.mjs shot [view] [out.png] [w h] — also render a screenshot with
//   Playwright's Chromium (WebGL on), for checking the look.
import { build } from 'esbuild'
import { resolve, dirname, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdirSync, copyFileSync, readdirSync } from 'node:fs'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'

const here=dirname(fileURLToPath(import.meta.url))
const out=resolve(here,'../docs/three')
const docs=resolve(here,'../docs')
mkdirSync(out,{recursive:true});mkdirSync(resolve(docs,'data'),{recursive:true});mkdirSync(resolve(docs,'textures'),{recursive:true})
await build({
  entryPoints:[resolve(here,'../viewer/main.ts')],
  bundle:true,format:'iife',platform:'browser',target:'es2020',
  outfile:resolve(out,'viewer.js'),nodePaths:[resolve(here,'node_modules')],
  minify:true,logLevel:'warning',
})
copyFileSync(resolve(here,'../viewer/index.html'),resolve(out,'index.html'))
// The ground data and textures sit in docs/ for both pages.
for(const f of readdirSync(resolve(here,'../assets/data')))copyFileSync(resolve(here,'../assets/data',f),resolve(docs,'data',f))
copyFileSync(resolve(here,'../assets/sky/sky_summer_2k.bin'),resolve(docs,'data/sky_summer_2k.bin'))
for(const f of ['clouds_day.webp','clouds_day.json','clouds_clear.bin','sky_winter_2k.bin','clouds_winter.webp','clouds_winter.json','clouds_winter_clear.bin'])copyFileSync(resolve(here,'../assets/sky/'+f),resolve(docs,'data/'+f))
for(const f of readdirSync(resolve(here,'../assets/surfaces')))copyFileSync(resolve(here,'../assets/surfaces',f),resolve(docs,'textures',f))
console.log('built docs/three')

if(process.argv[2]==='shot'){
  const { chromium }=await import('playwright-core')
  const view=process.argv[3]??'photo',file=resolve(process.argv[4]??resolve(here,'../.cache/three.png'))
  const W=Number(process.argv[5]??1400),H=Number(process.argv[6]??1050)
  const types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.jpg':'image/jpeg'}
  const server=createServer(async(req,res)=>{
    const p=resolve(docs,'.'+decodeURIComponent(req.url.split('?')[0]).replace(/\/$/,'/index.html'))
    try{const b=await readFile(p);res.writeHead(200,{'content-type':types[extname(p)]??'application/octet-stream'});res.end(b)}
    catch{res.writeHead(404);res.end()}
  }).listen(0,'127.0.0.1')
  await new Promise(r=>server.once('listening',r))
  const browser=await chromium.launch({headless:true,args:['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist']})
  try{
    const page=await browser.newPage({viewport:{width:W,height:H}})
    page.on('console',m=>{if(m.type()!=='warning')console.log('[page]',m.text())})
    page.on('pageerror',e=>console.log('[pageerror]',e.message))
    const t0=Date.now()
    await page.goto(`http://127.0.0.1:${server.address().port}/three/?view=${view}&${process.env.Q??''}`)
    await page.waitForFunction(()=>window.__ready,null,{timeout:180000,polling:300})
    await page.waitForTimeout(1500)
    await page.screenshot({path:file})
    console.log('shot',view,((Date.now()-t0)/1000).toFixed(1)+'s',file)
  }finally{await browser.close();server.close()}
}
