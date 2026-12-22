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

// The aerial photo has its own sunlight baked in; take some of it out and
// let the scene's light do the shading.
function photoMaterial(tex:T.Texture){
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=8
  const m=new T.MeshStandardMaterial({map:tex,roughness:.95,metalness:0})
  m.onBeforeCompile=s=>{
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying float vWorldY;\nvarying vec2 vWorldXZ;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 hp=modelMatrix*vec4(transformed,1.0);vWorldY=hp.y;vWorldXZ=hp.xz;')
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying float vWorldY;varying vec2 vWorldXZ;
      float hsh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y);}`)
    .replace('#include <map_fragment>',`
      #include <map_fragment>
      vec3 c=diffuseColor.rgb;
      float l=dot(c,vec3(.2126,.7152,.0722));
      // The photo's own shadows are lifted a little, its contrast calmed.
      c=mix(vec3(l),c,1.15)*.86+.02*vec3(.9,1.,.85);
      // On the slopes the photo was taken in winter (snow): paint the
      // forest instead, using the photo's light and dark as the canopy.
      float slope=smoothstep(10.,40.,vWorldY);
      float n=vn(vWorldXZ*.02)*.6+vn(vWorldXZ*.09)*.4;
      vec3 deep=vec3(.030,.055,.026),mid=vec3(.075,.12,.045),young=vec3(.16,.23,.07);
      vec3 forest=mix(deep,mid,smoothstep(.15,.6,l*.7+n*.5));
      forest=mix(forest,young,smoothstep(.62,.9,n)*.6);
      c=mix(c,forest,slope);
      diffuseColor.rgb=c;
    `)
  }
  return m
}

export function buildGround(g:Ground,nearPhoto:T.Texture,farPhoto:T.Texture){
  const group=new T.Group()
  const far=new T.Mesh(grid(g,5000,25,630,4),photoMaterial(farPhoto))
  far.receiveShadow=true
  group.add(far)
  const near=new T.Mesh(grid(g,640,2.5,0,0),photoMaterial(nearPhoto))
  near.receiveShadow=true
  group.add(near)
  return group
}
