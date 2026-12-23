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
export function processPhoto(src:CanvasImageSource&{width:number,height:number},half:number,g:Ground,season:'summer'|'winter'='summer'){
  const winter=season==='winter'
  const W=src.width,H=src.height
  const c=document.createElement('canvas') as HTMLCanvasElement
  c.width=W;c.height=H
  const ctx=c.getContext('2d')!
  ctx.drawImage(src as CanvasImageSource,0,0)
  const im=ctx.getImageData(0,0,W,H),d=im.data
  const L=new Float32Array(256);for(let i=0;i<256;i++)L[i]=lin(i)
  const deep=[.006,.014,.008],mid=[.017,.033,.016],young=[.044,.068,.026]
  for(let j=0;j<H;j++){
    const z=-half+(j+.5)/H*2*half
    for(let i=0;i<W;i++){
      const x=-half+(i+.5)/W*2*half,o=(j*W+i)*4
      let r=L[d[o]],gg=L[d[o+1]],b=L[d[o+2]]
      const l=.2126*r+.7152*gg+.0722*b
      r=(l+(r-l)*1.15)*.86+.018;gg=(l+(gg-l)*1.15)*.86+.02;b=(l+(b-l)*1.15)*.86+.017
      // Aerial photos are exposed bright: concrete lots and roofs came out as
      // near-white sheets under the low sun. Pull the top end down to the
      // albedo of weathered asphalt and concrete.
      {const l2=.2126*r+.7152*gg+.0722*b
       if(l2>.12){const k=(.12+(l2-.12)*.35)/l2;r*=k;gg*=k;b*=k}}
      const y=g.height(x,z)
      // Toward and beyond the edge of the modelled town the valley floor is fields, roofs and trees seen edge-on,
      // much darker than the photo from above: without this it read as a pale band under the hills.
      {let k=(Math.hypot(x,z)-450)/400;k=k<0?0:k>1?1:k;k=k*k*(3-2*k)*.6
       r+=(.045-r)*k;gg+=(.06-gg)*k;b+=(.04-b)*k}
      // (the forest starts at the foot of the slopes: the winter photo has snow on them)
      let s=(y-5)/14;s=s<0?0:s>1?1:s;s=s*s*(3-2*s)
      if(s>0){
        const n=vn(x*.02,z*.02)*.6+vn(x*.09,z*.09)*.4
        let t=(l*.7+n*.5-.15)/.45;t=t<0?0:t>1?1:t;t=t*t*(3-2*t)
        let k=(n-.62)/.28;k=k<0?0:k>1?1:k;k=k*k*(3-2*k)*.6
        // Crowns: blotches a few metres across, lit tops and dark gaps, so the
        // canopy reads as trees and not as green felt.
        const cr=vn(x*.23,z*.23)*.6+hsh(Math.floor(x/3.5),Math.floor(z/3.5))*.4
        const lum=.42+cr*1.1
        const f=[0,1,2].map(q=>{const a=deep[q]+(mid[q]-deep[q])*t;return (a+(young[q]-a)*k)*lum})
        // Stands of different trees: cedar/cypress plantations (dark blue-green, in blocks with
        // straight-ish edges) and broadleaf woods (lighter, yellower), from a coarse noise.
        const sp=vn(x*.004+3.1,z*.004+7.7)*.7+vn(x*.013,z*.013)*.3
        let ced=(sp-.55)/.1;ced=ced<0?0:ced>1?1:ced
        let brd=(.4-sp)/.12;brd=brd<0?0:brd>1?1:brd
        // Ridges catch light, gullies hold shade and darker, damper woods: from the DEM's curvature.
        const dd=half>1000?20:8
        const cv=(g.height(x+dd,z)+g.height(x-dd,z)+g.height(x,z+dd)+g.height(x,z-dd)-4*y)/(dd*dd)
        let gu=cv*(half>1000?18:10);gu=gu<-1?-1:gu>1?1:gu
        const kk=(1-.38*Math.max(0,gu)+.25*Math.max(0,-gu))*(1-.3*ced)*(1+.25*brd)
        f[0]*=kk*(1-.15*ced+.25*brd);f[1]*=kk*(1+.05*brd);f[2]*=kk*(1+.12*ced-.2*brd)
        if(winter){
          // Snow on the woods: broadleaf (bare) woods and clearings go white-grey, the dark
          // cedar and cypress stands show through, the crowns speckle it.
          // Photos of Furukawa after a snowfall: the wooded slopes stay dark (snow sits on the
          // branches and the floor under them, but the crowns hide it); only bare woods, clearings
          // and the high ridges go grey-white.
          let hi=(y-260)/380;hi=hi<0?0:hi>1?1:hi
          let sf=.03+.25*brd-.5*ced-.5*(cr-.5)-.3*Math.max(0,gu)+.3*hi;sf=sf<0?0:sf>.75?.75:sf
          // snow caught on single crowns: white flecks texel by texel; the greens go grey under it
          sf+=.3*Math.max(0,hsh(i*.37+1.3,j*.53+.7)-.55)*(1-.6*ced);sf=sf>.75?.75:sf
          {const fl=.2126*f[0]+.7152*f[1]+.0722*f[2];for(let q=0;q<3;q++)f[q]+=(fl*[.95,1,1.12][q]-f[q])*.45}
          f[0]+=(.42-f[0])*sf;f[1]+=(.44-f[1])*sf;f[2]+=(.48-f[2])*sf
        }
        r+=(f[0]-r)*s;gg+=(f[1]-gg)*s;b+=(f[2]-b)*s
      }
      if(winter&&s<1){
        // Fields, yards and roofs under snow; roads and the river stay darker.
        const ll=.2126*r+.7152*gg+.0722*b,k=(.9-.5*(ll<.03?1-ll/.03:0))*(1-s)
        r+=(.66-r)*k;gg+=(.68-gg)*k;b+=(.72-b)*k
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
  const m=new T.MeshStandardMaterial({map:tex,roughness:.95,metalness:0})
  // Tree crowns on the forest texels: the WASM renderer does the same per
  // pixel (src/render.cpp canopyShade); here for the WebGL viewer.
  m.userData.canopy=true
  m.onBeforeCompile=s=>{
    s.uniforms.canSun={value:new T.Vector2(-.709,.497)}   // the sun's x,z (src/scene.cpp, day)
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vCanW;')
      .replace('#include <worldpos_vertex>','#include <worldpos_vertex>\nvCanW=(modelMatrix*vec4(transformed,1.)).xyz;')
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vCanW;uniform vec2 canSun;
      float vhash(ivec2 p){
        uint h=uint(p.x)*1597334677u^uint(p.y)*3812015801u;
        h^=h>>16;h*=2246822519u;h^=h>>13;
        return float(h&65535u)/65535.;
      }
      float vnoise(vec2 x){
        vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);ivec2 k=ivec2(i);
        float a=vhash(k),b=vhash(k+ivec2(1,0)),c=vhash(k+ivec2(0,1)),d=vhash(k+ivec2(1,1));
        return a+(b-a)*f.x+(c-a)*f.y+(a-b-c+d)*f.x*f.y;
      }`)
    .replace('#include <map_fragment>',`#include <map_fragment>
      {
        vec3 c=diffuseColor.rgb;
        float wg=clamp((c.g-max(c.r,c.b))/(c.g+1e-4)*3.,0.,1.)*clamp((.25-dot(c,vec3(.2126,.7152,.0722)))/.1,0.,1.);
        float footM=length(vViewPosition)*.00055;   // ~ the start view (31 deg, 1000 px)
        float amp=wg*clamp(1.-(footM-1.2)/2.5,0.,1.);
        float g2=(1.-wg)*clamp(1.-(footM-.04)/.5,0.,1.);
        if(g2>0.){   // yards, lots, verges: patches and a fine grit (as render.cpp)
          vec2 p=vCanW.xz;
          float m=vnoise(p*.35+vec2(3,9))*.6+vnoise(p*1.1)*.4;
          float fine=vnoise(p*7.)*.55+vnoise(p*19.+vec2(5,0))*.45;
          float fa=clamp(1.-(footM-.02)/.12,0.,1.);
          diffuseColor.rgb*=1.+((m-.5)*.45+(fine-.5)*.55*fa)*g2;
        }
        if(amp>0.){
          vec2 p=vCanW.xz;
          float n0=vnoise(p*.22);
          float n=.65*n0+.35*vnoise(p*.09+vec2(17,5));
          float lit=vnoise((p+canSun*1.6)*.22)-n0;
          float t=smoothstep(.2,.8,n);
          diffuseColor.rgb*=1.+(max(.15,.4+1.2*t+lit*.9)-1.)*amp;
        }
      }`)
  }
  m.customProgramCacheKey=()=>'canopy'
  return m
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
