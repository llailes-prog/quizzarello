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

// Gino Lustrini, il presentatore: personaggio inventato
const GINO_DENTRO = `
<path d="M34 262q-2-66 40-76h52q42 10 40 76z" fill="#e6006f"/><path d="M118 186h8q42 10 40 76h-34z" fill="#b30057"/>
<path d="M78 186 100 236 122 186z" fill="#fff"/><path d="M78 184 98 240 62 214zM122 184 102 240 138 214z" fill="#8c0045"/>
<g fill="#ffd3ea"><circle cx="52" cy="218" r="2.5"/><circle cx="60" cy="240" r="2.5"/><circle cx="46" cy="246" r="2"/><circle cx="142" cy="222" r="2.5"/><circle cx="150" cy="244" r="2.5"/><circle cx="132" cy="250" r="2"/><circle cx="80" cy="250" r="2"/><circle cx="118" cy="254" r="2"/></g>
<path d="M80 190 98 197 80 206zM120 190 102 197 120 206z" fill="#ffe14a"/><circle cx="100" cy="198" r="5" fill="#d9a900"/>
<g class="testone"><rect x="87" y="150" width="26" height="36" rx="10" fill="#e8a27c"/>
<ellipse cx="54" cy="104" rx="9" ry="13" fill="#e8a27c"/><ellipse cx="146" cy="104" rx="9" ry="13" fill="#e8a27c"/>
<path d="M56 84q0-40 44-40t44 40v34q0 46-44 46t-44-46z" fill="#ffc09a"/><path d="M144 84v34q0 46-44 46-8 0-14-2 40-10 42-78z" fill="#f0a67f"/>
<path d="M50 92C38 34 78 10 108 18c36-14 60 26 44 74-4-18-12-28-22-32-26 8-48 4-58-4-10 6-18 18-22 36z" fill="#3b1420"/><path d="M66 48q22-24 58-14-34 0-50 20z" fill="#6d2a3c"/>
<circle cx="82" cy="96" r="11" fill="#fff"/><circle cx="118" cy="96" r="11" fill="#fff"/><circle cx="84" cy="97" r="5.5" fill="#241018"/><circle cx="120" cy="97" r="5.5" fill="#241018"/><circle cx="82" cy="95" r="1.8" fill="#fff"/><circle cx="118" cy="95" r="1.8" fill="#fff"/>
<g class="palp" fill="#f0a67f"><circle cx="82" cy="96" r="11.5"/><circle cx="118" cy="96" r="11.5"/></g>
<path d="M68 79q12-10 25-2M107 77q13-8 25 2" stroke="#3b1420" stroke-width="5" fill="none" stroke-linecap="round"/>
<g class="bocca"><path d="M78 134h44q-4 22-22 22t-22-22z" fill="#7a0f24"/><path d="M81 134h38l-2 7H83z" fill="#fff"/></g>
<path d="M100 106q9 12 0 14-9-2 0-14z" fill="#e0906a"/><path d="M100 124c-8-8-28-2-36 8 14 0 26 4 36-2 10 6 22 2 36 2-8-10-28-16-36-8z" fill="#3b1420"/></g>
<g class="braccio"><path d="M146 196q26 8 22 40l-20 2z" fill="#e6006f"/><circle cx="160" cy="184" r="12" fill="#ffc09a"/><rect x="153" y="156" width="14" height="46" rx="5" fill="#2b2b35"/><circle cx="160" cy="150" r="13" fill="#b9bdc9"/><path d="M149 146h22M148 152h24" stroke="#7c8191" stroke-width="2"/></g>`;
const gino = parla => `<svg class="gino${parla ? ' parla' : ''}" viewBox="26 8 152 254" role="img" aria-label="Gino Lustrini, il presentatore">${GINO_DENTRO}</svg>`;

function palco() {
  const lamp = [...Array(18)].map((_, i) => `<circle class="lampada" cx="${227 + i * 32.1}" cy="42" r="7"/><circle class="lampada" cx="${243 + i * 32.1 - 16}" cy="168" r="7"/>`).join('');
  const tenda = [0, 1, 2, 3].map(i => `<path d="M${i * 44} 0h44q6 210-${10 + i * 12} 420H${i * 30 - 20}q${20 - i * 2}-210 ${20 + i * 14}-420z" fill="${i % 2 ? '#d61f3a' : '#a80f26'}"/>`).join('');
  const podio = (x, i, c) => `<g transform="translate(${x} 262)"><svg x="0" y="-12" width="96" height="96" viewBox="0 0 100 100">${animale(i)}</svg><path d="M-6 78h108l-8 90H2z" fill="${c}"/><path d="M70 78h32l-8 90H72z" fill="#0002"/><rect x="18" y="94" width="60" height="26" rx="6" fill="#2a0410"/><circle cx="48" cy="77" r="11" fill="#ffe14a"/></g>`;
  return `<svg viewBox="0 0 1000 430" role="img" aria-label="Lo studio di Quizzarello con il presentatore e i concorrenti"><defs><linearGradient id="fondo" y2="1" x2="0"><stop stop-color="#5c0820"/><stop offset="1" stop-color="#93122f"/></linearGradient></defs>
<rect width="1000" height="430" fill="url(#fondo)"/><path d="M330 0 120 430h360zM670 0 520 430h360z" fill="#ffe14a14"/><ellipse cx="500" cy="424" rx="480" ry="52" fill="#4d0514"/>
<g fill="#ffd21f"><rect x="205" y="22" width="590" height="166" rx="34"/></g><rect x="222" y="58" width="556" height="96" rx="18" fill="#2a0410"/><g fill="#c98e00">${lamp}</g>
<text x="500" y="133" text-anchor="middle" font-family="Lilita One,Arial Rounded MT Bold,Impact,sans-serif" font-size="82" fill="#ffe14a" textLength="510" lengthAdjust="spacingAndGlyphs">QUIZZARELLO</text>
<svg x="418" y="180" width="164" height="250" viewBox="26 8 152 254" class="gino">${GINO_DENTRO}</svg>
${podio(200, 0, '#1763c6')}${podio(312, 5, '#7b2fb0')}${podio(598, 3, '#b34700')}${podio(710, 8, '#0b7369')}
${tenda}<g transform="matrix(-1 0 0 1 1000 0)">${tenda}</g></svg>`;
}
