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

export function furnace(hot, bubbles) {
  return `
  <g transform="translate(0 39)">
    <image href="./kiln.svg" width="400" height="400"/>
    <path d="M56 221Q65 333 200 320T344 221" fill="#6d3232" stroke="#462334" stroke-width="5"/>
    <ellipse cx="200" cy="221" rx="145" ry="42" fill="${hot?'#ff8a13':'#ffa640'}" stroke="#763932" stroke-width="10"/>
    <path d="M69 220Q113 195 194 215T331 219Q301 248 190 245T69 220" fill="#fff476"/>
    <path d="M68 247Q207 308 332 247" stroke="#ffcc68" stroke-width="7" fill="none"/>
    ${bubbles ? [92,136,168,241,296,268,109,222].map((x,i)=>`
      <g class="gas" style="animation-delay:-${i*.43}s">
        <circle cx="${x}" cy="${220-i%3*26}" r="${7+i%4*3}" fill="#fff2a6" stroke="#df5813" stroke-width="3"/>
        <circle cx="${x-3}" cy="${217-i%3*26}" r="4" fill="white"/>
      </g>`).join('') : ''}
  </g>`;
}
