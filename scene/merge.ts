// Bake every mesh's world transform into one geometry per material, so the
// renderer gets a few hundred big meshes instead of thousands of tiny ones.
import * as T from 'three'

type Acc={pos:number[],nrm:number[],uv:number[],col:number[],idx:number[],hasCol:boolean}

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
    for(let i=0;i<p.count;i++){
      v.fromBufferAttribute(p,i).applyMatrix4(world);a.pos.push(v.x,v.y,v.z)
      v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();a.nrm.push(v.x,v.y,v.z)
      if(uv)a.uv.push(uv.getX(i),uv.getY(i));else a.uv.push(0,0)
      let r=1,gg=1,b=1
      if(col){r=col.getX(i);gg=col.getY(i);b=col.getZ(i)}
      if(tint){r*=tint.r;gg*=tint.g;b*=tint.b}
      a.col.push(r,gg,b)
      if(col||tint)a.hasCol=true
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
