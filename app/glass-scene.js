import * as T from './vendor/three/three.module.min.js';
import { block, mesh, texture, daylight, shadows, getRenderer, release } from './scene.js';
import { point, matte, bouquet, windowFrame } from './studio.js';
import { batchMotion } from './batch.js';
import { roomLight, sillRoom } from './sill-room.js';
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

// Một biên dạng kín từ chân qua vành xuống đáy trong. Màu đậm dần trong lòng cối.
function bowl(tray=false) {
  const body = new T.Group();
  const wall = new T.MeshPhongMaterial({vertexColors:true,shininess:17,specular:0x26231f});
  const profile = tray
    ? [[0,0],[.55,0],[.57,.05],[.79,.22],[.85,.36],[.84,.4],[.77,.4],[.7,.25],[.52,.13],[0,.13]]
    : [[0,0],[.46,0],[.49,.05],[.47,.13],[.64,.24],[.78,.49],[.83,.81],[.81,.86],
       [.73,.86],[.69,.59],[.55,.39],[.31,.25],[0,.25]];
  const {geometry} = lathe(body,wall,profile);
  const shades = tray
    ? [0x754025,0x894022,0xad5230,0xc96a3c,0xd7854a,0xffbd77,0xe19254,0x964323,0x773821,0x692b19]
    : [0x865c3c,0xc4986a,0xe2bb8d,0xcfab80,0xe8c697,0xf8dfb2,0xffefce,0xffefce,
       0xe7cba6,0xc09e7c,0xa88669,0x916e54,0x78543f];
  const stripe = shades.flatMap(c=>new T.Color(c).toArray());
  geometry.setAttribute('color',new T.Float32BufferAttribute(Array(geometry.parameters.segments+1).fill(stripe).flat(),3));
  const glaze = new T.MeshPhongMaterial({color:tray ? 0xffd288 : 0x235653,specular:0x38332c,shininess:24});
  if (tray) ring(body,glaze,.829,.31,.014);
  else {
    ring(body,glaze,.788,.846,.046);
    ring(body,glaze,.805,.68,.018);
    ring(body,glaze,.797,.624,.01);
    ring(body,glaze,.477,.09,.016);
  }
  return body;
}

const colors = [0xf6cc87,0xfffdf3,0xd1ad88,0xffe4b7];
const ease = t => { const x=clamp(t); return x*x*(3-2*x); };

// Đặt tâm hạt đúng trên mặt nón. Cát rời, soda tụ thành cụm, đá vôi còn cạnh vỡ.
function pile(parent, kind, fine, grain, tray=false) {
  const base = tray ? .13 : .25, depth = tray ? .22 : .47;
  const obj = group(parent,0,base,0);
  const color = new T.Color(colors[kind]);
  const height = fine ? .22 : .37;
  lathe(obj,matte(color),[[0,0],[.32,0],[.56,depth*.49],[.69,depth],[0,depth+height]]);
  const rock = !fine && kind===2, soda = !fine && kind===1;
  const count = fine ? 84 : rock ? 22 : soda ? 114 : 236;
  const grains = new T.InstancedMesh(grain,matte(0xffffff),count);
  const temp = new T.Object3D();
  for (let i=0; i<count; i++) {
    const j = soda ? Math.floor(i/6) : i;
    const a = j*2.4+.125*sin(67*j), radius = Math.sqrt((j+.4)/(soda ? count/6 : count))*(rock ? .51 : soda ? .53 : .65);
    const x = cos(a)*radius+(soda ? .074*cos(i*5) : 0);
    const z = sin(a)*radius+(soda ? .074*sin(i*5) : 0);
    const size = (1+.28*sin(13*i))*(fine ? .019 : rock ? .17 : soda ? .079 : .03);
    temp.position.set(x,depth+height*(1-Math.hypot(x,z)/.69),z);
    temp.rotation.set(i,a,i*.23);
    temp.scale.set(size,size*(rock ? .73 : .9),size*.9);
    temp.updateMatrix();
    grains.setMatrixAt(i,temp.matrix);
    grains.setColorAt(i,color.clone().multiplyScalar(.89+(soda ? .25 : .48)*sin(i*57)));
  }
  obj.add(grains);
  return obj;
}

