// Manche con le mani: loghi, coppie da collegare, disegni col dito. Qui domande, schermate e tocchi; punti e tempi stanno in gioco.js.
Object.assign(CATEGORIE, { 19: 'Indovina il marchio', 20: 'Collega le coppie', 21: 'Chi l\'ha disegnato?', 22: 'Chi l\'ha detto?', 23: 'Continua tu', 24: 'La canzone in emoji', 25: 'Che film è?', 26: 'Chi è questo attore?' });
Object.assign(COLORI, { 19: '#c62828', 20: '#1763c6', 21: '#7b2fb0', 22: '#8a5a00', 23: '#0b7a4b', 24: '#b0005c', 25: '#0a5f8a', 26: '#a13a00' });
const nuovi = (l, chiave) => { let n = l.filter(x => !usate.has(chiave(x))); if (!n.length) { l.forEach(x => usate.delete(chiave(x))); n = l; } const x = caso(n); segna(chiave(x)); return x; };
function pescaLogo(modo, diff) {
  const facile = modo === 'ragazzi' || diff === 'leggera', liv = facile ? 1 : caso(diff === 'tosta' ? [2, 2, 3] : [1, 1, 2, 2, 3]);
  const x = nuovi(LOGHI.filter(l => l[2] === liv), l => 'l:' + l[0]), [, t, altri] = GRUPPI_LOGHI[x[1]];
  const o = mescola([x[0], ...mescola([...LOGHI.filter(l => l[1] === x[1] && l !== x && !PARENTI.some(c => c.includes(l[0]) && c.includes(x[0]))).map(l => l[0]), ...altri]).slice(0, 3)]), ok = o.indexOf(x[0]);
  return { c: 19, t, o, ok, lg: LOGHI.indexOf(x) + 1, vela: facile ? 0 : diff === 'tosta' ? 2 : 1, via: mescola([0, 1, 2, 3].filter(i => i !== ok)).slice(0, 2) };
}
function pescaCoppie(modo, diff) {
  const x = nuovi(COPPIE.filter(c => modo === 'ragazzi' ? c.d < 3 : diff === 'leggera' ? c.d < 3 : diff === 'tosta' ? c.d > 1 : true), c => 'c:' + c.t), l = mescola(x.l).slice(0, 4), dx = mescola([0, 1, 2, 3]);
  return { c: 20, t: x.t, o: l.map(y => y[0]), dx: dx.map(i => l[i][1]), ord: [0, 1, 2, 3].map(i => dx.indexOf(i)), ok: -5 };
}
const daContinuare = modo => nuovi(modo === 'adulti' ? [...INIZI.tutti, ...INIZI.grandi] : INIZI.tutti, x => 's:' + x);
const daDisegnare = modo => nuovi(modo === 'adulti' ? [...DA_DISEGNARE.tutti, ...DA_DISEGNARE.grandi] : DA_DISEGNARE.tutti, x => 'g:' + x);
function pescaDisegno() { // un disegno (o un finale scritto) non ancora mostrato; se non ce ne sono la domanda salta
  const l = G.p.filter(p => (G.fogli || {})[p.id] && !G.mostrati.includes(p.id)); if (!l.length || G.p.length < 3) return null;
  // si sceglie fra tutti quelli che giocano, sempre nello stesso ordine
  const a = caso(l), o = G.p.filter(p => p === a || vivo(p) || (G.fogli || {})[p.id]), ids = o.map(p => p.id); G.mostrati.push(a.id); G.chi = a.id;
  if (G.scritti) return { c: 23, t: `${G.tema} «${G.fogli[a.id]}»`, o: o.map(p => p.n), ids, ok: o.indexOf(a) };
  return { c: 21, t: `Tema: ${G.tema}. Chi è l'artista?`, o: o.map(p => p.n), ids, ok: o.indexOf(a), dis: G.fogli[a.id] };
}

