import * as T from './vendor/three/three.module.min.js';
import { block, mesh, texture, shadows, getRenderer, release } from './scene.js';
import { point, matte, bouquet } from './studio.js';
import { batchMotion, furnaceMotion, bubbles, bubbleCount } from './batch.js';
import { roomLight, sillRoom } from './sill-room.js';
import { bottle } from './models.js';
import { finishMotion } from './vase.js';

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
    const s = (.85+sin(13*i)*.23)*.028;
    temp.position.set(cos(a)*r,height*(r<.18 ? 1-.02*r/.18 : r<.5 ? .98-.45*(r-.18)/.32 : .53*(.71-r)/.21),sin(a)*r);
    temp.rotation.set(i,a,i*.23);
    temp.scale.set(s,s*.94,s*.82);
    temp.updateMatrix();
    grains.setMatrixAt(i,temp.matrix);
    grains.setColorAt(i,new T.Color(color).multiplyScalar(.84+.36*sin(i*57)));
  }
  obj.add(grains);
  return obj;
}

// Mặt mẻ khép tới thành đứng ở bán kính 1,58. Giữ mép cao hơn tâm,
// giảm cả biên độ lẫn độ dốc của gợn khi thủy tinh được ủ.
function melt(pot) {
  const geometry = new T.RingGeometry(0,1.58,48,18).rotateX(-PI/2);
  const pos = geometry.attributes.position;
  const wall = new T.Color(0xb2330e), core = new T.Color(0xffc549);
  const tint = new T.BufferAttribute(new Float32Array(pos.count*3),3);
  const falloff = new Float32Array(pos.count);
  for (let i=0; i<pos.count; i++) {
    const r = Math.hypot(pos.getX(i),pos.getZ(i))/1.58;
    falloff[i] = 1-r**6;
    const c = core.clone().lerp(wall,r**3);
    tint.setXYZ(i,c.r,c.g,c.b);
  }
  geometry.setAttribute('color',tint);
  const surface = new T.MeshPhongMaterial({vertexColors:true,shininess:86,specular:0xdab496});
  const pool = mesh(pot,geometry,surface,0,0,0);
  const edge = new T.MeshBasicMaterial({color:0xffe9a3});
  const line = ring(pot,edge,1.56,0,.014);
  function draw(heat,clock,level) {
    pool.visible = line.visible = heat>0;
    if (!pool.visible) return;
    pool.position.y = level;
    line.position.y = level+.058;
    edge.color.setRGB(1,.16+.68*heat,.03+.31*heat);
    surface.color.setRGB(.5+.36*heat,.07+.6*heat,.03+.21*heat);
    surface.emissive.setRGB(.56*heat,.12*heat**3,.006*heat);
    const phase = clock*.003, wave = .055*heat;
    for (let i=0; i<pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i), f = falloff[i];
      const ripple = sin(6*x+phase+2*sin(3*z))*.58+cos(7*z+2*x-phase)*.42;
      pos.setY(i,.064*(1-f)**2+wave*f*ripple);
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  }
  return {pool,draw};
}

// Pháp tuyến trong hệ máy trực giao. Mép màng bắt sáng khi nhìn lướt,
// điểm phản chiếu từ phía cửa chớp, không gắn chấm trắng lên quả cầu.
function foam(pot) {
  const gas = group(pot);
  const sphere = new T.SphereGeometry(1,24,16);
  const skin = new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      varying vec3 n;
      void main() {
        n = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,
    fragmentShader:`
      varying vec3 n;
      void main() {
        vec3 v = normalize(n);
        float rim = 1.-smoothstep(.3,.68,v.z);
        vec3 h = normalize(vec3(mat3(viewMatrix)*normalize(vec3(-6.,7.,3.8)))+vec3(0.,0.,1.));
        float windowLight = smoothstep(.958,.99,dot(v,h));
        float light = max(windowLight,rim);
        vec3 color = mix(vec3(.84,.29,.038),vec3(1.,.92,.56),light);
        color = mix(color,vec3(1.),windowLight);
        color = mix(vec3(.32,.07,.012),color,smoothstep(.08,.32,v.z));
        gl_FragColor = vec4(color,.24+.76*light);
        #include <colorspace_fragment>
      }`
  });
  const place = (i,x,y,z,size) => {
    const obj = gas.children[i];
    obj.visible = size>.012;
    obj.position.set(x,y,z);
    obj.scale.setScalar(size);
  };
  for (let i=0; i<bubbleCount; i++) mesh(gas,sphere,skin,0,0,0);
  return {gas,draw(clock,amount,level) {
    gas.visible = amount>0;
    gas.position.y = level;
    if (gas.visible) bubbles(clock,amount,place);
  }};
}

