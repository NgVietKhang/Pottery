// Đất và ca nước trên cùng mặt bàn 400 × 400 với chậu.
const chunks = [
  [100,249,.86,-28], [168,199,1.02,-12], [249,210,.98,22], [301,251,.86,25],
  [236,265,1.15,-9], [148,267,.92,13], [58,299,.26,6], [325,305,.17,0]
];
const positions = [[112,216],[209,263],[275,189]];

export function mountClay(element) {
  element.innerHTML = `
    <defs>
      <radialGradient id="earth" cx=".32" cy=".12" r=".86">
        <stop stop-color="#ffcd8d"/><stop offset=".28" stop-color="#ea955d"/>
        <stop offset=".72" stop-color="#c05e39"/><stop offset=".93" stop-color="#984329"/>
        <stop offset="1" stop-color="#73302a"/>
      </radialGradient>
      <linearGradient id="enamel">
        <stop stop-color="#168892"/><stop offset=".22" stop-color="#a3ffec"/>
        <stop offset=".57" stop-color="#35bfbb"/><stop offset=".91" stop-color="#006464"/>
        <stop offset="1" stop-color="#4dc4b3"/>
      </linearGradient>
      <g id="lump" stroke-linejoin="round">
        <path d="M-62 5Q-53-40-25-47L16-51Q54-46 61-12L67 17Q61 52 4 51Q-81 52-62 5Z"
          fill="url(#earth)" stroke="#733730" stroke-width="3"/>
        <path d="M-57 4Q-42-39-23-43L16-47Q39-41 46-27L1-12-42-16Z" fill="#ffca8b" opacity=".64"/>
        <path d="M-50 12L-25-1L5 1L27-10L13 4-20 8ZM17 36l11-12 15-3-12 7Z" fill="#87331d" opacity=".55"/>
        <path d="M-41-23Q-26-43 3-41M-21-18l10-2" fill="none" stroke="#ffe2a1" stroke-width="4"/>
      </g>
      <g id="drop">
        <path d="M0-18C-4-9-20 9-1 12C17 11 6-7 0-18" fill="#6ee4ff" stroke="#197397" stroke-width="2"/>
        <path d="M-4 1l1-4" stroke="white" stroke-width="3" stroke-linecap="round"/>
      </g>
    </defs>
    <g id="dough">
      <path d="M52 266Q50 190 106 161C156 113 257 129 301 170Q353 209 348 274C344 344 48 342 52 266"
        fill="url(#earth)" stroke="#6d352b" stroke-width="4"/>
      <g fill="none" stroke-linecap="round">
        <path d="M71 212Q94 154 175 143M196 142h11M103 293Q182 320 287 290" stroke="#ffdf96" stroke-width="5"/>
        <path d="M68 235Q108 318 286 264M143 168Q259 128 324 229M185 311q98 2 136-33" stroke="#95361e" stroke-width="5" opacity=".4"/>
        <path d="M79 243Q111 290 218 275M101 173Q127 152 158 151" stroke="#ffcd89" stroke-width="6"/>
      </g>
      <g id="chunks">${chunks.map(([x,y,r,a]) => `<use href="#lump" transform="translate(${x} ${y}) rotate(${a}) scale(${r})"/>`).join('')}</g>
      <g id="water">
        <path d="M89 208Q132 172 169 200T268 207T289 256Q277 301 201 279T129 272Q70 263 89 208"
          fill="#4dc8e5" fill-opacity=".64" stroke="#ffeac6" stroke-width="3"/>
        <path d="M105 212q15-18 44-11M114 247q10 14 36 4M215 269q50 12 69-16M234 230l11-3" fill="none" stroke="white" stroke-width="5" stroke-linecap="round"/>
        <use href="#drop" x="75" y="158"/><use href="#drop" x="319" y="128"/>
      </g>
    </g>
    <g id="pitcher" transform="translate(254 70) rotate(-30)" stroke-linejoin="round">
      <path d="M40-31Q109-36 77 9Q64 33 44 31" fill="none" stroke="#17364b" stroke-width="19"/>
      <path d="M40-31Q109-36 77 9Q64 33 44 31" fill="none" stroke="#ffbf53" stroke-width="11"/>
      <path d="M-81-53L-53-16L-47 44Q-43 64 43 49Q53 48 54 38L59-47Z" fill="url(#enamel)" stroke="#153957" stroke-width="4"/>
      <path d="M-52 2Q-14 22 56 1M-51 12Q-14 32 55 11" fill="none" stroke="#ffebaa" stroke-width="5"/>
      <path d="M-81-53C-6-88 99-55 46-38Q-10-25-81-53Z" fill="#064e68" stroke="#17364b" stroke-width="4"/>
      <path d="M-69-51Q6-70 49-42Q3-27-69-51" fill="#5ad8ef"/>
      <path d="M-70-51Q-4-25 49-41M-38-20l1 13M-34 26l1 12" fill="none" stroke="#ffffdd" stroke-width="5" stroke-linecap="round"/>
    </g>
    <g id="drips"><use href="#drop" x="150" y="113"/><use href="#drop" x="172" y="157"/></g>
    ${positions.map(([x,y], i) => `<g id="stone${i}" transform="translate(${x} ${y})">
      <ellipse cy="12" rx="26" ry="11" fill="#67221f" opacity=".58"/>
      <circle r="34" fill="none" stroke="#fff5ae" stroke-dasharray="6 6" stroke-width="3"/>
      <path d="M-21 3L-10-18L9-22L22-6L16 14L-4 19L-19 13Z" fill="#444761" stroke="#17203c" stroke-width="3"/>
      <path d="M-18 2L-8-16L8-20L15-10L-1-4Z" fill="#bfc0bf"/>
      <path d="M-1-4L16-10L13 10L-5 15Z" fill="#767799"/>
    </g>`).join('')}`;
}

export function showClay(step, kneads, stones) {
  const show = (id, visible) => document.getElementById(id).style.display = visible ? '' : 'none';
  show('chunks', step === 'water' || (step === 'knead' && kneads < 2));
  show('water', step === 'knead' && kneads < 2);
  show('pitcher', step === 'water');
  show('drips', step === 'water');
  document.querySelector('#chunks').style.opacity = step === 'knead' && kneads === 1 ? .46 : 1;
  positions.forEach((_,i) => show('stone'+i, step === 'clean' && stones.includes(i)));
}

export function nearestStone(x, y, stones) {
  const distance = i => Math.hypot(x-positions[i][0], y-positions[i][1]);
  const id = stones.reduce((a,b) => distance(a) < distance(b) ? a : b);
  return distance(id) <= 42 ? id : null;
}
