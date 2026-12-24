import * as T from './vendor/three/three.module.min.js';
import { block, mesh, texture, daylight, shadows, getRenderer, release } from './scene.js';
import { point, matte, bouquet, windowFrame } from './studio.js';
import { bottle } from './models.js';

const { PI, sin, cos } = Math;
const clamp = t => Math.max(0, Math.min(t,1));
const shine = color => new T.MeshPhongMaterial({color,shininess:36,specular:0x8e8174});
function group(parent, x=0, y=0, z=0) {
  const obj = new T.Group();
  obj.position.set(x,y,z);
  parent.add(obj);
  return obj;
}
function ring(parent, material, radius, y, size) {
  return mesh(parent,new T.TorusGeometry(radius,size,8,48).rotateX(PI/2),material,0,y,0);
}
function lathe(parent, material, path) {
  const points = path.map(([r,y]) => new T.Vector2(r,y));
  return mesh(parent,new T.LatheGeometry(points,48),material,0,0,0);
}

// Cối sứ có đế, thành trong và viền men. Khay đất nung nông hơn cối.
function bowl(parent, tray=false) {
  const body = group(parent);
  const wall = shine(tray ? 0xb55b32 : 0xffebca);
  const glaze = shine(tray ? 0xffbd72 : 0x186968);
  lathe(body,wall,[[0,0],[.46,0],[.49,.05],[.47,.13],[.64,.24],[.78,.49],
    [.83,.81],[.81,.86],[.73,.86],[.69,.59],[.55,.39],[.31,.29],[0,.29]]);
  ring(body,glaze,.79,.84,.057);
  ring(body,glaze,.743,.45,.058);
  ring(body,glaze,.795,.58,.014);
  ring(body,wall,.47,.07,.032);
  if (tray) body.scale.y = .5;
  return body;
}

const colors = [0xf6cc87,0xfffdf3,0xd1ad88,0xffe4b7];
function pile(parent, kind, fine=false) {
  const obj = group(parent,0,.73,0);
  const color = colors[kind];
  const height = fine ? .23 : .4;
  lathe(obj,matte(color),[[0,-.16],[.71,-.16],[.71,0],[.5,height*.53],
    [.18,height*.98],[0,height]]);
  // Hạt cùng loại nằm trên mặt đống. Gộp thành một lệnh vẽ.
  const rock = kind===2 && !fine;
  const grains = new T.InstancedMesh(new T.DodecahedronGeometry(1),matte(0xffffff),rock ? 20 : 95);
  const temp = new T.Object3D();
  for (let i=0; i<grains.count; i++) {
    const a = i*2.4, r = Math.sqrt(i/grains.count)*(rock ? .54 : .68);
    const s = (.78+sin(13*i)*.23)*(rock ? .205 : fine ? .022 : kind===1 ? .048 : .032);
    temp.position.set(cos(a)*r,height*(1-Math.max(0,r-.15)/.56),sin(a)*r);
    temp.rotation.set(i,a,i*.23);
    temp.scale.set(s,s*.94,s*.82);
    temp.updateMatrix();
    grains.setMatrixAt(i,temp.matrix);
    grains.setColorAt(i,new T.Color(color).multiplyScalar(.84+.36*sin(i*57)));
  }
  obj.add(grains);
  return obj;
}