function furnace(scene) {
  roomLight(scene);
  sillRoom(scene,false);
  const contact = shadows(scene);
  const dark = matte(0x48302a), iron = shine(0x483733);
  const grit = texture(128,(ctx,n) => {
    ctx.fillStyle = '#f9f6f1';
    ctx.fillRect(0,0,n,n);
    let seed = 8;
    const rand = () => (seed = seed*16807%2147483647)/2147483647;
    for (let i=0; i<2800; i++) {
      ctx.fillStyle = i%3 ? '#5329102a' : '#fffbef98';
      ctx.fillRect(rand()*n,rand()*n,1,1+rand());
    }
  });
  const bricks = [0xaf5336,0xc66943,0xb95432,0xd2784b].map(color=>new T.MeshLambertMaterial({color,map:grit}));
  mesh(scene,block(5.72,.47,4.28,.08),dark,0,.24,.06);
  mesh(scene,block(5.95,.16,4.46),matte(0xb8744d),0,.5,.06);
  contact(0,.012,.25,8.4,6.6,.75);
  contact(0,.015,2.16,8.9,.99,.69);
  const back = matte(0x47231f);
  // Nửa đĩa khép lưng vòm, không cắt qua mặt bàn.
  const arch = new T.CylinderGeometry(2.35,2.35,.35,48,1,false,PI/2,PI).rotateX(PI/2);
  mesh(scene,arch,back,0,1.67,-1.83);
  mesh(scene,block(4.7,1.11,.35),back,0,1.13,-1.83);
  const wedge = block(.478,.56,2.53,.036,2.34), brick = block(.57,.35,2.54,.034);
  for (let i=0; i<15; i++) {
    const stone = mesh(scene,wedge,bricks[i%4],0,1.67,-.46);
    stone.rotation.z = (i-7)*PI/15;
  }
  for (const side of [-1,1]) {
    for (let i=0; i<3; i++) mesh(scene,brick,bricks[(i+1)%4],side*2.34,.767+.36*i,-.46);
    mesh(scene,block(.64,.13,2.69),iron,side*2.34,1.68,-.46);
  }
  contact(.06,.59,.34,4.42,3.86,.92);
  const pot = group(scene,0,.59,.34);
  const stoneware = new T.MeshPhongMaterial({map:grit,color:0x714539,shininess:14,specular:0x251714});
  const vessel = lathe(pot,stoneware,[[0,0],[1.21,0],[1.33,.06],[1.53,.28],[1.79,.87],
    [1.83,.99],[1.81,1.06],[1.76,1.09],[1.62,1.09],[1.58,1.04],[1.58,.65],[1.31,.27],[0,.27]]);
  ring(pot,matte(0xc98451),1.785,.87,.026);
  ring(pot,iron,1.51,.26,.045);
  const surface = melt(pot), batch = furnaceBatch(pot);
  const foamLayer = foam(pot);
  // Chỉ hắt sáng trong lò. Giữ nguyên nắng cửa sổ.
  const glow = new T.PointLight(0xff771e,0,2.48,1.5);
  glow.position.set(0,2.16,.05);
  scene.add(glow);
  return {
    hits:[foamLayer.gas], occluders:[vessel,surface.pool,...scene.children.filter(obj=>obj.geometry===wedge)],
    camera:[6.93,6.06,1.98,.18,.49],
    draw(data,t,clock) {
      const {heat,powder,gas} = furnaceMotion(data,t);
      const level = .786+.12*heat;
      batch.visible = powder>0;
      batch.position.y = .94-.08*(1-powder);
      batch.scale.set(2.22*Math.sqrt(powder),1.52*powder,2.22*Math.sqrt(powder));
      surface.draw(heat,clock,level);
      foamLayer.draw(clock,gas,level);
      back.emissive.setRGB(heat*.106,heat*.009,.002);
      glow.intensity = heat*11;
    }
  };
}