// quattro possibilità: quella giusta, due sbagliate da togliere con "50 e 50"
const quattro = (giusta, altri) => { const o = mescola([giusta, ...altri]), ok = o.indexOf(giusta); return { o, ok, via: mescola([0, 1, 2, 3].filter(i => i !== ok)).slice(0, 2) }; };
function pescaFilm(modo, diff) {
  const facile = modo === 'ragazzi' || diff === 'leggera', x = nuovi(PELLICOLE.filter(f => !facile || f.d === 1), f => 'f:' + f.t);
  return { c: 25, t: 'Che film si nasconde qui?', ...quattro(x.t, x.no), film: PELLICOLE.indexOf(x) + 1 };
}
function pescaAttore(modo, diff) {
  const facile = modo === 'ragazzi' || diff === 'leggera', x = nuovi(ATTORI.filter(a => !facile || a.d === 1), a => 'a:' + a.n);
  // gli altri tre: uomini con uomini, donne con donne, stesso cinema ed età vicina
  const altri = mescola(ATTORI.filter(a => a !== x && a.g === x.g).sort((a, b) => (a.it !== x.it) * 100 + Math.abs(a.nato - x.nato) - (b.it !== x.it) * 100 - Math.abs(b.nato - x.nato)).slice(0, 6)).slice(0, 3).map(a => a.n);
  return { c: 26, t: x.g === 'f' ? 'Chi è questa attrice?' : 'Chi è questo attore?', ...quattro(x.n, altri), att: ATTORI.indexOf(x) + 1, nota: `Foto: ${x.a}, ${x.l}, da Wikimedia Commons` };
}

/* ---------- loghi ---------- */
// marchi della stessa casa: mai insieme fra le risposte, se no sembrano giusti tutti e due
const PARENTI = [['Apple', 'Safari', 'Beats'], ['Google', 'Google Chrome', 'Android'], ['Windows', 'Internet Explorer'], ['Nike', 'Air Jordan']];
let svelato = { k: '', da: 0 };
// un orologio solo per domanda: se la scena si ridisegna (risposta data, pausa) la sfocatura non torna indietro
function daQuanto() {
  const k = S.id + '.' + S.n; if (svelato.k !== k) svelato = { k, da: Date.now() - (S.f === 'dom' && S.lim ? Math.max(0, S.lim * 1000 - num(S.resta)) : 0) };
  return Date.now() - svelato.da;
}
function vistaLogo(q, es) {
  const l = LOGHI[q.lg - 1]; if (!l) return '';
  return `<div class="logo ${es ? 'vero' : 'v' + num(q.vela)}" style="--gia:-${daQuanto()}ms"><svg viewBox="${l[4]}" aria-label="${es ? 'Marchio di ' + E(l[0]) : 'Simbolo da indovinare'}"><path fill="#${l[3]}" d="${l[5]}"/></svg></div>`;
}

/* ---------- attori ---------- */
const fotoDi = n => `foto/${String(n).padStart(2, '0')}.jpg?v=${VERSIONE}`;
function vistaAttore(q, es) {
  const a = ATTORI[q.att - 1]; if (!a) return '';
  return `<div class="attore ${es ? 'vero' : 'velato'}" style="--gia:-${daQuanto()}ms;--fino:${Math.max(8, num(S.lim) - 5)}s"><img src="${fotoDi(q.att)}" alt="${es ? E(a.n) : 'Volto da riconoscere'}" draggable="false" data-in="${a.n.split(' ').map(x => x[0]).join('. ')}." onerror="fotoPersa(this)"></div>`;
}
// se la foto non arriva si riprova una volta, poi si gioca con le iniziali
function fotoPersa(i) { if (!i.dataset.r) { i.dataset.r = 1; i.src += '&r=1'; } else i.parentNode.innerHTML = `<b class="iniziali">${E(i.dataset.in)}</b>`; }
const crediti = () => `<div class="crediti"><p>Le foto degli attori vengono da Wikimedia Commons e si possono usare liberamente citando l'autore. Sono state ritagliate e rimpicciolite; nel gioco partono sfocate. Le persone ritratte non hanno niente a che fare con Quizzarello.</p>${ATTORI.map(a => `<p><b>${E(a.n)}</b><br>Foto di ${E(a.a)}. <a href="${E(a.p)}" target="_blank" rel="noopener">Originale</a>, ${a.lu ? `<a href="${E(a.lu)}" target="_blank" rel="noopener">${E(a.l)}</a>` : E(a.l)}</p>`).join('')}<p>I disegni di "Che film è?" sono fatti da noi: solo oggetti, niente immagini dei film.</p></div>`;