// Hạt trượt theo mặt trong, vượt đỉnh vành rồi rơi vào phần giữa bát.
// Dùng cùng thời gian cho đầu dòng, đuôi dòng và lượng bột nhận được.
function cascade(scene,grain,kind) {
  const stream = new T.InstancedMesh(grain,matte(colors[kind]),160);
  stream.frustumCulled = false;
  scene.add(stream);
  const temp = new T.Object3D(), lip = point(), end = point();
  return (mortar,dir,pour,level) => {
    const head = (pour-.30)/.19, tail = (pour-.59)/.19;
    stream.visible = head>0 && tail<1;
    if (!stream.visible) return;
    lip.copy(dir).multiplyScalar(.79);
    lip.y = .923;
    mortar.localToWorld(lip);
    end.set((kind-1)*.41,.37+Math.sqrt(level)*.83,kind===1 ? 1.24 : 1.58);
    let count = 0;
    for (let j=0; j<stream.instanceMatrix.count; j++) {
      const u = (j+.5)/stream.instanceMatrix.count;
      if (u>head || u<tail) continue;
      const p = temp.position;
      if (u<.35) {
        const f = u/.35;
        // Đi sát thành trong rồi vòng qua gờ men.
        p.copy(dir).multiplyScalar(.2+.48*Math.min(1,f/.84)+.11*clamp((f-.84)/.16));
        p.y = .26+.663*Math.min(1,(f/.87)**2);
        mortar.localToWorld(p);
      } else {
        const f = (u-.35)/.65;
        p.lerpVectors(lip,end,f);
        p.y = lip.y+(end.y-lip.y)*f*f;
      }
      const a = 2.4*j+pour*27, r = .066*sin(j*73+pour*43);
      p.x += r*cos(a);
      p.z += r*sin(a);
      temp.scale.setScalar(.043+.015*cos(j*43));
      temp.updateMatrix();
      stream.setMatrixAt(count++,temp.matrix);
    }
    stream.count = count;
    stream.instanceMatrix.needsUpdate = true;
  };
}

function workbench(scene) {
  roomLight(scene);
  sillRoom(scene,false);
  const ceramic = bowl(), clay = bowl(true);
  const sand = new T.OctahedronGeometry(1), clump = new T.DodecahedronGeometry(1);
  const bucket = group(scene,0,0,1.58);
  bucket.add(ceramic.clone());
  bucket.scale.setScalar(1.45);
  const result = pile(bucket,3,true,sand);
  const sets = [], hits = [];
  const front = group(scene), center = group(scene);
  const frontShadow = shadows(front);
  shadows(center)(.13,.012,1.5,3.68,2.91,.86);
  for (let i=0; i<3; i++) {
    const x = (i-1)*1.87;
    const tray = group(front,x,0,1.48);
    tray.add(clay.clone());
    frontShadow(x+.08,.01,1.43,2.42,1.98,.82);
    const supply = pile(tray,i,false,i ? clump : sand,true);
    const mortar = group(scene,x,0,-.66);
    mortar.add(ceramic.clone());
    const coarse = pile(mortar,i,false,i ? clump : sand);
    const powder = pile(mortar,i,true,sand);
    const pestle = group(mortar);
    lathe(pestle,matte(0xbb733d),[[0,0],[.14,.038],[.2,.13],[.2,.24],[.122,.47],
      [.105,1.14],[.14,1.42],[.13,1.49],[.09,1.53],[0,1.55]]);
    const walnut = matte(0x613420);
    ring(pestle,walnut,.123,1.32,.015);
    ring(pestle,walnut,.121,1.26,.009);
    const shade = group(scene,x,.01,-.66);
    shadows(shade)(.14,0,-.08,2.51,2.04,.86);
    // Trục nghiêng vuông góc với hướng từ cối tới bát.
    const dir = point(-x,0,i===1 ? 1 : 1.06).normalize();
    const axis = point(dir.z,0,-dir.x);
    hits.push(tray,mortar);
    sets.push({x,tray,supply,mortar,coarse,powder,pestle,shade,dir,axis,flow:cascade(scene,sand,i)});
  }
  return {
    hits,
    camera: [6.04,5.22,.86,.28,.98],
    layout(aspect) {
      front.position.z = clamp((aspect-.8)*1.6)*.62;
    },
    draw({step,items}, t, clock, value, tiltAmount) {
      const pick = step==='select';
      const {pour,lift,tilt,level,remaining,grind} = batchMotion(step,t,tiltAmount);
      front.visible = pick;
      bucket.visible = center.visible = !pick;
      result.visible = level>0;
      result.scale.y = Math.sqrt(level);
      result.rotation.y = 3*ease((pour-.65)/.35);
      for (const [i,set] of sets.entries()) {
        const {x,tray,supply,mortar,coarse,powder,pestle,shade,dir,axis,flow} = set;
        const taken = items.includes(i);
        const f = grind(i);
        tray.visible = pick;
        supply.visible = !taken;
        shade.children[0].material.opacity = .86-.72*lift;
        mortar.position.set(x,2.55*lift,-.66+(i===1 ? -.12 : 1.18)*lift);
        shade.position.z = mortar.position.z;
        mortar.quaternion.setFromAxisAngle(axis,1.48*tilt);
        coarse.visible = taken && f<.64;
        coarse.scale.y = 1-.25*ease(f/.64);
        powder.visible = f>=.64 && remaining>0;
        const slide = 1-remaining;
        powder.position.copy(dir).multiplyScalar(.44*slide);
        powder.position.y = .25+.14*slide*slide;
        powder.scale.set(1-.75*slide,remaining,1-.75*slide);
        pestle.visible = f<1;
        pestle.rotation.z = [.35,-.16,-.35][i]*(1-ease(f*6))+.17*sin(f*PI*6);
        pestle.position.set(.1*sin(f*PI*6),.29+.36*Math.abs(sin(f*PI*3)),-.08);
        pestle.position.y += .84*ease((f-.78)/.22);
        flow(mortar,dir,pour,level);
      }
    }
  };
}