function workbench(scene) {
  const contact = shadows(scene);
  const bucket = group(scene,0,0,1.29);
  bowl(bucket);
  const result = pile(bucket,3,true);
  const crockery = group(scene);
  const sets = [], hits = [];
  for (let i=0; i<3; i++) {
    const x = (i-1)*1.87;
    const tray = group(crockery,x,0,1.48);
    bowl(tray,true);
    const supply = pile(tray,i);
    supply.position.y = .39;
    const mortar = group(crockery,x,0,-.66);
    bowl(mortar);
    const coarse = pile(mortar,i), powder = pile(mortar,i,true);
    const pestle = group(mortar,i===2 ? -.18 : .18,.56,-.16);
    lathe(pestle,matte(0xd39656),[[0,0],[.19,.05],[.2,.23],[.12,.45],
      [.11,1.11],[.14,1.44],[.11,1.52],[0,1.55]]);
    ring(pestle,matte(0x85401e),.128,1.27,.021);
    const stream = mesh(scene,new T.CylinderGeometry(.076,.12,1,8),matte(colors[i]),0,0,0);
    hits.push(tray,mortar);
    sets.push({x,tray,supply,mortar,coarse,powder,pestle,stream});
    contact(x,.01,-.66,2.38,1.92,.72);
  }
  const front = group(scene), center = group(scene);
  const frontShadow = shadows(front);
  for (const {x} of sets) frontShadow(x,.01,1.48,2.24,1.84,.62);
  shadows(center)(0,.012,1.29,3.9,2.65,.64);
  return {
    hits,
    camera: [6,4.96,.77,.38,.82],
    layout(aspect) {
      const extra = clamp((aspect-.8)*1.6);
      front.position.z = extra*.62;
      for (const {tray} of sets) tray.position.z = 1.48+extra*.62;
    },
    draw({step,items}, t, clock, value, tiltAmount) {
      const pick = step==='select', mix = step==='mix';
      const pour = mix ? t : tiltAmount*.4;
      front.visible = pick;
      bucket.visible = center.visible = !pick;
      bucket.scale.setScalar(1.24+.24*pour);
      result.visible = pour>.46;
      result.scale.setScalar(.52+.48*clamp((pour-.46)*3));
      for (const [i,{x,tray,supply,mortar,coarse,powder,pestle,stream}] of sets.entries()) {
        const taken = items.includes(i);
        const lift = Math.sin(PI*clamp(pour*1.12));
        const tilt = clamp((pour-.22)*4)*(1-clamp((pour-.66)*4));
        tray.visible = pick;
        supply.scale.setScalar(taken ? .67 : 1);
        supply.position.y = taken ? .28 : .39;
        mortar.position.set(x*(1-.28*tilt),lift*1.96,-.66+tilt*.57);
        mortar.rotation.set(1.48*tilt,0,-x*.24*tilt);
        coarse.visible = taken && (pick || (!mix && t<.47));
        powder.visible = !pick && !coarse.visible && pour<.65;
        powder.scale.y = 1-clamp((pour-.44)*5);
        pestle.visible = pick || (!mix && t<1);
        pestle.rotation.z = [-.34,-.14,.31][i]+(pick ? 0 : .21*sin(t*PI*6));
        pestle.position.y = pick ? .34 : .56+.29*Math.abs(sin(t*PI*3));
        stream.visible = pour>.42 && pour<.68;
        if (stream.visible) {
          const from = mortar.localToWorld(point(0,.86,.62));
          const to = point(x*.28,1.12,1.31);
          stream.position.lerpVectors(from,to,.5);
          stream.scale.y = from.distanceTo(to);
          stream.quaternion.setFromUnitVectors(point(0,1,0),from.sub(to).normalize());
        }
      }
    }
  };
}

