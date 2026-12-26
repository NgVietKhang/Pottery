// Dùng cùng một đường sinh cho cả hai nửa thân và các dải phản chiếu.
// Gốc ở miệng lọ. Mức hơi 0..100, đáy ở y=340 sau khi hoàn thiện.
const gradients = `
  <linearGradient id="aqua">
    <stop stop-color="#005f70"/><stop offset=".05" stop-color="#00bcb0" stop-opacity=".91"/>
    <stop offset=".16" stop-color="#baffe6" stop-opacity=".63"/><stop offset=".35" stop-color="#16cfc1" stop-opacity=".5"/>
    <stop offset=".59" stop-color="#009690" stop-opacity=".46"/><stop offset=".83" stop-color="#00d6c6" stop-opacity=".55"/>
    <stop offset=".95" stop-color="#006977" stop-opacity=".89"/><stop offset="1" stop-color="#58eed3"/>
  </linearGradient>
  <linearGradient id="edge" x2=".28" y2="1">
    <stop stop-color="#fffacd"/><stop offset=".21" stop-color="#00867b"/><stop offset=".42" stop-color="#05d4bc"/>
    <stop offset=".68" stop-color="#0b6578"/><stop offset=".88" stop-color="#fff295"/><stop offset="1" stop-color="#00c7bc"/>
  </linearGradient>
  <radialGradient id="reflex" cx=".48" cy=".44" r=".6">
    <stop stop-color="#ccffff" stop-opacity="0"/><stop offset=".56" stop-color="#007e7d" stop-opacity=".19"/>
    <stop offset=".79" stop-color="#00636c" stop-opacity=".65"/><stop offset=".93" stop-color="#2bffdf" stop-opacity=".35"/>
    <stop offset="1" stop-color="#fdffaf"/>
  </radialGradient>
  <linearGradient id="iron" x2="0" y2="1">
    <stop stop-color="#5c423a"/><stop offset=".2" stop-color="#fff4d9"/><stop offset=".39" stop-color="#c78a62"/>
    <stop offset=".53" stop-color="#68382b"/><stop offset=".84" stop-color="#281e29"/><stop offset="1" stop-color="#cf7352"/>
  </linearGradient>
  <linearGradient id="heat" x2="0" y2="1">
    <stop stop-color="#ff5a10"/><stop offset=".28" stop-color="#ffb300"/><stop offset=".51" stop-color="#fff68b"/>
    <stop offset="1" stop-color="#ff7b00" stop-opacity="0"/>
  </linearGradient>
  <path id="glint" d="M0-22Q1-1 15 0Q1 1 0 22Q-1 1-15 0Q-1-1 0-22" fill="white"/>`;

const pipe = `
  <g transform="translate(-5 -5) rotate(49)">
    <path d="M-860-11H0V11H-860Z" fill="url(#iron)" stroke="#422534" stroke-width="3"/>
    <rect x="-36" y="-15" width="31" height="30" rx="5" fill="url(#iron)" stroke="#612d1f" stroke-width="3"/>
    <rect x="-21" y="-18" width="15" height="36" rx="5" fill="url(#heat)" stroke="#ff6120" stroke-width="3"/>
  </g>`;

