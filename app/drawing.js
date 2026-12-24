import { contour, scaleAt } from './pot.js';
import { colors, stamp, stamps } from './patterns.js';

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

export function drawing(canvas, data, commit, onStart, onResize) {
  const ctx = canvas.getContext('2d');
  const cursor = document.querySelector('#cursor');
  let mask;
  const inside = (x, y) => hit.isPointInPath(mask, x / 10, y / 10);
  let active, line, rendered, frame;
  let x = 2000, y = 1830;

  function redraw(shape = data.shape) {
    mask = replay(ctx, shape, data.actions);
  }

  function flush(end = false) {
    cancelAnimationFrame(frame);
    frame = null;
    if (!line) return;
    if (line.length > 2 || !rendered) paint(ctx, mask, data.shape, active.action, line, rendered, end);
    rendered = line.length;
    if (end) line = null;
  }

  function finish(event) {
    if (!active || (event?.pointerId != null && event.pointerId !== active.id)) return;
    flush(true);
    const { action, id } = active;
    active = null;
    if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
    if (action.paths.length) commit(action);
  }

  function sample(event) {
    const { rect, action } = active;
    const px = Math.round((event.clientX - rect.left) * 4000 / rect.width);
    const py = Math.round((event.clientY - rect.top) * 4000 / rect.height);
    if (!inside(px, py)) {
      flush(true);
      return;
    }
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
    if (active || !event.isPrimary || event.button !== 0 || data.step !== 'draw') return;
    event.preventDefault();
    canvas.setPointerCapture(event.pointerId);
    active = { id: event.pointerId, rect: canvas.getBoundingClientRect(), action: newAction() };
    sample(event);
    if (line) onStart();
    if (active.action.tool in stamps) flush(true);
  });
  canvas.addEventListener('pointermove', event => {
    if (active?.id !== event.pointerId || active.action.tool in stamps) return;
    const samples = event.getCoalescedEvents?.();
    if (samples?.length) samples.forEach(sample);
    else sample(event);
  });
  canvas.addEventListener('pointerup', event => {
    if (active?.id === event.pointerId && !(active.action.tool in stamps)) sample(event);
    finish(event);
  });
  canvas.addEventListener('lostpointercapture', finish);
  canvas.addEventListener('pointercancel', finish);
  window.addEventListener('blur', finish);
  window.addEventListener('pagehide', finish);
  document.addEventListener('visibilitychange', finish);

  function position() {
    cursor.style.left = x / 40 + '%';
    cursor.style.top = y / 40 + '%';
    cursor.style.background = colors[data.color];
  }
  canvas.addEventListener('focus', position);
  canvas.addEventListener('blur', () => { x = 2000; y = 1830; });
  canvas.addEventListener('keydown', event => {
    if (active || data.step !== 'draw') return;
    const moves = { ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowDown: [0,1], ArrowUp: [0,-1] };
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      if (event.repeat) return;
      const action = newAction();
      action.paths.push([x,y]);
      onStart();
      paint(ctx, mask, data.shape, action, [x,y], 0, true);
      commit(action);
    } else if (Object.hasOwn(moves, event.key)) {
      event.preventDefault();
      const [dx,dy] = moves[event.key];
      const step = event.shiftKey ? 20 : 100;
      if (inside(x+dx*step, y+dy*step)) {
        x += dx*step;
        y += dy*step;
        position();
      }
    }
  });

  function resize(force = false) {
    const size = Math.round(canvas.getBoundingClientRect().width * Math.min(2, devicePixelRatio));
    if (!size || (!force && canvas.width === size && mask)) return;
    finish();
    canvas.width = canvas.height = size;
    ctx.setTransform(size/400, 0, 0, size/400, 0, 0);
    redraw();
    onResize();
  }
  new ResizeObserver(() => resize()).observe(canvas);
  resize();
  window.addEventListener('resize', () => {
    finish();
    resize();
  });
  return { redraw, resize, finish, use: draft => { data = draft; }, busy: () => Boolean(active) };
}
