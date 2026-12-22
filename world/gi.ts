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
// Winter: set before applyGI (viewer/main.ts); the shaders then lay snow on what faces up.
export const snowOn={value:0}
export function applyGI(root:T.Object3D,gi:GI,scale:number){
  const tex=faceTextures(gi)
  const uniforms={
    giTex0:{value:tex[0]},giTex1:{value:tex[1]},giTex2:{value:tex[2]},giTex3:{value:tex[3]},giTex4:{value:tex[4]},giTex5:{value:tex[5]},
    giOrigin:{value:new T.Vector3(gi.u0,gi.v0,gi.y0)},giPitch:{value:new T.Vector3(gi.pu,gi.pv,gi.py)},
    giCount:{value:new T.Vector3(gi.nu,gi.nv,gi.ny)},giAxes:{value:new T.Vector4(D.x,D.z,N.x,N.z)},giScale:{value:scale},snowAmt:snowOn,
  }
  const done=new Set<T.Material>()
  root.traverse(o=>{
    if(!(o instanceof T.Mesh))return
    const m=o.material as T.Material
    if(!(m instanceof T.MeshStandardMaterial)||done.has(m))return
    done.add(m)
    const prev=m.onBeforeCompile,pk=m.customProgramCacheKey()
    const ud=m.userData,weather=!(ud.organic||ud.canopy||ud.indoor||ud.lamp)&&!m.transparent&&m.emissive.r+m.emissive.g+m.emissive.b<=0
    // winter snow on what faces up (src/render.cpp): not on lamps, glass, metal, the photo ground
    const snowable=snowOn.value>0&&!(ud.canopy||ud.indoor||ud.lamp)&&!m.transparent&&m.emissive.r+m.emissive.g+m.emissive.b<=0&&(m.metalness??0)<.5,swept=!!ud.swept,cleared=!!ud.cleared||swept,snowpile=!!ud.snowpile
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
        uniform vec3 giOrigin,giPitch,giCount;uniform vec4 giAxes;uniform float giScale;
        uniform float snowAmt;
        float snowK=0.;vec3 snowNw=vec3(0.,1.,0.);
        ${weather||snowable?`
        float wvh(ivec2 p){uint h=uint(p.x)*1597334677u^uint(p.y)*3812015801u;h^=h>>16;h*=2246822519u;h^=h>>13;return float(h&65535u)/65535.;}
        float wvn(vec2 x){vec2 i=floor(x),f=x-i;f=f*f*(3.-2.*f);ivec2 k=ivec2(i);
          float a=wvh(k),b=wvh(k+ivec2(1,0)),c=wvh(k+ivec2(0,1)),d=wvh(k+ivec2(1,1));return a+(b-a)*f.x+(c-a)*f.y+(a-b-c+d)*f.x*f.y;}
        float sH(vec2 q){return .3*wvn(q*.35)+.07*wvn(q*1.7+vec2(5,0))+.012*wvn(vec2(q.x*1.3,q.y*5.));}`:''}`)
      .replace('#include <map_fragment>',weather?`#include <map_fragment>
        { // age: grime blotches and rain streaks (src/render.cpp weatherK)
          vec3 n=normalize(cross(dFdx(vGiWorld),dFdy(vGiWorld)));
          float vert=1.-abs(n.y),a=abs(n.x)>abs(n.z)?vGiWorld.z:vGiWorld.x;
          vec2 p=vert>.5?vec2(a,vGiWorld.y):vGiWorld.xz;
          float g=wvn(p*.7)*.6+wvn(p*2.3+vec2(17,3))*.4;
          float k=.94-.4*smoothstep(.45,.85,g);
          if(vert>.5){float st=wvn(vec2(a*3.5,vGiWorld.y*.35+5.));k*=1.-.34*smoothstep(.5,.9,st)*vert;}
          float t=min(1.,(1.-k)*2.2);
          diffuseColor.rgb*=k*vec3(1.,1.-.07*t,1.-.18*t);
        }`:'#include <map_fragment>')
      .replace('#include <color_fragment>',snowable?(snowpile?`#include <color_fragment>
        { // a heap of snow (src/render.cpp): grain and blue hollows on its own light
          vec3 q=vGiWorld;
          float hollow=1.-smoothstep(.3,.65,wvn(vec2(q.x*.9,q.z*.9+q.y)));
          float k=(.88+.12*wvn(vec2(q.x*9.,q.z*9.+q.y*9.)))*(1.-.15*hollow);
          diffuseColor.rgb*=k*vec3(1.-.1*hollow,1.-.04*hollow,1.+.08*hollow);
        }`:`#include <color_fragment>
        { // snow (src/render.cpp): drifts on what faces up; walked ground only in patches with wet slush
          vec3 n=normalize(cross(dFdx(vGiWorld),dFdy(vGiWorld)));
          float up=smoothstep(.4,.8,n.y);
          vec2 q=vGiWorld.xz;
          float p=wvn(q*.7)*.6+wvn(q*2.9+vec2(7))*.4;
          ${cleared?'float cov=smoothstep(.58,.8,p)*.85;diffuseColor.rgb*=1.-.3*snowAmt*up*smoothstep(.45,.75,1.-p);':'float cov=smoothstep(.02,.26,p);'}
          ${cleared?'':`if(vGiWorld.y>2.2){float dl=length(n.xz)+1e-4;vec2 ad=n.xz/dl;float along=dot(q,ad),across=q.y*ad.x-q.x*ad.y;
            float tg=wvn(vec2(across*.9,along*.18))*.7+wvn(vec2(across*2.3,along*.5))*.3;cov=1.-.55*smoothstep(.62,.85,tg)*smoothstep(.2,.5,dl);}`}
          ${swept?'cov*=.3;':''}
          float k=snowAmt*up*cov;
          // relief: drifts, lumps, ripples; the lighting below uses its normal (snowNw)
          float wk=${cleared?'.5':'1.'},e=.05;
          float h0=sH(q)*wk,hx=(sH(q+vec2(e,0))*wk-h0)/e,hz=(sH(q+vec2(0,e))*wk-h0)/e;
          snowNw=normalize(vec3(n.x-hx*n.y,n.y,n.z-hz*n.y));snowK=k;
          float hollow=1.-smoothstep(.3,.65,wvn(q*.35));
          float fine=wvn(q*9.);
          float al=${cleared?'.62':'.9'}*(.88+.12*fine)*(1.-.25*hollow);
          if(length(vViewPosition)*.00055<.03&&wvh(ivec2(floor(q*40.)))>.996)al*=1.9;
          if(${cleared?'true':'vGiWorld.y<1.3'}){vec2 f=q*2.5;ivec2 ic=ivec2(floor(f));if(wvh(ic+ivec2(91,0))<.3){vec2 d=(f-floor(f)-.5)/vec2(.14,.32);if(dot(d,d)<1.)al*=${cleared?'.72':'.85'};}}
          if(vGiWorld.y<.6){float d=wvn(q*.5+vec2(3,0))*wvn(q*2.1+vec2(0,5));al*=1.-.4*smoothstep(.18,.45,d);}
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(al)*vec3(.98-.06*hollow,.99-.03*hollow,1.02+.04*hollow),k);
        }`):'#include <color_fragment>')
      .replace('#include <normal_fragment_maps>',snowable&&!snowpile?`#include <normal_fragment_maps>
        if(snowK>0.)normal=normalize(mix(normal,normalize((viewMatrix*vec4(snowNw,0.)).xyz),snowK));`:'#include <normal_fragment_maps>')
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
    m.customProgramCacheKey=()=>'gi'+(weather?'w':'')+(snowable?(snowpile?'sp':swept?'sw':cleared?'sc':'s'):'')+pk
    m.needsUpdate=true
  })
  return done.size
}
