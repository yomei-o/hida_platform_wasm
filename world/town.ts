// The town from GSI building footprints. Each footprint is raised to a
// height that suits its kind (ordinary 1-2 storeys, sturdy 2-4, open sheds),
// and small, nearly rectangular ones get a gable or hipped roof on their
// best-fit rectangle — the Furukawa townscape is pitched metal and tile roofs.
import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Ground } from './ground'
import { toTrack } from './frame'
import { paintPatina, SEASON } from '../scene/kit'

type Bld={c:number,g:[number,number][][]}
function rand(seed:number){return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)}

// Minimum-area rectangle of a convex-ish ring: (centre, axis angle, half sizes).
function bestRect(pts:[number,number][]){
  let best={a:0,cx:0,cz:0,hw:0,hd:0,area:1e18}
  for(let i=0;i<pts.length-1;i++){
    const dx=pts[i+1][0]-pts[i][0],dz=pts[i+1][1]-pts[i][1]
    if(dx*dx+dz*dz<.04)continue
    const a=Math.atan2(dz,dx),c=Math.cos(a),s=Math.sin(a)
    let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9
    for(const [x,z] of pts){const u=x*c+z*s,v=-x*s+z*c;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}
    const area=(u1-u0)*(v1-v0)
    if(area<best.area){const cu=(u0+u1)/2,cv=(v0+v1)/2;best={a,cx:cu*c-cv*s,cz:cu*s+cv*c,hw:(u1-u0)/2,hd:(v1-v0)/2,area}}
  }
  return best
}
function ringArea(r:[number,number][]){let s=0;for(let i=0;i<r.length-1;i++)s+=r[i][0]*r[i+1][1]-r[i+1][0]*r[i][1];return s/2}

const WALLS=[0xd2cdc2,0xcdc6b8,0xc4bfb3,0xb9b6af,0xaaaeaf,0x9a968f,0x8a7a68,0xc8bfac,0xd6d3cb]
// Sheet and tile in the photo: dark browns and greys, no bright reds.
const ROOFS=[0x3a3634,0x433a34,0x46403a,0x2e3238,0x4a4038,0x3d454a,0x4f4a45,0x47403a,0x55585a,0x4a4540]

