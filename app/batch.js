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
  return `<path d="M-45 8Q-35-2-13-20Q-3-32 11-24L44 8Q0 28-45 8Z" fill="${light}" stroke="${dark}" stroke-width="2"/>${grit}`;
}

export function bins() {
  return ingredients.map(([name,formula],i) => `
    <button data-item="${i}">
      <svg viewBox="-58 -39 116 90" aria-hidden="true" style="stroke:none">
        <ellipse cy="43" rx="43" ry="6" fill="#70392b" opacity=".44"/>
        <ellipse cy="9" rx="52" ry="13" fill="#61382e"/>
        ${pile(i,false)}
        <path d="M-52 7Q0 26 52 7L38 40Q0 50-38 40Z" fill="#bc643a" stroke="#502e36"/>
        <path d="M-47 20Q0 36 47 20M-39 35Q0 46 39 35" stroke="#f59847"/>
        <path d="M-52 9Q0 27 52 9" stroke="#ffdd8e" stroke-width="7"/>
      </svg>
      <span>${name}<br>${formula}</span>
    </button>`).join('');
}

export function mortar(step, selected) {
  const mixed = step==='mix', fine = step==='grind';
  return `
  <defs>
    <linearGradient id="marble">
      <stop stop-color="#846e67"/><stop offset=".18" stop-color="#ffedc0"/><stop offset=".48" stop-color="#edc495"/>
      <stop offset=".88" stop-color="#a9785a"/><stop offset="1" stop-color="#e7b981"/>
    </linearGradient>
    <linearGradient id="basin" x2="0" y2="1"><stop stop-color="#64403b"/><stop offset="1" stop-color="#ce955f"/></linearGradient>
  </defs>
  ${(mixed ? [[200,225,1.17]] : fine ? [[97,195,.59],[303,195,.59],[200,298,.7]] :
      [[86,155,.49],[200,197,.56],[314,155,.49]])
    .map(([x,y,scale],j) => {
    const i = fine ? [0,2,1][j] : j;
    return `
  <g transform="translate(${x} ${y}) scale(${scale})">
    <ellipse cy="156" rx="145" ry="19" fill="#522331" opacity=".38"/>
    <path d="M-82 105L-89 146Q-5 176 89 146L82 105Z" fill="url(#marble)" stroke="#563038" stroke-width="5"/>
    <path d="M-146-2Q-143 140 0 137Q143 140 146-2" fill="url(#marble)" stroke="#563038" stroke-width="5"/>
    <ellipse rx="147" ry="54" fill="url(#basin)" stroke="#633534" stroke-width="11"/>
    <ellipse rx="147" ry="54" fill="none" stroke="#fff3cc" stroke-width="7"/>
    ${!mixed ? `<g class="pestle" transform="translate(${[57,0,-57][i]} -21) rotate(${[24,0,-24][i]})">
      <path d="M-22 38Q-28 3-18-40L-24-139A24 24 0 0 1 24-139L18-40Q28 3 22 38Z" stroke="#603932" stroke-width="4" fill="url(#marble)"/>
      <path d="M-14-141v53" stroke="#fff5da" stroke-width="6" stroke-linecap="round"/>
    </g>` : ''}
    ${mixed ? `<ellipse rx="130" ry="39" cy="6" fill="#ffe4b3"/>
      <path d="M-112 8Q-109-28 7-24Q128-23 114 10C109 41-88 43-87 10S90-17 74 9Q61 28-45 11" stroke="#d7a477" stroke-width="6" fill="none"/>
      <path d="M-88-3Q-61-17 28-14T95 10M-69 15Q-24 36 54 24" fill="none" stroke="#fff9dc" stroke-width="5"/>` :
      selected.includes(i) ? `<g transform="translate(0 4) scale(2.16 1.65)">${pile(i,fine)}</g>` : ''}
    <path d="M-136 21Q-114 52 0 54T136 21" fill="none" stroke="#fff9da" stroke-width="8"/>
    <path d="M-133 53Q0 115 133 53L119 79Q0 136-119 79Z" fill="#167e78" stroke="#61473d" stroke-width="3"/>
    <path d="M-125 67Q0 124 125 67" stroke="#ffe989" stroke-width="5" fill="none"/>
    <path d="M-106 91Q-71 116-39 117" fill="none" stroke="#fff4c7" stroke-width="6" stroke-linecap="round"/>
    ${!mixed ? `<text y="111" text-anchor="middle" stroke="#064341" stroke-width="8" paint-order="stroke" fill="#fffade" font-size="37">${ingredients[i][1]}</text>` : ''}
  </g>`;
  }).join('')}`;
}

export function furnace(hot) {
  return `
  <g transform="translate(0 39)">
    <image href="./kiln.svg" width="400" height="400"/>
    <path d="M56 221Q65 333 200 320T344 221" fill="#6d3232" stroke="#462334" stroke-width="5"/>
    <ellipse cx="200" cy="221" rx="145" ry="42" fill="${hot?'#ff8a13':'#ffa640'}" stroke="#763932" stroke-width="10"/>
    <path d="M69 220Q113 195 194 215T331 219Q301 248 190 245T69 220" fill="#fff476"/>
    <path d="M68 247Q207 308 332 247" stroke="#ffcc68" stroke-width="7" fill="none"/>
    ${hot ? [92,136,168,241,296,268,109,222].map((x,i)=>`
      <g class="gas" style="animation-delay:-${i*.43}s">
        <circle cx="${x}" cy="${220-i%3*26}" r="${7+i%4*3}" fill="#fff2a6" stroke="#df5813" stroke-width="3"/>
        <circle cx="${x-3}" cy="${217-i%3*26}" r="4" fill="white"/>
      </g>`).join('') : ''}
  </g>`;
}