function furnace(scene) {
  const contact = shadows(scene);
  const dark = matte(0x48302a), iron = shine(0x483733);
  const bricks = [0xaf5336,0xc66943,0xb95432,0xd2784b].map(matte);
  mesh(scene,block(5.72,.47,3.74,.08),dark,0,.24,-.25);
  mesh(scene,block(5.95,.16,3.97),matte(0xcc8756),0,.5,-.25);
  contact(0,.012,.25,8.4,5.96,.68);
  contact(0,.015,1.52,8.9,.99,.69);
  const back = matte(0x432224);
  mesh(scene,new T.CylinderGeometry(2.35,2.35,.35,48).rotateX(PI/2),back,0,1.59,-1.77);
  mesh(scene,new T.BoxGeometry(4.7,1.17,.37),back,0,1.13,-1.77);
  for (let i=0; i<15; i++) {
    const brick = mesh(scene,block(.473,.56,2.53,.036,2.34),bricks[i%4],0,1.67,-.46);
    brick.rotation.z = (i-7)*PI/15;
  }
  for (const side of [-1,1]) {
    for (let i=0; i<3; i++) mesh(scene,block(.57,.35,2.54,.034),bricks[(i+1)%4],side*2.34,.767+.36*i,-.46);
    mesh(scene,block(.64,.13,2.69),iron,side*2.34,1.68,-.46);
  }
  // Bóng chân nồi trên bệ gạch.
  contact(.06,.59,.12,4.37,3.5,.86);
  const pot = group(scene,0,.59,.17);
  lathe(pot,iron,[[0,0],[1.26,0],[1.53,.21],[1.78,.9],[1.75,1],[1.6,1],[1.33,.25],[0,.25]]);
  ring(pot,shine(0x8c5540),1.74,.95,.074);
  ring(pot,matte(0xa57751),1.54,.27,.04);
  const swirls = texture(256,(ctx,n) => {
    const grad = ctx.createRadialGradient(128,128,26,128,128,128);
    grad.addColorStop(0,'#fffcec');
    grad.addColorStop(.78,'#ffdb83');
    grad.addColorStop(1,'#da5940');
    ctx.fillStyle = grad;
    ctx.fillRect(0,0,n,n);
    ctx.strokeStyle = '#fffde890';
    for (let i=0; i<11; i++) {
      ctx.lineWidth = 2+i%4;
      ctx.beginPath();
      ctx.arc(128,128,53+6*i,i*2.4,i*2.4+1.09);
      ctx.stroke();
    }
  });
  const liquid = new T.MeshPhongMaterial({map:swirls});
  mesh(pot,new T.CylinderGeometry(1.67,1.49,.25,64),liquid,0,.78,0);
  const batch = pile(pot,3,true);
  batch.position.y = .89;
  const glow = new T.PointLight(0xff7c1b,0,4.7,1.65);
  glow.position.set(0,2.13,.13);
  scene.add(glow);
  const gas = group(scene);
  const skin = new T.MeshPhongMaterial({color:0xffed93,transparent:true,opacity:.58,shininess:60});
  const glint = new T.MeshBasicMaterial({color:0xfff9d4});
  const sphere = new T.SphereGeometry(1,20,14);
  for (let i=0; i<12; i++) {
    const obj = group(gas,1.39*cos(i*2.4),0,.26+.48*sin(i*2.4));
    mesh(obj,sphere,skin,0,0,0);
    mesh(obj,sphere,glint,-.38,.53,.7).scale.setScalar(.24);
  }
  const cold = new T.Color(0xe2ac70), molten = new T.Color(0xffd354);
  return {
    hits:[gas], camera:[6.42,5.83,2.05,0,.34],
    draw({step,thermal}, t, clock) {
      const heating = step==='heat', progress = thermal ? t : 0;
      const heat = heating ? progress : step==='cool' ? 1-.77*progress : 1;
      batch.visible = heating && progress<1;
      batch.scale.set(2.28,1.8*(1-progress),2.28);
      liquid.color.lerpColors(cold,molten,heat);
      liquid.emissive.setRGB(heat*.58,heat*.15,heat*.012);
      back.emissive.setRGB(heat*.14,heat*.012,.002);
      glow.intensity = heat*17;
      gas.visible = step==='gas' || (heating && progress>.55);
      gas.children.forEach((obj,i) => {
        const rise = (i*.27+clock/2050)%1;
        obj.position.y = 1.5+1.89*rise;
        obj.scale.setScalar((.094+.035*(i%4))*Math.min(1,(1-rise)*6));
      });
    }
  };
}

