import { finishingMove } from './cement-draft.js';

// Tất cả vật thể dùng hệ tọa độ 400 × 430. Không lấy mẫu từ ảnh tham khảo.
export const repeat = (count, draw) => Array.from({length:count}, (_,i) => draw(i)).join('');
export function gradient(id, colors, direction='') {
  return `<linearGradient id="${id}" ${direction}>${colors.map((color,i) =>
    `<stop offset="${i/(colors.length-1)}" stop-color="${color}"/>`).join('')}</linearGradient>`;
}

export const materials = `<defs>
  ${gradient('zinc',['#544e56','#b1a29a','#fff1d8','#b6b3b6','#827577','#57484b','#b9a599'])}
  ${gradient('steel',['#635863','#ccafa0','#fff1d9','#aca2a8','#635561','#433948','#766167'],'x2=".15" y2="1"')}
  ${gradient('brass',['#a85a13','#ffb719','#fff78f','#ffc523','#e58404','#a15316'])}
  ${gradient('tag',['#fff8dc','#ffd687'],'x2="0" y2="1"')}
  <pattern id="fleck" width="29" height="23" patternUnits="userSpaceOnUse">
    <path fill="#42323d" opacity=".4" d="M3 6l3-2 2 3-5 1ZM17 17l2-3 3 1-1 3ZM9 19h2v2H9Z"/>
    <path fill="#fff" opacity=".6" d="M22 4l2 2-4 1ZM9 12h2v2H9ZM4 19h2v2H4Z"/>
  </pattern>
  <clipPath id="rim"><rect x="-95" y="80" width="190" height="152"/></clipPath>
  <pattern id="caution" width="34" height="20" patternUnits="userSpaceOnUse" patternTransform="skewX(-32)">
    <rect width="34" height="20" fill="#38313a"/><rect width="17" height="20" fill="#ffc124"/>
  </pattern>
  <g id="bolt"><circle r="4" fill="#51444a"/><circle cy="-1" r="3" fill="url(#steel)"/></g>
  <radialGradient id="granule" cx=".35" cy=".2" r=".8">
    <stop stop-color="#bfb3a3"/><stop offset=".34" stop-color="#807573"/><stop offset="1" stop-color="#2b2632"/>
  </radialGradient>
  <g id="pellet"><path d="M-12-2L-8-9-3-10 1-12 8-9 12-3 11 6 6 10-2 11-6 8-10 7Z" fill="url(#granule)" stroke="#372c34" stroke-width="1.5"/>
    <circle r="10" fill="url(#fleck)"/>
    <path d="M-7-5l4-2m4 3 3 1M-4 2h2" stroke="#e8bb86" stroke-width="1.5"/>
    <path d="M-9-1l2-3 2 4ZM0 4l4-4 3 3-4 3ZM5-6l2 1-1 2Z" fill="#312634" opacity=".68"/></g>
 </defs>`;

function plate(text,x,y,width) {
  return `<g transform="translate(${x} ${y})">
    <rect x="${-width/2}" y="-25" width="${width}" height="53" rx="9" fill="url(#tag)" stroke="#503137" stroke-width="3"/>
    <path d="M${-width/2+8}-21h${width-16}" stroke="white" stroke-width="3"/>
    ${[-1,1].map(side => [-16,18].map(dy => `<use href="#bolt" x="${side*(width/2-10)}" y="${dy}"/>`).join('')).join('')}
    <text text-anchor="middle" y="10" font-size="27" fill="#191e3b">${text}</text>
  </g>`;
}

export function powder(light,shadow) {
  return `<path d="M-86 2Q-73-17-54-23L-16-54Q-3-66 13-56L54-25Q75-15 86 2Z" fill="${shadow}" stroke="#724735" stroke-width="2"/>
   <path d="M-83 0L-56-21-15-53Q0-63 13-54L46-28 22-37 39-16 6-30-9-22-4-41-44-9-36-22Z" fill="${light}"/>
   <path d="M-83 0L-56-21-15-53Q0-63 13-54L82 0Z" fill="url(#fleck)"/>`;
}