const flowers = `
  <defs>
    <radialGradient id="petals" cy=".76" r=".8">
      <stop stop-color="#ff9422"/><stop offset=".62" stop-color="#ffda35"/><stop offset="1" stop-color="#fff89d"/>
    </radialGradient>
    <g id="bloom" stroke="#db6c16" stroke-width="1.5">
      ${Array.from({length:8},(_,i)=>`<ellipse cy="-18" rx="10" ry="19" transform="rotate(${i*45})" fill="url(#petals)"/>`).join('')}
      <circle r="14" fill="#fff7aa"/><circle r="9" fill="#f18b27"/><circle r="4" fill="#b95427"/>
    </g>
    <g id="blade">
      <path d="M0 0Q-79 8-95-57Q-25-62 0 0" fill="#79ad32" stroke="#386632" stroke-width="3"/>
      <path d="M-3-2Q-58-36-91-54Q-34-57-3-2" fill="#c9d935"/>
      <path d="M0 0Q-51-38-92-55M-29-20L-42-42M-47-30L-68-26" fill="none" stroke="#49782b" stroke-width="2"/>
    </g>
  </defs>
  <g fill="none" stroke="#49782b" stroke-width="6" stroke-linecap="round">
    <path d="M37 311Q-4 43-8-13T-71-120M-38 317L6-8Q17-98 85-99M12 312Q-26 35 27-163"/>
  </g>
  <use href="#blade" x="-21" y="-50"/><use href="#blade" transform="translate(30 -62) scale(-.93 .75)"/>
  <use href="#blade" transform="translate(8 -88) rotate(31) scale(.8)"/>
  <use href="#bloom" transform="translate(-71 -120) rotate(17) scale(1.1)"/>
  <use href="#bloom" transform="translate(27 -159) scale(1.18)"/>
  <use href="#bloom" transform="translate(85 -99) rotate(10) scale(.87)"/>`;

// Cùng nhịp hoàn thiện cho hai đường vẽ. Mở lại nháp luôn ở tư thế cuối.
export function finishMotion(t) {
  function ease(value) {
    const x = Math.min(1,Math.max(0,value));
    return x*x*(3-2*x);
  }
  return {tilt:1-ease(t/.46), heat:1-ease(t/.54), fill:ease((t-.54)/.18), insert:ease((t-.72)/.28)};
}

