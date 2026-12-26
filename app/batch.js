const ingredients = [
  ['Cát trắng','SiO₂','#ffdc94','#d8984d'],
  ['Soda','Na₂CO₃','#fffef6','#b9baca'],
  ['Đá vôi','CaCO₃','#ead8b9','#987660']
];

function pile(i, fine) {
  const [,,light,dark] = ingredients[i];
  const grit = Array.from({length:28},(_,j) => {
    const x = (j*19)%63-31, y = Math.abs(x)*.65-23+(j*13)%26;
    return `<circle cx="${x}" cy="${y}" r="${fine ? 1 : 1+i*.8}" fill="${j%2?dark:'white'}" opacity=".65"/>`;
  }).join('');
  if (i===2 && !fine) {
    return [-29,-7,23,6,-18,30].map((x,j) => `
      <g transform="translate(${x} ${j<3 ? 1 : -13 + .5*Math.abs(x)}) rotate(${37*j})">
        <path d="M-14 6L-10-10 3-16 15-4 10 12-4 15Z" fill="${light}" stroke="#886655" stroke-width="2"/>
        <path d="M-13 6L0-2 14-4 9 11-4 14Z" fill="${dark}"/><path d="M-10-10L3-15 0-3Z" fill="#fff3da"/>
      </g>`).join('');
  }
  const lumps = i===1 && !fine ? [-25,-10,2,13,24].map((x,j)=>
    `<circle cx="${x}" cy="${Math.abs(x)*.6-16}" r="${8+j%3}" fill="#fffdf8" stroke="#ccc8bc"/>`).join('') : '';
  return `<path d="M-45 8Q-35-2-13-20Q-3-32 11-24L44 8Q0 28-45 8Z" fill="${light}" stroke="${dark}" stroke-width="2"/>${lumps}${grit}`;
}

export function bins() {
  return ingredients.map(([name,formula],i) => `
    <button data-item="${i}"><span>${name}<br>${formula}</span></button>`).join('');
}

const clamp = n => Math.max(0,Math.min(1,n));
const ease = t => { const x=clamp(t); return x*x*(3-2*x); };

// Kéo chỉ nhấc cối. Khi thả đủ xa, tiếp tục từ đúng độ nghiêng đó.
export const previewPour = tilt => tilt*.26;
export function batchMotion(step,t,drag) {
  const pour = step==='mix' ? t : previewPour(drag);
  return {
    pour,
    lift:ease(pour/.29)*(1-ease((pour-.77)/.23)),
    tilt:ease((pour-.13)/.22)*(1-ease((pour-.78)/.16)),
    level:clamp((pour-.49)/.29),
    remaining:1-clamp((pour-.30)/.29),
    grind:i=>step==='select' ? 0 : step==='mix' ? 1 : clamp((t-.07*i)/.85)
  };
}

