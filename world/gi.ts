// Baked indirect light (bake/gi.mjs): a probe grid in the track frame with six
// irradiance directions per probe. In WebGL it replaces the sky's ambient
// light wherever the grid reaches, so canopies, the footbridge and the
// waiting room are lit by what they really see (sky, bounced sun, walls).
import * as T from 'three'
import { D, N } from './frame'

export type GI={nu:number,nv:number,ny:number,u0:number,v0:number,y0:number,pu:number,pv:number,py:number,data:Float32Array}
export function parseGI(b:ArrayBuffer):GI{
  const dv=new DataView(b)
  const g=(i:number)=>dv.getFloat32(16+i*4,true)
  return {nu:dv.getUint32(4,true),nv:dv.getUint32(8,true),ny:dv.getUint32(12,true),
    u0:g(0),v0:g(1),y0:g(2),pu:g(3),pv:g(4),py:g(5),data:new Float32Array(b,40)}
}

function faceTextures(gi:GI){
  const n=gi.nu*gi.nv*gi.ny
  const out:T.Data3DTexture[]=[]
  for(let f=0;f<6;f++){
    const a=new Uint16Array(n*4)
    for(let k=0;k<n;k++){
      for(let q=0;q<3;q++)a[k*4+q]=T.DataUtils.toHalfFloat(Math.max(0,gi.data[k*18+f*3+q]))
      a[k*4+3]=T.DataUtils.toHalfFloat(1)
    }
    const t=new T.Data3DTexture(a,gi.nu,gi.nv,gi.ny)
    t.format=T.RGBAFormat;t.type=T.HalfFloatType
    t.minFilter=t.magFilter=T.LinearFilter
    t.wrapS=t.wrapT=t.wrapR=T.ClampToEdgeWrapping
    t.needsUpdate=true
    out.push(t)
  }
  return out
}

// Patch every standard material under `root` to take its ambient light from
// the probes. `scale` converts bake units to this renderer's light units.
export function applyGI(root:T.Object3D,gi:GI,scale:number){
  const tex=faceTextures(gi)
  const uniforms={
    giTex0:{value:tex[0]},giTex1:{value:tex[1]},giTex2:{value:tex[2]},giTex3:{value:tex[3]},giTex4:{value:tex[4]},giTex5:{value:tex[5]},
    giOrigin:{value:new T.Vector3(gi.u0,gi.v0,gi.y0)},giPitch:{value:new T.Vector3(gi.pu,gi.pv,gi.py)},
    giCount:{value:new T.Vector3(gi.nu,gi.nv,gi.ny)},giAxes:{value:new T.Vector4(D.x,D.z,N.x,N.z)},giScale:{value:scale},
  }
  const done=new Set<T.Material>()
  root.traverse(o=>{
    if(!(o instanceof T.Mesh))return
    const m=o.material as T.Material
    if(!(m instanceof T.MeshStandardMaterial)||done.has(m))return
    done.add(m)
    const prev=m.onBeforeCompile,pk=m.customProgramCacheKey()
    m.onBeforeCompile=(s,r)=>{
      prev?.call(m,s,r)
      Object.assign(s.uniforms,uniforms)
      s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vGiWorld;')
        .replace('#include <worldpos_vertex>',`#include <worldpos_vertex>
          { vec4 gp=vec4(transformed,1.0);
            #ifdef USE_INSTANCING
              gp=instanceMatrix*gp;
            #endif
            vGiWorld=(modelMatrix*gp).xyz; }`)
      s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
        varying vec3 vGiWorld;
        uniform highp sampler3D giTex0,giTex1,giTex2,giTex3,giTex4,giTex5;
        uniform vec3 giOrigin,giPitch,giCount;uniform vec4 giAxes;uniform float giScale;`)
      .replace('#include <lights_fragment_maps>',`#include <lights_fragment_maps>
        {
          vec3 nw=normalize(inverseTransformDirection(geometryNormal,viewMatrix));
          vec3 p=vGiWorld+nw*.7;   // clear of the probes inside solids (cells are 1-1.25 m)
          vec3 t=vec3(dot(p.xz,giAxes.zw),p.y,dot(p.xz,giAxes.xy));      // (v, y, u)
          vec3 g=(vec3(t.z,t.x,t.y)-giOrigin)/giPitch;                     // (u, v, y) in cells
          vec3 uvw=(g+.5)/giCount;
          vec3 edge=min(g,giCount-1.-g);
          float inside=smoothstep(0.,2.,min(edge.x,min(edge.y,edge.z)));
          if(inside>0.){
            vec3 nl=vec3(dot(nw.xz,giAxes.zw),nw.y,dot(nw.xz,giAxes.xy));   // (v, y, u)
            vec3 w=nl*nl;
            vec3 e=(nl.x>=0.?texture(giTex0,uvw).rgb:texture(giTex1,uvw).rgb)*w.x
                  +(nl.y>=0.?texture(giTex2,uvw).rgb:texture(giTex3,uvw).rgb)*w.y
                  +(nl.z>=0.?texture(giTex4,uvw).rgb:texture(giTex5,uvw).rgb)*w.z;
            vec3 giIrr=e*PI*giScale;
            // Reflections dim with the ambient light (canopies, rooms).
            float ratio=clamp(dot(giIrr,vec3(.2126,.7152,.0722))/max(1e-3,dot(iblIrradiance,vec3(.2126,.7152,.0722))),0.,1.5);
            #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
              radiance*=mix(1.,ratio,inside);
            #endif
            iblIrradiance=mix(iblIrradiance,giIrr,inside);
          }
        }`)
    }
    m.customProgramCacheKey=()=>'gi'+pk
    m.needsUpdate=true
  })
  return done.size
}
