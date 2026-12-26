import { bag, gradient, materials, powder, repeat } from './factory.js';

const vertical = 'x2="0" y2="1"';
const tools = `<defs>
  ${gradient('plankEdge',['#ffda83','#c56c2b','#e59242','#874123'], vertical)}
  ${gradient('wetMortar',['#695951','#b3a187','#756960','#b3a38d'],vertical)}
  <pattern id="oak" width="91" height="29" patternUnits="userSpaceOnUse">
    <path d="M0 7Q17 14 47 6T91 7M0 11Q16 16 49 10T91 11M0 24Q51 15 91 24" fill="none" stroke="#682e1e" opacity=".45" stroke-width="2"/>
    <path d="M3 19Q23 22 57 15M70 6H89" fill="none" stroke="#ffda8b" stroke-width="2"/>
  </pattern>
  <clipPath id="inPaste"><path d="M-12-11H12V3Q0 9-12 3Z"/></clipPath>
  <g id="grit">
    <path fill="#928982" stroke="#45383e" stroke-width="2" d="M-10 4L-6-7 2-9 11-2 8 7-4 9Z"/>
    <path fill="#eee1c9" d="M-9 3L-5-6 2-8 7-4-1 1Z"/><path fill="#665754" d="M-5 4L1 2 10-2 7 6-4 8Z"/>
  </g>
  <path id="slabGlint" fill="#fffbd8" stroke="#ffa316" stroke-width="2" d="M0-25Q3-1 18 0Q2 4 0 25Q-3 2-18 0Q-2-4 0-25Z"/>
 </defs>`;

function bucket(stones=false) {
  return `<g transform="translate(334 172)">
    <ellipse cy="78" rx="53" ry="12" fill="#592e32" opacity=".45"/>
    <path d="M-56-27H56L44 65Q43 85 0 84Q-42 85-44 65Z" fill="url(#brass)" stroke="#5b3427" stroke-width="3"/>
    <ellipse cy="-27" rx="56" ry="22" fill="#633d2e" stroke="#5b3427" stroke-width="8"/>
    ${stones ? repeat(4,j=>repeat(3+j,i=>`<use href="#grit" transform="translate(${(i-(j+2)/2)*16} ${j*11-56+i%2*5}) rotate(${i*32})"/>`)) :
      `<ellipse cy="-24" rx="52" ry="18" fill="#55cce4"/><path d="M-34-27Q-16-37 15-30M-13-18H8" stroke="#fffdd9" stroke-width="5" fill="none"/>`}
    <path d="M-56-28C-56 1 56 1 56-28" fill="none" stroke="#ffe783" stroke-width="8"/>
    <path d="M-54-11C-49 80 49 82 54-11" fill="none" stroke="#493647" stroke-width="6"/>
    <path d="M-54-11C-49 80 49 82 54-11" fill="none" stroke="#f4d3a6" stroke-width="2"/>
    <text text-anchor="middle" y="32" fill="#171e42" font-size="25">${stones?'Sỏi':'Nước'}</text>
  </g>`;
}