// Walls get a facade texture: storeys, windows, a dark base.
function facadeTexture(){
  const c=document.createElement('canvas');c.width=256;c.height=256
  const g=c.getContext('2d')!
  g.fillStyle='#fff';g.fillRect(0,0,256,256)
  const r=rand(9)
  // Two storeys per texture height (5.6 m), windows on a 1.8 m rhythm.
  for(let f=0;f<2;f++)for(let k=0;k<4;k++){
    if(r()<.25)continue
    const x=k*64+10+r()*8,y=f*128+34,w=36+r()*10,h=44
    g.fillStyle='#8b9398';g.fillRect(x-3,y-3,w+6,h+6)
    g.fillStyle=r()<.5?'#2a3238':'#3b454c';g.fillRect(x,y,w,h)
    g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x,y,w,h*.35)
    g.fillStyle='#9aa1a4';g.fillRect(x+w/2-1,y,2,h)
  }
  for(let f=0;f<2;f++){g.fillStyle='rgba(60,50,40,.35)';g.fillRect(0,f*128+120,256,5)}
  g.fillStyle='rgba(40,35,30,.25)';g.fillRect(0,236,256,20)
  for(let i=0;i<3000;i++){g.fillStyle=`rgba(0,0,0,${r()*.05})`;g.fillRect(r()*256,r()*256,2,2)}
  // Weather: rain streaks under the eaves, damp and dirt (walls were flat paint).
  paintPatina(g,256,256,{streaks:.8,stains:1,cracks:.3,seed:23})
  // grime: splash-back above the ground and a dark band under the eaves (rows: top = 5.6 m)
  {const gb=g.createLinearGradient(0,200,0,256);gb.addColorStop(0,'rgba(60,50,40,0)');gb.addColorStop(1,'rgba(55,45,35,.55)');g.fillStyle=gb;g.fillRect(0,200,256,56)
   const gt=g.createLinearGradient(0,0,0,40);gt.addColorStop(0,'rgba(40,35,30,.5)');gt.addColorStop(1,'rgba(40,35,30,0)');g.fillStyle=gt;g.fillRect(0,0,256,40)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
  return t
}
// Plaster with dark timber posts and rails, lattice windows: the Furukawa look.
function timberTexture(){
  const c=document.createElement('canvas');c.width=256;c.height=256
  const g=c.getContext('2d')!
  const r=rand(17)
  g.fillStyle='#fff';g.fillRect(0,0,256,256)
  for(let i=0;i<2000;i++){g.fillStyle=`rgba(120,100,70,${r()*.05})`;g.fillRect(r()*256,r()*256,3,3)}
  g.fillStyle='#3a2a1e'
  for(const x of [0,64,128,192])g.fillRect(x,0,7,256)
  for(const y of [0,118,128,250])g.fillRect(0,y,256,6)
  // Lower storey: wooden lattice front (koshi) on part of it.
  for(let x=140;x<250;x+=5)g.fillRect(x,150,2,80)
  g.fillRect(138,148,112,4);g.fillRect(138,228,112,4)
  // Windows.
  for(const [x,y] of [[16,30],[80,30],[16,160],[208,30]]){g.fillStyle='#2b2f31';g.fillRect(x,y,40,52);g.fillStyle='#3a2a1e';g.fillRect(x+18,y,3,52);g.fillRect(x,y+24,40,3)}
  g.fillStyle='rgba(40,30,20,.35)';g.fillRect(0,236,256,20)
  paintPatina(g,256,256,{streaks:.8,stains:1,cracks:.3,seed:29})
  // grime: splash-back above the ground and a dark band under the eaves (rows: top = 5.6 m)
  {const gb=g.createLinearGradient(0,200,0,256);gb.addColorStop(0,'rgba(60,50,40,0)');gb.addColorStop(1,'rgba(55,45,35,.55)');g.fillStyle=gb;g.fillRect(0,200,256,56)
   const gt=g.createLinearGradient(0,0,0,40);gt.addColorStop(0,'rgba(40,35,30,.5)');gt.addColorStop(1,'rgba(40,35,30,0)');g.fillStyle=gt;g.fillRect(0,0,256,40)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
  return t
}
function roofTexture(){
  const c=document.createElement('canvas');c.width=128;c.height=128
  const g=c.getContext('2d')!
  g.fillStyle='#fff';g.fillRect(0,0,128,128)
  // Standing seams every 0.4 m down the slope: a lit edge and a shadow line,
  // so a low sun picks the roofs out instead of flat colour.
  const r=rand(3)
  for(let x=0;x<128;x+=32){
    g.fillStyle='rgba(255,255,255,.35)';g.fillRect(x,0,2,128)
    g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+2,0,2,128)
    const gr=g.createLinearGradient(x+4,0,x+32,0);gr.addColorStop(0,'rgba(0,0,0,.10)');gr.addColorStop(1,'rgba(255,255,255,.06)');g.fillStyle=gr;g.fillRect(x+4,0,28,128)
  }
  // Fading and grime running down each pan, a little rust.
  for(let i=0;i<60;i++){const x=Math.floor(r()*4)*32+4+r()*26;g.fillStyle=`rgba(${r()<.5?'255,250,240':'40,30,25'},${.04+r()*.08})`;g.fillRect(x,r()*128,2+r()*8,20+r()*90)}
  for(let i=0;i<400;i++){g.fillStyle=`rgba(90,60,40,${r()*.12})`;g.fillRect(r()*128,r()*128,2,6)}
  paintPatina(g,128,128,{stains:.6,rust:.3,seed:37})
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
  return t
}

