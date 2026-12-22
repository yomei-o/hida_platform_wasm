// node check.mjs [out-dir] — open docs/ in the installed Chrome with WebGL and
// WebGPU switched off, wait for the scene, and save a screenshot of each era.
//   CHROME=<path to chrome>  QUERY='?t=snow'
import { chromium } from 'playwright-core'
import { createServer } from 'node:http'
import { readFile, mkdir } from 'node:fs/promises'
import { resolve, dirname, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
const here=dirname(fileURLToPath(import.meta.url))
const docs=resolve(here,'../docs')
const out=resolve(process.argv[2]??resolve(here,'../.cache/check'))
await mkdir(out,{recursive:true})
const types={'.html':'text/html','.js':'text/javascript','.wasm':'application/wasm','.jpg':'image/jpeg','.webp':'image/webp','.bin':'application/octet-stream','.json':'application/json'}
const server=createServer(async(req,res)=>{
  const p=resolve(docs,'.'+decodeURIComponent(req.url.split('?')[0]).replace(/\/$/,'/index.html'))
  let body
  try{body=await readFile(p)}catch{res.writeHead(404);res.end();return}
  res.writeHead(200,{'content-type':types[extname(p)]??'application/octet-stream'});res.end(body)
}).listen(0,'127.0.0.1')
await new Promise(r=>server.once('listening',r))
const url=process.env.URL??`http://127.0.0.1:${server.address().port}/${process.env.QUERY??''}`
// Playwright's own Chromium (CHROME=<path> to use another; some managed
// Chrome builds close headless tabs after a few seconds).
const browser=await chromium.launch({...(process.env.CHROME?{executablePath:process.env.CHROME}:{}),headless:true,
  args:['--disable-gpu','--disable-webgl','--disable-3d-apis','--disable-webgpu']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  page.on('console',m=>console.log('[page]',m.type(),m.text()))
  page.on('pageerror',e=>console.log('[pageerror]',e.message))
  page.on('crash',()=>console.log('[crash] page crashed'))
  page.on('close',()=>console.log('[close] page closed'))
  const gl=await page.evaluate(()=>({webgl:!!document.createElement('canvas').getContext('webgl'),
    webgl2:!!document.createElement('canvas').getContext('webgl2'),webgpu:!!navigator.gpu}))
  console.log('APIs available:',JSON.stringify(gl))
  const t0=Date.now()
  await page.goto(url)
  await page.waitForFunction(()=>document.body.classList.contains('ready')||document.body.classList.contains('failed'),null,{timeout:300000,polling:500})
  console.log('ready after',((Date.now()-t0)/1000).toFixed(1),'s', await page.locator('#status').textContent())
  await page.keyboard.press('KeyP')
  // No click: pointer lock makes some headless Chrome builds close the tab,
  // and some close idle headless tabs after a few seconds: keep this short.
  await page.evaluate(()=>document.body.classList.remove('help'))
  await page.waitForTimeout(800)
  console.log(await page.locator('#info').textContent())
  await page.screenshot({path:resolve(out,'day.png')})
  // Walk (fly) forward along the line for 3 s.
  await page.keyboard.down('KeyW');await page.waitForTimeout(3000);await page.keyboard.up('KeyW')
  await page.waitForTimeout(800)
  console.log(await page.locator('#info').textContent())
  await page.screenshot({path:resolve(out,'moved.png')})
  const mem=await page.evaluate(()=>performance.memory?.usedJSHeapSize)
  console.log('JS heap MB',mem&&Math.round(mem/1048576))
}finally{
  await browser.close();server.close()
}