function trough({step,mix=[],retry},from) {
  const use = step==='use', concrete = step==='concrete';
  return `<g transform="translate(${concrete?200:165} 164) rotate(-8) scale(${concrete?1.12:.94})">
    <ellipse cy="98" rx="126" ry="20" fill="#5b2d2a" opacity=".48"/>
    <path d="M-129-14L-113 73Q-102 112 0 109T113 73L129-14Z" fill="url(#zinc)" stroke="#4c3641" stroke-width="4"/>
    <path d="M-129-14L-113 73Q-102 112 0 109T113 73L129-14Z" fill="url(#fleck)"/>
    <ellipse cy="-10" rx="130" ry="61" fill="#48393b" stroke="#4c3035" stroke-width="8"/>
    ${use ? `<ellipse cy="6" rx="102" ry="38" fill="#876f63" stroke="#302b32" stroke-width="4"/>
    ${mix.includes('water')?'<ellipse cy="-3" rx="117" ry="47" fill="#55cce4"/><path d="M-100-16Q-83-36-40-39" fill="none" stroke="#fffde5" stroke-width="4"/>':''}
    ${mix.includes('cement')?`<g transform="translate(-49 5) scale(.71)">${powder('#e3dacf','#968982')}</g>`:''}
    ${mix.includes('sand')?`<g transform="translate(49 5) scale(.71)">${powder('#ffdf9f','#da9948')}</g>`:''}` :
    `<ellipse cy="0" rx="122" ry="49" fill="url(#wetMortar)"/>
    <g fill="none" stroke-linecap="round">
      <path d="M-98 15Q-81-38 33-29T74 22Q22 50-58 24T-8-13Q56-19 42 5T-32 7" stroke="#554844" stroke-width="12"/>
      <path d="M-98 12Q-81-41 33-32T74 19Q22 47-58 21T-8-16Q56-22 42 2T-32 4" stroke="#cdbda3" stroke-width="9"/>
      <path d="M-91-3Q-63-34-8-31M47-30Q81-25 88-14M-29 26Q-5 33 28 28M-36-12L-21-14" stroke="#fff3d4" stroke-width="4"/>
    </g>
    ${concrete ? repeat(27,i=>`<g transform="translate(${i%9*21-88+(i*11)%9} ${Math.floor(i/9)*22-24+(i*7)%11})" clip-path="url(#inPaste)"><use href="#grit" transform="rotate(${i*31}) scale(.94)"/></g>`):''}
    ${retry ? '<ellipse cx="-43" cy="-8" rx="58" ry="20" fill="#55cce4" opacity=".75"/>' : ''}
    <g class="${from==='use' ? 'trowel' : ''}" transform="rotate(-10) scale(.85)" ${concrete?'display="none"':''}>
      <path d="M-9 12Q-21 5 1-5L63-32Q84-33 86-8V10Z" fill="url(#steel)" stroke="#54393a" stroke-width="3"/>
      <path d="M-6 6L59-25 44-7Z" fill="#fff3db"/>
      <path d="M58-8L76-37H105" stroke="#493745" stroke-width="10" fill="none"/>
      <path d="M58-10L76-39H105" stroke="#ffefc9" stroke-width="4" fill="none"/>
      <rect x="92" y="-52" width="85" height="30" rx="15" fill="url(#plankEdge)" stroke="#653624" stroke-width="3"/>
      <path d="M107-47H157" stroke="#ffefa6" stroke-width="4"/>
    </g>`}
    <path d="M-129-12C-130 62 127 74 129-11M-129-12Q-130-50-68-64M126-24Q123-35 107-43" stroke="#fff2d7" stroke-width="7" fill="none"/>
    <path d="M-123 4Q-138 63-84 55" stroke="#523e39" stroke-width="12" fill="none"/>
    <path d="M-123 4Q-138 63-84 55" stroke="#ffcb6f" stroke-width="5" fill="none"/>
    <text text-anchor="middle" y="87" fill="#201f39" font-size="26" stroke="#ffefcf" stroke-width="6" paint-order="stroke">${use?'Khay trộn':concrete?'Bê tông':'Vữa'}</text>
  </g>`;
}

// Mặt bệ có họa tiết cố định. Chèn vào SVG với viewBox 0 0 400 180.
export function pedestal(pattern = 1) {
  if (pattern !== 1) throw new Error('Không có mẫu bệ này.');
  return `<defs>
    ${gradient('slabFace',['#eed2ac','#c3a493','#a68372'],vertical)}
    ${gradient('slabTop',['#e7cfb9','#ffefd6','#d9b59d'])}
    <pattern id="chips" width="73" height="41" patternUnits="userSpaceOnUse">
      <path fill="#685754" d="M7 12l3-4 4 2-1 4-5 1ZM32 29l5-3 3 5-6 2ZM61 20l4 3-5 2ZM22 6h3v3h-3Z"/>
      <path fill="#fff3d8" d="M49 12l2-5 6 6-4 3ZM17 31l4-2 3 3-3 3ZM69 4h2v3h-2Z"/>
      <path fill="#a17459" d="M4 32l3 2-3 3-3-3ZM41 6h3v4h-3ZM29 13l6 3-3 6-4-4ZM59 35l4-2 4 4-4 2Z"/>
    </pattern>
   </defs>
   <g stroke-linejoin="round">
    <ellipse cx="200" cy="145" rx="190" ry="23" fill="#522f34" opacity=".42"/>
    <path d="M14 75H386V134Q386 151 368 151H32Q14 151 14 134Z" fill="url(#slabFace)" stroke="#634442" stroke-width="4"/>
    <path d="M17 79H383V134Q383 149 367 149H33Q17 149 17 134Z" fill="url(#chips)"/>
    <path d="M14 74L42 21Q46 14 57 14H343Q355 14 358 21L386 74Q389 85 373 85H27Q11 85 14 74Z" fill="url(#slabTop)" stroke="#765444" stroke-width="3"/>
    <path d="M18 74L48 17H351L382 74Z" fill="url(#chips)" opacity=".57"/>
    <path d="M18 73Q15 82 34 82H368Q383 82 382 75M20 90V130" stroke="#fff7d6" stroke-width="5" fill="none"/>
   </g>`;
}

function tray(data) {
  return `<g transform="translate(32 33) scale(.84)">${trough(data)}</g>`;
}

