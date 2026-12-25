import * as T from './vendor/three/three.module.min.js';
import { block, mesh, texture } from './scene.js';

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
    uniforms:{tint:{value:new T.Color(0x258974)}},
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
        color += vec3(.54,.82,.68) * (rim+.24*heel) + vec3(1.,.99,.87)*light;
        gl_FragColor = vec4(color, min(1.,.38 + 1.23*edge + .27*thick + light));
        #include <colorspace_fragment>
      }`
  });
}

function onPipe(air) {
  const group = new T.Group();
  function skin(value) {
    const wall = profile(value,true);
    const neck = wall.at(-1).x;
    wall.push(point(neck+.04,2.57),point(neck-.025,2.57));
    return new T.LatheGeometry(wall,48);
  }
  // Nội suy cả vị trí và pháp tuyến trên GPU. Giữ tâm cổ ở đầu ống.
  const shell = skin(0), wide = skin(100);
  for (const name of ['position','normal']) shell.morphAttributes[name] = [wide.attributes[name]];
  const body = mesh(group,shell,glassMaterial(),0,0,0);
  body.renderOrder = 2;
  group.userData.inflate = value => {
    body.morphTargetInfluences[0] = value/100;
    group.scale.y = .51+.49*Math.sqrt(value/100);
    group.position.y = -2.565*group.scale.y;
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
    mesh(group,new T.LatheGeometry(points,80),material,0,0,0).renderOrder = order;
  };
  layer([...inner].reverse(),new T.MeshPhongMaterial({
    color:0x207864,transparent:true,opacity:.28,depthWrite:false,shininess:75
  }),1);

  // Cùng số lát và cùng biên dạng với lòng lọ, kể cả khi đổi mức hơi.
  const radius = radiusAt(inner,level)-.015;
  const water = inner.filter(p => p.y<level).map(p => point(Math.max(0,p.x-.006),p.y+.004));
  water.push(point(radius,level),point(radius-.03,level-.012),point(0,level-.012));
  layer(water,new T.MeshPhongMaterial({
    color:0x4fa893,transparent:true,opacity:.42,depthWrite:false,shininess:60
  }),2);
  mesh(group,new T.TorusGeometry(radius,.011,6,80).rotateX(Math.PI/2),
    new T.MeshBasicMaterial({color:0xf4ffe1,transparent:true,opacity:.9,depthWrite:false}),
    0,level,0).renderOrder = 3;
  layer(outer,glassMaterial(),4);
  return group;
}

export function slab(pattern) {
  // Dữ liệu khuôn 2D hiện chỉ có vân sỏi số 1.
  if (pattern !== 1) throw new Error('Không có mẫu bệ này.');
  const chips = texture(512,(ctx,n) => {
    let seed = pattern;
    const random = () => (seed = seed*16807%2147483647)/2147483647;
    ctx.fillStyle = '#d3bdae';
    ctx.fillRect(0,0,n,n);
    for (let i=0; i<5200; i++) {
      const x = n*random(), y = n*random(), r = (i<450 ? 8 : 2)*random();
      ctx.fillStyle = ['#806b60','#fff2d9','#ae826a','#9c897b','#f3ddc8'][i%5];
      ctx.beginPath();
      for (let k=0; k<5; k++) {
        const a = k*1.257+i, size = r*(.5+random());
        ctx.lineTo(x+size*Math.cos(a),y+size*Math.sin(a));
      }
      ctx.fill();
    }
  });
  chips.wrapS = chips.wrapT = T.RepeatWrapping;
  const geo = block(5.9,.72,2.95,.09);
  const {position:p,normal,uv} = geo.attributes;
  for (let i=0; i<p.count; i++) {
    const u = Math.abs(normal.getX(i))>.8 ? p.getZ(i) : p.getX(i);
    const v = Math.abs(normal.getY(i))>.8 ? p.getZ(i) : p.getY(i);
    uv.setXY(i,u*.32,v*.32);
  }
  geo.translate(0,.36,0);
  return new T.Mesh(geo,new T.MeshLambertMaterial({map:chips}));
}