function heap(clay) {
  if (clay) return `<g clip-path="url(#rim)"><g class="pile" stroke-linejoin="round">
    <path fill="#ac3c1b" stroke="#652e25" stroke-width="2" d="M-89 233L-70 177Q-67 157-44 156L-28 126L-9 117Q7 92 27 116L43 146Q66 146 70 179L91 233Z"/>
    <path fill="#ed6727" d="M-89 233L-65 168L-41 156L-26 128L-6 118Q11 95 25 117L42 151L59 161L37 158L16 128L20 149L-17 158L-32 193L-50 181L-66 218Z"/>
    <path fill="#ffb552" d="M-46 161L-27 128L-6 117L7 108L20 113L1 117L-4 134L-15 130ZM-70 185L-63 166L-42 158L-46 165Z"/>
    <path d="M-47 156L-30 154L-13 143M14 114L8 136L-1 140M33 138L30 149L41 165" stroke="#843022" stroke-width="3" fill="none"/>
    <path fill="url(#fleck)" d="M-84 233L-61 164L9 105L67 163L85 233Z"/>
  </g></g>`;
  const [light, mid, dark] = ['#fff9d6','#edc38a','#a87558'];
  return `<g clip-path="url(#rim)"><g class="pile"><path d="M-89 233L0 106 89 233Z" fill="${dark}"/>
   ${repeat(5, row => repeat(2+row, j => {
     const x = (j-(row+1)/2)*26, y = 126 + row*23 + (j*23+row*5)%9;
     return `<g transform="translate(${x} ${y}) rotate(${(row*13+j*37)%55-28})">
      <path fill="${mid}" stroke="#683a30" stroke-width="1.5" d="M-19 5L-13-13 3-20 20-5 15 14-7 18Z"/>
      <path fill="${light}" d="M-18 4L-12-12 3-19 17-5 3-10-5 0Z"/>
      <path fill="${dark}" d="M-18 6L-4 2 2 13 16 7 14 14-7 17Z"/>
      <path fill="url(#fleck)" d="M-19 5L-13-13 3-20 20-5 15 14-7 18Z"/>
     </g>`;
   }))}
  </g></g>`;
}

function hopper(x, label, content, scale=1) {
  return `<g transform="translate(${x} 0) scale(${scale} 1)" stroke-linejoin="round">
    <ellipse cy="394" rx="98" ry="14" fill="#4a2d37" opacity=".36"/>
    <path fill="url(#zinc)" stroke="#433444" stroke-width="4" d="M-85 242H85V394H65V370H-65V394H-85Z"/>
    <path fill="#534449" stroke="#fff1d7" stroke-width="6" d="M-96 231-78 139H78L96 231Z"/>
    ${content}
    <path fill="url(#steel)" stroke="#513e40" stroke-width="3" d="M-94 233H94L68 367H-68Z"/>
    <path fill="url(#fleck)" opacity=".43" d="M-94 233H94L68 367H-68Z"/>
    <path stroke="#fff1d1" stroke-width="4" d="M-90 240L-67 356M90 240L67 356"/>
    <rect x="-96" y="229" width="192" height="19" rx="3" fill="url(#steel)" stroke="#493744" stroke-width="3"/>
    <rect x="-69" y="348" width="138" height="18" fill="url(#caution)" stroke="#483641" stroke-width="2"/>
    <g transform="scale(${1/scale} 1)">${plate(label,0,294,scale>1?190:142)}</g>
    <use href="#bolt" x="-75" y="383"/><use href="#bolt" x="75" y="383"/>
  </g>`;
}

