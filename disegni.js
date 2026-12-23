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

// Lucifero, il presentatore: personaggio inventato, elegante e un po' diavoletto
const LUCIFERO = `
<g class="coda"><path d="M160 262q34-14 20-40-7-14 2-24" stroke="#2a0410" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M185 172l9 26-12-4-11 7z" fill="#ff4a3d" stroke="#2a0410" stroke-width="4" stroke-linejoin="round" paint-order="stroke"/><path d="M160 262q34-14 20-40-7-14 2-24" stroke="#ff4a3d" stroke-width="5.500" fill="none" stroke-linecap="round"/></g>
<path d="M30 262q-2-64 40-76h60q42 12 40 76z" fill="#191922"/><path d="M130 186q42 12 40 76h-32z" fill="#0c0c12"/><path d="M32 240q4-40 40-54" stroke="#4a4a5e" stroke-width="2.500" fill="none"/>
<path d="M76 184 100 252 124 184z" fill="#8f1026"/><path d="M84 184 100 214 116 184z" fill="#e8aa84"/><path d="M80 178 100 214 86 222 70 190zM120 178 100 214 114 222 130 190z" fill="#b3152f"/><circle cx="100" cy="228" r="2" fill="#2a0410"/><circle cx="100" cy="242" r="2" fill="#2a0410"/>
<path d="M72 184 98 256 56 218 66 212 58 204zM128 184 102 256 144 218 134 212 142 204z" fill="#34343f"/><path d="M72 184 98 256M128 184 102 256" stroke="#5c5c70" stroke-width="1.500"/><path d="M136 230l16-3 1 7-5-3-4 5-4-4-4 4z" fill="#e11d2e"/>
<g class="testone"><path d="M86 146h28v36q-14 14-28 0z" fill="#d6936e"/>
<path d="M64 48Q46 38 50 12 58 30 80 34zM136 48Q154 38 150 12 142 30 120 34z" fill="#ff4a3d" stroke="#2a0410" stroke-width="2"/><path d="M56 26q4 10 14 14M144 26q-4 10-14 14" stroke="#ff8a8a" stroke-width="3" fill="none" stroke-linecap="round"/>
<ellipse cx="55" cy="104" rx="8" ry="13" fill="#d6936e"/><ellipse cx="145" cy="104" rx="8" ry="13" fill="#d6936e"/>
<path d="M56 80q0-36 44-36t44 36v32q0 22-16 38-12 14-28 14t-28-14q-16-16-16-38z" fill="#f3bb94"/><path d="M144 80v32q0 22-16 38-12 14-28 14 36-16 34-84z" fill="#e2a27b"/>
<path d="M57 112q3 24 17 38 12 14 26 14t26-14q14-14 17-38-6 14-14 18-28-10-58 0-8-4-14-18z" fill="#4a2a24" opacity=".3"/>
<path d="M53 98C44 58 62 26 104 26c38 0 54 30 43 72-3-14-7-24-13-31-26-1-46-6-60-14-9 9-17 24-21 45z" fill="#17100f"/><path d="M70 50q20-20 56-12M66 60q-6 8-8 18M88 34q22-6 40 8" stroke="#5a4038" stroke-width="3.500" fill="none" stroke-linecap="round"/>
<path d="M69 98q12-13 26-1-3 9-13 9-10 0-13-8zM131 98q-12-13-26-1 3 9 13 9 10 0 13-8z" fill="#fff"/><g class="brace"><circle cx="83" cy="97.500" r="6.500" fill="#e8001c"/><circle cx="117" cy="97.500" r="6.500" fill="#e8001c"/><circle cx="83" cy="97.500" r="3.800" fill="#ff7a1f"/><circle cx="117" cy="97.500" r="3.800" fill="#ff7a1f"/></g><path d="M83 93.500q2 4 0 8-2-4 0-8zM117 93.500q2 4 0 8-2-4 0-8z" fill="#2a0000"/><circle cx="85.500" cy="95" r="1.500" fill="#fff"/><circle cx="119.500" cy="95" r="1.500" fill="#fff"/>
<path d="M68 98q13-14 28 0M132 98q-13-14-28 0" stroke="#17100f" stroke-width="3" fill="none" stroke-linecap="round"/>
<g class="palp" fill="#e2a27b"><ellipse cx="82" cy="98" rx="14" ry="9"/><ellipse cx="118" cy="98" rx="14" ry="9"/></g>
<path d="M66 86q14-9 29 1" stroke="#17100f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M106 82q12-14 28-7" stroke="#17100f" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M101 100q-1 12 6 18-5 5-12 2" stroke="#c07f5a" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
<g class="bocca"><path d="M80 134q22 7 44-8 0 22-22 24-16 0-22-16z" fill="#6d0a1e"/><path d="M83 135q21 5 39-6 0 6-2 9-18 8-34 3z" fill="#fff"/></g><path d="M124 126q4-1 6-5" stroke="#b56f4f" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M96 158q4 3 8 0" stroke="#4a2a24" stroke-width="3" fill="none" stroke-linecap="round" opacity=".6"/></g>
<g class="braccio"><path d="M144 198q28 6 24 40l-22 4z" fill="#191922"/><path d="M151 199l17-3" stroke="#b3152f" stroke-width="7"/><circle cx="160" cy="186" r="12" fill="#f3bb94"/><rect x="153" y="158" width="14" height="46" rx="5" fill="#40404e"/><circle cx="160" cy="152" r="13" fill="#d9a441"/><path d="M149 148h22M148 154h24" stroke="#8a5f14" stroke-width="2"/><path d="M150 186h20" stroke="#0003" stroke-width="2"/></g>`;
const gino = parla => `<svg class="gino${parla ? ' parla' : ''}" viewBox="20 6 180 256" role="img" aria-label="Lucifero, il presentatore">${LUCIFERO}</svg>`;