/* ---------- coppie ---------- */
let lacci = { n: -1, m: [] }, presa = null;
const legami = () => lacci.n === S.n ? lacci : lacci = { n: S.n, m: [-1, -1, -1, -1], su: null };
function vistaCoppie(q, es, p, m) {
  const testa = `<div class="dq" style="--cat:${COLORI[20]}"><p>${CATEGORIE[20]}</p><h3>${E(q.t)}</h3></div>`;
  if (es) {
    const e = p && S.es[p[0]], suo = e && e[3];
    return `${testa}<div class="ris fila">${q.ord.map((x, i) => `<div class="r ${suo ? (suo[i] === x ? 'si' : 'no mancata') : 'r' + i}"><span>${E(q.o[i])}</span><em>${E(q.dx[x])}</em></div>`).join('')}</div>${quantiPosti()}${e ? `<p class="esito faccia">${animale(p[2], umore(e, p))}<span>${e[1] ? '+' + num(e[1]) + ' punti!' : 'Niente punti'}${dettaglio(e)}</span></p><p class="nota">${suo ? num(e[0]) + ' coppie giuste su 4' : 'Tempo scaduto'}</p>` : ''}`;
  }
  const inviato = !!m.o, pezzo = (t, i, l) => p ? `<button class="r${i} ${l}" data-lato="${l}" data-i="${i}" ${inviato ? 'disabled' : ''}>${E(t)}</button>` : `<div class="r r${i}">${E(t)}</div>`;
  return `${testa}<div class="tempo"><i></i></div><div class="coppie ${p ? 'mani' : ''}"><svg></svg><div>${q.o.map((t, i) => pezzo(t, i, 'sx')).join('')}</div><div>${q.dx.map((t, i) => pezzo(t, i, 'dx')).join('')}</div></div>${!p ? '<p class="nota">Unitele sul telefono: trascinate il dito da una casella all\'altra.</p>' : inviato ? '<p class="esito">Coppie inviate!</p>' : `<div class="aiuti"><span id="quante" class="nota"></span>${bott('coppiefatte', 'Conferma', 'pic due')}</div>`}`;
}
const FILI = ['#7fb8ff', '#ffb27a', '#d6a2ff', '#6fe3d6'];
function fili(x, y) { // ridisegna i collegamenti (e quello sotto il dito)
  const box = document.querySelector('.coppie.mani'); if (!box || !S.q) return;
  const L = legami(), r = box.getBoundingClientRect(), m = mio.n === S.n && mio.o || L.m, c = (l, i) => { const b = box.querySelector(`[data-lato=${l}][data-i="${i}"]`).getBoundingClientRect(); return [(l === 'sx' ? b.right : b.left) - r.left, b.top + b.height / 2 - r.top]; };
  const filo = (a, b, i) => `<path d="M${a.join(' ')}L${b.join(' ')}" stroke="${FILI[i]}"/><circle cx="${a[0]}" cy="${a[1]}" r="7" fill="${FILI[i]}"/><circle cx="${b[0]}" cy="${b[1]}" r="7" fill="${FILI[i]}"/>`;
  let h = m.map((d, i) => d >= 0 ? filo(c('sx', i), c('dx', d), i) : '').join('');
  if (presa && x !== undefined) h += filo(c(presa.l, presa.i), [x - r.left, y - r.top], presa.l === 'sx' ? presa.i : 0);
  box.querySelector('svg').innerHTML = h;
  box.querySelectorAll('button').forEach(b => { const i = +b.dataset.i, l = b.dataset.lato; b.classList.toggle('scelta', !!L.su && L.su.l === l && L.su.i === i); b.style.outlineColor = l === 'dx' && m.includes(i) ? FILI[m.indexOf(i)] : ''; b.classList.toggle('presa', l === 'dx' ? m.includes(i) : m[i] >= 0); });
  const n = m.filter(d => d >= 0).length, q = document.getElementById('quante'); if (q) q.textContent = n < 4 ? `${n} su 4` : 'Tutte unite!';
  const ok = document.querySelector('[data-a=coppiefatte]'); if (ok) ok.disabled = n < 4;
}
function lega(a, b) { // a e b: { l: lato, i: indice }
  if (a.l === b.l) return false; const L = legami(), s = a.l === 'sx' ? a.i : b.i, d = a.l === 'dx' ? a.i : b.i;
  L.m = L.m.map(x => x === d ? -1 : x); L.m[s] = d; L.su = null; SUONI.tocco(); try { navigator.vibrate?.(20); } catch {} return true;
}
const casella = e => { const b = e?.closest?.('.coppie.mani button:not([disabled])'); return b ? { l: b.dataset.lato, i: +b.dataset.i } : null; };
document.addEventListener('pointerdown', e => { const b = casella(e.target); if (!b || presa) return; presa = { ...b, id: e.pointerId, x: e.clientX, y: e.clientY }; try { e.target.releasePointerCapture(e.pointerId); } catch {} });
document.addEventListener('pointermove', e => { if (presa && e.pointerId === presa.id && S?.q?.dx) fili(e.clientX, e.clientY); });
document.addEventListener('pointerup', e => {
  if (!presa || e.pointerId !== presa.id) return; const da = presa; presa = null; if (!S?.q?.dx || S.f !== 'dom') return;
  const a = casella(document.elementFromPoint(e.clientX, e.clientY)), L = legami();
  if (a && a.l === da.l && a.i === da.i) { if (!(L.su && lega(L.su, a))) L.su = L.su && L.su.l === a.l && L.su.i === a.i ? null : { l: a.l, i: a.i }; } // solo un tocco: prima una casella, poi l'altra
  else if (a) lega(da, a);
  fili();
});
document.addEventListener('pointercancel', () => { if (presa) { presa = null; if (S?.q?.dx) fili(); } });
addEventListener('resize', () => { if (document.querySelector('.coppie.mani')) fili(); });

