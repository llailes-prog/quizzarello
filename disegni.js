// Personaggi e scenografia, tutti disegnati in SVG.
const COLORI = ['#1763c6', '#b34700', '#0b7a4b', '#7b2fb0', '#c2185b', '#0b7369', '#c62828', '#8a5a00', '#d1006c'];

const ANIMALI = [
  ['Gatto', '#f59a3c', 'punte', '#fff1dc'], ['Orso', '#8d5a3b', 'tonde', '#e3bd97'], ['Volpe', '#e4572e', 'punte', '#fff'],
  ['Rana', '#63b84a', 'occhi', '#c9ecb0'], ['Panda', '#fbfbfb', 'tonde', '#fff', '#26232b'], ['Coniglio', '#cfc6dc', 'lunghe', '#fff'],
  ['Gufo', '#a9743f', 'ciuffi', '#f3dcb5'], ['Maiale', '#f7a1b5', 'punte', '#ffd0db'], ['Leone', '#f6bf4f', 'criniera', '#fff0cc'],
  ['Pinguino', '#2f3a56', 'niente', '#fff'], ['Robot', '#8fb3c4', 'antenna', '#dcecf3'], ['Alieno', '#9be15d', 'antenne', '#c8f5a3']
];

function animale(i, umore) {
  if (PROFILI[i - 12]) return persona(PROFILI[i - 12], umore);
  const [nome, c, o, m, scuro] = ANIMALI[i] || ANIMALI[0], oc = scuro || c, r = o === 'antenna' ? 14 : 34;
  const orecchie = {
    punte: `<path d="M20 44 22 8 48 26zM80 44 78 8 52 26z" fill="${oc}"/><path d="M27 32 27 18 38 26zM73 32 73 18 62 26z" fill="${m}"/>`,
    tonde: `<circle cx="24" cy="25" r="14" fill="${oc}"/><circle cx="76" cy="25" r="14" fill="${oc}"/>`,
    lunghe: `<ellipse cx="36" cy="20" rx="9" ry="22" fill="${c}"/><ellipse cx="64" cy="20" rx="9" ry="22" fill="${c}"/><ellipse cx="36" cy="22" rx="4" ry="15" fill="#f7a1b5"/><ellipse cx="64" cy="22" rx="4" ry="15" fill="#f7a1b5"/>`,
    ciuffi: `<path d="M18 40 16 12 44 24zM82 40 84 12 56 24z" fill="${c}"/>`,
    criniera: `<g fill="#b8651b">${[...Array(12)].map((_, k) => `<circle cx="${50 + 35 * Math.cos(k * .5236)}" cy="${56 + 35 * Math.sin(k * .5236)}" r="12"/>`).join('')}</g>`,
    occhi: `<circle cx="32" cy="28" r="15" fill="${c}"/><circle cx="68" cy="28" r="15" fill="${c}"/>`,
    antenna: `<path d="M50 24V8" stroke="#5d7f90" stroke-width="5"/><circle cx="50" cy="8" r="7" fill="#ff5b5b"/>`,
    antenne: `<path d="M36 28 26 8M64 28 74 8" stroke="${c}" stroke-width="5"/><circle cx="26" cy="9" r="6" fill="#ff7ad1"/><circle cx="74" cy="9" r="6" fill="#ff7ad1"/>`
  }[o] || '';
  const y = o === 'occhi' ? 28 : 50, dx = o === 'occhi' ? 18 : 15;
  const mus = nome === 'Pinguino' ? `<path d="M50 40C28 22 18 62 34 82q16 10 32 0C82 62 72 22 50 40z" fill="#fff"/>` : `<ellipse cx="50" cy="70" rx="19" ry="14" fill="${m}"/>`;
  const macchie = nome === 'Panda' ? `<ellipse cx="34" cy="51" rx="10" ry="12" fill="${scuro}"/><ellipse cx="66" cy="51" rx="10" ry="12" fill="${scuro}"/>` : '';
  const naso = nome === 'Pinguino' || nome === 'Gufo' ? '<path d="M42 59h16l-8 11z" fill="#ff9d1e"/>' : nome === 'Maiale' ? '<ellipse cx="50" cy="65" rx="11" ry="8" fill="#e87994"/><circle cx="46" cy="65" r="2" fill="#7a2a3e"/><circle cx="54" cy="65" r="2" fill="#7a2a3e"/>' : o === 'antenna' || o === 'antenne' || o === 'occhi' ? '' : '<path d="M44 61h12l-6 7z" fill="#2a0410"/>';
  const bocca = { giu: 'M40 81q10-8 20 0', rabbia: 'M39 81q5.500-7 11 0 5.500-7 11 0', oh: 'M50 73a4.500 5.500 0 1 0 .1 0z', festa: 'M37 73h26q-2 13-13 13t-13-13z' }[umore] || 'M39 75q11 11 22 0', piena = umore === 'festa' || umore === 'oh' ? '#8f1f38' : 'none';
  const cigli = { giu: [6, 0], rabbia: [-6, 3], oh: [-2, -6] }[umore], sopr = cigli ? `<path d="M${40 - dx} ${y - 11 + cigli[0] / 2 + cigli[1]}l18 ${-cigli[0]}M${60 + dx} ${y - 11 + cigli[0] / 2 + cigli[1]}l-18 ${-cigli[0]}" stroke="#2a0410" stroke-width="4" stroke-linecap="round"/>` : '';
  return `<svg class="av" viewBox="0 0 100 100" role="img" aria-label="${nome}">${orecchie}<rect x="16" y="22" width="68" height="68" rx="${r}" fill="${c}"/><path d="M84 56v0a34 34 0 0 1-60 22q34 4 60-22z" fill="#0001"/>${macchie}${mus}
<circle cx="${50 - dx}" cy="${y}" r="7.5" fill="#fff"/><circle cx="${50 + dx}" cy="${y}" r="7.5" fill="#fff"/><circle cx="${51 - dx}" cy="${y + 1}" r="4.2" fill="#1c0a10"/><circle cx="${51 + dx}" cy="${y + 1}" r="4.2" fill="#1c0a10"/><circle cx="${49.5 - dx}" cy="${y - 1}" r="1.4" fill="#fff"/><circle cx="${49.5 + dx}" cy="${y - 1}" r="1.4" fill="#fff"/>
${naso}${sopr}<path d="${bocca}" fill="${piena}" stroke="#2a0410" stroke-width="3" stroke-linecap="round"/></svg>`;
}

