// Cùng một đường biên cho đất, vùng vẽ và men. Đơn vị theo viewBox 400 × 400.
export const body = 'M34 36 A166 20 0 0 0 366 36 L362 76 Q361 83 351 84 L301 302 Q299 312 290 315 C258 326 142 326 110 315 Q101 312 99 302 L49 84 Q39 83 38 76Z';

function gradient(id, stops, vertical = false) {
  return `<linearGradient id="${id}" ${vertical ? 'x2="0" y2="1"' : ''}>
    ${stops.map(([x, color]) => `<stop offset="${x}" stop-color="#${color}"/>`).join('')}
  </linearGradient>`;
}

// Hạt đất cố định để đổi hướng hoặc mở lại vẫn thấy cùng bề mặt.
function flecks() {
  let seed = 217;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  let paths = '';
  for (const [color, size] of [['#a35335', .65], ['#fffefa', 1.1], ['#9d5336', 1.45]]) {
    let d = '';
    for (let i = 0; i < 520 / size; i++) {
      d += `M${Math.round(34 + random()*332)} ${Math.round(38 + random()*290)}h${(random()*size).toFixed(1)}`;
    }
    paths += `<path d="${d}" stroke="${color}" stroke-width="${size}" stroke-linecap="round"/>`;
  }
  return paths;
}

function wheel() {
  const rings = [182,174,171,160,143,139,120,106].map((r,i) =>
    `<ellipse cx="${200 + i%3}" cy="${300 + i%4}" rx="${r}" ry="${r*.254}"
      stroke="${i%2 ? '#693022' : '#ffe294'}" opacity=".55" stroke-width="${1+i%2}"/>`).join('');
  return `
    <defs>
      ${gradient('board', [[0,'773a2b'],[.04,'b85b2b'],[.15,'8d4026'],[.4,'c46a34'],[.72,'a94922'],[.96,'f5963d'],[1,'853e26']])}
      ${gradient('top', [[0,'ffbf63'],[.23,'b46434'],[.56,'a8532e'],[.85,'e78b41'],[1,'ffbe66']])}
      <radialGradient id="shadow"><stop offset=".67" stop-color="#411620" stop-opacity=".9"/><stop offset="1" stop-color="#541626" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="201" cy="354" rx="218" ry="48" fill="url(#shadow)" opacity=".7"/>
    <ellipse cx="200" cy="358" rx="153" ry="36" fill="#693127" stroke="#55232a" stroke-width="3"/>
    <path d="M10 300v32c0 70 380 70 380 0v-32Z" fill="url(#board)" stroke="#5d2930" stroke-width="3"/>
    <g fill="none" stroke-linecap="round">
      <path d="M12 322c0 68 376 68 376 0M17 340q15 15 55 20M101 368q57 12 151 6" stroke="#672929" stroke-width="2" opacity=".55"/>
      <path d="M37 344q42 23 127 23m16 12q125 2 172-24M329 353l21-7" stroke="#ffb44f" stroke-width="2" opacity=".8"/>
      <path d="M49 344v11m34 0v11m56-5v9m124-14v18m36-16v10m63-26v10" stroke="#802d20" stroke-width="4" opacity=".4"/>
      <ellipse cx="200" cy="300" rx="190" ry="51" fill="url(#top)" stroke="#893d28" stroke-width="3"/>
      <path d="M12 299C16 368 381 368 388 301" stroke="#ffcd79" stroke-width="4"/>
      ${rings}
      <path d="M260 345q83-7 111-28M28 286q14-12 69-22" stroke="#fff4ab" stroke-width="3"/>
    </g>
    <ellipse cx="209" cy="308" rx="151" ry="34" fill="url(#shadow)"/>`;
}