function glassware(scene, saved, air) {
  const glass = bottle(air,!saved);
  const contact = shadows(scene);
  if (saved) {
    scene.add(glass);
    bouquet(glass);
    contact(0,.009,0,2.36,1.64,.58);
    contact(0,.013,0,1.42,.99,.78);
  } else {
    const pipe = group(scene,-.63,2.96,0);
    pipe.rotation.z = .51;
    pipe.add(glass);
    mesh(pipe,new T.CylinderGeometry(.082,.084,6,32),shine(0x625451),0,3,0);
    mesh(pipe,new T.CylinderGeometry(.115,.168,.47,32),shine(0xbb632b),0,.23,0);
    ring(pipe,shine(0x58423b),.125,.45,.032);
    const tip = shine(0xf88a16);
    tip.emissive.set(0xe65308);
    ring(pipe,tip,.159,0,.068);
    contact(.29,.012,.07,2.91,1.1,.31);
  }
  return {
    hits:[], camera:saved ? [3.1,5.05,2.17,0,.2] : [3.47,3.84,1.97,0,.14],
    draw(data,t,clock,value) {
      if (!saved) glass.userData.inflate(value);
    }
  };
}

export function mount(stage, kind, air, lost) {
  const renderer = getRenderer('glassCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-3,3,3,-3,.1,60);
  daylight(scene);
  const studio = group(scene);
  windowFrame(studio);
  scene.background = new T.Color(0xb1dce9);
  if (kind==='pipe' || kind==='saved') {
    // Dịch khung cửa sang bên để thấy rõ biên lọ.
    studio.position.x = 1.08;
    studio.scale.y = .78;
  }
  const view = kind==='batch' ? workbench(scene) : kind==='furnace' ? furnace(scene)
    : glassware(scene,kind==='saved',air);
  const [width,height,y,z,slope] = view.camera;
  let w,h,side,previous,slow=0,budget;
  // Chỉ giảm độ phân giải trong lúc máy vẽ chậm. Trả lại chi tiết khi ngừng thổi.
  function pixelLimit(moving) {
    const now = performance.now();
    if (moving && previous && now-previous>40) slow++;
    previous = moving ? now : 0;
    if (!moving || slow<2) return 690000;
    return kind==='pipe' ? 120000 : 240000;
  }
  const ray = new T.Raycaster();
  canvas.addEventListener('webglcontextlost',lost);
  stage.replaceChildren(canvas);
  return {
    draw(data,progress,clock,value,turned,tilt) {
      const bubbles = data.step==='heat' && data.thermal==='ready';
      const pixels = pixelLimit(progress<1 || (bubbles && clock>0) || (data.step==='blow' && value>0));
      if (w!==stage.clientWidth || h!==stage.clientHeight || side!==turned || pixels!==budget) {
        budget = pixels;
        w = stage.clientWidth;
        h = stage.clientHeight;
        side = turned;
        if (!w || !h) return;
        const ratio = Math.min(devicePixelRatio,2,Math.sqrt(budget/(w*h)));
        renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
        view.layout?.(h/w);
        const span = Math.max(height,width*h/w)/2;
        camera.top = span;
        camera.bottom = -span;
        camera.right = span*w/h;
        camera.left = -camera.right;
        camera.position.set(turned ? -7 : kind==='batch' ? 0 : 1.3,y+slope*14,z+14);
        camera.lookAt(0,y,z);
        camera.updateProjectionMatrix();
      }
      view.draw(data,progress,clock,value,tilt);
      renderer.render(scene,camera);
    },
    hit(e) {
      const box = canvas.getBoundingClientRect();
      ray.setFromCamera({x:2*(e.clientX-box.x)/box.width-1,y:1-2*(e.clientY-box.y)/box.height},camera);
      const targets = view.hits.filter(obj => obj.visible);
      for (const hit of ray.intersectObjects(targets)) {
        let obj = hit.object;
        while (obj?.visible) {
          const i = view.hits.indexOf(obj);
          if (i>=0) return Math.floor(i/2);
          obj = obj.parent;
        }
      }
      return -1;
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost',lost);
      canvas.remove();
      release(scene);
    }
  };
}
