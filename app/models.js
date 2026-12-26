import * as T from './vendor/three/three.module.min.js';
import { mesh, texture, contactShadow } from './scene.js';

const point = (r,y) => new T.Vector2(r,y);

// Cùng hai đoạn Bézier của vase.js, quy về chân y = 0.
function profile(air, blowing) {
  const r = 44+103*air/100, n = 19+7*air/100, h = 340, y = h*.61;
  const path = new T.Path();
  path.moveTo(n,0);
  path.bezierCurveTo(n-5,y*.52,r*.87,y*.16,r,y*.86);
  path.bezierCurveTo(r*1.09,y*1.25,r*.84,h,blowing ? 0 : r*.42,h);
  return path.getPoints(blowing ? 16 : 24).reverse().map(p => point(p.x*.0075,(h-p.y)*.0075));
}

// Khung cửa đứng yên trong phòng. Xưởng dùng camera trực giao, bậu và ảnh dùng phối cảnh.
function glassMaterial() {
  return new T.ShaderMaterial({
    transparent:true, depthWrite:false,
    uniforms:{tint:{value:new T.Color(0x258974)}, heat:{value:0}},
    vertexShader:`
      #include <morphtarget_pars_vertex>
      varying vec3 surface, eye;
      varying float height;
      void main() {
        #include <beginnormal_vertex>
        #include <morphnormal_vertex>
        #include <begin_vertex>
        #include <morphtarget_vertex>
        vec4 p = modelViewMatrix * vec4(transformed,1.);
        surface = normalMatrix * objectNormal;
        eye = isOrthographic ? vec3(0.,0.,1.) : -p.xyz;
        height = transformed.y;
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader:`
      uniform vec3 tint;
      uniform float heat;
      varying vec3 surface, eye;
      varying float height;

      // Làm mềm biên theo kích thước điểm ảnh khi lọ ở xa.
      float band(float x, float width) {
        float blur = .008 + .5*fwidth(x);
        return 1. - smoothstep(width-blur, width+blur, abs(x));
      }
      void main() {
        vec3 N = normalize(surface), V = normalize(eye);
        vec3 R = (vec4(reflect(-V,N),0.) * viewMatrix).xyz;
        float edge = pow(1. - clamp(dot(N,V),0.,1.), 1.6);
        // Trục ngang của cửa trái và nguồn sáng bù bên phải trong phòng.
        vec2 dir = R.xz / max(length(R.xz),.001);
        float u = dot(dir,vec2(.54,.842));
        float pane = band(u,.14) * (1.-band(u+.02,.019)) * step(0.,dir.y);
        pane *= band(R.y-.28,.55) * (1.-band(R.y-.21,.024));
        float fill = band(dir.y-.09,.056) * step(0.,dir.x) * band(R.y-.28,.59);
        float sun = pow(max(0.,dot(R,normalize(vec3(-.76,.57,-.32)))),24.);
        float bounce = pow(max(0.,dot(R,normalize(vec3(.73,-.68,-.25)))),18.);
        float light = .91*pane + .72*fill + .55*sun + .33*bounce;

        float thick = 1.-smoothstep(.12,.29,height) + .78*smoothstep(2.48,2.58,height);
        vec3 color = tint * (.86 + .6*max(N.y,0.) - .36*thick) * (1.-.81*edge);
        float rim = pow(edge,3.8) * (.68 + .32*R.y);
        float heel = 0.;
        #ifndef USE_MORPHTARGETS
          heel = band(height-.13,.046) * (.44+.56*R.x);
        #endif
        // Ánh nóng tập trung ở nút thủy tinh sát ống và mép dày của bầu.
        // Phản xạ của cửa vẫn nằm trên lớp màu này khi thân nở và nguội.
        float glow = heat * (smoothstep(1.77,2.57,height) + .22*edge*edge + .18*thick);
        color = mix(color,vec3(1.,.19,.019),min(glow,1.)) + vec3(.52,.29,.04)*glow*glow;
        color += vec3(.54,.82,.68) * (rim+.24*heel) + vec3(1.,.99,.87)*light;
        gl_FragColor = vec4(color, min(1.,.38 + 1.23*edge + .27*thick + light + .48*glow + .17*heat));
        #include <colorspace_fragment>
      }`
  });
}

function onPipe(air) {
  const group = new T.Group();
  function skin(value) {
    const wall = profile(value,true);
    // Miệng ôm cùng một đầu ống cả khi bầu còn nhỏ và khi đầy hơi.
    wall.push(point(.194,2.565),point(.159,2.57));
    const segments = 64, geometry = new T.LatheGeometry(wall,segments);
    // Giữ độ dài pháp tuyến tỉ lệ với đoạn sinh. Khi nội suy hai dáng,
    // pháp tuyến vẫn vuông góc với tiếp tuyến của chính dáng trung gian.
    const normals = geometry.attributes.normal;
    for (let i=0; i<normals.count; i++) {
      const j = i%wall.length, theta = Math.floor(i/wall.length)*2*Math.PI/segments;
      const a = wall[Math.max(0,j-1)], b = wall[Math.min(wall.length-1,j+1)];
      normals.setXYZ(i,(b.y-a.y)*Math.sin(theta),a.x-b.x,(b.y-a.y)*Math.cos(theta));
    }
    return geometry;
  }
  // Nội suy cả vị trí và pháp tuyến trên GPU. Giữ tâm cổ ở đầu ống.
  const shell = skin(0), wide = skin(100);
  for (const name of ['position','normal']) shell.morphAttributes[name] = [wide.attributes[name]];
  const body = mesh(group,shell,glassMaterial(),0,0,0);
  body.renderOrder = 2;
  group.userData.inflate = value => {
    body.morphTargetInfluences[0] = value/100;
    body.material.uniforms.heat.value = 1-.26*value/100;
    group.scale.y = .51+.49*Math.sqrt(value/100);
    group.position.y = -2.57*group.scale.y;
  };
  group.userData.inflate(air);
  return group;
}

// Giao của mặt phẳng ngang với đúng đoạn thẳng của lưới xoay.
function radiusAt(points,y) {
  const i = points.findIndex(p => p.y>=y);
  const a = points[i-1], b = points[i];
  return T.MathUtils.lerp(a.x,b.x,(y-a.y)/(b.y-a.y));
}

export function bottle(air, blowing=false) {
  if (blowing) return onPipe(air);
  const group = new T.Group();
  const wall = profile(air,false), neck = wall.at(-1).x;
  const floor = .14, level = 1.305, thickness = .038;
  const foot = radiusAt(wall,floor)-.085;
  group.userData.floor = {radius:foot,y:floor};

  // Tách hai mặt để vẽ từ trong ra ngoài, không ghi độ sâu đè cành hoa.
  const inner = [point(0,floor),point(foot,floor),point(radiusAt(wall,.17)-.054,.17),
    ...wall.filter(p => p.y>.17).map(p => point(p.x-thickness,p.y))];
  const outer = [point(0,0),...wall,point(neck+.028,2.565),point(neck+.039,2.59),
    point(neck+.032,2.616),point(neck+.01,2.63),point(neck-.019,2.63),
    point(neck-thickness,2.612),inner.at(-1)];
  const layer = (points,material,order) => {
    const skin = mesh(group,new T.LatheGeometry(points,80),material,0,0,0);
    skin.renderOrder = order;
    return skin;
  };
  layer([...inner].reverse(),new T.MeshPhongMaterial({
    color:0x207864,transparent:true,opacity:.28,depthWrite:false,shininess:75
  }),1);

  // Cùng số lát và cùng biên dạng với lòng lọ, kể cả khi đổi mức hơi.
  const radius = radiusAt(inner,level)-.015;
  const water = inner.filter(p => p.y<level).map(p => point(Math.max(0,p.x-.006),p.y+.004));
  water.push(point(radius,level),point(radius-.03,level-.012),point(0,level-.012));
  const liquid = layer(water,new T.MeshPhongMaterial({
    color:0x4fa893,transparent:true,opacity:.42,depthWrite:false,shininess:60
  }),2);
  const line = mesh(group,new T.TorusGeometry(radius,.011,6,80).rotateX(Math.PI/2),
    new T.MeshBasicMaterial({color:0xf4ffe1,transparent:true,opacity:.9,depthWrite:false}),
    0,level,0);
  line.renderOrder = 3;
  const shell = layer(outer,glassMaterial(),4);
  group.userData.finish = (heat,fill) => {
    shell.material.uniforms.heat.value = heat;
    liquid.material.opacity = .42*fill;
    line.material.opacity = .9*fill;
  };
  return group;
}

// Một kích thước cho lòng khuôn, mặt kê và bóng chân ở bậu.
export const slabSize = Object.freeze({
  width:5.9, depth:2.95, height:.72, bevel:.047, foot:.089, inset:.135
});

export function slabShadow(parent,y,dx,dz) {
  const {width,depth,inset} = slabSize;
  return contactShadow(parent,y,8,5,ctx => {
    ctx.filter = 'blur(6px)';
    ctx.globalAlpha = .58;
    ctx.fillRect(-width/2+.5*dx,-depth/2+.5*dz,width,depth);
    ctx.filter = 'blur(3px)';
    ctx.globalAlpha = .86;
    ctx.fillRect(-width/2+inset,-depth/2+inset,width-2*inset,depth-2*inset);
  });
}

function slabGeometry() {
  const {width,depth,height,bevel,foot,inset} = slabSize;
  const positions = [], colors = [], uv = [], indices = [];
  // Mỗi vòng đi quanh bệ theo cùng thứ tự, bắt đầu ở cạnh trước.
  function ring(y,margin) {
    const x = width/2-margin, z = depth/2-margin, cut = .062;
    return [[-x+cut,z],[x-cut,z],[x,z-cut],[x,-z+cut],
      [x-cut,-z],[-x+cut,-z],[-x,-z+cut],[-x,z-cut]].map(([a,b])=>new T.Vector3(a,y,b));
  }
  const rings = [ring(height,bevel),ring(height-bevel,0),
    ring(foot+bevel,0),ring(foot,bevel),ring(foot,inset),ring(0,inset)];
  function vertex(p,u,v,tone) {
    positions.push(p.x,p.y,p.z);
    colors.push(tone,tone,tone);
    uv.push(u/3.35,v/3.35);
  }
  function cap(points) {
    const start = positions.length/3;
    for (const p of points) vertex(p,p.x,p.z,1);
    for (let j=1; j<points.length-1; j++) indices.push(start,start+j,start+j+1);
  }
  cap(rings[0]);
  cap([...rings.at(-1)].reverse());

  // Trải từng dải từ mặt trên qua mép vát xuống chân. Khoảng cách vuông góc
  // với cạnh tính cả độ dốc, kể cả trên bốn góc cắt chéo.
  const tones = [1,.95,.76,.37,.29];
  for (let i=0; i<rings[0].length; i++) {
    const j = (i+1)%rings[0].length;
    const edge = rings[0][j].clone().sub(rings[0][i]).normalize();
    const outward = new T.Vector3(-edge.z,0,edge.x);
    let distance = rings[0][i].dot(outward);
    for (let k=1; k<rings.length; k++) {
      const upper = rings[k-1], lower = rings[k];
      const delta = lower[i].clone().sub(upper[i]);
      const next = distance + Math.hypot(delta.y,delta.dot(outward));
      const start = positions.length/3;
      for (const [line,d] of [[upper,distance],[lower,next]]) {
        for (const p of [line[i],line[j]]) {
          const q = p.clone().addScaledVector(outward,d-p.dot(outward));
          vertex(p,q.x,q.z,tones[k-1]);
        }
      }
      indices.push(start,start+2,start+1,start+1,start+2,start+3);
      distance = next;
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function slab(pattern) {
  if (pattern !== 1) throw new Error('Không có mẫu bệ này.');
  const chips = texture(512,(ctx,n) => {
    let seed = pattern;
    const random = () => (seed = seed*16807%2147483647)/2147483647;
    ctx.fillStyle = '#c7b7a2';
    ctx.fillRect(0,0,n,n);
    const stone = ['#69534a','#fff0d6','#986850','#877366','#ead9c1','#f8e5c5'];
    for (let i=0; i<1850; i++) {
      const x = n*random(), y = n*random(), r = 1.1+3.3*random();
      ctx.fillStyle = stone[i%stone.length];
      ctx.beginPath();
      for (let k=0; k<5; k++) {
        const a = k*1.257+i, size = r*(.5+.7*random());
        ctx.lineTo(x+size*Math.cos(a),y+size*Math.sin(a));
      }
      ctx.fill();
    }
    for (let i=0; i<12500; i++) {
      ctx.fillStyle = i%2 ? '#563f3166' : '#fff6e575';
      const size = .5+random();
      ctx.fillRect(n*random(),n*random(),size,size);
    }
  });
  chips.wrapS = chips.wrapT = T.RepeatWrapping;
  chips.anisotropy = 4;
  return new T.Mesh(slabGeometry(),new T.MeshLambertMaterial({map:chips,vertexColors:true}));
}