function yard(step,limestone) {
  if (step === 'mixed') return hopper(200,'Phối liệu',`
    <g transform="translate(0 228) scale(1 1.5)">${powder('#ffe0ad','#b77a51')}</g>
    <g fill="none" stroke="#fef8cc" stroke-width="6" stroke-linecap="round">
      <path d="M-50 106Q-22 86 36 100L28 88M36 100L23 106"/>
      <path d="M50 115Q22 135-36 121L-28 133M-36 121L-23 115"/>
    </g>`,1.65);
  return [false,true].map(clay => {
    const size = Math.sqrt((clay ? 100-limestone : limestone)/100);
    return `<g data-hopper="${clay ? -1 : 1}">${hopper(clay?299:101, clay?'Đất sét':'Đá vôi',step==='ratio' ? heap(clay) :
    `<g transform="translate(0 228) scale(${1.1*size} ${1.62*size})">${clay?powder('#ff9c44','#bd4022'):powder('#fffad9','#deb179')}</g>
      <g class="crusher"><path fill="url(#zinc)" stroke="#423547" stroke-width="3" d="M-17 9H17V75H59V107H-59V75H-17Z"/>
      <rect x="-58" y="80" width="116" height="17" fill="url(#caution)"/></g>`)}</g>`;
  }).join('');
}

function pellet(i,x,y) {
  return `<use href="#pellet" transform="translate(${x} ${y-i%3}) rotate(${i*47%83-41}) scale(${.89+i%4*.07} ${.85+i%5*.07})"/>`;
}

function belt(count) {
  const length = count*37+6;
  return `
    <rect width="${length}" height="44" rx="22" fill="#34313d" stroke="#332536" stroke-width="5"/>
    ${repeat(count,i=>`<g transform="translate(${22+37*i} 21)"><circle r="17" fill="url(#${i?"steel":"brass"})"/><circle r="10" fill="#564450"/><use href="#bolt"/></g>`)}
    <rect x="8" y="34" width="${length-13}" height="11" rx="5" fill="url(#brass)" stroke="#683a23" stroke-width="2"/>
    <path d="M10 1H${length-13}" stroke="#fff2d2" stroke-width="5"/>`;
}

function kiln(hot, power) {
  const turning = power !== undefined;
  return `<defs>
    <radialGradient id="blaze" cx=".46" cy=".9" r=".94">
      <stop stop-color="#fffcca"/><stop offset=".38" stop-color="#ffca14"/><stop offset=".75" stop-color="#ff5300"/><stop offset="1" stop-color="#891a0f"/>
    </radialGradient>
   </defs>
   <ellipse cx="192" cy="382" rx="185" ry="25" fill="#452e34" opacity=".42"/>
   <g stroke="#493843" stroke-width="4" stroke-linejoin="round">
    <path fill="url(#zinc)" d="M18 197H119V350H18ZM143 229H239V372H143Z"/>
    <path fill="url(#steel)" d="M8 327H129V369H8ZM129 347H251V390H129Z"/>
    <path fill="url(#caution)" d="M9 337H128V354H9ZM131 358H246V375H131Z"/>
    <g transform="rotate(23 242 208)">
     <path fill="url(#steel)" d="M41 137L256 106V310L41 281C-14 277-14 139 41 137Z"/>
     <path fill="url(#fleck)" stroke="none" opacity=".44" d="M41 137L256 106V310L41 281C-14 277-14 139 41 137Z"/>
     ${[61,132,196].map((x,i) => `<g transform="translate(${x} 208) scale(1 ${.8+i*.1})">
      <path fill="url(#${i===0?'brass':'steel'})" d="M0-101C-91-98-91 96 0 101H23C-63 98-63-98 23-101Z"/>
      <path d="M19-99C-64-91-64 91 19 100" fill="none" stroke="#ffe6b2" stroke-width="3"/>
      ${repeat(7,j=>`<use href="#bolt" x="${11-66*Math.sin(.27+j*.43)}" y="${-98*Math.cos(.27+j*.43)}"/>`)}
     </g>`).join('')}
     <ellipse cx="257" cy="208" rx="88" ry="104" fill="url(#steel)"/>
     <g opacity="${power===0 ? .36 : (turning || hot) ? 1 : .12}">
     <ellipse cx="261" cy="207" rx="72" ry="89" fill="url(#blaze)" stroke="#8a4837"/>
     <ellipse class="rotor" cx="258" cy="208" rx="80" ry="96" stroke-dasharray="8 22" stroke="#ffd497" stroke-width="5" fill="none"/>
     <path stroke="none" class="flame" fill="#ffdc33" d="M205 232Q225 241 223 189Q247 206 245 228Q258 207 270 161Q295 193 288 238L309 216Q307 279 258 287Q214 275 205 232"/>
     <path stroke="none" fill="#fff5ad" d="M222 252Q245 257 265 215L269 246 287 231Q291 261 261 283Z"/>
     </g>
     ${turning ? `<path stroke="#594037" fill="#602d1e" d="M38 173H164V241H38Z"/>
       <path class="feed" stroke="#f4c28b" stroke-dasharray="14 16" stroke-width="19" d="M38 220H164"/>` : ''}
    </g>
   </g>
   ${!hot ? '' : repeat(8,i => pellet(i,213+(i%4)*19,274+Math.floor(i/4)*18))}
   <g transform="translate(85 378) rotate(-7)">
    ${belt(8)}
    ${turning ? '' : repeat(13,i=>pellet(i,26+i*21,-11))}
    ${turning ? '' : repeat(5,i=>pellet(i,140+i*21,-28))}
   </g>
   ${turning ? plate(['Nhiệt thấp','≈ 1.450 °C','Quá nóng'][power],219,39,201) : hot ? `<g>${repeat(4,i=>`<g class="fall" style="animation-delay:-${i*.19}s;--x:${-14*i}px;--y:${-4*i*i}px"><use href="#pellet" x="${258+14*i}" y="${285+4*i*i}"/></g>`)}</g>
   ${plate('≈ 1.450 °C',219,39,201)}` : `
    <g transform="translate(36 287)" fill="none" stroke-linecap="round">
     <path d="M-18 13H30L66 21V59L30 68H-18Z" fill="url(#steel)" stroke="#373143" stroke-width="4"/>
     <path class="airJet" stroke="#b9fbff" stroke-width="8" d="M73 26L149 11M77 41H179M73 55L128 59"/>
    </g>${plate('Khí nén',219,39,166)}`}
   `;
}