export function mountBatch(svg,step,items) {
  const pick = step==='select';
  svg.innerHTML = `
  <defs>
    <linearGradient id="marble">
      <stop stop-color="#aa7850"/><stop offset=".23" stop-color="#fff0ce"/>
      <stop offset=".65" stop-color="#eed4a8"/><stop offset="1" stop-color="#a57052"/>
    </linearGradient>
    <linearGradient id="basin" x2="0" y2="1"><stop stop-color="#64403b"/><stop offset="1" stop-color="#ce955f"/></linearGradient>
    <g id="cup">
      <ellipse cy="53" rx="55" ry="8" fill="#522331" opacity=".32"/>
      <path d="M-32 37V52Q0 63 32 52V37" fill="url(#marble)" stroke="#78492e" stroke-width="2"/>
      <path d="M-57 0C-54 66 54 66 57 0" fill="url(#marble)" stroke="#78492e" stroke-width="2"/>
      <ellipse rx="57" ry="22" fill="url(#basin)" stroke="#235653" stroke-width="4"/>
      <path d="M-52 17Q0 52 52 17" fill="none" stroke="#235653" stroke-width="3"/>
    </g>
  </defs>
  ${ingredients.map(([,,light],i) => `
    <g ${pick ? `data-tray="${i}"` : ''}>
      <g class="mortar">
        <use href="#cup"/>
        <g class="pestle">
          <path d="M-10 3L-6-53Q-12-72 0-72T6-53L10 3Q0 15-10 3" fill="#b66a38" stroke="#603932" stroke-width="2"/>
          <path d="M-7-56H7" stroke="#603932" stroke-width="4"/>
        </g>
        <g class="raw">${pile(i,false)}</g>
        <g class="powder">${pile(i,true)}</g>
      </g>
      ${pick ? `<g transform="translate(${70+130*i} 293)">
        <path d="M-57 0Q-54 40 0 40T57 0" fill="#bd663f" stroke="#804529" stroke-width="3"/>
        <ellipse rx="57" ry="23" fill="#854127" stroke="#ec9e5c" stroke-width="5"/>
        ${items.includes(i) ? '' : pile(i,false)}
      </g>` : ''}
      <path class="stream" fill="none" stroke="${light}" stroke-width="8" stroke-dasharray="2 1"/>
    </g>`).join('')}
    <g transform="translate(200 300) scale(1.8)" ${pick ? 'display="none"' : ''}>
      <use href="#cup"/>
      <g class="mixture">${pile(0,true)}</g>
    </g>`;
  const mixture = svg.querySelector('.mixture');
  const tools = Array.from(svg.querySelectorAll('.mortar'),node=>({
    node, pestle:node.querySelector('.pestle'), raw:node.querySelector('.raw'),
    powder:node.querySelector('.powder'), stream:node.parentNode.querySelector('.stream')
  }));
  for (const {stream} of tools) svg.append(stream);
  return (t,drag) => {
    const {pour,lift,tilt,level,remaining,grind} = batchMotion(step,t,drag);
    mixture.setAttribute('transform',`scale(${Math.sqrt(level)} ${level*.7})`);
    tools.forEach(({node,pestle,raw,powder,stream},i)=>{
      const f = grind(i), side = 1-i, x = 200-130*side, y = 164-lift*(side ? 20 : 65);
      node.setAttribute('transform',`translate(${x} ${y}) rotate(${tilt*side*52})`);
      pestle.style.display = f<1 ? '' : 'none';
      pestle.setAttribute('transform',`translate(0 ${-25*Math.abs(Math.sin(f*3*Math.PI))}) rotate(${-side*18})`);
      raw.style.display = items.includes(i) && f<.64 ? '' : 'none';
      powder.setAttribute('transform',`scale(${f<.64 ? 0 : remaining})`);
      stream.style.display = pour>.37 && pour<.78 ? '' : 'none';
      const point = u => `${x+side*(35+48*u)} ${y+(side ? 45 : 22)+(300-y-(side ? 45 : 22))*u*u}`;
      stream.setAttribute('d',`M${point(clamp((pour-.66)/.12))}L${point(clamp((pour-.37)/.12))}`);
    });
  };
}

// Cả hai đường vẽ dùng cùng nhịp mô phỏng. Không quy đổi màu thành nhiệt độ.
export function furnaceMotion({step,thermal},t) {
  const progress = thermal ? ease(t) : 0;
  const heat = step==='heat' ? progress : step==='cool' ? 1-.78*progress : step==='soft' ? .22 : 1;
  return {
    heat,
    powder:step==='heat' ? 1-ease(heat/.85) : 0,
    gas:step==='gas' ? 1 : step==='heat' ? ease((heat-.53)/.37) : 0
  };
}