export function mountPot() {
  document.querySelector('#clay').innerHTML = `
    ${wheel()}
    <defs>
      ${gradient('porcelain', [[0,'efb477'],[.09,'ffdfb3'],[.25,'fff1d4'],[.45,'ffefd2'],[.65,'ffe2b9'],[.86,'eab183'],[.96,'ffd398'],[1,'fff5ca']])}
      ${gradient('inside', [[0,'a25b38'],[.25,'b57852'],[.82,'e3a06d'],[1,'ffce8a']])}
      ${gradient('lip', [[0,'ffe0a5'],[.13,'fff9de'],[.48,'ffe8bb'],[.83,'f1bc88'],[1,'ffeaac']])}
      ${gradient('shade', [[0,'a4563499'],[.2,'a4563444'],[1,'a4563400']],true)}
      <clipPath id="shape"><path d="${body}"/></clipPath>
    </defs>
    <path d="M104 300v13c0 21 192 21 192 0v-13Z" fill="url(#inside)" stroke="#703631" stroke-width="2.6"/>
    <path d="${body}" fill="url(#porcelain)" stroke="#8a492c" stroke-width="3"/>
    <g clip-path="url(#shape)">
      <path d="M44 80C46 97 354 97 356 80V114Q200 136 44 114Z" fill="url(#shade)"/>
      <path d="M34 34H366L364 77C358 101 42 101 36 77Z" fill="url(#lip)" stroke="#d19166" stroke-width="2"/>
      <path d="M38 68C38 98 365 98 363 68" fill="none" stroke="#fff5d5" stroke-width="3"/>
      <path d="M51 91l50 209q0 13 21 15" fill="none" stroke="#fff8de" stroke-width="7"/>
      <path d="M346 88l-50 216q-5 16-93 16" fill="none" stroke="#b46b4a" stroke-width="6" opacity=".28"/>
      <path d="M99 296q6 24 183 12" fill="none" stroke="#fff2cd" stroke-width="3" opacity=".55"/>
      <g opacity=".2">${flecks()}</g>
    </g>
    <ellipse cx="200" cy="36" rx="166" ry="20" fill="#fff3cf" stroke="#985133" stroke-width="2.4"/>
    <ellipse cx="200" cy="36" rx="150" ry="13.8" fill="url(#inside)" stroke="#f4bb81" stroke-width="2"/>
    <path d="M52 37C94 17 297 21 349 37C333 13 63 14 52 37" fill="#884126" opacity=".58"/>
    <path d="M38 35C41 9 323 11 354 29M46 42Q82 54 201 53" fill="none" stroke="#fffdf0" stroke-width="3"/>`;

  document.querySelector('#finish').innerHTML = `
    <defs>
      ${gradient('glass', [[0,'99e2ff88'],[.16,'fffffff0'],[.28,'fffde020'],[.52,'ffffff00'],[.85,'24739744'],[.98,'ffffffcc']])}
      <path id="star" d="M0-18Q2-2 13 0Q2 2 0 18Q-2 2-13 0Q-2-2 0-18" fill="white" stroke="#ffdc76"/>
    </defs>
    <g id="shine">
      <path d="${body}" fill="url(#glass)" opacity=".42"/>
      <g fill="white">
        <path opacity=".44" d="M63 96q17 5 54 6l16 98-46-11ZM90 201l44 10 10 81-35-10Z"/>
        <path opacity=".44" d="M339 100l-44 182-11 16q24-117 34-191Z"/>
        <path d="M43 49q32 9 87 10l5 25q-69-4-88-10ZM142 59l23 1 3 25h-22Z" opacity=".48"/>
      </g>
      <path d="M62 98l9 45m4 14 2 7M48 57l3 12M325 69q30-1 31-10M303 259l-8 32q-3 17-35 18" fill="none" stroke="white" stroke-width="6" stroke-linecap="round"/>
      <use href="#star" transform="translate(56 118) scale(1.28)"/>
      <use href="#star" transform="translate(34 150) scale(.68)"/>
      <use href="#star" transform="translate(325 202) scale(1.5)"/>
      <use href="#star" transform="translate(356 172) scale(.72)"/>
      <use href="#star" transform="translate(295 32)"/>
    </g>`;
}