function furnaceBatch(parent) {
  const obj = group(parent,0,.73,0);
  const color = colors[3];
  const height = .23;
  lathe(obj,matte(color),[[0,-.16],[.71,-.16],[.71,0],[.5,height*.53],
    [.18,height*.98],[0,height]]);
  // Hạt cùng loại nằm trên mặt đống. Gộp thành một lệnh vẽ.
  const grains = new T.InstancedMesh(new T.DodecahedronGeometry(1),matte(0xffffff),95);
  const temp = new T.Object3D();
  for (let i=0; i<grains.count; i++) {
    const a = i*2.4, r = Math.sqrt(i/grains.count)*.68;
    const s = (.78+sin(13*i)*.23)*.022;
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
  const batch = furnaceBatch(pot);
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
  if (kind!=='batch') {
    daylight(scene);
    const studio = group(scene);
    windowFrame(studio);
    scene.background = new T.Color(0xb1dce9);
    if (kind==='pipe' || kind==='saved') {
      // Dịch khung cửa sang bên để thấy rõ biên lọ.
      studio.position.x = 1.08;
      studio.scale.y = .78;
    }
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
      const pixels = pixelLimit(tilt>0 || progress<1 || (bubbles && clock>0) || (data.step==='blow' && value>0));
      if (w!==stage.clientWidth || h!==stage.clientHeight || side!==turned || pixels!==budget) {
        budget = pixels;
        w = stage.clientWidth;
        h = stage.clientHeight;
        side = turned;
        if (!w || !h) return;
        const ratio = Math.min(devicePixelRatio,2,Math.sqrt(budget/(w*h)));
        renderer.setSize(Math.round(w*ratio),Math.round(h*ratio),false);
        view.layout?.(h/w);
        const angle = turned && kind==='batch';
        const span = Math.max(height,width*h/w)*(angle ? .56 : .5);
        camera.top = span;
        camera.bottom = -span;
        camera.right = span*w/h;
        camera.left = -camera.right;
        camera.position.set(angle ? -5 : turned ? -7 : kind==='batch' ? 0 : 1.3,
          y+(angle ? 18 : slope*14),z+14);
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
