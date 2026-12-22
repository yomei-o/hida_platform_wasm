// node data.mjs — fetch the real ground around Hida-Furukawa Station from the
// Geospatial Information Authority of Japan (GSI tiles, 出典：国土地理院) and
// write it in local metres: x east, z south, origin at the station.
//   assets/data/town.json   building footprints, roads, water (vector tiles z16)
//   assets/data/dem_far.bin heights every 8 m over ±5 km   (dem_png z14, DEM10B)
//   assets/data/dem_near.bin heights every 2 m over ±640 m (dem5a_png z15, 5 m mesh)
// .bin: 'HDEM' u32 n, f32 spacing, f32 half, then n*n float32 (row = z, from -half).
import { VectorTile } from '@mapbox/vector-tile'
import Pbf from 'pbf'
import { createCanvas, loadImage } from '@napi-rs/canvas'
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const here=dirname(fileURLToPath(import.meta.url))
const out=resolve(here,'../assets/data'),cache=resolve(here,'.cache/tiles')
mkdirSync(out,{recursive:true});mkdirSync(cache,{recursive:true})
const LAT0=36.2367306,LON0=137.1896089
const KX=111320*Math.cos(LAT0*Math.PI/180),KZ=110574
const toLocal=(lat,lon)=>[(lon-LON0)*KX,-(lat-LAT0)*KZ]
const tileOf=(lat,lon,z)=>{const n=2**z;return[(lon+180)/360*n,(1-Math.log(Math.tan(lat*Math.PI/180)+1/Math.cos(lat*Math.PI/180))/Math.PI)/2*n]}
const lonOf=(x,z)=>x/2**z*360-180
const latOf=(y,z)=>{const n=Math.PI-2*Math.PI*y/2**z;return 180/Math.PI*Math.atan(.5*(Math.exp(n)-Math.exp(-n)))}

async function get(url,file){
  const p=resolve(cache,file)
  if(existsSync(p))return readFileSync(p)
  for(let k=0;k<4;k++){
    const r=await fetch(url,{headers:{'User-Agent':'hida-platform-wasm data bake'}})
    if(r.status===404)return null
    if(r.ok){const b=Buffer.from(await r.arrayBuffer());writeFileSync(p,b);return b}
    await new Promise(s=>setTimeout(s,1000*(k+1)))
  }
  throw Error('fetch failed '+url)
}
const tilesAround=(z,half)=>{
  const [cx,cy]=tileOf(LAT0,LON0,z)
  const m=half/(40075016*Math.cos(LAT0*Math.PI/180)/2**z)
  const r=[]
  for(let y=Math.floor(cy-m);y<=Math.floor(cy+m);y++)for(let x=Math.floor(cx-m);x<=Math.floor(cx+m);x++)r.push([x,y])
  return r
}

// ---- vector features
{
  const z=16,HALF=1100
  const buildings=[],roads=[],water=[],rails=[]
  for(const [x,y] of tilesAround(z,HALF)){
    const b=await get(`https://cyberjapandata.gsi.go.jp/xyz/experimental_bvmap/${z}/${x}/${y}.pbf`,`bv${z}_${x}_${y}.pbf`)
    if(!b)continue
    const t=new VectorTile(new Pbf(b))
    const conv=(f)=>{
      const ext=f.extent
      return f.loadGeometry().map(ring=>ring.map(p=>{
        const L=toLocal(latOf(y+p.y/ext,z),lonOf(x+p.x/ext,z))
        return [Math.round(L[0]*10)/10,Math.round(L[1]*10)/10]
      }))
    }
    const each=(name,fn)=>{const l=t.layers[name];if(l)for(let i=0;i<l.length;i++)fn(l.feature(i))}
    each('building',f=>{const g=conv(f);if(g[0]&&Math.abs(g[0][0][0])<HALF&&Math.abs(g[0][0][1])<HALF)buildings.push({c:f.properties.ftCode,g})})
    each('road',f=>{const g=conv(f);roads.push({c:f.properties.ftCode,t:f.type,w:f.properties.rnkWidth??null,g})})
    each('waterarea',f=>water.push({c:f.properties.ftCode,t:f.type,g:conv(f)}))
    each('river',f=>water.push({c:f.properties.ftCode,t:f.type,g:conv(f)}))
    each('railway',f=>rails.push({c:f.properties.ftCode,t:f.type,g:conv(f)}))
  }
  // Tiles cut buildings at their edges; drop exact duplicates of whole rings.
  const seen=new Set(),uniq=[]
  for(const b of buildings){const k=JSON.stringify(b.g[0].slice(0,3));if(!seen.has(k)){seen.add(k);uniq.push(b)}}
  writeFileSync(resolve(out,'town.json'),JSON.stringify({origin:[LAT0,LON0],buildings:uniq,roads,water,rails}))
  console.log('town.json:',uniq.length,'buildings',roads.length,'roads',water.length,'water',rails.length,'rail')
}