function panels() {
  return `<g class="rimBoard" fill="none" stroke-linejoin="round">
    <path d="M9 282L42 213H358L391 282" stroke="#ffcc79" stroke-width="14"/>
    <path d="M9 282L42 213H358L391 282" stroke="#fff3c1" stroke-width="4"/>
  </g>
  <g class="frontBoard">
    <rect x="6" y="282" width="388" height="76" rx="5" fill="url(#plankEdge)" stroke="#503039" stroke-width="4"/>
    <rect x="9" y="287" width="382" height="67" fill="url(#oak)"/>
    <path d="M8 289H392" stroke="#fff3c1" stroke-width="4"/>
    ${[25,375].map(x=>`<g transform="translate(${x} 262)"><rect x="-11" y="22" width="22" height="72" fill="url(#brass)" stroke="#593338" stroke-width="2"/><use href="#bolt" y="36"/><use href="#bolt" y="80"/></g>`).join('')}
  </g>`;
}

function mold(step, pouring) {
  const empty = step==='concrete';
  return `<g class="${empty?'emptyMold':pouring?'filling':''}">
    ${empty?'':`<g transform="translate(0 202)">${pedestal()}</g>`}
    ${empty || step==='poured' ? `<path fill="#804a33" d="M9 282L42 213H358L391 282V350H9Z"/>
      <path fill="#c18a60" d="M14 306L48 257H352L386 306Z"/>` : ''}
    ${empty || step==='hard' ? '' : `<g class="fluid">
      <path fill="url(#wetMortar)" d="M10 287L42 212H358L390 287Z"/>
      ${repeat(30,i=>`<use href="#grit" transform="translate(${i%10*30+55+(i*7)%14} ${Math.floor(i/10)*20+230+(i*37)%12}) rotate(${29*i}) scale(.76)"/>`)}
      <path stroke="#fff2ce" stroke-width="5" fill="none" d="M49 252Q62 220 109 234T220 229M222 262Q274 251 298 262T351 271"/>
    </g>`}
    ${panels()}
  </g>`;
}

function tippingTray() {
  return `<g class="tippingTray">${tray({step:'concrete'})}</g>
    <g class="concreteJet">
      <path fill="url(#wetMortar)" stroke="#6a5549" stroke-width="2" d="M175 116Q188 136 188 261Q199 268 209 261Q207 139 218 120Z"/>
      ${repeat(6,i=>`<use href="#grit" transform="translate(${194+i%2*7} ${139+i*21}) scale(.63)"/>`)}
    </g>`;
}

export function casting(data,from) {
  const {step} = data;
  const pouring = from==='concrete' && step==='poured';
  if (step==='base' || step==='saved') return `${materials}${tools}
    <g transform="translate(0 202)">${pedestal()}</g>
    ${from==='hard' ? `<g class="unmold">${panels()}</g>` : ''}
    <g class="shine"><use href="#slabGlint" x="62" y="198"/><use href="#slabGlint" x="326" y="176"/><use href="#slabGlint" x="292" y="202"/></g>`;
  const filled = ['poured','curing','hard'].includes(step);
  const pour = from==='water' || from==='mortar' && step==='mortar';
  const stream = pour ? `<g class="waterJet" transform="translate(${step==='use'?230:146} 69)">
    <path d="M0 0Q-12 14-14 45L-23 165" stroke="#24758c" stroke-width="17" fill="none"/>
    <path d="M0 0Q-12 14-14 45L-23 165" stroke="#58d9ec" stroke-width="13" fill="none"/>
    <path d="M-6 14Q-13 40-17 124" stroke="#edfffe" stroke-width="4" fill="none"/>
    <ellipse cx="-23" cy="166" rx="20" ry="6" fill="none" stroke="#ecffff" stroke-width="3"/>
  </g>` : '';
  return materials + tools + (filled ? mold(step,pouring) + `
    ${pouring?tippingTray():''}
    <g class="${pouring?'afterPour':''}" transform="translate(200 98)">
      <circle r="57" fill="url(#tag)" stroke="#513441" stroke-width="5"/>
      <circle r="46" fill="none" stroke="#805335" stroke-width="7" stroke-dasharray="3 21.086"/>
      ${step==='hard'?'<path d="M-26 0L-5 20 28-20" stroke="#087461" stroke-width="12" stroke-linecap="round" fill="none"/>' :
        '<path class="hand" d="M-22 5L0 0V-37" stroke="#a83c24" stroke-linecap="round" stroke-width="8" fill="none"/>'}
    </g>` :
    (step==='use'?bag(68,77,.71)+`
      <g transform="translate(-50 -42) scale(.73)">${bucket()}</g>
      <g transform="translate(323 94) scale(.73)">${powder('#ffdf9f','#da9948')}
        <path d="M-86 0H86L72 51H-72Z" fill="#b56729"/><text y="37" font-size="31" fill="white" text-anchor="middle">Cát</text>
      </g>` : step==='mortar'?`<g transform="translate(-160 -48) scale(.79)">${bucket()}</g>
      <g transform="translate(60 -48) scale(.79)">${bucket(true)}</g>`:'') +
    (step==='concrete' ? `<g class="pourTray">${tray(data)}</g>`+mold(step) :
      `<g transform="translate(13 69) scale(1.13)">${trough(data,from)}</g>`+stream));
}