// Lucifero, il presentatore: personaggio inventato, bello e perfido
const LUCIFERO = `
<path d="M28 262q-2-64 42-76h60q44 12 42 76z" fill="#171b2c"/><path d="M130 186q44 12 42 76h-34z" fill="#0c0f1b"/><path d="M30 240q4-40 42-54" stroke="#55556b" stroke-width="2.500" fill="none"/>
<path d="M74 182 100 256 126 182z" fill="#5c0a1a"/><path d="M85 182 100 212 115 182z" fill="#e2ab86"/><path d="M80 174 100 212 84 224 66 186zM120 174 100 212 116 224 134 186z" fill="#8a1226"/><circle cx="100" cy="228" r="2" fill="#c9a24a"/><circle cx="100" cy="243" r="2" fill="#c9a24a"/>
<path d="M68 182 97 260 50 220 63 212 53 202zM132 182 103 260 150 220 137 212 147 202z" fill="#2b3148"/><path d="M68 182 97 260M132 182 103 260" stroke="#76809f" stroke-width="1.500"/><circle cx="63" cy="224" r="4.500" fill="#e8001c" stroke="#c9a24a" stroke-width="2"/>
<g class="testone"><path d="M85 142h30v38q-15 16-30 0z" fill="#c78a66"/><path d="M85 152q14 16 30 6v10q-16 8-30-6z" fill="#0003"/>
<ellipse cx="56" cy="102" rx="7" ry="13" fill="#d99c76"/><ellipse cx="144" cy="102" rx="7" ry="13" fill="#c78a66"/>
<path d="M57 74q2-34 43-34t43 34v30q0 16-10 30l-21 24q-12 9-24 0l-21-24q-10-14-10-30z" fill="#efbd98"/><path d="M143 74v30q0 16-10 30l-21 24q-6 5-12 5 10-16 12-34 18-20 20-60z" fill="#d99c76"/>
<path d="M61 118l22 13-9 5zM139 118l-22 13 9 5z" fill="#a8694c" opacity=".38"/><path d="M62 124q4 10 14 20l14 14q10 7 20 0l14-14q10-10 14-20-5 14-18 16-20-7-40 0-13-2-18-16z" fill="#3a2420" opacity=".34"/>
<path d="M55 104C42 62 54 20 98 16c10-7 26-4 32 4 24 8 24 48 15 84-3-16-4-28-11-38-22 2-44-4-56-14 2 6 0 10-4 14-10 8-15 20-19 38z" fill="#120d12"/><path d="M64 60q8-28 38-34 18-4 34 10M80 46q18-16 44-6M62 78q2-12 8-18M140 78q0-14-6-24" stroke="#4d3a44" stroke-width="3.500" fill="none" stroke-linecap="round"/>
<path d="M66 95q14-6 28 9-6 6-14 6-9-1-14-15zM134 95q-14-6-28 9 6 6 14 6 9-1 14-15z" fill="#fff1ec"/><g class="brace"><circle cx="82" cy="101.500" r="6.400" fill="#d40018"/><circle cx="118" cy="101.500" r="6.400" fill="#d40018"/><circle cx="82" cy="102.500" r="3.600" fill="#ff5a1f"/><circle cx="118" cy="102.500" r="3.600" fill="#ff5a1f"/></g><circle cx="82" cy="101.500" r="2.300" fill="#1a0000"/><circle cx="118" cy="101.500" r="2.300" fill="#1a0000"/><circle cx="84.500" cy="99.500" r="1.300" fill="#fff"/><circle cx="120.500" cy="99.500" r="1.300" fill="#fff"/>
<path d="M62 88q16-2 34 16-14-9-30-9zM138 88q-16-2-34 16 14-9 30-9z" fill="#d99c76"/><path d="M64 94q16-4 31 11M136 94q-16-4-31 11" stroke="#0e0b12" stroke-width="3.500" fill="none" stroke-linecap="round"/><path d="M72 112q8 4 16 0M128 112q-8 4-16 0" stroke="#b98466" stroke-width="2" fill="none" stroke-linecap="round"/>
<g class="palp" fill="#d99c76"><path d="M64 92q18-4 32 13-8 8-16 7-12-2-16-20zM136 92q-18-4-32 13 8 8 16 7 12-2 16-20z"/></g>
<path d="M62 82q17-3 33 14l-1 4q-15-12-32-12zM138 70q-15 1-31 24l1 5q14-18 32-22z" fill="#0e0b12"/><path d="M97 90l2 8M104 88l-1 9" stroke="#b98466" stroke-width="2" stroke-linecap="round" opacity=".6"/>
<path d="M102 100l5 19q-3 5-8 4l-6-2" stroke="#b07a5c" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<g class="bocca"><path d="M80 139q22 5 46-13-2 13-20 18-16 3-26-5z" fill="#4a0716"/><path d="M85 139.500q19 3 37-9-3 6-8 8-14 6-29 1z" fill="#fff"/></g><path d="M125 126q5-2 6-8" stroke="#a8694c" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M80 138q-3 0-4-2" stroke="#a8694c" stroke-width="2.500" fill="none" stroke-linecap="round"/><path d="M95 161q5 3 10 0" stroke="#8a5a44" stroke-width="2.500" fill="none" stroke-linecap="round"/></g>
<g class="braccio"><path d="M144 198q28 6 26 40l-24 4z" fill="#171b2c"/><path d="M151 199l17-3" stroke="#8a1226" stroke-width="7"/><circle cx="160" cy="186" r="12" fill="#efbd98"/><rect x="153" y="158" width="14" height="46" rx="5" fill="#40404e"/><circle cx="160" cy="152" r="13" fill="#d9a441"/><path d="M149 148h22M148 154h24" stroke="#8a5f14" stroke-width="2"/><path d="M150 186h20" stroke="#0003" stroke-width="2"/></g>`;
const gino = parla => `<svg class="gino${parla ? ' parla' : ''}" viewBox="24 8 154 254" role="img" aria-label="Lucifero, il presentatore">${LUCIFERO}</svg>`;