export function mountVase(svg, finished) {
  svg.innerHTML = `
    <defs>${gradients}
      <path id="side" pathLength="100"/>
      <path id="outline"/>
      <clipPath id="vaseClip"><use href="#outline"/></clipPath>
    </defs>
    <g id="vaseShadow">
      <ellipse rx="138" ry="17" fill="#633529" opacity=".32"/>
      <ellipse rx="107" ry="12" fill="#006567" opacity=".6"/>
      <ellipse rx="76" ry="7" fill="#a6ffde"/>
    </g>
    <g id="vase" transform="${finished ? 'translate(200 163) scale(.74)' : 'translate(132 78) rotate(-21)'}">
      ${finished ? '<ellipse rx="29" ry="8" fill="#064657"/><g id="stems">'+flowers+'</g>' : pipe}
      <use href="#outline" fill="url(#aqua)" stroke="#174052" stroke-width="6"/>
      <use href="#outline" fill="#258974" opacity=".42"/>
      <use href="#outline" fill="url(#reflex)" stroke="url(#edge)" stroke-width="4"/>
      <g clip-path="url(#vaseClip)">
        ${finished ? `<g id="waterline">
          <path d="M-100 0Q0 19 100 0V193H-100Z" fill="#38ebe1" opacity=".28"/>
          <ellipse rx="92" ry="10" fill="#a0fff1" fill-opacity=".35" stroke="#fffed9" stroke-width="3"/>
          <path d="M-81 5Q-54 13-11 12M32 10Q66 9 82 4" fill="none" stroke="white" stroke-width="4"/>
          <g fill="none" stroke="#d4ffed" stroke-width="2" opacity=".8">
            <circle cx="-46" cy="70" r="5"/><circle cx="-52" cy="56" r="2"/><circle cx="36" cy="111" r="3"/>
          </g>
        </g>` : ''}
        <rect id="warmNeck" x="-52" y="-22" width="104" height="100" fill="url(#heat)"/>
        <g id="reflections">
          <path d="M-96 19Q-89 89-4 88T96 16Q83 103-4 100T-96 19" fill="#afffe6" opacity=".76"/>
          <path d="M-88-3Q-84-41-54-59L-39-40Q-64-29-66-8ZM-52-61L-38-69-21-52-37-42Z" fill="white" opacity=".67"/>
          <path d="M50-58Q98-28 89 21L66 10Q72-12 39-33Z" fill="#ffe480" opacity=".63"/>
          <path d="M57-25L76-20 81-5 62-10Z" fill="#fffae4"/>
          <path d="M-76 21Q-67 54-53 59L-46 68Q-68 63-76 21M11 82Q65 74 75 34Q69 75 11 82" fill="#fff7bc" opacity=".78"/>
          <path d="M-70 13L-63 30M-59 38L-56 42M70 23L62 42" stroke="#f2fff5" stroke-width="4" stroke-linecap="round"/>
          <path d="M-76 42Q-60 77-9 84Q-70 86-76 42" fill="white"/>
        </g>
        ${[-1,1].map(sign => `<g transform="scale(${sign} 1)" fill="none" stroke-linecap="round">
          <use href="#side" stroke="#005657" stroke-opacity=".52" id="wall${sign}"/>
          <use href="#side" transform="scale(.94 .982)" stroke="#9effec" stroke-width="4"/>
          <use href="#side" transform="scale(.84 .94)" stroke="white" stroke-width="${sign<0?8:5}" stroke-dasharray="${sign<0?'13 5 19 4 3 34 9 30':'6 16 8 34 16 28'}"/>
          <use href="#side" transform="scale(.91 .97)" stroke="#fff49d" stroke-width="3" stroke-dasharray="22 12 26 8 34"/>
          <use href="#side" stroke="white" stroke-width="5" stroke-dasharray="39 24 34 10"/>
        </g>`).join('')}
      </g>
      ${finished ? `<ellipse rx="29" ry="8" fill="#4ae6c5" fill-opacity=".31" stroke="#0c565c" stroke-width="6"/>
        <ellipse rx="29" ry="8" fill="none" stroke="#afffea" stroke-width="3"/>`
        : '<path d="M-26 4Q-8-24 22 4M-20 11Q-6-9 18 4" fill="none" stroke="#fff487" stroke-width="5"/>'}
      <use href="#glint" id="spark"/><use href="#glint" id="spark2"/>
    </g>`;

  const find = id => svg.querySelector('#'+id);
  return (air,progress=1) => {
    const t = air/100;
    const k = finished ? 1 : .51+.49*Math.sqrt(t);
    const r = 44+103*t, n = 19+7*t;
    const h = 340*k, y = h*.61;
    const base = finished ? .42*r : 0;
    const half = `M${n} 0 C${n-5} ${y*.52} ${r*.87} ${y*.16} ${r} ${y*.86}
      C${r*1.09} ${y*1.25} ${r*.84} ${h} ${base} ${h}`;
    find('side').setAttribute('d',half);
    find('outline').setAttribute('d',half+` H${-base}
      C${-r*.84} ${h} ${-r*1.09} ${y*1.25} ${-r} ${y*.86}
      C${-r*.87} ${y*.16} ${5-n} ${y*.52} ${-n} 0
      ${finished ? 'Z' : 'Q-9 -32 '+n+' 0Z'}`);
    for (const id of ['wall1','wall-1']) find(id).setAttribute('stroke-width',23-9*t);
    if (finished) {
      const {tilt,heat,fill,insert} = finishMotion(progress);
      find('vase').setAttribute('transform',`translate(200 163) scale(.74) rotate(${-16*tilt} 0 100)`);
      find('warmNeck').setAttribute('opacity',heat);
      find('waterline').setAttribute('opacity',fill);
      find('waterline').setAttribute('transform',`translate(0 166) scale(${r/100} 1)`);
      find('stems').setAttribute('opacity',Math.min(1,insert*4));
      find('stems').setAttribute('transform',`translate(0 ${-20*(1-insert)})`);
    }
    find('reflections').setAttribute('transform',`translate(0 ${y}) scale(${r/100} ${(h-y)/100})`);
    find('vaseShadow').setAttribute('opacity',finished ? 1 : .35+.48*t);
    find('vaseShadow').setAttribute('transform',`translate(${finished?200:132+.31*h} 415) scale(${r/148} ${finished?1:.53})`);
    find('spark').setAttribute('transform',`translate(${r*.94} ${y*.72}) rotate(21)`);
    find('spark2').setAttribute('transform',`translate(${-r*.71} ${h*.83}) scale(.65)`);
  };
}