const inclination = .51;
function glassware(scene, saved, air) {
  roomLight(scene);
  sillRoom(scene,false);
  const glass = bottle(air,!saved);
  const shade = group(scene);
  const contact = shadows(shade);
  if (saved) {
    scene.add(glass);
    const flowers = group(glass);
    flowers.userData.floor = glass.userData.floor;
    bouquet(flowers,0xfff4d5);
    const radius = glass.userData.floor.radius;
    contact(.34,.009,-.15,2*radius+1.56,2*radius+.74,.59);
    contact(0,.013,0,2*radius+.48,2*radius+.36,.92);
    return {
      hits:[], camera:[3.1,5.05,2.17,0,.2],
      draw(data,t) {
        // Tách ống, đặt đáy phẳng lên bàn, để nguội rồi mới cắm hoa.
        const {tilt,heat,fill,insert} = finishMotion(t);
        glass.rotation.z = inclination*tilt;
        glass.position.set(.58*tilt,(.45+radius*.58)*tilt,0);
        glass.userData.finish((1-.26*air/100)*heat,fill);
        flowers.visible = insert>0;
        flowers.position.y = .23*(1-insert);
        shade.position.x = glass.position.x;
      }
    };
  }

  const pipe = group(scene,-.63,2.96,0);
  pipe.rotation.z = inclination;
  pipe.add(glass);
  // Ống rỗng, đầu loe và vành giữ cổ lọ.
  const steel = shine(0x645751), brass = shine(0xb76732);
  lathe(pipe,steel,[[.053,.16],[.085,.16],[.085,6],[.053,6],[.053,.16]]);
  lathe(pipe,brass,[[.056,0],[.176,0],[.178,.09],[.136,.17],[.112,.48],[.08,.5],[.056,.5],[.056,0]]);
  ring(pipe,steel,.122,.45,.03);
  ring(pipe,brass,.102,.57,.016);
  ring(pipe,brass,.102,.64,.016);
  const tip = shine(0xfa8424);
  tip.emissive.set(0xc63704);
  ring(pipe,tip,.159,0,.068);
  contact(0,.012,0,2.91,1.36,.44);
  return {
    hits:[], camera:[3.47,3.84,1.88,0,.14],
    draw(data,t,clock,value) {
      glass.userData.inflate(value);
      const size = .36+.64*value/100;
      shade.scale.set(size,1,size);
      shade.position.set(.04+.59*size,0,-.12);
    }
  };
}

export function mount(stage, kind, air, lost) {
  const renderer = getRenderer('glassCanvas'), canvas = renderer.domElement;
  const scene = new T.Scene(), camera = new T.OrthographicCamera(-3,3,3,-3,.1,60);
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
        const overhead = turned && kind==='furnace';
        const span = Math.max(height,width*h/w)*(angle || overhead ? .56 : .5);
        camera.top = span;
        camera.bottom = -span;
        camera.right = span*w/h;
        camera.left = -camera.right;
        camera.position.set(angle || overhead ? -5 : turned ? -7 : kind==='batch' ? 0 : 1.3,
          y+(angle ? 18 : overhead ? 9.6 : slope*14),z+14);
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
      if (view.occluders) targets.push(...view.occluders);
      for (const hit of ray.intersectObjects(targets)) {
        if (view.occluders?.includes(hit.object)) return -1;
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
