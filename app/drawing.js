import { contour, scaleAt } from './pot.js';
import { colors, sprig, stamp, stamps } from './patterns.js';

const hit = document.createElement('canvas').getContext('2d');

const sizes = { fine: 5, broad: 15, erase: 27 };

// paths chứa các cặp x,y theo đơn vị 0,1 của viewBox (0..4000).
// Chỉ nối đến trung điểm kế tiếp để đường cong không phải sửa phần đã vẽ.
function paint(ctx, mask, shape, action, line, start, end) {
  // Không sửa tọa độ đã lưu khi đổi dáng. Chiếu cả nét, dấu và tẩy
  // từ dáng lúc vẽ sang đúng tỉ lệ ngang của từng lát thân chậu.
  if ((action.shape ?? 'tapered') !== shape) {
    line = line.map((v, i) => {
      if (i % 2) return v;
      const y = line[i+1]/10;
      return 2000 + (v-2000)*scaleAt(shape, y)/scaleAt(action.shape, y);
    });
  }
  const { tool, color } = action;
  ctx.save();
  ctx.clip(mask);
  ctx.fillStyle = ctx.strokeStyle = colors[color];
  if (tool in stamps) {
    ctx.translate(line[0]/10, line[1]/10);
    stamp(ctx, tool, colors[color]);
  } else {
    if (tool === 'erase') ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = sizes[tool];
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath();
    const mid = i => (line[i] + line[i-2]) / 20;
    if (line.length === 2) {
      // Một lần chạm không di chuyển vẫn phải tạo chấm trên mọi trình duyệt.
      ctx.arc(line[0]/10, line[1]/10, ctx.lineWidth/2, 0, Math.PI*2);
      ctx.fill();
      ctx.restore();
      return;
    }
    if (start <= 2) {
      start = 2;
      ctx.moveTo(line[0]/10, line[1]/10);
    } else {
      ctx.moveTo(mid(start-2), mid(start-1));
    }
    for (let i = start; i < line.length; i += 2) {
      ctx.quadraticCurveTo(line[i-2]/10, line[i-1]/10, mid(i), mid(i+1));
    }
    if (end) ctx.lineTo(line.at(-2)/10, line.at(-1)/10);
    ctx.stroke();
  }
  ctx.restore();
}

export function replay(ctx, shape, actions) {
  const mask = new Path2D(contour(shape));
  ctx.clearRect(0, 0, 400, 400);
  for (const action of actions) {
    for (const segment of action.paths) paint(ctx, mask, shape, action, segment, 0, true);
  }
  return mask;
}

// Chỉ khi chưa có sản phẩm trên bậu mới dùng cành lam trưng bày.
// Nháp không có nét hoặc đã tẩy hết vẫn là bài thật.
export function replayProduct(ctx, pot) {
  if (pot) return replay(ctx,pot.shape,pot.actions);
  const mask = replay(ctx,'tapered',[]);
  ctx.save();
  ctx.clip(mask);
  sprig(ctx);
  ctx.restore();
}

