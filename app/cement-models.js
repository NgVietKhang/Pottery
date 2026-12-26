import * as T from './vendor/three/three.module.min.js';
import { block, mesh, texture } from './scene.js';
import { matte } from './studio.js';

const { cos, sin } = Math;

export function group(parent,x=0,y=0,z=0) {
  const g = new T.Group();
  g.position.set(x,y,z);
  parent.add(g);
  return g;
}
export function box(parent,mat,x,y,z,w,h,d,r=0) {
  return mesh(parent,r ? block(w,h,d,r) : new T.BoxGeometry(w,h,d),mat,x,y,z);
}
export function drum(parent,mat,x,y,z,r,h,base=r) {
  return mesh(parent,new T.CylinderGeometry(r,base,h,40),mat,x,y,z);
}

export function steel(color) {
  return new T.MeshPhongMaterial({color,specular:0x776b5f,shininess:24});
}

// Gộp các hạt cùng loại thành một lượt vẽ. Giữ nguyên vị trí khi đổi cỡ màn hình.
export function grains(parent,geometry,mat,count) {
  const batch = new T.InstancedMesh(geometry,mat,count);
  batch.frustumCulled = false;
  parent.add(batch);
  const grain = new T.Object3D();
  for (let i=0; i<count; i++) batch.setColorAt(i,new T.Color().setScalar(.64+.36*sin(i*72)**2));
  return (place,n=count) => {
    batch.count = n;
    for (let i=0; i<n; i++) {
      const [x,y,z,r] = place(i);
      grain.position.set(x,y,z);
      grain.rotation.set(i*41,i*19,i*61);
      grain.scale.set(r,r*(.84+.14*cos(i)),r);
      grain.updateMatrix();
      batch.setMatrixAt(i,grain.matrix);
    }
    batch.instanceMatrix.needsUpdate = true;
    return batch;
  };
}

export function sack(parent) {
  const bag = group(parent);
  const paper = matte(0xeab56d);
  const g = new T.BoxGeometry(1.32,1.74,.74,18,18,10);
  const p = g.attributes.position;
  for (let i=0; i<p.count; i++) {
    const x=p.getX(i), y=p.getY(i), z=p.getZ(i);
    const fold = (y/.87)**6, edge = (x/.66)**6;
    p.setXYZ(i,x*(1-.09*fold+.042*cos(y*4)),y,z*(1.16-.78*fold-.3*edge));
  }
  g.computeVertexNormals();
  mesh(bag,g,paper,0,.94,0);
  for (const y of [.082,1.81]) box(bag,paper,0,y,0,1.33,.14,.28,.056);
  const print = texture(512,(ctx,n)=>{
    ctx.fillStyle='#135475';
    ctx.fillRect(0,164,n,187);
    ctx.fillStyle='white';
    ctx.font='bold 88px system-ui';
    ctx.textAlign='center';
    ctx.fillText('XI MĂNG',256,289,472);
    ctx.fillStyle='#a54522';
    ctx.beginPath();
    ctx.moveTo(256,30);
    ctx.lineTo(354,136);
    ctx.lineTo(158,136);
    ctx.fill();
    ctx.fillRect(155,388,202,33);
  });
  const face = new T.PlaneGeometry(1.315,1.38,18,18);
  const v = face.attributes.position;
  for (let i=0; i<v.count; i++)
    v.setZ(i,.37*(1.16-.78*(v.getY(i)/.87)**6-.3*(v.getX(i)/.66)**6)+.008);
  mesh(bag,face,new T.MeshBasicMaterial({map:print,transparent:true}),0,.94,0);
  return bag;
}