function palco() {
  const lamp = [...Array(18)].map((_, i) => `<circle class="lampada" cx="${227 + i * 32.1}" cy="42" r="7"/><circle class="lampada" cx="${243 + i * 32.1 - 16}" cy="168" r="7"/>`).join('');
  const tenda = [0, 1, 2, 3].map(i => `<path d="M${i * 44} 0h44q6 210-${10 + i * 12} 420H${i * 30 - 20}q${20 - i * 2}-210 ${20 + i * 14}-420z" fill="${i % 2 ? '#d61f3a' : '#a80f26'}"/>`).join('');
  const podio = (x, i, c) => `<g transform="translate(${x} 262)"><svg x="0" y="-12" width="96" height="96" viewBox="0 0 100 100">${animale(i)}</svg><path d="M-6 78h108l-8 90H2z" fill="${c}"/><path d="M70 78h32l-8 90H72z" fill="#0002"/><rect x="18" y="94" width="60" height="26" rx="6" fill="#2a0410"/><circle cx="48" cy="77" r="11" fill="#ffe14a"/></g>`;
  return `<svg viewBox="0 0 1000 430" role="img" aria-label="Lo studio di Quizzarello con il presentatore e i concorrenti"><defs><linearGradient id="fondo" y2="1" x2="0"><stop stop-color="#5c0820"/><stop offset="1" stop-color="#93122f"/></linearGradient></defs>
<rect width="1000" height="430" fill="url(#fondo)"/><path d="M330 0 120 430h360zM670 0 520 430h360z" fill="#ffe14a14"/><ellipse cx="500" cy="424" rx="480" ry="52" fill="#4d0514"/>
<g fill="#ffd21f"><rect x="205" y="22" width="590" height="166" rx="34"/></g><rect x="222" y="58" width="556" height="96" rx="18" fill="#2a0410"/><g fill="#c98e00">${lamp}</g>
<text x="500" y="133" text-anchor="middle" font-family="Lilita One,Arial Rounded MT Bold,Impact,sans-serif" font-size="82" fill="#ffe14a" textLength="510" lengthAdjust="spacingAndGlyphs">QUIZZARELLO</text>
<svg x="418" y="180" width="164" height="250" viewBox="24 8 154 254" class="gino">${LUCIFERO}</svg>
${podio(200, 0, '#1763c6')}${podio(312, 5, '#7b2fb0')}${podio(598, 3, '#b34700')}${podio(710, 8, '#0b7369')}
${tenda}<g transform="matrix(-1 0 0 1 1000 0)">${tenda}</g></svg>`;
}