// ---- heights
async function dem(z,layer,ext,spacing,half,name){
  const n=Math.round(2*half/spacing)+1
  const tiles=new Map()
  for(const [x,y] of tilesAround(z,half+200)){
    const b=await get(`https://cyberjapandata.gsi.go.jp/xyz/${layer}/${z}/${x}/${y}.png`,`${layer}${z}_${x}_${y}.png`)
    if(!b)continue
    const img=await loadImage(b),c=createCanvas(256,256),g=c.getContext('2d')
    g.drawImage(img,0,0)
    const d=g.getImageData(0,0,256,256).data,h=new Float32Array(256*256)
    for(let i=0;i<256*256;i++){
      const v=d[i*4]*65536+d[i*4+1]*256+d[i*4+2]
      h[i]=v===8388608?NaN:(v<8388608?v:v-16777216)*.01
    }
    tiles.set(x+','+y,h)
  }
  const at=(lat,lon)=>{
    const [fx,fy]=tileOf(lat,lon,z)
    const px=(fx-Math.floor(fx))*256-.5,py=(fy-Math.floor(fy))*256-.5
    let s=0,w=0
    for(const [dx,dy] of [[0,0],[1,0],[0,1],[1,1]]){
      let X=Math.floor(fx)*256+Math.floor(px)+dx,Y=Math.floor(fy)*256+Math.floor(py)+dy
      const t=tiles.get(Math.floor(X/256)+','+Math.floor(Y/256))
      if(!t)continue
      const v=t[(Y%256)*256+(X%256)]
      if(!(v===v))continue
      const wx=dx?px-Math.floor(px):1-(px-Math.floor(px)),wy=dy?py-Math.floor(py):1-(py-Math.floor(py))
      s+=v*wx*wy;w+=wx*wy
    }
    return w>0?s/w:NaN
  }
  const grid=new Float32Array(n*n)
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const X=-half+i*spacing,Z=-half+j*spacing
    grid[j*n+i]=at(LAT0-Z/KZ,LON0+X/KX)
  }
  // Fill holes (water, missing) from neighbours.
  for(let pass=0;pass<50;pass++){let left=0
    for(let k=0;k<n*n;k++)if(!(grid[k]===grid[k])){let s=0,c=0
      for(const o of [-1,1,-n,n]){const v=grid[k+o];if(v===v){s+=v;c++}}
      if(c)grid[k]=s/c;else left++}
    if(!left)break}
  const head=Buffer.alloc(16);head.write('HDEM');head.writeUInt32LE(n,4);head.writeFloatLE(spacing,8);head.writeFloatLE(half,12)
  writeFileSync(resolve(out,name),Buffer.concat([head,Buffer.from(grid.buffer)]))
  let lo=1e9,hi=-1e9;for(const v of grid){lo=Math.min(lo,v);hi=Math.max(hi,v)}
  console.log(name,n+'x'+n,'spacing',spacing,'height',lo.toFixed(1),'..',hi.toFixed(1),'station',at(LAT0,LON0).toFixed(1))
}
await dem(14,'dem_png',256,8,5000,'dem_far.bin')
await dem(15,'dem5a_png',256,2,640,'dem_near.bin')

// ---- aerial photos (seamlessphoto), resampled onto the local square grid:
// photo_far.jpg ±5 km at 2048 px, photo_near.jpg ±640 m at 2048 px.
async function photo(z,half,size,name){
  const tiles=new Map()
  for(const [x,y] of tilesAround(z,half+300)){
    const b=await get(`https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/${z}/${x}/${y}.jpg`,`ph${z}_${x}_${y}.jpg`)
    if(!b)continue
    const img=await loadImage(b),c=createCanvas(256,256),g=c.getContext('2d')
    g.drawImage(img,0,0)
    tiles.set(x+','+y,g.getImageData(0,0,256,256).data)
  }
  const c=createCanvas(size,size),g=c.getContext('2d'),im=g.createImageData(size,size)
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
    const X=-half+(i+.5)/size*2*half,Z=-half+(j+.5)/size*2*half
    const [fx,fy]=tileOf(LAT0-Z/KZ,LON0+X/KX,z)
    const px=fx*256-.5,py=fy*256-.5,x0=Math.floor(px),y0=Math.floor(py),ax=px-x0,ay=py-y0
    const o=(j*size+i)*4
    for(let k=0;k<3;k++){
      let s=0
      for(const [dx,dy,w] of [[0,0,(1-ax)*(1-ay)],[1,0,ax*(1-ay)],[0,1,(1-ax)*ay],[1,1,ax*ay]]){
        const X2=x0+dx,Y2=y0+dy,t=tiles.get(Math.floor(X2/256)+','+Math.floor(Y2/256))
        s+=(t?t[((Y2%256)*256+(X2%256))*4+k]:128)*w
      }
      im.data[o+k]=s
    }
    im.data[o+3]=255
  }
  g.putImageData(im,0,0)
  writeFileSync(resolve(out,name),c.toBuffer('image/jpeg',85))
  console.log(name,size,'px, ±'+half+' m')
}
await photo(15,5000,2048,'photo_far.jpg')
await photo(18,640,2048,'photo_near.jpg')