function palco() {
  const lamp = [...Array(18)].map((_, i) => `<circle class="lampada" cx="${227 + i * 32.1}" cy="42" r="7"/><circle class="lampada" cx="${243 + i * 32.1 - 16}" cy="168" r="7"/>`).join('');
  const tenda = [0, 1, 2, 3].map(i => `<path d="M${i * 44} 0h44q6 210-${10 + i * 12} 420H${i * 30 - 20}q${20 - i * 2}-210 ${20 + i * 14}-420z" fill="${i % 2 ? '#d61f3a' : '#a80f26'}"/>`).join('');
  const podio = (x, i, c) => `<g transform="translate(${x} 262)"><svg x="0" y="-12" width="96" height="96" viewBox="0 0 100 100">${animale(i)}</svg><path d="M-6 78h108l-8 90H2z" fill="${c}"/><path d="M70 78h32l-8 90H72z" fill="#0002"/><rect x="18" y="94" width="60" height="26" rx="6" fill="#2a0410"/><circle cx="48" cy="77" r="11" fill="#ffe14a"/></g>`;
  return `<svg viewBox="0 0 1000 430" role="img" aria-label="Lo studio di Quizzarello con il presentatore e i concorrenti"><defs><linearGradient id="fondo" y2="1" x2="0"><stop stop-color="#5c0820"/><stop offset="1" stop-color="#93122f"/></linearGradient></defs>
<rect width="1000" height="430" fill="url(#fondo)"/><path d="M330 0 120 430h360zM670 0 520 430h360z" fill="#ffe14a14"/><ellipse cx="500" cy="424" rx="480" ry="52" fill="#4d0514"/>
<g fill="#ffd21f"><rect x="205" y="22" width="590" height="166" rx="34"/></g><rect x="222" y="58" width="556" height="96" rx="18" fill="#2a0410"/><g fill="#c98e00">${lamp}</g>
<text x="500" y="133" text-anchor="middle" font-family="Lilita One,Arial Rounded MT Bold,Impact,sans-serif" font-size="82" fill="#ffe14a" textLength="510" lengthAdjust="spacingAndGlyphs">QUIZZARELLO</text>
<svg x="418" y="180" width="164" height="250" viewBox="20 6 180 256" class="gino">${LUCIFERO}</svg>
${podio(200, 0, '#1763c6')}${podio(312, 5, '#7b2fb0')}${podio(598, 3, '#b34700')}${podio(710, 8, '#0b7369')}
${tenda}<g transform="matrix(-1 0 0 1 1000 0)">${tenda}</g></svg>`;
}
