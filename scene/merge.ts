// Bake every mesh's world transform into one geometry per material, so the
// renderer gets a few hundred big meshes instead of thousands of tiny ones.
import * as T from 'three'

type Acc={pos:number[],nrm:number[],uv:number[],col:number[],idx:number[],hasCol:boolean}

function hash(x:number,y:number,z:number){
  const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453
  return s-Math.floor(s)
}
function vnoise(x:number,y:number,z:number){
  const xi=Math.floor(x),yi=Math.floor(y),zi=Math.floor(z)
  const xf=x-xi,yf=y-yi,zf=z-zi
  const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf),w=zf*zf*(3-2*zf)
  let r=0
  for(let k=0;k<8;k++){
    const dx=k&1,dy=(k>>1)&1,dz=(k>>2)&1
    r+=hash(xi+dx,yi+dy,zi+dz)*(dx?u:1-u)*(dy?v:1-v)*(dz?w:1-w)
  }
  return r
}
// Nothing in a real place is one flat colour: vary the tone slowly over
// space, and darken walls near their foot (splash, dust, moss).
function weather(x:number,y:number,z:number,ny:number,base:number,amount:number){
  let f=1+amount*((vnoise(x/6.5,y/6.5,z/6.5)-.5)*.34+(vnoise(x/1.7,y/1.7,z/1.7)-.5)*.14)
  if(Math.abs(ny)<.6){
    const t=Math.min(1,Math.max(0,(y-base)/1.3))
    f*=1-amount*.24*(1-t*t*(3-2*t))
  }else if(ny>.6)f*=1-amount*.05*vnoise(x/3,0,z/3)
  return f
}

export function mergeByMaterial(root:T.Object3D){
  root.updateMatrixWorld(true)
  const groups=new Map<T.Material,Acc>()
  const m4=new T.Matrix4(),im=new T.Matrix4(),nm=new T.Matrix3(),v=new T.Vector3()
  const add=(mesh:T.Mesh,world:T.Matrix4,tint:T.Color|null)=>{
    const material=mesh.material as T.Material
    const g=mesh.geometry as T.BufferGeometry
    if(!g.attributes.normal)g.computeVertexNormals()
    const p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv,col=g.attributes.color
    let a=groups.get(material)
    if(!a){a={pos:[],nrm:[],uv:[],col:[],idx:[],hasCol:false};groups.set(material,a)}
    const base=a.pos.length/3
    nm.getNormalMatrix(world)
    const ud=(material as any).userData??{}
    const amount=ud.clean||ud.lamp||(material as any).emissiveIntensity>0&&(material as any).emissiveMap?0:(ud.weather??1)
    if(!g.boundingBox)g.computeBoundingBox()
    const foot=g.boundingBox!.min.clone().applyMatrix4(world).y
    const vn=new T.Vector3()
    for(let i=0;i<p.count;i++){
      v.fromBufferAttribute(p,i).applyMatrix4(world);a.pos.push(v.x,v.y,v.z)
      vn.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();a.nrm.push(vn.x,vn.y,vn.z)
      const wf=amount>0?weather(v.x,v.y,v.z,vn.y,foot,amount):1
      if(uv)a.uv.push(uv.getX(i),uv.getY(i));else a.uv.push(0,0)
      let r=1,gg=1,b=1
      if(col){r=col.getX(i);gg=col.getY(i);b=col.getZ(i)}
      if(tint){r*=tint.r;gg*=tint.g;b*=tint.b}
      a.col.push(r*wf,gg*wf,b*wf)
      if(col||tint||wf!==1)a.hasCol=true
    }
    const flip=world.determinant()<0
    const ix=g.index
    const count=ix?ix.count:p.count
    for(let j=0;j<count;j+=3){
      const i0=ix?ix.getX(j):j,i1=ix?ix.getX(j+1):j+1,i2=ix?ix.getX(j+2):j+2
      if(flip)a.idx.push(base+i0,base+i2,base+i1);else a.idx.push(base+i0,base+i1,base+i2)
    }
  }
  const c=new T.Color()
  root.traverseVisible(o=>{
    if(!(o instanceof T.Mesh))return
    if(o instanceof T.InstancedMesh){
      for(let i=0;i<o.count;i++){
        o.getMatrixAt(i,im);m4.multiplyMatrices(o.matrixWorld,im)
        let tint:T.Color|null=null
        if(o.instanceColor){o.getColorAt(i,c);tint=c}
        add(o,m4,tint)
      }
    }else add(o,o.matrixWorld,null)
  })
  const out=new T.Group()
  for(const [material,a] of groups){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(a.pos,3))
    g.setAttribute('normal',new T.Float32BufferAttribute(a.nrm,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(a.uv,2))
    if(a.hasCol)g.setAttribute('color',new T.Float32BufferAttribute(a.col,3))
    g.setIndex(a.idx)
    out.add(new T.Mesh(g,material))
  }
  return out
}