export function drawing(canvas, data, commit, onStart, surface) {
  // Cùng độ phân giải với lớp màu trong lò, độc lập kích thước CSS.
  canvas.width = canvas.height = 800;
  const ctx = canvas.getContext('2d');
  ctx.scale(2,2);
  const cursor = document.querySelector('#cursor');
  let mask;
  const inside = (x, y) => hit.isPointInPath(mask, x / 10, y / 10);
  let active, line, rendered, frame;
  let x = 2000, y = 1830;

  function redraw(shape = data.shape) {
    mask = replay(ctx, shape, data.actions);
    surface.ink();
  }

  // Bao cả trung điểm nối đoạn trước và độ rộng cọ. Đường Bézier
  // luôn nằm trong khung bao các điểm điều khiển.
  function bounds() {
    const radius = sizes[active.action.tool]/2;
    let left=400, right=0, top=400, bottom=0;
    for (let i=Math.max(0,rendered-4);i<line.length;i+=2) {
      const px=line[i]/10, py=line[i+1]/10;
      left=Math.min(left,px-radius);
      right=Math.max(right,px+radius);
      top=Math.min(top,py-radius);
      bottom=Math.max(bottom,py+radius);
    }
    return {left,right,top,bottom};
  }

  function flush(end = false) {
    cancelAnimationFrame(frame);
    frame = null;
    if (!line) return;
    const changed = line.length > 2 || !rendered;
    const patch = !end && bounds();
    if (changed) {
      paint(ctx, mask, data.shape, active.action, line, rendered, end);
    }
    rendered = line.length;
    if (end) line = null;
    if (changed) surface.ink(patch);
  }

  function finish(event) {
    if (!active || (event?.pointerId != null && event.pointerId !== active.id)) return;
    flush(true);
    const { action, id } = active;
    active = null;
    if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    if (action.paths.length) commit(action);
  }

  function pick(x,y) {
    const point = surface.pick(x,y);
    if (!point) return null;
    const px = Math.round(point[0]*10), py = Math.round(point[1]*10);
    return inside(px,py) ? [px,py] : null;
  }

  function sample(event) {
    const { rect, action } = active;
    const point = pick((event.clientX-rect.left)*400/rect.width, (event.clientY-rect.top)*400/rect.height);
    if (!point) {
      flush(true);
      return;
    }
    const [px,py] = point;
    if (line) {
      const dx = px - line.at(-2), dy = py - line.at(-1);
      const distance = Math.hypot(dx, dy);
      if (distance < 8) return;
      // Hai mẫu xa nhau có thể vượt qua phần lõm ở miệng chậu.
      for (let d = 20; d < distance; d += 20) {
        if (!inside(px - dx*d/distance, py - dy*d/distance)) {
          flush(true);
          break;
        }
      }
    }
    if (!line) {
      line = [];
      action.paths.push(line);
      rendered = 0;
    }
    line.push(px, py);
    frame ??= requestAnimationFrame(() => flush());
  }

  function newAction() {
    const action = { tool: data.tool, color: data.color, paths: [] };
    if (data.shape === 'round') action.shape = data.shape;
    return action;
  }

  canvas.addEventListener('pointerdown', event => {
    if (active || !event.isPrimary || event.button !== 0 || data.step !== 'draw' || canvas.tabIndex<0) return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    active = { id: event.pointerId, dpr: devicePixelRatio, rect: canvas.getBoundingClientRect(), action: newAction() };
    sample(event);
    if (line) onStart();
    if (active.action.tool in stamps) flush(true);
  });
  canvas.addEventListener('pointermove', event => {
    if (active?.id !== event.pointerId || active.action.tool in stamps) return;
    // Có trình duyệt đổi mật độ trước khi báo resize hoặc media change.
    if (active.dpr!==devicePixelRatio) return finish(event);
    const samples = event.getCoalescedEvents?.();
    if (samples?.length) samples.forEach(sample);
    else sample(event);
  });
  canvas.addEventListener('pointerup', event => {
    if (active?.id === event.pointerId && active.dpr===devicePixelRatio &&
        !(active.action.tool in stamps)) sample(event);
    finish(event);
  });
  canvas.addEventListener('lostpointercapture', finish);
  canvas.addEventListener('pointercancel', finish);
  window.addEventListener('blur', finish);
  window.addEventListener('pagehide', finish);
  document.addEventListener('visibilitychange', finish);

  function position() {
    if (document.activeElement!==canvas) return;
    const [sx,sy] = surface.project(x/10,y/10) ?? [x/10,y/10];
    cursor.style.left = sx/4 + '%';
    cursor.style.top = sy/4 + '%';
    cursor.style.background = colors[data.color];
  }
  canvas.addEventListener('focus', position);
  canvas.addEventListener('blur', () => { x = 2000; y = 1830; });
  canvas.addEventListener('keydown', event => {
    if (active || canvas.tabIndex<0) return;
    const moves = { ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowDown: [0,1], ArrowUp: [0,-1] };
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (event.repeat) return;
      if (data.step!=='draw') return surface.inspect([x,y]);
      const action = newAction();
      action.paths.push([x,y]);
      onStart();
      paint(ctx, mask, data.shape, action, [x,y], 0, true);
      surface.ink();
      commit(action);
    } else if (Object.hasOwn(moves, event.key)) {
      event.preventDefault();
      const [dx,dy] = moves[event.key];
      const step = event.shiftKey ? 20 : 100;
      const nx = x+dx*step, ny = y+dy*step;
      const screen = surface.project(nx/10,ny/10);
      const hit = screen && pick(...screen);
      if (hit && Math.hypot(hit[0]-nx,hit[1]-ny)<2) {
        x += dx*step;
        y += dy*step;
        position();
      }
    }
  });

  window.addEventListener('resize', finish);
  return { redraw, finish, position, pick, use: draft => { data = draft; }, busy: () => Boolean(active) };
}