export function buildTown(data:{buildings:Bld[]},ground:Ground,skip:(x:number,z:number)=>boolean){
  const r=rand(1934)
  const walls:T.BufferGeometry[]=[],timber:T.BufferGeometry[]=[],roofs:T.BufferGeometry[]=[],flat:T.BufferGeometry[]=[],details:T.BufferGeometry[]=[],snow:T.BufferGeometry[]=[],ice:T.BufferGeometry[]=[]
  const col=new T.Color()
  const paint=(g:T.BufferGeometry,hex:number,jit:number)=>{
    col.setHex(hex);if(jit>0)col.multiplyScalar(1-jit/2+r()*jit)   // jit 0: no draw from r()
    const n=g.attributes.position.count,a=new Float32Array(n*3)
    for(let i=0;i<n;i++){a[i*3]=col.r;a[i*3+1]=col.g;a[i*3+2]=col.b}
    g.setAttribute('color',new T.BufferAttribute(a,3))
    return g
  }
  let count=0
  const placed:[number,number,number][]=[]
  for(const b of data.buildings){
    const ring=b.g[0]
    if(!ring||ring.length<4)continue
    let cx=0,cz=0;for(const p of ring){cx+=p[0];cz+=p[1]};cx/=ring.length;cz/=ring.length
    if(Math.hypot(cx,cz)>1050||skip(cx,cz))continue
    const area=Math.abs(ringArea(ring))
    if(area<6)continue
    // Ground under the building: its lowest corner.
    let y0=1e9;for(const p of ring)y0=Math.min(y0,ground.height(p[0],p[1]))
    const kind=b.c
    const storeys=kind===3103?5+Math.floor(r()*4):kind===3102?2+Math.floor(r()*3):kind===3111||kind===3112?0:(area>140&&r()<.3?1:r()<.72?2:1)
    const h=kind===3111||kind===3112?3.2:storeys*2.85+.4+r()*.4
    const rect=bestRect(ring)
    const fill=area/(4*rect.hw*rect.hd)
    const pitched=kind===3101&&fill>.82&&rect.hw*rect.hd*4<420
    // Walls: extrude the footprint (or the rectangle, for pitched roofs).
    const shape=new T.Shape()
    const pts=pitched?(()=>{const c=Math.cos(rect.a),s=Math.sin(rect.a);return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,bb])=>[rect.cx+a*rect.hw*c-bb*rect.hd*s,rect.cz+a*rect.hw*s+bb*rect.hd*c] as [number,number])})():ring.slice(0,-1)
    // Footprints in the map data overlap (a building drawn twice, a part inside its whole): their
    // walls then lie in one plane and fought for the pixel, flickering in a grid from frame to
    // frame. Pull each building's walls in by its own 1-4 cm (by position), so one always wins.
    // (A footprint drawn twice has the same centre: set it 3 cm further in than the one before.)
    let kIn=.01+.03*(Math.abs(Math.sin(cx*12.7+cz*4.3)*9631.7)%1)
    for(const o of placed)if(Math.abs(o[0]-cx)<1.5&&Math.abs(o[1]-cz)<1.5)kIn=Math.max(kIn,o[2]+.03)
    placed.push([cx,cz,kIn])
    const sIn=1-kIn/(Math.sqrt(area)/2)
    const wp=pts.map(p=>[cx+(p[0]-cx)*sIn,cz+(p[1]-cz)*sIn])
    // ExtrudeGeometry works in x/y; map (x, z) -> (x, -z) and turn it upright.
    shape.moveTo(wp[0][0],-wp[0][1]);for(const p of wp.slice(1))shape.lineTo(p[0],-p[1])
    const wg=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false})
    wg.rotateX(-Math.PI/2);wg.translate(0,y0-.3,0)
    // Facade UVs: along each wall in metres / 7.2, up in metres / 5.6.
    {
      const p=wg.attributes.position,n=wg.attributes.normal,uv=wg.attributes.uv
      for(let i=0;i<p.count;i++){
        const nx=n.getX(i),nz=n.getZ(i)
        const along=Math.abs(nx)>Math.abs(nz)?p.getZ(i)*Math.sign(nx):-p.getX(i)*Math.sign(nz)
        uv.setXY(i,along/7.2,(p.getY(i)-y0+.3)/5.6)
      }
    }
    // Old wooden town houses with timber fronts, or plain modern walls.
    const isTimber=pitched&&r()<.45
    // Age per building (by position, so the r() sequence is untouched): most are decades old,
    // their plaster and paint gone grey-brown to a different degree.
    const age=Math.abs(Math.sin(cx*3.17+cz*5.71)*24634.6)%1
    const aged=(hex:number,k:number)=>{const c=new T.Color(hex).lerp(new T.Color(0x8f8676),k);return c.getHex()}
    const wallHex=isTimber?aged(0xb3aa98,.25+.4*age):aged(WALLS[Math.floor(r()*WALLS.length)],.15+.4*age)
    if(isTimber)timber.push(paint(wg,wallHex,.08))
    else walls.push(paint(wg,wallHex,.12))
    count++
    if(pitched){
      // Gable along the long side (sometimes hipped), 0.5 m eaves.
      const long=rect.hw>=rect.hd
      const L=(long?rect.hw:rect.hd)+.5,S=(long?rect.hd:rect.hw)+.5
      const rise=S*(.42+r()*.2)
      const hip=r()<.35?Math.min(S*.9,L*.6):0
      const top=y0-.3+h
      const v=[[-L,0,-S],[L,0,-S],[L,0,S],[-L,0,S],[-L+hip,rise,0],[L-hip,rise,0]]
      // A gable roof's end triangles are walls (plaster or boards), set in under the overhang,
      // not roofing: they read as dark roof faces otherwise (and take no snow).
      // (winter only for now: the summer look is kept exactly as it is)
      const gableWalls=hip===0&&SEASON==='winter'
      const tri=!gableWalls?[[0,4,1],[1,4,5],[2,5,4],[2,4,3],[0,3,4],[1,5,2]]:[[0,4,1],[1,4,5],[2,5,4],[2,4,3]]
      if(gableWalls){
        const gx=L-.56,gs=S-.5,gr=rise*gs/S,gp:number[]=[]   // a little behind the wall's plane (a taller neighbour's wall may lie in it)
        gp.push(-gx,0,-gs, -gx,0,gs, -gx,gr,0,  gx,0,-gs, gx,gr,0, gx,0,gs)
        const gg=new T.BufferGeometry();gg.setAttribute('position',new T.Float32BufferAttribute(gp,3));gg.computeVertexNormals()
        gg.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(12),2))
        gg.rotateY(-(rect.a+(long?0:Math.PI/2)));gg.translate(rect.cx,y0-.3+h,rect.cz)
        details.push(paint(gg,wallHex,0))
      }
      const pos:number[]=[],uv:number[]=[]
      for(const t of tri)for(const k of t){pos.push(v[k][0],v[k][1],v[k][2]);uv.push(v[k][0]/1.6,(v[k][2]+v[k][1])/1.6)}
      const rg=new T.BufferGeometry()
      rg.setAttribute('position',new T.Float32BufferAttribute(pos,3))
      rg.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
      rg.computeVertexNormals()
      rg.rotateY(-(rect.a+(long?0:Math.PI/2)))
      rg.translate(rect.cx,top,rect.cz)
      // A thin slab under the roof edge (fascia and eaves).
      const eave=new T.BoxGeometry(2*L,.12,2*S);eave.rotateY(-(rect.a+(long?0:Math.PI/2)));eave.translate(rect.cx,top+.02,rect.cz)
      eave.deleteAttribute('uv');eave.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(eave.attributes.position.count*2),2))
      const rc=ROOFS[Math.floor(r()*ROOFS.length)]
      roofs.push(paint(rg,rc,.15));roofs.push(paint(eave,0x5a524a,.1))
      if(SEASON==='winter'&&Math.hypot(rect.cx,rect.cz)<500){
        // 40-70 cm of snow on the roof, rounded over the eaves (a thick white slab along the
        // eave line, its top following the slope), and icicles on houses near the station.
        const th=.4+Math.abs(Math.sin(rect.cx*7.1+rect.cz*3.3))*.3
        for(const sd of [-1,1]){
          // the whole slope under one thick blanket, eave to ridge (as in the photos after a fall)
          const run=Math.hypot(S,rise),Lh=L-(hip>0?hip*.55:0)
          const sl=new T.BoxGeometry(2*Lh+.2,th,run+.15);sl.rotateX(sd*Math.atan2(rise,S));sl.translate(0,top+rise/2+th*.5*S/run,sd*(S/2+.05))
          sl.rotateY(-(rect.a+(long?0:Math.PI/2)));sl.translate(rect.cx,0,rect.cz)
          sl.deleteAttribute('uv');sl.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(sl.attributes.position.count*2),2))
          snow.push(paint(sl,0xeef2f6,0))
          // the cornice: snow rolled over the eave, rounded, sagging between the rafters' ends,
          // thicker and thinner along its length
          if(Math.hypot(rect.cx,rect.cz)<220){
            // the cornice: in pieces (some broken off and lying below), a flat underside with a hard
            // edge, a rounded top, layers of successive snowfalls showing as faint lines
            const rot=-(rect.a+(long?0:Math.PI/2)),hs=(k:number)=>Math.abs(Math.sin(rect.cx*(3.1+k)+rect.cz*(1.7-k)+sd*k)*43758.5)%1
            let x0=-L-.15,k=0
            while(x0<L+.1){
              const len=Math.min(L+.15-x0,1.2+hs(k)*3),broken=hs(k+40)<.18
              if(!broken){
                const cn=new T.CylinderGeometry(1,1,len,8,Math.max(2,Math.round(len*2)));cn.rotateZ(Math.PI/2)
                const pp=cn.attributes.position,ph=hs(k+7)*20,cc=new Float32Array(pp.count*3)
                for(let i=0;i<pp.count;i++){
                  const x=pp.getX(i),rr=th*(.42+.16*Math.sin(x*1.3+ph)+.08*Math.sin(x*4.1+ph*2))
                  let y=pp.getY(i),z=pp.getZ(i)
                  if(y<0)y*=.25                                        // flat underside, hard edge
                  const yy=y*rr*.85-.08*Math.sin(Math.PI*(x/len+.5))
                  pp.setXYZ(i,x+x0+len/2,yy,z*rr)
                  const band=.93-.015*(Math.floor((yy+th)*9)%2)       // (faint) layers
                  cc[i*3]=band*.98;cc[i*3+1]=band*.99;cc[i*3+2]=band
                }
                cn.setAttribute('color',new T.BufferAttribute(cc,3))
                cn.computeVertexNormals()
                cn.translate(0,top+th*.25,sd*(S+.06));cn.rotateY(rot);cn.translate(rect.cx,0,rect.cz)
                cn.deleteAttribute('uv');cn.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(cn.attributes.position.count*2),2))
                snow.push(cn)
              }else{
                // the piece that fell: blocks on the ground below the eave
                for(let q=0;q<3;q++){
                  const bl=new T.IcosahedronGeometry(.5,1);bl.scale(.3+hs(k+q)*.4,.15+hs(k+q+5)*.2,.3+hs(k+q+9)*.3)
                  bl.rotateY(hs(k+q+3)*3);bl.translate(x0+len*(q+.5)/3,y0-.2,sd*(S+.4+hs(k+q+11)*.6))
                  bl.rotateY(rot);bl.translate(rect.cx,0,rect.cz)
                  bl.deleteAttribute('uv');bl.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(bl.attributes.position.count*2),2))
                  snow.push(paint(bl,0xd8dce0,0))
                }
              }
              x0+=len;k++
            }
          }
          if(Math.hypot(rect.cx,rect.cz)<110)for(let x=-L+.2;x<L-.2;x+=.3+Math.abs(Math.sin(x*91.7+rect.cx))*.4){
            const len=.08+Math.abs(Math.sin(x*37.3+rect.cz))**3*.7,ic=new T.CylinderGeometry(.035,.004,len,4)
            ic.translate(x,top-len/2-.02,sd*(S+.05));ic.rotateY(-(rect.a+(long?0:Math.PI/2)));ic.translate(rect.cx,0,rect.cz)
            ice.push(paint(ic,0xd6e2ea,0))
          }
        }
      }
      // Two-storey houses: a pent roof (hisashi) around the first floor,
      // 0.7 m deep. Under a low sun it draws a shadow line across the front,
      // which is most of what makes a Furukawa street read in depth.
      // (Chosen by position, not r(), so every other building stays as it was.)
      if(h>5&&Math.abs(Math.sin(rect.cx*12.9898+rect.cz*78.233)*43758.5453)%1<.8){
        const a=rect.hw+.7,d=rect.hd+.7,yh=y0-.3+2.95
        const pent=new T.BoxGeometry(2*a,.09,2*d);pent.rotateY(-rect.a);pent.translate(rect.cx,yh,rect.cz)
        pent.deleteAttribute('uv');pent.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pent.attributes.position.count*2),2))
        roofs.push(paint(pent,rc,0))
      }
      // Near the station: gutters along both eaves, downpipes, an air-conditioner unit or two
      // (the small things that make a house read as lived in). By position, not r().
      if(Math.hypot(rect.cx,rect.cz)<220){
        const hs=(k:number)=>Math.abs(Math.sin(rect.cx*(12.99+k)+rect.cz*(78.23-k))*43758.55)%1
        const rot=-(rect.a+(long?0:Math.PI/2))
        const put=(g:T.BufferGeometry,x:number,y:number,z:number,hex:number)=>{
          g.translate(x,y,z);g.rotateY(rot);g.translate(rect.cx,0,rect.cz)
          g.deleteAttribute('uv');g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*2),2))
          details.push(paint(g,hex,0))
        }
        const gut=hs(1)<.5?0x3c3f41:0x8a8478,wallZ=S-.5
        for(const sd of [-1,1]){
          put(new T.BoxGeometry(2*L,.11,.13),0,top-.1,sd*(S+.03),gut)
          put(new T.BoxGeometry(.08,top-y0+.2,.08),(hs(2+sd)<.5?-1:1)*(L-.7),(top+y0)/2-.15,sd*(wallZ+.07),gut)
          if(hs(4+sd)<.6)put(new T.BoxGeometry(.8,.56,.28),(hs(6+sd)-.5)*(L-1.2),y0+.05,sd*(wallZ+.16),0xd8d6cf)
          if(h>5&&hs(8+sd)<.35)put(new T.BoxGeometry(.75,.5,.26),(hs(9+sd)-.5)*(L-1),y0+3.3,sd*(wallZ+.15),0xcfcdc6)
        }
        // Timber town houses: posts, beams, the lattice front (koshi) and a first-floor
        // railing as real relief (the texture alone read as paint).
        if(isTimber){
          // weathered wood: dark brown to silvered grey-brown, per house
          const wood=new T.Color(0x2a221c).lerp(new T.Color(0x4a443c),hs(15)).getHex(),wl=L-.5,base=y0-.3,wallH=top-base
          const n=Math.max(2,Math.round(2*wl/1.8))
          for(const sd of [-1,1]){
            for(let i=0;i<=n;i++)put(new T.BoxGeometry(.13,wallH,.08),-wl+2*wl*i/n,base+wallH/2,sd*(wallZ+.04),wood)
            for(const yb of h>5?[y0+2.55,top-.2]:[top-.2])put(new T.BoxGeometry(2*wl+.1,.17,.1),0,yb,sd*(wallZ+.05),wood)
          }
          const m=Math.max(1,Math.round(2*wallZ/1.8))
          for(const sx of [-1,1]){
            for(let i=0;i<=m;i++)put(new T.BoxGeometry(.08,wallH,.13),sx*(wl+.04),base+wallH/2,-wallZ+2*wallZ*i/m,wood)
            put(new T.BoxGeometry(.1,.17,2*wallZ+.1),sx*(wl+.05),top-.2,0,wood)
          }
          const front=hs(11)<.5?-1:1,kw=Math.min(2*wl-1,4+hs(12)*3),kx=(hs(13)-.5)*(2*wl-kw-.6)
          for(let x=-kw/2;x<=kw/2;x+=.11)put(new T.BoxGeometry(.035,2.1,.05),kx+x,y0+.85,front*(wallZ+.12),0x4a3526)
          for(const yy of [y0-.2,y0+1.9])put(new T.BoxGeometry(kw+.1,.08,.09),kx,yy,front*(wallZ+.12),wood)
          if(h>5){
            const bw=Math.min(2*wl-.8,3+hs(14)*2),by=y0+2.75+.15
            put(new T.BoxGeometry(bw,.06,.07),0,by+.85,front*(wallZ+.32),wood)
            put(new T.BoxGeometry(bw,.05,.06),0,by+.1,front*(wallZ+.32),wood)
            for(let x=-bw/2;x<=bw/2;x+=.13)put(new T.BoxGeometry(.03,.75,.03),x,by+.47,front*(wallZ+.32),wood)
          }
        }
      }
    }else{
      // Flat roof: a slab and a parapet look (the wall top), grey.
      const fg=new T.ShapeGeometry(shape);fg.rotateX(-Math.PI/2);fg.translate(0,y0-.3+h+.01,0)
      flat.push(paint(fg,kind===3111?0x4f5356:0x66645f,.2))   // weathered sheet and membrane: they read as pale blanks when light
    }
  }
  const group=new T.Group()
  const wallM=new T.MeshStandardMaterial({vertexColors:true,map:facadeTexture(),roughness:.85})
  const roofM=new T.MeshStandardMaterial({vertexColors:true,map:roofTexture(),roughness:.78,metalness:.1})
  const flatM=new T.MeshStandardMaterial({vertexColors:true,roughness:.9})
  const timberM=new T.MeshStandardMaterial({vertexColors:true,map:timberTexture(),roughness:.85})
  const detM=new T.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:.2})
  const snowM=new T.MeshStandardMaterial({vertexColors:true,roughness:.95});snowM.userData.snowpile=true
  const iceM=new T.MeshStandardMaterial({vertexColors:true,roughness:.15,metalness:.1})
  for(const [list,m] of [[walls,wallM],[timber,timberM],[roofs,roofM],[flat,flatM],[details,detM],[snow,snowM],[ice,iceM]] as [T.BufferGeometry[],T.Material][]){
    // Merge in chunks so frustum culling still helps.
    for(let i=0;i<list.length;i+=400){
      const g=mergeGeometries(list.slice(i,i+400).map(x=>{if(!x.index)return x;return x.toNonIndexed()}),false)
      if(!g)continue
      const mesh=new T.Mesh(g,m);mesh.castShadow=true;mesh.receiveShadow=true
      group.add(mesh)
    }
  }
  console.log('town:',count,'buildings')
  return group
}