export function bag(x,y,k=1) {
  return `<g transform="translate(${x} ${y}) scale(${k})">
    <ellipse cy="86" rx="81" ry="13" fill="#573037" opacity=".42"/>
    <path fill="url(#tag)" stroke="#624239" stroke-width="4" d="M-66-81Q-4-88 70-80L65-64Q84-3 68 67L75 83Q5 94-73 83L-67 65Q-82-8-63-65Z"/>
    <path fill="#b67439" opacity=".45" d="M44-68L66-77 60-61Q80-1 64 63L69 80 4 86 53 70Q63-5 44-68M-61 61L-13 81-56 76Z"/>
    <path stroke="#946040" stroke-width="3" fill="none" d="M-61-72H61M-62 73Q-10 81 62 72M-64-63L-37-50M62 61L36 70"/>
    <path fill="#155a77" d="M-71-24H71V24H-71Z"/>
    <text text-anchor="middle" y="8" fill="white" font-size="25">XI MĂNG</text>
    <path fill="#bc4c23" d="M-26-32L0-62 26-32ZM-26 35H26V45H-26Z"/>
  </g>`;
}

function finishing(step,from) {
  if (step === 'silo' || step === 'bag') {
    const packed = step==='bag';
    return `
    <ellipse cx="168" cy="386" rx="147" ry="18" fill="#503440" opacity=".4"/>
    <g stroke="#473541" stroke-width="4" stroke-linejoin="round">
      <path d="M58 384V174H76V384ZM219 384V174H237V384Z" fill="url(#zinc)"/>
      <path d="M41 51Q143 12 254 51V203L166 266V282H130V266L41 203Z" fill="url(#zinc)"/>
      <path d="M41 182Q150 171 254 182V203Q151 192 41 203Z" fill="url(#brass)"/>
      <path d="M43 65Q140 29 252 65M122 277H174" stroke="#fff6d7" stroke-width="6" fill="none"/>
      <path stroke="#ed901b" fill="none" d="M56 43V22Q143-13 236 22V42M85 14V36M147 6V30M210 15V37"/>
      <path stroke="#403946" stroke-width="10" d="M41 383H91M209 383H253"/>
    </g>
    <rect x="75" y="61" width="145" height="106" rx="6" fill="#292732" stroke="#705c55" stroke-width="4"/>
    <rect class="siloLevel" x="80" y="${packed?117:75}" width="135" height="${packed?45:87}" fill="#d2c9b8"/>
    ${repeat(6,i=>`<path stroke="#ce812a" stroke-width="4" d="M75 ${76+16*i}h18M220 ${76+16*i}h-18"/>`)}
    ${plate('SILO',148,209,124)}
    ${packed ? `<g class="packedBag">${bag(289,304,1.13)}</g>` : `
    <g stroke-linejoin="round">
      <path d="M331 340V85Q331 52 302 52H248" fill="none" stroke="#443439" stroke-width="27"/>
      <path d="M331 340V85Q331 52 302 52H248" fill="none" stroke="#eea526" stroke-width="20"/>
      <path class="liftDust" d="M331 340V85Q331 52 302 52H248" fill="none" stroke="#ffeda4" stroke-width="8" stroke-dasharray="17 12"/>
      <path fill="url(#zinc)" stroke="#493943" stroke-width="4" d="M276 317H385L364 389H297Z"/>
      <rect x="275" y="319" width="111" height="16" fill="url(#steel)" stroke="#493943" stroke-width="3"/>
    </g>`}`;
  }
  const fine = step==='powder';
  return `<ellipse cx="192" cy="394" rx="165" ry="18" fill="#513241" opacity=".39"/>
    <path d="M64 389V176H310V389H284V257H90V389Z" fill="url(#zinc)" stroke="#513b41" stroke-width="4"/>
    <path d="M65 96H307L256 219H116Z" fill="#463e45" stroke="url(#steel)" stroke-width="10"/>
    <g transform="translate(256 57) scale(.89)">${belt(4)}</g>
    <path fill="url(#zinc)" stroke="#473541" stroke-width="3" d="M73 34H176L139 74V88H111V74Z"/>
    <path d="M71 37H178" stroke="url(#brass)" stroke-width="11"/>
    ${!fine || from==='gypsum' ? mixGrains() : ''}
    ${[-1,1].map(s=>`<g transform="translate(${186+s*41} 222)">
      <g class="millRoll" style="--spin:${-s}turn">
        <circle r="36" fill="url(#steel)" stroke="#302a36" stroke-width="11" stroke-dasharray="12 7"/>
        <circle r="23" fill="url(#brass)" stroke="#3d353a" stroke-width="3"/>
        <path d="M-15 0H15" stroke="#393442" stroke-width="9"/>
      </g></g>`).join('')}
    <rect x="72" y="360" width="228" height="33" rx="5" fill="url(#steel)" stroke="#473541" stroke-width="4"/>
    ${fine ? `<g class="ground"><g transform="translate(186 359) scale(1.19)">${powder('#d7d2bf','#8f8682')}</g></g>` : ''}
    ${plate(fine?'Xi măng':'Máy nghiền',186,384,199)}`;
}

function mixGrains() {
  return `<g class="millLoad">
    ${repeat(4,row=>repeat(5+row,i=>pellet(i,142-row*11+i*22,182-row*21)))}
    <g class="gypsum" fill="#fffde2" stroke="#ac927f" stroke-width="2">
      ${repeat(7,i=>`<path transform="translate(${119+i*20} ${111+i%3*24}) rotate(${i*38})" d="M-10-12L13-9 12 6 5 13-12 8Z"/>`)}
    </g></g>`;
}

export function factory(step,power,limestone,from) {
  if (step==='rotary') return materials + kiln(false,power);
  if (['ratio','crushed','mixed'].includes(step)) return materials + yard(step,limestone);
  if (['clinker','cooled'].includes(step)) return materials + kiln(step==='clinker');
  const animate = finishingMove(from,step);
  return materials + `<g class="${animate ? 'finishing' : ''}">${finishing(step,from)}</g>`;
}