/* ---------- disegni ---------- */
// Un disegno è testo: colore + coppie di caratteri (x, y da 0 a 89), tratti separati da ";". Al massimo 2600 caratteri, così passa in un messaggio solo.
const PENNE = ['#1d1d24', '#e5243f', '#1763c6', '#0b9a5b', '#f08a00'], FOGLIO = 2600;
const VALIDI = [...Array(92)].map((_, i) => String.fromCharCode(35 + i)).filter(c => c !== ';' && c !== '\\').join('');
const foglioOk = t => typeof t === 'string' && t.length > 4 && t.length <= FOGLIO && [...t].every(c => c === ';' || VALIDI.includes(c));
const segniDi = t => String(t).split(';').filter(x => x.length > 2).map(x => { const p = []; for (let i = 1; i + 1 < x.length; i += 2) p.push([VALIDI.indexOf(x[i]), VALIDI.indexOf(x[i + 1])]); return [+x[0] || 0, p]; });
const lineaSvg = ([c, p]) => { let d = `M${p[0].join(' ')}`; if (p.length < 2) d += 'l.1 0'; else { for (let i = 1; i < p.length - 1; i++) d += `Q${p[i].join(' ')} ${(p[i][0] + p[i + 1][0]) / 2} ${(p[i][1] + p[i + 1][1]) / 2}`; d += `L${p[p.length - 1].join(' ')}`; } return `<path d="${d}" stroke="${PENNE[c] || PENNE[0]}"/>`; };
const foglioSvg = t => `<svg class="foglio" viewBox="-2 -2 93 93" aria-label="Disegno">${segniDi(t).map(lineaSvg).join('')}</svg>`;
let foglio = { n: -1, t: [], c: 0 }, penna = null;
// il disegno a metà resta sul telefono: se la pagina si ricarica, si riprende da lì
const mioFoglio = () => { if (foglio.n === S.n && foglio.p === S.id + S.dg) return foglio; const v = mem.leggi('foglio', null); return foglio = v && v.n === S.n && v.p === S.id + S.dg && Array.isArray(v.t) && (!v.t.length || foglioOk(v.t.join(';'))) ? { n: v.n, p: v.p, t: v.t, c: num(v.c) } : { n: S.n, p: S.id + S.dg, t: [], c: foglio.c }; };
const scritto = () => foglio.t.join(';');
function vistaDisegna(p, m) {
  const testa = `<div class="dq" style="--cat:${COLORI[21]}"><p>${CATEGORIE[21]}</p><h3>${p ? 'Disegna' : 'Disegnate tutti'} ${E(S.dg)}!</h3></div><div class="tempo"><i></i></div>`;
  if (!p) return `${testa}<div class="tavolozza">✏️</div><p class="esito">${S.fatto.length} su ${S.p.filter(x => x[7]).length} hanno consegnato</p><p class="nota">Ognuno sul suo telefono, senza farsi vedere. Poi si indovina chi è l'artista.</p>`;
  const g = m.g || S.fatto.includes(p[0]) && mioFoglio() && scritto(); // consegnato anche se la pagina si è ricaricata dopo
  if (g || S.fatto.includes(p[0])) return `${testa}<div class="tela fatta">${g ? foglioSvg(g) : '✏️'}</div><p class="esito">Capolavoro consegnato!</p>`;
  return `${testa}<div class="tela" id="tela"><svg class="foglio" viewBox="-2 -2 93 93"></svg></div><div class="penne">${PENNE.map((c, i) => `<button data-a="penna" data-v="${i}" aria-label="Colore ${i + 1}" style="background:${c}"></button>`).join('')}${bott('cancella', 'Indietro', 'pic')}${bott('consegna', 'Consegna', 'pic due')}</div>`;
}
function ridisegnaFoglio() {
  const s = document.querySelector('#tela svg'); if (!s || !S || S.f !== 'disegna') return; const f = mioFoglio();
  s.innerHTML = segniDi(scritto()).map(lineaSvg).join(''); document.querySelectorAll('.penne [data-a=penna]').forEach((b, i) => b.classList.toggle('scelta', i === f.c));
  const c = document.querySelector('[data-a=consegna]'); if (c) c.disabled = scritto().length < 6;
}
const puntoFoglio = e => { const r = document.querySelector('#tela svg').getBoundingClientRect(), k = v => Math.max(0, Math.min(89, Math.round(v * 93 - 2))); return [k((e.clientX - r.left) / r.width), k((e.clientY - r.top) / r.height)]; };
const segno = ([x, y]) => VALIDI[x] + VALIDI[y];
document.addEventListener('pointerdown', e => {
  if (!e.target.closest?.('#tela') || penna || S?.f !== 'disegna') return; e.preventDefault(); const f = mioFoglio(); if (scritto().length > FOGLIO - 12) return avviso('Foglio pieno: consegna o torna indietro.');
  const p = puntoFoglio(e); penna = { id: e.pointerId, p }; f.t.push(f.c + segno(p)); ridisegnaFoglio();
});
document.addEventListener('pointermove', e => {
  if (!penna || e.pointerId !== penna.id || S?.f !== 'disegna' || foglio.n !== S.n || !document.querySelector('#tela')) return;
  for (const x of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const p = puntoFoglio(x); if (Math.hypot(p[0] - penna.p[0], p[1] - penna.p[1]) < 1.8 || scritto().length > FOGLIO - 4) continue; penna.p = p; foglio.t[foglio.t.length - 1] += segno(p); }
  ridisegnaFoglio();
});
for (const n of ['pointerup', 'pointercancel']) document.addEventListener(n, e => { if (penna && e.pointerId === penna.id) { penna = null; if (S) poi('foglio', () => foglio); } });
document.addEventListener('touchmove', e => { if (e.target.closest?.('#tela, .coppie.mani')) e.preventDefault(); }, { passive: false });
function consegna() {
  if (S && S.f === 'scrivi') { const t = pulito($('#finale')?.value); if (t && !(mio.n === S.n && mio.g)) { $('#finale').blur(); gioca({ g: t }); } return; }
  if (!S || S.f !== 'disegna' || mio.n === S.n && mio.g || foglio.n !== S.n || scritto().length < 6) return; penna = null; gioca({ g: scritto() }); }

