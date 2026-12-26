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
  bag.name = 'cementBag';
  const paper = matte(0xe7b673);
  // In trực tiếp lên mặt trước. Giữ nhãn theo nếp giấy khi nhìn xiên.
  const print = texture(512,(ctx,n)=>{
    ctx.fillStyle='#e7b673';
    ctx.fillRect(0,0,n,n);
    ctx.fillStyle='#104c6c';
    ctx.fillRect(0,180,n,153);
    ctx.fillStyle='white';
    ctx.font='bold 86px system-ui';
    ctx.textAlign='center';
    ctx.fillText('XI MĂNG',256,282,452);
    ctx.fillStyle='#a54522';
    ctx.beginPath();
    ctx.moveTo(256,63);
    ctx.lineTo(346,150);
    ctx.lineTo(166,150);
    ctx.fill();
    ctx.fillRect(161,368,190,26);
  });
  const g = new T.BoxGeometry(1.32,1.74,.74,20,24,8);
  const {position:p,normal,uv} = g.attributes;
  for (let i=0;i<p.count;i++) {
    const x=p.getX(i), y=p.getY(i), z=p.getZ(i);
    const u=Math.abs(x/.66), v=Math.abs(y/.87);
    const tuck = (1-Math.abs(z/.37))**3*u**6;
    const crease = Math.max(0,1-8*Math.abs(v-.46-.36*(1-u)))*u**2;
    p.setXYZ(i,x*(1-.09*v**6+.04*cos(y*4)-.15*tuck),
      y+.018*sin(x*6)*v**3,z*(1.18-.72*v**6-.32*u**6-.19*crease));
    if (normal.getZ(i)!==1) uv.setXY(i,.05,.95);
  }
  g.computeVertexNormals();
  mesh(bag,g,new T.MeshLambertMaterial({map:print}),0,.94,0);
  box(bag,paper,0,.083,0,1.29,.14,.29,.048);
  const fold = group(bag,0,1.81);
  box(fold,paper,0,0,0,1.32,.15,.34,.036);
  box(fold,matte(0xad713d),0,-.035,.17,1.25,.023,.016);
  box(fold,paper,0,.018,.18,1.31,.075,.05,.018);
  const mouth = group(bag,0,1.82);
  box(mouth,matte(0x604530),0,0,0,1.05,.065,.31);
  for (const s of [-1,1]) {
    box(mouth,paper,0,0,s*.17,1.14,.13,.04);
    box(mouth,paper,s*.55,0,0,.04,.13,.35);
  }
  mouth.visible = false;
  bag.seal = closed=>{
    mouth.visible = !closed;
    fold.visible = closed;
  };
  return bag;
}
