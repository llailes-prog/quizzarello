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

// Lucifero, il presentatore: la versione diabolica di Lailes (stessa testa, altra espressione)
const LUCIFERO = (() => {
  const { base } = PROFILI.find(p => p.n === 'Lailes'), occhi = `<path d="M66 92q14-5 28 10-6 6-14 6-10-1-14-16zM135 90q-14-4-27 11 6 6 14 6 10-2 13-17z" fill="#fff1ec"/><g class="brace"><circle cx="82" cy="99.500" r="6.300" fill="#d40018"/><circle cx="121" cy="98.500" r="6.300" fill="#d40018"/><circle cx="82" cy="100.500" r="3.600" fill="#ff5a1f"/><circle cx="121" cy="99.500" r="3.600" fill="#ff5a1f"/></g><circle cx="82" cy="99.500" r="2.300" fill="#1a0000"/><circle cx="121" cy="98.500" r="2.300" fill="#1a0000"/><circle cx="84.500" cy="97.500" r="1.300" fill="#fff"/><circle cx="123.500" cy="96.500" r="1.300" fill="#fff"/><path d="M64 91q17-3 31 12M137 89q-16-3-30 13" stroke="#0e0b12" stroke-width="3.500" fill="none" stroke-linecap="round"/><g class="palp" fill="#d99c70"><path d="M64 89q18-4 32 13-8 8-16 7-12-2-16-20zM137 87q-18-4-31 14 8 7 16 6 12-2 15-20z"/></g>`,
    sopracciglia = `<path d="M61 78q18-2 36 15l-2 5q-16-13-34-12zM140 75q-17-2-34 17l2 5q15-13 32-14z" fill="#0e0b12"/>`,
    bocca = `<g class="bocca"><path d="M83 134q19 5 40-10-2 13-18 17-14 3-22-7z" fill="#4a0716"/><path d="M87 134.500q17 3 33-7-3 6-8 7-13 5-25 0z" fill="#fff"/></g><path d="M122 123q5-1 6-6" stroke="#8a4f34" stroke-width="2.600" fill="none" stroke-linecap="round"/>`,
    ombre = '<path d="M62 112l18 14-7 6zM138 110l-17 14 8 5z" fill="#a8694c" opacity=".35"/>',
    // la barba: un pezzo unico, brizzolata e a punta, al posto di quella dell'avatar
    barba = '<path d="M60 104q4 22 16 25 6-11 24-11t24 11q12-3 16-25v10q-2 29-19 41-9 5-21 16-12-11-21-16-17-12-19-41zM81 131q2 9 6 9h26q4-1 6-9-6-6-19-6t-19 6z" fill="#4a3a36" fill-rule="evenodd"/><path d="M71 139q7 6 14 4 6 3 15 3t15-3q7 2 14-4-3 10-11 16-9 5-18 15-9-10-18-15-8-6-11-16z" fill="#8b827e"/><path d="M84 147q7 4 16 4t16-4q-3 7-7 10-5 4-9 9-4-5-9-9-4-3-7-10z" fill="#d5cfca"/><path d="M92 153l4 7M100 154v9M108 153l-4 7M77 145l4 6M123 145l-4 6" stroke="#6f6662" stroke-width="1.500" stroke-linecap="round"/>',
    testa = base.slice(base.indexOf('<path d="M80 140h42v24')).replace(/<path d="M60 104q4 22[^>]*>/, barba).replace(/<path d="M74 146q10 5[^>]*>/, '').replace(/<path d="M87\.3 143\.7[^>]*>/, '').replace('§e', ombre + occhi).replace('§b', sopracciglia).replace('§m', bocca);
  return `
<path d="M28 262q-2-64 42-76h60q44 12 42 76z" fill="#171b2c"/><path d="M130 186q44 12 42 76h-34z" fill="#0c0f1b"/><path d="M30 240q4-40 42-54" stroke="#55556b" stroke-width="2.500" fill="none"/>
<path d="M74 182 100 256 126 182z" fill="#5c0a1a"/><path d="M85 182 100 212 115 182z" fill="#c98a62"/><path d="M80 174 100 212 84 224 66 186zM120 174 100 212 116 224 134 186z" fill="#8a1226"/><circle cx="100" cy="228" r="2" fill="#c9a24a"/><circle cx="100" cy="243" r="2" fill="#c9a24a"/>
<path d="M68 182 97 260 50 220 63 212 53 202zM132 182 103 260 150 220 137 212 147 202z" fill="#2b3148"/><path d="M68 182 97 260M132 182 103 260" stroke="#76809f" stroke-width="1.500"/><circle cx="63" cy="224" r="4.500" fill="#e8001c" stroke="#c9a24a" stroke-width="2"/>
<g class="testone"><g transform="translate(0 6)">${testa}</g></g>
<g class="braccio"><path d="M144 198q28 6 26 40l-24 4z" fill="#171b2c"/><path d="M151 199l17-3" stroke="#8a1226" stroke-width="7"/><circle cx="160" cy="186" r="12" fill="#e8b086"/><rect x="153" y="158" width="14" height="46" rx="5" fill="#40404e"/><circle cx="160" cy="152" r="13" fill="#d9a441"/><path d="M149 148h22M148 154h24" stroke="#8a5f14" stroke-width="2"/><path d="M150 186h20" stroke="#0003" stroke-width="2"/></g>`;
})();
// Luciferina, che gli dà il cambio: la versione diabolica di Vane, con la coroncina di rose nere e braci
const LUCIFERINA = (() => {
  const { base } = PROFILI.find(p => p.n === 'Vane'), buio = { '#ff6fae': '#b3001b', '#e63f8c': '#5c0010', '#f0443a': '#e8001c', '#c4231d': '#7a0010', '#fff7ee': '#2a2028', '#f3d9c8': '#e8001c', '#ff5fa2': '#c2001f', '#d62f7c': '#5c0010', '#a77bff': '#2a2028', '#7a4ae0': '#b3001b', '#ff9db8': '#8a0014', '#ee6d90': '#e8001c', '#7be0c0': '#ff8a1f', '#c79bff': '#e8001c', '#ffd66b': '#ffb400', '#86b8ff': '#ff5a1f', '#5dffb0': '#ff5a1f', '#ffd84d': '#ffb400', '#5a8bff': '#ff5a1f', '#ff7af0': '#ff2a2a', '#e4e6ee': '#e8001c', '#e8605a': '#c2001f' },
    occhio = l => `<path d="M${l * 9} -3Q${l * 20} -17 ${l * 36} -15Q${l * 33} 5 ${l * 20} 5Q${l * 11} 4 ${l * 9} -3z" fill="#fff1ec"/><circle cx="${l * 22}" cy="-5" r="7" fill="#d40018"/><circle cx="${l * 22}" cy="-4" r="4" fill="#ff5a1f"/><circle cx="${l * 22}" cy="-5" r="2.500" fill="#1a0000"/><circle cx="${l * 22 + 2.500}" cy="-7.500" r="1.400" fill="#fff"/><path d="M${l * 8} -3Q${l * 20} -18 ${l * 40} -19" stroke="#0e0b12" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    occhi = `<g transform="translate(100 103) scale(.95)"><g class="brace">${occhio(-1)}${occhio(1)}</g><g class="palp" fill="#cf9470"><path d="M-9 -3Q-20 -19 -38 -17Q-34 6 -20 6-10 5-9 -3zM9 -3Q20 -19 38 -17 34 6 20 6 10 5 9 -3z"/></g></g>`,
    sopracciglia = '<path d="M92 86Q78 70 58 72q-1-3 2-5 20-3 35 13zM108 86q14-16 34-14 1-3-2-5-20-3-35 13z" fill="#120c12"/>',
    bocca = '<g class="bocca"><path d="M76 128q14 1 22-3 5 3 8 0 12 3 24-9-4 21-24 24-22 1-30-12z" fill="#8a0014"/><path d="M82 130q22 5 43-7-6 12-20 14-15 0-23-7z" fill="#4a0716"/><path d="M84 130.500q20 4 38-5-1 4-5 6-16 5-33-1z" fill="#fffaf2"/><path d="M95 131.500h7v5q-3 2-6 0zM103 131.300l7-.8v5q-3 2-6 1z" fill="#fffaf2" stroke="#c9b0a6" stroke-width=".8"/></g><circle cx="128" cy="112" r="1.700" fill="#4a2a20"/>';
  let testa = base.slice(base.indexOf('<path d="M84 136h32v26')).replace('<path d="M80 160q20 18 40 0" stroke="#453a50" stroke-width="5" fill="none" stroke-linecap="round"/>', '').replace('§e', occhi).replace('§b', sopracciglia).replace('§m', bocca);
  for (const c in buio) testa = testa.split(c).join(buio[c]);
  return `
<path d="M50 120q-18 60-8 104h26l6-90zM150 120q18 60 8 104h-26l-6-90z" fill="#1d1516"/>
<path d="M34 262q-2-60 38-76h56q40 14 38 76z" fill="#a80a20"/><path d="M72 186q28 34 56 0l-6-8H78z" fill="#deaa85"/><path d="M68 186q4 40 32 48 28-8 32-48l14 8q-6 40-22 68H76q-16-28-22-68z" fill="#1a1218"/><path d="M72 188q6 34 28 42 22-8 28-42" stroke="#e8001c" stroke-width="2.500" fill="none"/>
<path d="M70 186Q56 168 52 150q20 6 28 34zM130 186q14-18 18-36-20 6-28 34z" fill="#c2001f"/><path d="M70 186Q56 168 52 150M130 186q14-18 18-36" stroke="#ffb400" stroke-width="1.500" fill="none"/><path d="M84 178q16 14 32 0" stroke="#c9a24a" stroke-width="2" fill="none"/><path d="M100 185l6 7-6 9-6-9z" fill="#e8001c" stroke="#c9a24a" stroke-width="1.500"/>
<g class="testone"><g transform="translate(0 10)">${testa}</g></g>
<g class="braccio"><path d="M140 200q32 4 30 38l-26 4z" fill="#a80a20"/><circle cx="160" cy="188" r="11" fill="#deaa85"/><rect x="153" y="160" width="14" height="46" rx="5" fill="#40404e"/><circle cx="160" cy="154" r="13" fill="#d9a441"/><path d="M149 150h22M148 156h24" stroke="#8a5f14" stroke-width="2"/><path d="M151 184h18M151 189h18" stroke="#0003" stroke-width="2"/><path d="M149 183l-5-3M149 189l-6 0" stroke="#e8001c" stroke-width="3.500" stroke-linecap="round"/></g>`;
})();
// chi presenta in questo momento: 0 Lucifero, 1 Luciferina
const PRESENTA = ['Lucifero', 'Luciferina'], gino = (parla, chi = 0) => `<svg class="gino${parla ? ' parla' : ''}" viewBox="24 8 154 254" role="img" aria-label="${PRESENTA[chi]}">${chi ? LUCIFERINA : LUCIFERO}</svg>`;

// I due pinscher e il bimbo che stanno davanti alla famiglia
const PINSCHER = `<svg viewBox="0 0 80 100"><path d="M60 78q16-2 14-20" stroke="#1d191c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M24 98q-4-36 16-42 22 6 22 42z" fill="#1d191c"/><path d="M32 62q8 14 16 0l2 14q-10 8-20 0z" fill="#b5642c"/><path d="M27 98q-3-12 3-18h6v18zM46 98V80h6q6 6 4 18z" fill="#1d191c"/><path d="M24 98q0-6 6-6t7 6zM45 98q0-6 6-6t7 6z" fill="#b5642c"/>
<path d="M18 30 13 2 34 18zM62 30 67 2 46 18z" fill="#1d191c"/><path d="M20 24 17 9 29 19zM60 24 63 9 51 19z" fill="#8a4a35"/><path d="M16 34q2-20 24-20t24 20q0 12-10 18-6 10-14 10t-14-10q-10-6-10-18z" fill="#1d191c"/><path d="M27 46q4-6 13-6t13 6q-3 15-13 15t-13-15z" fill="#b5642c"/><ellipse cx="29" cy="26" rx="3.500" ry="2.500" fill="#b5642c"/><ellipse cx="51" cy="26" rx="3.500" ry="2.500" fill="#b5642c"/><circle cx="30" cy="34" r="5" fill="#fff"/><circle cx="50" cy="34" r="5" fill="#fff"/><circle cx="31" cy="34.500" r="3.400" fill="#160d0c"/><circle cx="49" cy="34.500" r="3.400" fill="#160d0c"/><circle cx="30" cy="33" r="1.200" fill="#fff"/><circle cx="48" cy="33" r="1.200" fill="#fff"/><ellipse cx="40" cy="45" rx="5" ry="3.500" fill="#120a0c"/><path d="M40 48v3M33 51q7 6 14 0" stroke="#120a0c" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M37 54h6v4q-3 4-6 0z" fill="#ff7d8c"/><path d="M27 62q13 9 26 0" stroke="#e8001c" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="40" cy="69" r="4" fill="#ffe14a"/></svg>`;
const BIMBO = `<svg viewBox="0 0 90 110"><path d="M22 108q-3-36 23-38 26 2 23 38z" fill="#f4ecdc"/><path d="M24 82 10 66M66 82 80 66" stroke="#f4ecdc" stroke-width="12" stroke-linecap="round"/><path d="M24 90q3-6 2-10M66 90q-3-6-2-10" stroke="#d3c6ae" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="8" cy="62" r="6.500" fill="#f3bf9c"/><circle cx="82" cy="62" r="6.500" fill="#f3bf9c"/><path d="M34 71q11 9 22 0" stroke="#d3c6ae" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M16 108q2-14 15-12 9 3 8 12zM74 108q-2-14-15-12-9 3-8 12z" fill="#4a78b5"/>
<ellipse cx="75" cy="46" rx="6.500" ry="8.500" fill="#eab08c"/><path d="M73 42q5 1 3 8" stroke="#c98662" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M14 40Q14 10 44 10t31 30q0 14-9 24-10 10-23 10T21 65q-7-8-7-25z" fill="#f3bf9c"/>
<path d="M13 38Q9 10 38 5q30-5 40 16 5 13-1 26-5-3-7-9-2-9-7-14-7 1-13-4 1 4-1 5-10-1-17-5 1 4-1 5-12 1-18 13z" fill="#5f3f28"/><path d="M20 20q8-10 22-10M48 10q16 1 23 14M56 9q14 3 19 14M32 14q8-2 14 1" stroke="#a87442" stroke-width="2.600" fill="none" stroke-linecap="round"/>
<path d="M20 34q5-4 11-2M43 32q7-3 12 1" stroke="#7a5538" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="43" rx="5" ry="5.500" fill="#fff"/><ellipse cx="49" cy="43" rx="5.500" ry="5.500" fill="#fff"/><circle cx="25.500" cy="43" r="4" fill="#2a1712"/><circle cx="48.500" cy="43" r="4" fill="#2a1712"/><circle cx="24" cy="41.300" r="1.400" fill="#fff"/><circle cx="47" cy="41.300" r="1.400" fill="#fff"/><path d="M19 41q6-7 13 0M42 41q7-7 14 0" stroke="#3a2418" stroke-width="2" fill="none" stroke-linecap="round"/>
<g fill="#ff6f61" opacity=".42"><circle cx="20" cy="54" r="5"/><circle cx="59" cy="54" r="6"/></g><path d="M34 47q-5 5 0 7 4 1 6-2" stroke="#cf8b68" stroke-width="2.400" fill="none" stroke-linecap="round"/><path d="M24 57q14 5 28 0-2 13-14 13T24 57z" fill="#8f1f38" stroke="#c9666a" stroke-width="1.500" stroke-linejoin="round"/><path d="M26.500 58.200q11.500 3.600 23 0-1 4.200-4.500 4.500-7 1.300-14 0-3.500-.3-4.500-4.500z" fill="#fff"/><path d="M32.500 60v2.500M38 60.300v3M43.500 60v2.500" stroke="#c9b6b0" stroke-width=".8"/></svg>`;

function palco() {
  const lamp = [...Array(18)].map((_, i) => `<circle class="lampada" cx="${227 + i * 32.1}" cy="42" r="7"/><circle class="lampada" cx="${243 + i * 32.1 - 16}" cy="168" r="7"/>`).join('');
  const tenda = [0, 1, 2, 3].map(i => `<path d="M${i * 44} 0h44q6 210-${10 + i * 12} 420H${i * 30 - 20}q${20 - i * 2}-210 ${20 + i * 14}-420z" fill="${i % 2 ? '#d61f3a' : '#a80f26'}"/>`).join('');
  // Tutta la famiglia: due file per lato, con in mezzo Lucifero
  const gente = PROFILI.map((_, i) => i), meta = Math.ceil(gente.length / 2), fila = (l, y, lato, da, passo) => l.map((i, k) => `<svg x="${lato < 0 ? da + k * passo : 1000 - da - lar - k * passo}" y="${y + su}" width="${lar}" height="${lar}">${animale(i + 12, k % 3 === 1 ? 'festa' : '')}</svg>`).join(''), lar = meta > 8 ? 130 : 142, su = 142 - lar;
  const lato = (l, s) => { const d = Math.floor(l.length / 2); return fila(l.slice(0, d), 196, s, d > 4 ? 34 : 52, d > 4 ? 78 : 98) + fila(l.slice(d), 304, s, 4, l.length - d > 4 ? 83 : 101); };
  return `<svg viewBox="0 0 1000 510" role="img" aria-label="Lo studio di Quizzarello con Lucifero e tutta la famiglia"><defs><linearGradient id="fondo" y2="1" x2="0"><stop stop-color="#5c0820"/><stop offset="1" stop-color="#93122f"/></linearGradient></defs>
<rect width="1000" height="510" fill="url(#fondo)"/><path d="M330 0 120 430h360zM670 0 520 430h360z" fill="#ffe14a14"/><ellipse cx="500" cy="424" rx="480" ry="52" fill="#4d0514"/>
<g fill="#ffd21f"><rect x="205" y="22" width="590" height="166" rx="34"/></g><rect x="222" y="58" width="556" height="96" rx="18" fill="#2a0410"/><g fill="#c98e00">${lamp}</g>
<text x="500" y="133" text-anchor="middle" font-family="Lilita One,Arial Rounded MT Bold,Impact,sans-serif" font-size="82" fill="#ffe14a" textLength="510" lengthAdjust="spacingAndGlyphs">QUIZZARELLO</text>
${tenda}<g transform="matrix(-1 0 0 1 1000 0)">${tenda}</g>
${lato(gente.slice(0, meta), -1)}${lato(gente.slice(meta), 1)}
<svg x="418" y="180" width="172" height="266" viewBox="24 8 154 254" class="gino">${LUCIFERO}</svg><path d="M0 446h1000v64H0z" fill="#7a0c22"/><path d="M0 446h1000v9H0z" fill="#ffd21f"/><path d="M0 455h1000v6H0z" fill="#0003"/><svg x="318" y="408" width="76" height="95">${PINSCHER}</svg><svg x="606" y="411" width="74" height="92">${PINSCHER}</svg><svg x="452" y="390" width="94" height="115">${BIMBO}</svg></svg>`;
}