/* ---------- finali scritti ---------- */
const pulito = t => typeof t === 'string' ? t.replace(/\s+/g, ' ').trim().slice(0, 70) : '';
function vistaScrivi(p, m) {
  const testa = `<div class="dq" style="--cat:${COLORI[23]}"><p>${CATEGORIE[23]}</p><h3>${E(S.dg)}</h3></div><div class="tempo"><i></i></div>`;
  if (!p) return `${testa}<div class="tavolozza">💬</div><p class="esito">${S.fatto.length} su ${S.p.filter(x => x[7]).length} hanno scritto</p><p class="nota">Scrivete il finale che volete, più è vostro meglio è. Poi si indovina chi è stato.</p>`;
  if (m.g) return `${testa}<p class="esito">«${E(m.g)}»</p><p class="nota">Inviato! Adesso faccia da poker.</p>`;
  return `${testa}<textarea id="finale" maxlength="70" rows="2" placeholder="Scrivi il tuo finale" autocomplete="off" aria-label="Il tuo finale"></textarea><div class="aiuti">${bott('consegna', 'Invia', 'pic due')}</div>`;
}

/* ---------- ti sfido: due si sfidano su un tema, gli altri dicono chi vincerà prima di vedere la domanda ---------- */
function lanciaSfida() { // sfidanti a rotazione: prima chi ne ha fatte meno; servono almeno tre persone collegate
  const l = G.p.filter(vivo); G.duello = 0; if (l.length < 3) { G.temaSfida = caso([0, 1, 2, 3, 4, 5]); return false; }
  G.duelli = G.duelli || {}; const [a, b] = mescola(l).sort((x, y) => num(G.duelli[x.id]) - num(G.duelli[y.id]));
  for (const x of [a, b]) G.duelli[x.id] = num(G.duelli[x.id]) + 1;
  const gia = G.temi || [], temi = [0, 1, 2, 3, 4, 5, 13, 14, 15, 17, 18].filter(c => !gia.includes(c)); G.temaSfida = caso(temi.length ? temi : [0, 1, 2, 3, 4, 5]); G.temi = [...gia, G.temaSfida].slice(-6);
  G.fase = 'sfida'; G.duello = [a.id, b.id]; G.tifo = {}; G.vinceSfida = -1; G.lim = 20; G.dice = `Sfida! ${a.n}... contro ${b.n}! Tema: ${CATEGORIE[G.temaSfida].replace(/\.+$/, '')}.`; durata(G.lim); return true;
}
function chiudiSfida() { // vince chi risponde bene; se rispondono bene tutti e due, il più veloce
  const ok = G.duello.filter(id => G.ris[id] && G.ris[id].i === G.q.ok).sort((a, b) => G.ris[a].ms - G.ris[b].ms), v = ok.length ? G.duello.indexOf(ok[0]) : -1;
  G.vinceSfida = v; G.esiti = {}; G.bersaglio = '';
  for (const p of G.p) {
    const sfida = G.duello.includes(p.id), r = G.ris[p.id], t = G.tifo[p.id]; let d = 0;
    if (sfida) { p.tot++; if (ok.includes(p.id)) { p.ok++; p.ms += r.ms; } if (p.id === ok[0]) d = 200; G.esiti[p.id] = [r ? r.i : -1, d, 0]; }
    else { if (t === undefined && !vivo(p)) continue; if (v >= 0 && t === v) d = 100; G.esiti[p.id] = [d ? G.q.ok : t === undefined ? -1 : -2, d, 0]; }
    p.s += d; p.d = d;
  }
  G.fase = 'esito'; G.dice = v < 0 ? frase('sfidaNo') : frase('sfidaVince', nomeDi(ok[0])); durata(6.5); aggiorna(); salva();
}
function duellanti(io, m, scegli) {
  return `<div class="duello">${[0, 1].map(i => { const p = pp(S.du[i]) || ['', '?', 0], v = S.du[3]; return `<${scegli ? `button data-a="tifa" data-v="${i}"` : 'div'} class="d${i} ${m.d === i ? 'mia' : ''} ${v === i ? 'vince' : v >= 0 ? 'perde' : ''}">${animale(p[2], v === i ? 'festa' : v >= 0 ? 'giu' : '')}<b>${E(p[1])}</b></${scegli ? 'button' : 'div'}>`; }).join('<i>VS</i>')}</div>`;
}
function vistaSfida(io, m) {
  const c = num(S.du[2]), k = S.du.slice(0, 2).indexOf(io), tifa = io && k < 0 && pp(io), gia = tifa && (m.d !== undefined || S.fatto.includes(io));
  return `<div class="dq" style="--cat:${COLORI[c]}"><p>Tema della sfida</p><h3>${E(CATEGORIE[c])}</h3></div><div class="tempo"><i></i></div>${duellanti(io, m, tifa && !gia)}${k >= 0 ? '<p class="esito">Tocca a te!</p><p class="nota">Gli altri scelgono chi vincerà. Fra poco arriva la domanda, solo per voi due.</p>' : gia ? '<p class="esito">Scelta fatta!</p>' : `<p class="esito">Chi vincerà?</p>${tifa ? '<p class="nota">Se indovini prendi 100 punti. Se sbagli non perdi niente.</p>' : '<p class="nota">Scegliete dal telefono, prima di vedere la domanda.</p>'}`}`;
}
function sottoSfida(io, es) { // sotto la domanda: chi si sfida e, alla fine, chi ha vinto e com'è andata a chi guarda
  const n = i => E(pp(S.du[i])?.[1]), sfida = S.du.slice(0, 2).includes(io), e = es && S.es[io], v = S.du[3];
  if (!es) return sfida ? '<p class="nota">La sfida è tua: conta anche la velocità.</p>' : `${duellanti(io, {})}${io && pp(io) ? `<p class="nota">Rispondono solo ${n(0)} e ${n(1)}. Niente suggerimenti!</p>` : ''}`;
  const t = v < 0 ? 'Sbagliano tutti e due!' : `Vince ${n(v)}!`, mio = !e ? '' : e[1] ? `+${num(e[1])} punti!` : sfida ? (e[0] === S.ok ? 'Giusta, ma più lenta' : 'Niente punti') : e[0] === -1 ? 'Non hai scelto' : 'Niente punti';
  return `${duellanti(io, {})}<p class="esito">${t}</p>${mio ? `<p class="nota"><b>${mio}</b></p>` : ''}`;
}