// Trees where the aerial photo is green and nothing is built: real groves.
export function buildTrees(photo:ImageData,half:number,ground:Ground,skip:(x:number,z:number)=>boolean){
  const r=rand(77)
  const crown=new T.IcosahedronGeometry(1,1)
  {
    // Lumpy crowns.
    const p=crown.attributes.position
    for(let i=0;i<p.count;i++){const s=.82+.3*Math.sin(p.getX(i)*5.1+p.getY(i)*3.7)*Math.cos(p.getZ(i)*4.3);p.setXYZ(i,p.getX(i)*s,p.getY(i)*s*.85,p.getZ(i)*s)}
    crown.computeVertexNormals()
  }
  const cone=new T.ConeGeometry(1,1,8);cone.translate(0,.5,0)
  const trunk=new T.CylinderGeometry(.12,.18,1,6);trunk.translate(0,.5,0)
  const M=6000
  const crowns=new T.InstancedMesh(crown,new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),M)
  const cedars=new T.InstancedMesh(cone,new T.MeshStandardMaterial({color:0xffffff,roughness:.9}),M)
  const trunks=new T.InstancedMesh(trunk,new T.MeshStandardMaterial({color:0x4a3a2c,roughness:.9}),M*2)
  let nc=0,ns=0,nt=0
  const m4=new T.Matrix4(),q=new T.Quaternion(),s=new T.Vector3(),p=new T.Vector3(),c=new T.Color()
  const W=photo.width
  for(let k=0;k<160000&&(nc<M||ns<M);k++){
    const x=(r()*2-1)*half,z=(r()*2-1)*half
    if(Math.hypot(x,z)>half||skip(x,z))continue
    const i=Math.floor((x+half)/(2*half)*W),j=Math.floor((z+half)/(2*half)*W)
    const o=(j*W+i)*4,R=photo.data[o],G=photo.data[o+1],B=photo.data[o+2]
    // Green and darkish: foliage. (Paddies are brighter and smoother.)
    if(!(G>R*1.0&&G>B*.98&&G<170&&R+G+B<400&&G-B>4))continue
    const y=ground.height(x,z)
    const tall=8+r()*9
    const cedar=r()<.35
    c.setRGB(R/255*1.1,G/255*1.1,B/255).convertSRGBToLinear()
    if(cedar&&ns<M){
      p.set(x,y+tall*.25,z);s.set(tall*.2,tall*.85,tall*.2);m4.compose(p,q,s);cedars.setMatrixAt(ns,m4)
      cedars.setColorAt(ns,c.clone().multiplyScalar(.75));ns++
    }else if(nc<M){
      const w=2.2+r()*2.8
      p.set(x+(r()-.5),y+tall*.55,z);s.set(w,w*.9,w);m4.compose(p,q,s);crowns.setMatrixAt(nc,m4);crowns.setColorAt(nc,c);nc++
    }else continue
    if(nt<M*2){p.set(x,y,z);s.set(1,tall*.5,1);m4.compose(p,q,s);trunks.setMatrixAt(nt++,m4)}
  }
  crowns.count=nc;cedars.count=ns;trunks.count=nt
  const g=new T.Group()
  for(const m of [crowns,cedars,trunks]){m.castShadow=true;m.receiveShadow=true;g.add(m)}
  console.log('trees:',nc,'broadleaf',ns,'cedar')
  void toTrack
  return g
}
