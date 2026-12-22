// The ground: GSI elevation (5 m mesh near the station, 10 m farther out)
// draped with the GSI aerial photo. Along the railway the ground is levelled
// to the trackbed, and blended back into the real terrain.
import * as T from 'three'
import { toTrack } from './frame'

export type Dem={n:number,spacing:number,half:number,h:Float32Array}
export function parseDem(b:ArrayBuffer):Dem{
  const dv=new DataView(b)
  const n=dv.getUint32(4,true),spacing=dv.getFloat32(8,true),half=dv.getFloat32(12,true)
  return {n,spacing,half,h:new Float32Array(b,16,n*n)}
}
function sample(d:Dem,x:number,z:number){
  const fx=(x+d.half)/d.spacing,fz=(z+d.half)/d.spacing
  if(fx<0||fz<0||fx>d.n-1.001||fz>d.n-1.001)return NaN
  const i=Math.floor(fx),j=Math.floor(fz),ax=fx-i,az=fz-j,n=d.n
  const a=d.h[j*n+i],b=d.h[j*n+i+1],c=d.h[(j+1)*n+i],e=d.h[(j+1)*n+i+1]
  return (a*(1-ax)+b*ax)*(1-az)+(c*(1-ax)+e*ax)*az
}

export class Ground {
  base:number
  constructor(public near:Dem,public far:Dem){
    this.base=0
    this.base=this.raw(0,0)
  }
  raw(x:number,z:number){
    let h=sample(this.near,x,z)
    if(!(h===h))h=sample(this.far,x,z)
    if(!(h===h))h=this.base
    return h-this.base
  }
  // Levelled along the railway: the yard is flat at y=0 for |v|<28.
  height(x:number,z:number){
    const h=this.raw(x,z)
    const {u,v}=toTrack(x,z)
    const dv=Math.max(0,Math.abs(v-9)-19),du=Math.max(0,Math.abs(u)-420)
    const d=Math.hypot(dv,du)
    const t=Math.min(1,d/14)
    const s=t*t*(3-2*t)
    // Under the yard the ground sits just below the modelled trackbed.
    return h*s-.35*(1-s)
  }
}

function grid(g:Ground,half:number,step:number,hole:number,drop:number){
  const n=Math.round(2*half/step)+1
  const pos=new Float32Array(n*n*3),uv=new Float32Array(n*n*2)
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
    const x=-half+i*step,z=-half+j*step,k=j*n+i
    let y=g.height(x,z)
    // The far mesh dips under the near one so the two never fight.
    if(hole>0&&Math.abs(x)<hole&&Math.abs(z)<hole)y-=drop
    pos[k*3]=x;pos[k*3+1]=y;pos[k*3+2]=z
    uv[k*2]=i/(n-1);uv[k*2+1]=1-j/(n-1)
  }
  const idx=new Uint32Array((n-1)*(n-1)*6)
  let o=0
  for(let j=0;j<n-1;j++)for(let i=0;i<n-1;i++){
    const a=j*n+i,b=a+1,c=a+n,d=c+1
    idx[o++]=a;idx[o++]=c;idx[o++]=b;idx[o++]=b;idx[o++]=c;idx[o++]=d
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(pos,3))
  geo.setAttribute('uv',new T.BufferAttribute(uv,2))
  geo.setIndex(new T.BufferAttribute(idx,1))
  geo.computeVertexNormals()
  return geo
}

// The aerial photo, adjusted on the CPU so WebGL and the software renderer
// see the same thing: its shadows lifted and contrast calmed, and on the
// slopes (where the photo was taken in winter, with snow) a painted forest
// that keeps the photo's light and dark as the canopy's texture.
function hsh(x:number,y:number){const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)}
function vn(x:number,y:number){
  const i=Math.floor(x),j=Math.floor(y);let fx=x-i,fy=y-j;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy)
  const a=hsh(i,j),b=hsh(i+1,j),c=hsh(i,j+1),d=hsh(i+1,j+1)
  return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy
}
const lin=(v:number)=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)}
const srgb=(v:number)=>{v=Math.max(0,Math.min(1,v));return 255*(v<=.0031308?v*12.92:1.055*Math.pow(v,1/2.4)-.055)}
export function processPhoto(src:CanvasImageSource&{width:number,height:number},half:number,g:Ground){
  const W=src.width,H=src.height
  const c=document.createElement('canvas') as HTMLCanvasElement
  c.width=W;c.height=H
  const ctx=c.getContext('2d')!
  ctx.drawImage(src as CanvasImageSource,0,0)
  const im=ctx.getImageData(0,0,W,H),d=im.data
  const L=new Float32Array(256);for(let i=0;i<256;i++)L[i]=lin(i)
  const deep=[.030,.055,.026],mid=[.075,.12,.045],young=[.16,.23,.07]
  for(let j=0;j<H;j++){
    const z=-half+(j+.5)/H*2*half
    for(let i=0;i<W;i++){
      const x=-half+(i+.5)/W*2*half,o=(j*W+i)*4
      let r=L[d[o]],gg=L[d[o+1]],b=L[d[o+2]]
      const l=.2126*r+.7152*gg+.0722*b
      r=(l+(r-l)*1.15)*.86+.018;gg=(l+(gg-l)*1.15)*.86+.02;b=(l+(b-l)*1.15)*.86+.017
      const y=g.height(x,z)
      let s=(y-10)/30;s=s<0?0:s>1?1:s;s=s*s*(3-2*s)
      if(s>0){
        const n=vn(x*.02,z*.02)*.6+vn(x*.09,z*.09)*.4
        let t=(l*.7+n*.5-.15)/.45;t=t<0?0:t>1?1:t;t=t*t*(3-2*t)
        let k=(n-.62)/.28;k=k<0?0:k>1?1:k;k=k*k*(3-2*k)*.6
        const f=[0,1,2].map(q=>{const a=deep[q]+(mid[q]-deep[q])*t;return a+(young[q]-a)*k})
        r+=(f[0]-r)*s;gg+=(f[1]-gg)*s;b+=(f[2]-b)*s
      }
      d[o]=srgb(r);d[o+1]=srgb(gg);d[o+2]=srgb(b);d[o+3]=255
    }
  }
  ctx.putImageData(im,0,0)
  return c
}
function photoMaterial(c:HTMLCanvasElement,name:string){
  const tex=new T.CanvasTexture(c)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=8
  tex.name=name
  return new T.MeshStandardMaterial({map:tex,roughness:.95,metalness:0})
}

export function buildGround(g:Ground,nearPhoto:HTMLCanvasElement,farPhoto:HTMLCanvasElement,detail=1){
  const group=new T.Group()
  const far=new T.Mesh(grid(g,5000,25*detail,630,4),photoMaterial(farPhoto,'photo_far'))
  far.receiveShadow=true
  group.add(far)
  const near=new T.Mesh(grid(g,640,2.5*detail,0,0),photoMaterial(nearPhoto,'photo_near'))
  near.receiveShadow=true
  group.add(near)
  return group
}