// Bọt bắt đầu dưới mặt mẻ, lớn dần khi nổi lên rồi vỡ. Đặt lệch pha
// để vẫn thấy cả bọt vừa nhú và bọt đã nổi khi tắt chuyển động.
export const bubbleCount = 14;
export function bubbles(clock,amount,place) {
  for (let i=0; i<bubbleCount; i++) {
    const a = i*2.4, r = .32+.94*Math.sqrt(i/bubbleCount);
    const u = (.49+i*.37+clock/(2180+137*(i%4)))%1;
    const size = (.104+.037*(i%4))*ease(u/.33)*ease((1-u)/.16)*amount;
    place(i,r*Math.cos(a),-.38+1.64*u,r*Math.sin(a),size);
  }
}

export function mountFurnace(svg) {
  svg.innerHTML = `
  <defs>
    <linearGradient id="potWall">
      <stop stop-color="#492924"/><stop offset=".32" stop-color="#995437"/>
      <stop offset=".78" stop-color="#64372e"/><stop offset="1" stop-color="#361f20"/>
    </linearGradient>
    <radialGradient id="melt">
      <stop stop-color="#fff6a6"/><stop offset=".72" stop-color="#ffb22e"/><stop offset="1" stop-color="#e75214"/>
    </radialGradient>
    <radialGradient id="film" cx=".4" cy=".37" r=".6">
      <stop stop-color="#ffffda" stop-opacity=".2"/><stop offset=".77" stop-color="#ffb544" stop-opacity=".65"/>
      <stop offset=".9" stop-color="#ffdc79"/><stop offset="1" stop-color="#fffce2"/>
    </radialGradient>
  </defs>
  <g transform="translate(21 32)">
    <image href="./kiln.svg" width="400" height="400"/>
    <ellipse class="fire" cx="179" cy="204" rx="116" ry="96" fill="url(#melt)"/>
    <path d="M39 226Q49 307 87 318Q179 350 271 318Q309 307 319 226" fill="url(#potWall)"/>
    <path d="M52 277Q179 342 306 277" stroke="#c48554" stroke-width="5" fill="none"/>
    <ellipse cx="179" cy="226" rx="140" ry="51" fill="#522820" stroke="#ad6a43" stroke-width="9"/>
    <ellipse cx="179" cy="230" rx="128" ry="40" fill="#b35126"/>
    <g class="pool">
      <ellipse cx="179" cy="230" rx="128" ry="40" fill="url(#melt)"/>
      <path d="M72 216Q155 181 265 206M127 257Q235 271 293 237" stroke="#fffaaf" stroke-width="4" fill="none"/>
    </g>
    <g class="batch">
      <ellipse cx="179" cy="230" rx="128" ry="40" fill="#e8c28e"/>
      <path d="M55 231Q176 121 303 231Q179 282 55 231" fill="#ffe4b7"/>
      ${Array.from({length:75},(_,i)=>`<circle cx="${179+99*Math.cos(i*2.4)*Math.sqrt(i/75)}" cy="${204+i*.39+17*Math.sin(i*2.4)}" r="1.9" fill="${i%2?'#ca9c6b':'#fff5d9'}"/>`).join('')}
    </g>
    ${Array.from({length:bubbleCount},()=>`<g class="gas">
      <circle r="1" fill="url(#film)" stroke="#9e4219" stroke-width=".09"/>
      <ellipse cx="-.32" cy="-.48" rx=".24" ry=".15" fill="white"/></g>`).join('')}
  </g>`;
  const powder = svg.querySelector('.batch'), fire = svg.querySelector('.fire');
  const pool = svg.querySelector('.pool'), film = svg.querySelectorAll('.gas');
  const place = (i,x,y,z,size) => {
    film[i].style.display = y<0 || size<.02 ? 'none' : '';
    film[i].setAttribute('transform',`translate(${179+79*x} ${230+23*z-83*y}) scale(${80*size})`);
  };
  return (data,t,clock) => {
    const {heat,powder:level,gas} = furnaceMotion(data,t);
    powder.setAttribute('transform',`translate(179 230) scale(${level}) translate(-179 -230)`);
    fire.style.opacity = heat*.48;
    pool.style.opacity = heat;
    bubbles(clock,gas,place);
  };
}
