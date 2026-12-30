const $ = s => document.querySelector(s), app = $('#app');
const E = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const caso = a => a[Math.random() * a.length | 0];
const mescola = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const num = (v, d = 0) => Number.isFinite(v) ? v : d;
const mem = {
  leggi(k, d) { try { return JSON.parse(localStorage.getItem('cq_' + k)) ?? d; } catch { return d; } },
  scrivi(k, v) { try { localStorage.setItem('cq_' + k, JSON.stringify(v)); } catch {} },
  via(k) { try { localStorage.removeItem('cq_' + k); } catch {} }
};
// scritture rimandate: salvare durante il cambio di domanda fa scattare lo schermo
const inCoda = {}; let tCoda;
const poi = (k, f) => { inCoda[k] = f; clearTimeout(tCoda); tCoda = setTimeout(scarica, 700); };
function scarica() { for (const k in inCoda) { const f = inCoda[k]; delete inCoda[k]; mem.scrivi(k, f()); } }
addEventListener('pagehide', scarica); document.addEventListener('visibilitychange', () => document.hidden && scarica());
// dopo le prove si riparte da zero, una volta sola per dispositivo (le domande già uscite restano ricordate)
const AZZERA = ['torneo', 'albo', 'partita', 'ultime', 'dette'];
if (mem.leggi('ripartito', 0) < 30) { [...AZZERA, 'scene', 'frecce', 'voce'].forEach(mem.via); mem.scrivi('ripartito', 30); }
const nuovoId = () => Math.random().toString(36).slice(2, 9);
const MAX = 12, VERSIONE = 56;

/* ---------- domande ---------- */
const DOMANDE = DOMANDE_TESTO.map((t, c) => t.split('\n').filter(Boolean).map(r => { const [d, q, ...o] = r.split('|'); return { d: +d, c, q, o }; }));
const righe = (t, c) => t.split('\n').filter(Boolean).map(r => { const [d, q, ...o] = r.split('|'); return { d: +d, c, q: q, o }; });
for (const c in DOMANDE_PIU) DOMANDE[c] = [...(DOMANDE[c] || []), ...righe(DOMANDE_PIU[c], +c)];
// i titoli esatti hanno tutti la stessa forma: per ricordarli serve una chiave diversa
DOMANDE[17].forEach(x => x.id = x.q + x.o[0]);
VERO_FALSO.push(...VERO_FALSO_PIU);
const id = x => x.id || x.q;
let usate = new Set(mem.leggi('usate', []));
// quali difficoltà pescare: ragazzi quasi sempre facili, per gli altri si sale
const LIVELLI = { ragazzi: { leggera: [1], giusta: [1, 1, 2], tosta: [2] }, normale: { leggera: [1, 2], giusta: [2, 2, 3], tosta: [3] }, adulti: { leggera: [1, 2], giusta: [2, 3], tosta: [3] } };
function pesca(c, modo, diff) {
  if (c === 7) DOMANDE[7] = mem.leggi('nostre', []).map(x => ({ d: 1, c: 7, q: x[0], o: x.slice(1) }));
  const amm = (LIVELLI[modo] || LIVELLI.normale)[diff] || LIVELLI.normale.giusta;
  let liv = caso(amm);
  if (c !== 7 && !DOMANDE[c].some(x => x.d === liv)) liv = DOMANDE[c].reduce((v, x) => Math.abs(x.d - liv) < Math.abs(v - liv) ? x.d : v, 9);
  const giusta = x => c === 7 || x.d === liv;
  const tutte = DOMANDE[c].filter(giusta);
  let l = tutte.filter(x => !usate.has(id(x)));
  if (!l.length) { tutte.forEach(x => usate.delete(id(x))); l = tutte; }
  const x = caso(l); segna(id(x));
  const o = mescola(x.o.slice(0, 4)), ok = o.indexOf(x.o[0]);
  return { c, t: x.q, o, ok, via: mescola([0, 1, 2, 3].filter(i => i !== ok)).slice(0, 2) };
}
function pescaVF() {
  let l = VERO_FALSO.filter(x => !usate.has(x[0]));
  if (!l.length) { VERO_FALSO.forEach(x => usate.delete(x[0])); l = VERO_FALSO; }
  const x = caso(l); segna(x[0]);
  return { c: -1, t: x[0], o: ['Vero', 'Falso'], ok: x[1] ? 0 : 1, nota: x[2], vf: 1 };
}
DOMANDE[22] = DETTI; DOMANDE[24] = EMOJI; CATEGORIE[9] = 'Quanto mi conosci?'; COLORI[9] = '#4b3fb5'; CATEGORIE[10] = 'Chi tra voi...'; COLORI[10] = '#d1006c';
Object.assign(CATEGORIE, { 11: 'Indovina il motivetto', 12: 'Viaggio nel tempo', 13: 'Videogiochi', 14: 'Canzoni', 15: 'Attori e attrici', 16: 'Gossip', 17: 'Il titolo esatto', 18: 'Figli di...' });
Object.assign(COLORI, { 11: '#0b7369', 12: '#8a5a00', 13: '#1763c6', 14: '#7b2fb0', 15: '#b34700', 16: '#d1006c', 17: '#7b2fb0', 18: '#0b7a4b' });
function pescaMotivo() {
  let l = MELODIE.filter(m => !usate.has('m:' + m.t));
  if (!l.length) { // finiti tutti: tornano solo quelli usciti da più tempo, mai gli ultimi 30
    const v = [...usate].filter(x => x.startsWith('m:')), via = new Set(v.slice(0, -30)); via.forEach(x => usate.delete(x)); l = MELODIE.filter(m => via.has('m:' + m.t)); if (!l.length) l = MELODIE;
  }
  const x = caso(l); usate.delete('m:' + x.t); segna('m:' + x.t);
  const o = mescola([x.t, ...mescola(MELODIE.filter(m => m !== x).map(m => m.t)).slice(0, 3)]);
  return { c: 11, t: 'Che motivetto è?', o, ok: o.indexOf(x.t), via: mescola([0, 1, 2, 3].filter(i => o[i] !== x.t)).slice(0, 2), mel: MELODIE.indexOf(x) + 1 };
}
// quattro fatti con date abbastanza lontane fra loro: più è facile, più sono distanti
function pescaTempo(modo, diff, ordine) {
  const min = modo === 'ragazzi' ? 40 : { leggera: 30, giusta: 12, tosta: 5 }[diff] || 12;
  for (let giro = 0; giro < 60; giro++) {
    const g = caso(['nato', 'nato', 'fatto', 'fatto', 'novita', 'sport']), m = g === 'sport' || g === 'novita' ? Math.min(min, 8) : min;
    let l = DATE[g].filter(x => !usate.has('d:' + x.t));
    if (l.length < 8) { DATE[g].forEach(x => usate.delete('d:' + x.t)); l = DATE[g]; }
    const scelti = [];
    for (const x of mescola(l)) if (scelti.length < 4 && scelti.every(y => Math.abs(y.a - x.a) >= m)) scelti.push(x);
    if (scelti.length < 4) { DATE[g].forEach(x => usate.delete('d:' + x.t)); continue; }
    scelti.forEach(x => segna('d:' + x.t));
    const o = scelti.map(x => x.t), a = scelti.map(x => x.a), ord = [0, 1, 2, 3].sort((x, y) => a[x] - a[y]);
    const t = ordine ? (g === 'nato' ? 'Metti in ordine, da chi è nato prima' : 'Metti in ordine, dal più antico al più recente') : { nato: 'Chi è nato prima?', fatto: 'Che cosa è successo prima?', novita: 'Che cosa è arrivato prima?', sport: 'Che cosa è successo prima nello sport?' }[g];
    return { c: 12, t, o, ok: ordine ? -5 : ord[0], anni: a.map(annoIn), ord: ordine ? ord : 0, via: mescola([1, 2, 3]).slice(0, 2).map(i => ord[i]) };
  }
}
let suonando = [];
function suona(i, forte) {
  const m = MELODIE[i - 1]; if (!m || !audio) return;
  suonando.forEach(o => { try { o.stop(); } catch {} }); suonando = [];
  let t = audio.currentTime + .15; const b = 60 / m.bpm;
  for (const [f, d] of m.note) {
    if (f && (forte || !muto)) for (const [k, v] of [[1, .2], [2, .05]]) {
      const o = audio.createOscillator(), g = audio.createGain(), fine = t + Math.max(.12, d * b * .95);
      o.type = 'triangle'; o.frequency.value = f * k; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(.001, fine);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(fine + .02); suonando.push(o);
    }
    t += d * b;
  }
}
function pescaPersonale(modo, nome) {
  const max = modo === 'ragazzi' ? 1 : modo === 'adulti' ? 3 : 2, tutte = PERSONALI.filter(x => x.e <= max);
  let l = tutte.filter(x => !usate.has(x.q));
  if (!l.length) { tutte.forEach(x => usate.delete(x.q)); l = tutte; }
  if (modo === 'adulti') { const a = l.filter(x => x.e === 3); if (a.length && Math.random() < .5) l = a; }
  const x = caso(l); segna(x.q);
  return { t: x.q.split('{n}').join(nome), o: x.o };
}
function pescaVoto(modo) {
  const max = modo === 'ragazzi' ? 1 : modo === 'adulti' ? 3 : 2, tutte = TRA_VOI.filter(x => x.e <= max);
  let l = tutte.filter(x => !usate.has(x.q));
  if (!l.length) { tutte.forEach(x => usate.delete(x.q)); l = tutte; }
  const alte = l.filter(x => x.e === max); if (alte.length && Math.random() < .5) l = alte;
  const x = caso(l), g = G.p.filter(vivo); segna(x.q);
  return { c: 10, t: x.q, o: g.map(p => p.n), ids: g.map(p => p.id), ok: -5, voto: 1 };
}
function segna(q) { usate.add(q); poi('usate', () => [...usate]); }

/* ---------- suoni e voce ---------- */
let audio, muto = mem.leggi('muto', false);
// 'vera': le frasi registrate di Lucifero, il resto si legge; 'tablet': la voce del dispositivo, che legge anche le domande; '' spenta
let voceTipo = mem.leggi('voceTipo', 'vera'), voceOn = !!voceTipo;
let sbloccata = false;
function sveglia() {
  // su iPhone e iPad la voce parte solo se la prima volta viene chiamata proprio durante un tocco
  if (APPLE && !sbloccata) try { sbloccata = true; const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch {}
  try { if (!audio) { audio = new (window.AudioContext || window.webkitAudioContext)(); audio.onstatechange = () => { if (audio.state !== 'running' && !document.hidden) audio.resume().catch(() => {}); if (S) mostra(); }; } audio.resume().catch(() => {}); } catch {}
  try { navigator.wakeLock?.request('screen').catch(() => {}); } catch {}
}
function nota(f, t = 0, d = .15, tipo = 'triangle', v = .16) {
  if (muto || !audio || audio.state !== 'running') return;
  const o = audio.createOscillator(), g = audio.createGain(), a = audio.currentTime + t;
  o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(v, a); g.gain.exponentialRampToValueAtTime(.001, a + d);
  o.connect(g).connect(audio.destination); o.start(a); o.stop(a + d);
}
let sabbia;
function fruscio(t, d, f, v) { // rumore filtrato: mani, rullante, piatti
  if (muto || !audio || audio.state !== 'running') return;
  if (!sabbia) { sabbia = audio.createBuffer(1, audio.sampleRate, audio.sampleRate); const x = sabbia.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
  const s = audio.createBufferSource(), b = audio.createBiquadFilter(), g = audio.createGain(), a = audio.currentTime + t;
  s.buffer = sabbia; b.type = f > 4000 ? 'highpass' : 'bandpass'; b.frequency.value = f; g.gain.setValueAtTime(v, a); g.gain.exponentialRampToValueAtTime(.001, a + d);
  s.connect(b).connect(g).connect(audio.destination); s.start(a, Math.random() * .9 * (d < .09 ? 1 : 0), d + .02);
}
let giroTa = 0, ticOn = mem.leggi('tic', true);
const SUONI = {
  sigla: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nota(f, i * .13, .25)),
  via: () => [392, 587].forEach((f, i) => nota(f, i * .1, .2)),
  tocco: () => nota(880, 0, .08, 'square', .06),
  tic(alto, t, forza) { nota(alto ? 1250 : 880, t, .05, 'square', forza); nota(alto ? 2500 : 1760, t, .03, 'triangle', forza); }, // legnetto: tic e tac
  tadaa() { // "ta" breve, "daa" lungo; ogni volta in una tonalità diversa
    const k = 2 ** ([0, 2, -3, 4][giroTa++ % 4] / 12), acc = [392, 494, 587], fin = [523, 659, 784, 1047];
    acc.forEach(f => { nota(f * k, 0, .13, 'sawtooth', .05); nota(f * k, 0, .13, 'triangle', .1); }); fin.forEach(f => { nota(f * k, .15, .65, 'sawtooth', .045); nota(f * k, .15, .7, 'triangle', .1); }); nota(131 * k, .15, .5, 'sine', .2);
  },
  giusto: () => [659, 880, 1175].forEach((f, i) => nota(f, i * .09, .22)),
  sbagliato: () => [220, 165].forEach((f, i) => nota(f, i * .17, .28, 'sawtooth', .09)),
  rivela: () => [440, 554, 659].forEach((f, i) => nota(f, i * .07, .2)),
  trionfo: () => [523, 523, 523, 698, 880, 784, 698, 1047].forEach((f, i) => nota(f, i * .16, .4)),
  applauso(n = 1) { // tante mani: colpetti di fruscio sparsi, più fitti all'inizio
    for (let i = 0; i < 46 * n; i++) { const t = Math.random() ** 1.5 * 1.9; fruscio(t, .035, 900 + Math.random() * 1900, .16 * (1 - t / 2.4)); }
  },
  rullo(d = 3) { for (let t = 0; t < d; t += .055) fruscio(t, .05, 260, .12 + .3 * t / d); [0, .02].forEach(x => { fruscio(d + x, .7, 5200, .22); }); nota(98, d, .5, 'sine', .3); },
  batteria() { nota(150, 0, .1, 'sine', .35); fruscio(0, .06, 700, .2); nota(120, .16, .1, 'sine', .35); fruscio(.16, .06, 600, .2); fruscio(.36, .5, 6500, .16); }, // ba-dum, tss
  fumo(forte) { fruscio(0, forte ? .8 : .4, 700, forte ? .22 : .09); if (forte) [147, 110, 82].forEach((f, i) => nota(f, .1 + i * .13, .3, 'sawtooth', .07)); },
  colpo() { [110, 104, 98, 92].forEach((f, i) => nota(f, i * .1, .16, 'sawtooth', .1)); [392, 523, 659, 988].forEach((f, i) => nota(f, .48 + i * .05, .5, 'triangle', .13)); fruscio(.48, .6, 4200, .18); },
  pausa: () => [523, 392].forEach((f, i) => nota(f, i * .14, .22)),
  suspense: () => [0, 1, 2, 3, 4, 5].forEach(i => nota(110 + i * 8, i * .22, .2, 'sine', .25))
};
let parlaFino = 0;
// i dispositivi non dicono se una voce è maschile: si riconosce dal nome, altrimenti si abbassa il tono
const UOMO = /\b(luca|cosimo|diego|giuseppe|benigno|calimero|cataldo|gianni|lisandro|rinaldo|marcello|giorgio|adriano|eddy|reed|rocko|grandpa|nonno|male|uomo|maschile)\b|it-it-x-it[cd]/i;
const voci = () => { try { return speechSynthesis.getVoices().filter(v => /^it/i.test(v.lang)); } catch { return []; } };
const maschio = v => UOMO.test(v.name + ' ' + v.voiceURI);
const voceScelta = () => { const l = voci(), s = mem.leggi('voceUri', ''); return l.find(v => v.voiceURI === s) || l.find(maschio) || l[0]; };
const TONI = { profondo: .55, medio: .8, naturale: 1 };
const tono = () => { const v = voceScelta(); return mem.leggi('tono', '') || (v && maschio(v) ? 'naturale' : 'profondo'); };
try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => { if ($('#tu')?.open && $('#tu').dataset.p === 'voce') pannelloVoce(); }; } catch {}
let tVoce, parlante = null, ultimaDetta = '';
const VOCE_LUI = typeof VOCI === 'object' ? VOCI : {}, VOCE_LEI = typeof VOCI_LEI === 'object' ? VOCI_LEI : {}, haLei = Object.keys(VOCE_LEI).length > 0; // senza la sua voce registrata Luciferina non sale sul palco
// le voci fatte in casa stanno in voci-nuove.js: chi ospita sceglie se usarle o tenere quelle di prima
const NUOVA_LUI = typeof VOCI_NUOVE === 'object' ? VOCI_NUOVE.lui : {}, NUOVA_LEI = typeof VOCI_NUOVE === 'object' ? VOCI_NUOVE.lei : {}, piena = o => Object.keys(o).length > 0;
const voceLui = () => piena(NUOVA_LUI) && casa.vlui !== 'prima' ? NUOVA_LUI : VOCE_LUI, voceLei = () => piena(NUOVA_LEI) && casa.vlei !== 'prima' ? NUOVA_LEI : VOCE_LEI;
const reg = () => haLei && G && G.host ? voceLei() : voceLui(), chiaveVoce = t => String(t).toLowerCase().replace(/[^a-z0-9àèéìòù]+/g, ' ').trim();
const incisa = t => Object.hasOwn(reg(), chiaveVoce(t));
// un testo può unire più battute: si cerca ogni volta il pezzo registrato più lungo
function pezziVoce(t) {
  const p = chiaveVoce(t).split(' '), l = [], R = reg();
  for (let i = 0; i < p.length;) { let j = p.length; while (j > i && !Object.hasOwn(R, p.slice(i, j).join(' '))) j--; if (j > i) { l.push(R[p.slice(i, j).join(' ')]); i = j; } else i++; }
  return l;
}
const suoniVoce = new Map();
const prendiVoce = async f => { for (let k = 0; ; k++) try { const r = await fetch('voci/' + f + '.mp3?v=' + VERSIONE); if (!r.ok) throw r.status; return await r.arrayBuffer(); } catch (e) { if (k > 1) throw e; await new Promise(o => setTimeout(o, 300 * (k + 1))); } };
async function caricaVoce(f) {
  if (!suoniVoce.has(f)) { suoniVoce.set(f, prendiVoce(f).then(b => audio.decodeAudioData(b)).then(b => { b.piano = f.startsWith('n-') ? .63 : 1; return b; }).catch(() => { suoniVoce.delete(f); return null; })); if (suoniVoce.size > 40) suoniVoce.delete(suoniVoce.keys().next().value); }
  return suoniVoce.get(f);
}
// chi ospita la partita scarica le voci piano piano, una alla volta: se la rete rallenta, la frase è già in casa
let scorta = 0;
async function scortaVoci() {
  if (scorta || voceTipo !== 'vera' || !voceOn || navigator.connection?.saveData) return; scorta = 1;
  await new Promise(o => setTimeout(o, 6000));
  for (const f of new Set([...Object.values(voceLui()), ...Object.values(voceLei())])) { if (!G) { scorta = 0; return; } try { await (await fetch('voci/' + f + '.mp3?v=' + VERSIONE)).arrayBuffer(); } catch { await new Promise(o => setTimeout(o, 4000)); } await new Promise(o => setTimeout(o, 60)); }
}
function zitto() { clearTimeout(tVoce); tVoce = 0; if (parlante) { const p = parlante; parlante = null; p.forEach(s => { try { s.stop(); } catch {} }); } try { if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel(); } catch {} }
const livello = (x, dove) => { const g = audio.createGain(); g.gain.value = x.piano || 1; g.connect(dove); return g; }; // le voci nuove sono registrate 4 dB più forti delle vecchie e dei filmati
async function vocevera(l) {
  const mia = parlante = [], b = (await Promise.all(l.map(caricaVoce))).filter(Boolean); if (parlante !== mia || !b.length || !audio || muto) return;
  let t = audio.currentTime + .02; for (const x of b) { const s = audio.createBufferSource(); s.buffer = x; s.connect(livello(x, audio.destination)); s.start(t); t += x.duration + .12; mia.push(s); }
  parlaFino = Date.now() + (t - audio.currentTime) * 1000; bocca();
}
function dici(t, forte, attesa = 160, tablet) {
  zitto(); parlaFino = Date.now() + Math.min(3500, 700 + t.length * 45); if (forte) ultimaDetta = t; if (!forte || muto || !voceOn && !tablet) return;
  const l = pezziVoce(t); if (l.length && audio) { tVoce = setTimeout(() => vocevera(l), attesa); return; }
  if (voceTipo !== 'tablet' && !tablet || !window.speechSynthesis) return;
  tVoce = setTimeout(() => { try { // un attimo dopo, così prima si disegna la schermata
    const u = new SpeechSynthesisUtterance(t), v = voceScelta();
    u.lang = 'it-IT'; if (v) u.voice = v; u.rate = 1.04; u.pitch = TONI[tono()] || 1;
    let vivo = true; u.onstart = () => { parlaFino = Date.now() + 20000; bocca(); }; u.onend = u.onerror = () => { if (vivo) parlaFino = Date.now(); vivo = false; };
    speechSynthesis.speak(u);
  } catch {} }, attesa);
}
function pannelloVoce() {
  const l = voci(), s = voceScelta(), b = (a, v, t, p) => `<button data-a="${a}" data-v="${E(v)}" aria-pressed="${p}">${E(t)}</button>`;
  $('#tu').dataset.p = 'voce';
  $('#tu').innerHTML = `<div class="col"><h3 style="font-size:26px">La voce di Lucifero</h3><div class="seg">${b('voceacc', 'vera', 'Lucifero', voceTipo === 'vera')}${b('voceacc', 'tablet', 'Del dispositivo', voceTipo === 'tablet')}${b('voceacc', '', 'Spenta', !voceOn)}</div>
<p class="small">${voceTipo === 'vera' ? (Object.keys(VOCE_LUI).length ? 'La voce registrata dice battute e presentazioni. Le domande si leggono sullo schermo.' : 'Le battute registrate arrivano presto: per ora si leggono nel fumetto.') : voceTipo ? 'Voce elettronica: legge anche le domande.' : 'Solo fumetti, suoni e musica.'}</p>
${voceTipo === 'tablet' ? `<b>Tono</b><div class="seg">${b('tono', 'profondo', 'Profondo', tono() === 'profondo')}${b('tono', 'medio', 'Medio', tono() === 'medio')}${b('tono', 'naturale', 'Naturale', tono() === 'naturale')}</div>
${l.length > 1 ? `<b>Voce</b><div class="seg">${l.slice(0, 8).map((v, i) => b('voceuri', v.voiceURI, `Voce ${i + 1}${maschio(v) ? ' (uomo)' : ''}`, v === s)).join('')}</div>` : `<p class="small">${l.length ? 'Questo dispositivo ha una sola voce italiana. Su Android puoi cambiarla nelle impostazioni: cerca "sintesi vocale".' : 'Su questo dispositivo non trovo voci italiane.'}</p>`}${bott('voceprova', 'Prova la voce', 'pic due')}` : ''}<div class="fondo">${bott('tuochiudi', 'Fatto')}</div></div>`;
}
const bocca = () => document.querySelectorAll('.pres .gino').forEach(g => g.classList.toggle('parla', Date.now() < parlaFino));

/* ---------- battute del presentatore ---------- */
// una battuta non torna finché ce ne sono di nuove: il ricordo vale anche fra una partita e l'altra
const dette = mem.leggi('dette', {});
const SENZA_NOME = {
  sfidaVince: ['La sfida è vinta! Chi ha perso, applauda con garbo.'],
  indovina: ['Vediamo chi conosce davvero questa persona!', 'Leggetele nel pensiero, se ci riuscite!'], ioTutti: ['Tutti giusti! Non ci sono più segreti.'], ioNessuno: ['Nessuno ha indovinato! Che mistero.'],
  ioAlcuni: ['Qualcuno sapeva, qualcuno ha tirato a caso.'], votato: ['La giuria ha deciso! Nessun ricorso.', 'Il popolo ha parlato!'], segreto: ['Rispondi in segreto. Gli altri, guardate il soffitto!'],
  scelta: ['A te la scelta. Con saggezza, o almeno con stile.'], uno: ['Uno solo ha indovinato! Applauso!', 'Una voce sola, quella giusta!'], classifica: ['Ecco chi comanda! Gli altri facciano finta di niente.', 'In vetta si sta comodi. Per ora.'],
  fine: ['E il campione di stasera è qui! Che serata!', 'La coppa ha trovato casa!'], passa: ['Passate il telefono. Con delicatezza!'], entra: ['Ecco un nuovo concorrente! Fate spazio sul divano.'], verde: ['Portafoglio vuoto, ma con dignità!']
};
function frase(k, n) {
  const lei = haLei && G && G.host, l = (lei ? FRASI_LEI : FRASI)[k], d = lei ? 'L:' + k : k; let gia = Array.isArray(dette[d]) ? dette[d] : [];
  if (gia.length >= l.length) gia = gia.slice(-Math.floor(l.length / 3));
  const nuove = l.map((_, x) => x).filter(x => !gia.includes(x)), suona = voceTipo === 'vera' ? l.map((_, x) => x).filter(x => incisa(l[x].split('{n}').join(n ?? ''))) : [], dal = suona.filter(x => !gia.includes(x));
  if (voceTipo === 'vera' && !suona.length && SENZA_NOME[k] && !lei) return caso(SENZA_NOME[k]); // nome mai registrato: frase incisa senza nome
  const i = caso(dal.length ? dal : suona.length ? suona : nuove); dette[d] = [...gia, i]; poi('dette', () => dette);
  return l[i].split('{n}').join(n ?? '');
}
const PREMI = {
  ragazzi: [['sceglie il film o il gioco di stasera', 'non apparecchia fino a domani', 'ha diritto alla fetta di dolce più grande'], ['imita un animale scelto dal vincitore', 'canta il ritornello di una canzone', 'fa dieci saltelli su un piede solo']],
  normale: [['sceglie il film di stasera', 'non sparecchia e non lava i piatti', 'ha il posto migliore sul divano per tutta la serata'], ['prepara il caffè per tutti', 'racconta la sua figuraccia peggiore', 'fa un brindisi in rima al vincitore']],
  adulti: [['riceve un massaggio alle spalle da chi vuole, se chi vuole ci sta', 'non sparecchia e si fa versare da bere', 'fa una domanda imbarazzante a chi vuole'], ['racconta il suo primo appuntamento disastroso', 'fa una sfilata sexy dal divano alla cucina', 'legge ad alta voce l\'ultimo messaggio inviato, oppure prepara il caffè']]
};

/* ---------- regia: vive sul dispositivo che crea la partita ---------- */
let G = null, me = null, rete = null, S = null, inLinea = true, ruolo = '';
const casa = { pagina: 'casa', presenta: mem.leggi('presenta', 'turno'), vlui: mem.leggi('vlui', 'nuova'), vlei: mem.leggi('vlei', 'nuova'), codice: '', nome: mem.leggi('nome', ''), av: mem.leggi('av', Math.random() * 12 | 0), modo: 'normale', diff: 'giusta', lungo: mem.leggi('usaTorneo', true) ? 'lampo' : 'completa', secondi: 20, manche: { cultura: true, conosci: true, voi: true, pop: true, tempo: true, motivi: true, emoji: true, loghi: true, film: true, attori: true, coppie: true, disegni: true, sfide: true, detti: true, finali: true, vf: true, natale: true }, scommessa: true, meta: 0, scene: mem.leggi('scene', true), frecce: mem.leggi('frecce', true), torneo: mem.leggi('usaTorneo', true), tipo: 'quiz', gioco: false, locali: [], quanti: mem.leggi('quanti', 6), squadre: false, sqn: mem.leggi('sqn', 2), rosa: mem.leggi('rosa', []), nomi: mem.leggi('nomi', []) };
{ const m = new Date(); casa.manche.natale = m.getMonth() === 11 || (m.getMonth() === 0 && m.getDate() < 7); }

/* ---------- chi gioca e squadre ---------- */
const NOMI_SQ = ['Renne', 'Torroni', 'Pandori', 'Tombole', 'Befane', 'Zampogne'];
for (const x of casa.rosa) { const i = PROFILI.findIndex(p => p.n === x.n); if (i >= 0) x.av = i + 12; } // chi ha ora il suo disegno lo prende
const segnaRosa = () => { mem.scrivi('rosa', casa.rosa); mem.scrivi('quanti', casa.quanti); mem.scrivi('sqn', casa.sqn); };
const nomeSq = i => (casa.nomi[i] || '').trim() || NOMI_SQ[i];
// chi non ha squadra (o ne aveva una tolta) va in quella con meno persone
function sistemaSq() {
  const n = t => casa.rosa.filter(x => x.t === t).length;
  for (const x of casa.rosa) if (!(x.t >= 0 && x.t < casa.sqn)) { x.t = -1; x.t = [...Array(casa.sqn).keys()].sort((a, b) => n(a) - n(b))[0]; }
}
// una squadra è un giocatore come gli altri, con dentro le persone: risponde il telefono del capitano
function faiSquadre() {
  const l = [];
  for (let i = 0; i < casa.sqn; i++) {
    const m = casa.rosa.filter(x => x.t === i).map(x => [x.n, x.av]); let n = nomeSq(i), k = 2;
    while (l.some(q => q.n.toLowerCase() === n.toLowerCase())) n = nomeSq(i).slice(0, 12) + ' ' + k++;
    if (!m.length) return null; l.push({ n, av: m[0][1], m });
  }
  return l;
}

const punti = G => [...G.p].sort((a, b) => b.s - a.s);
const vivo = p => G.solo || p.on;
const nomeDi = id => G.p.find(p => p.id === id)?.n || '';

// in "un telefono solo" quante è per ogni giocatore; altrimenti è il totale, e i protagonisti ruotano anche da una partita all'altra
const passiConosci = quante => {
  const l = []; if (G.p.length < 2) return l;
  if (G.solo) { for (let g = 0; g < quante; g++) G.p.forEach((x, i) => { const y = G.p[(i + 1 + g % (G.p.length - 1)) % G.p.length]; l.push({ k: 'passa', turno: x.id }, { k: 'segreto', turno: x.id }, { k: 'passa', turno: y.id }, { k: 'dom', turno: y.id, chi: x.id, da: 'io' }); }); return l; }
  const gia = mem.leggi('protagonisti', []), p = mescola(G.p).sort((a, b) => gia.lastIndexOf(conto(a.n)) - gia.lastIndexOf(conto(b.n))), scelti = Array.from({ length: quante }, (_, i) => p[i % p.length]);
  mem.scrivi('protagonisti', [...gia, ...scelti.map(x => conto(x.n))].slice(-60));
  return scelti.flatMap(x => [{ k: 'segreto', turno: x.id }, { k: 'dom', chi: x.id, da: 'io' }]);
};
// Torneo degli euro quiz (tutto finto): 10 a testa, 2 a partita, 5 partite. Le vincite vanno nel salvadanaio.
const TORNEO = { capitale: 10, quota: 2, partite: 5 }, euro = v => num(v).toFixed(2).replace('.', ',');
const torneoVuoto = () => ({ n: 0, g: {} }), leggiTorneo = () => mem.leggi('torneo', null) || torneoVuoto();
const conto = n => 't:' + n.toLowerCase();
// in mezzi euro: fino a 6 giocatori 70/30, da 7 in su 50/30/20, la somma torna sempre
function premiTorneo(n) { const m = 2 * TORNEO.quota * n, b = Math.round(m * .3), c = n > 6 ? Math.round(m * .2) : 0; return [m - b - c, b, c].filter(Boolean).map(x => x / 2); }
// a pari punti si sommano i premi e si dividono; il mezzo euro che avanza va a chi ha dato più risposte giuste
function dividiPremi(l) {
  const pr = premiTorneo(l.length), v = {}; l = [...l].sort((a, b) => b.s - a.s || b.ok - a.ok);
  for (let i = 0; i < l.length;) {
    let j = i; while (j < l.length && l[j].s === l[i].s) j++;
    const m = pr.slice(i, j).reduce((a, b) => a + b * 2, 0), q = Math.floor(m / (j - i)), r = m - q * (j - i);
    for (let k = i; k < j; k++) v[l[k].id] = (q + (k - i < r ? 1 : 0)) / 2;
    i = j;
  }
  return v;
}
function iscritto(t, p) { // chi arriva a torneo iniziato ha solo le quote delle partite rimaste
  return t.g[conto(p.n)] || (t.g[conto(p.n)] = { n: p.n, av: p.av, cap: Math.max(0, TORNEO.capitale - TORNEO.quota * t.n), sal: 0, v: 0 });
}
function chiudiTorneo() { // una volta sola, a partita finita: quote e premi si muovono insieme
  if (!G.euro || G.pagato) return;
  const t = leggiTorneo(), l = G.p.filter(p => G.quote.includes(p.id)), v = dividiPremi(l); G.pagato = 1;
  for (const p of l) { const x = iscritto(t, p); x.av = p.av; x.cap = Math.max(0, x.cap - TORNEO.quota); x.sal += v[p.id]; if (v[p.id] === Math.max(...Object.values(v))) x.v++; }
  t.n++; mem.scrivi('torneo', t); G.vinti = Object.fromEntries(l.map(p => [conto(p.n), v[p.id]]));
}
function vistaTorneo() {
  if (!(G.fase === 'lobby' ? G.torneo : G.euro && ['fine', 'cassa'].includes(G.fase))) return 0;
  let t = leggiTorneo(); const fine = G.fase !== 'lobby'; if (!fine && t.n >= TORNEO.partite) t = torneoVuoto();
  // in attesa si vede solo chi c'è stasera; in cassa tutti quelli che hanno giocato almeno una partita
  const l = (fine ? Object.values(t.g) : G.p.map(p => iscritto(t, p))).sort((a, b) => b.sal - a.sal || b.v - a.v).slice(0, 16).map(x => [x.n, x.av, x.cap, x.sal, fine && G.vinti && G.vinti[conto(x.n)] || 0]);
  return { n: t.n + (fine ? 0 : 1), l, pr: fine ? 0 : premiTorneo(Math.max(2, G.p.length)), q: G.p.length };
}
// durate: domande in tutta la partita (finale compresa) e premi delle tre domande finali
const QUANTE = { lampo: 15, breve: 30, completa: 50 }, PREMI_FINALE = { lampo: [100, 200, 300], breve: [200, 300, 400], completa: [300, 400, 500] };
// le domande si dividono in parti uguali fra le manche; se le manche sono troppe entrano quelle che non si vedono da più tempo, e anche chi prende la domanda in più ruota
function quote(chiavi, tot, min, fissa) {
  const ruota = (nome, l, n) => { const v = mem.leggi(nome, []), x = mescola(l).sort((a, b) => (b === fissa) - (a === fissa) || v.lastIndexOf(a) - v.lastIndexOf(b)).slice(0, n); if (n < l.length && n > 0) mem.scrivi(nome, [...v, ...x].slice(-60)); return x; };
  const l = ruota('ultime', chiavi, Math.max(1, Math.floor(tot / min))), base = Math.min(12, Math.max(min, Math.floor(tot / l.length))), piu = base < 12 ? ruota('extra', l, Math.max(0, tot - base * l.length)) : [];
  return Object.fromEntries(l.map(k => [k, base + (piu.includes(k) ? 1 : 0)]));
}
// presentazioni a inizio partita: la prima volta tutti, nelle partite dopo due a sorpresa
function sfilata() {
  if (!casa.scene || G.sq || G.solo && G.p.length > 6) return [];
  const gia = G.visti || [], nuovi = G.p.filter(p => !gia.includes(conto(p.n))), l = nuovi.length ? nuovi : mescola(G.p).slice(0, 2);
  G.visti = [...gia, ...nuovi.map(p => conto(p.n))]; return l.map(p => ({ k: 'sfilata', turno: p.id, tot: l.length }));
}
// chi vince e chi resta ultimo, solo se non ci sono pari merito
function estremi() {
  const l = punti(G), n = l.length; if (G.sq || n < 2) return [];
  return [l[0].s > l[1].s ? l[0] : null, l[n - 2].s > l[n - 1].s && (n > 2 || l[n - 1].s <= 0) ? l[n - 1] : null];
}
const poste = () => [50, 100, 200, 300];
function scaletta() {
  const l = [], cat = mescola([0, 1, 2, 3, 4, 5]), lampo = G.lungo === 'lampo', corta = G.lungo !== 'completa', M = G.manche, a = (...x) => l.push(...x);
  const molti = G.p.length > 2, noi = G.tipo === 'noi', gruppo = !G.solo && molti, ogni = k => G.p.flatMap(p => [{ k: 'passa', turno: p.id }, { k, turno: p.id }]);
  const tot = QUANTE[G.lungo] || 50, premi = (PREMI_FINALE[G.lungo] || PREMI_FINALE.completa).slice(G.solo && molti && G.p.length > 3 ? -1 : 0);
  const nostre = mem.leggi('nostre', []).length, adulti = G.modo === 'adulti';
  const ci = { cultura: M.cultura, conosci: M.conosci && G.p.length > 1, pop: M.pop, tempo: M.tempo, voi: M.voi && gruppo, motivi: M.motivi, emoji: M.emoji, loghi: M.loghi, film: M.film, attori: M.attori && ATTORI.length > 3, coppie: M.coppie && !G.solo, disegni: M.disegni && gruppo, sfide: M.sfide && gruppo, detti: M.detti, finali: M.finali && gruppo, natale: M.natale, nostre, adulti, scegli: M.cultura && !corta, vf: M.vf };
  const chiavi = Object.keys(ci).filter(k => ci[k]), Q = noi || !chiavi.length ? {} : G.solo ? quote(chiavi, Math.max(1, Math.round(tot / G.p.length) - premi.length), 1, adulti && 'adulti') : quote(chiavi, tot - premi.length, lampo ? 3 : 2, adulti && 'adulti');
  const dom = (q, f) => Array(q).fill().map((_, i) => ({ k: 'dom', ...f(i) }));
  // in "un telefono solo" ogni domanda va al giocatore di turno
  const giro = (q, f) => G.solo ? Array(q).fill().flatMap((_, i) => G.p.flatMap(p => [{ k: 'passa', turno: p.id }, { k: 'dom', turno: p.id, ...f(i) }])) : dom(q, f);
  // un colpo di scena per manche (due se è lunga), mai sulla prima domanda
  const colpi = mescola(['doppia', 'furto', 'trappola']); let giroC = 0, alterna = false;
  const conColpi = passi => {
    if (G.solo || G.p.length < 2) return passi;
    if (passi.filter(x => x.k === 'dom').length < 3 && (alterna = !alterna)) return passi; // manche corte: una sì e una no
    const l = passi.map((x, i) => i).filter(i => i && passi[i].k === 'dom' && !passi[i].ordine && !passi[i].vf && !['io', 'voto', 'scelta', 'disegno', 'sfida'].includes(passi[i].da)), si = mescola(l).slice(0, passi.length > 4 ? 2 : 1);
    return passi.flatMap((x, i) => { if (!si.includes(i)) return [x]; const primo = !giroC, ev = colpi[giroC++ % 3]; return [...(primo && casa.scene ? [{ k: 'apertura', n: 'colpo' }] : []), { k: 'colpo', ev }, { ...x, ev }]; });
  };
  let giroM = 0; // la classifica esce ogni due manche (in Lampo sempre): i punti si vedono comunque in basso
  const manche = (t, d, passi) => { if (passi.length) a({ k: 'titolo', t, d }, ...conColpi(passi), ...(lampo || ++giroM % 2 === 0 ? [{ k: 'classifica' }] : [])); };
  if (casa.scene && !(G.visti || []).length && !G.host) a({ k: 'apertura', n: 'entrata' });
  else if (casa.scene && haLei && num(G.hostPrima) !== G.host) a({ k: 'apertura', n: G.host ? 'lei' : 'lui' });
  a(...sfilata());
  if (G.euro) a({ k: 'montepremi' });
  const punta = G.scommessa && G.p.length > 1;
  if (punta) { a({ k: 'titolo', t: 'La scommessa', d: molti ? 'Chi vincerà stasera? Puntate su un altro giocatore: si scopre solo alla fine.' : 'Chi vincerà stasera? Puntate su di voi o sull\'avversario: si scopre solo alla fine.' }); a(...(G.solo ? ogni('scommetti') : [{ k: 'scommetti' }])); }
  const pop = mescola([13, 14, 15, 16, 17, 18]), usaPop = G.modo === 'ragazzi' ? pop.filter(c => c !== 16) : pop;
  const conosci = q => manche('Quanto mi conosci?', 'Uno risponde in segreto, gli altri indovinano. Poi si cambia.', passiConosci(q));
  const voi = q => manche('Chi tra voi...', 'Votate un giocatore in segreto: più siete in linea con la maggioranza, più punti prendete.', dom(q, () => ({ da: 'voto' })));
  // tutti disegnano o scrivono, poi si indovina di chi è: ogni autore esce una volta sola, quindi in pochi serve più di un giro
  const autori = (k, q) => { const g = Math.ceil(q / Math.min(4, G.p.length)); return Array.from({ length: g }, (_, i) => [{ k }, ...dom(Math.floor(q * (i + 1) / g) - Math.floor(q * i / g), () => ({ da: 'disegno' }))]).flat(); };
  if (noi) { // metà e metà, a blocchi alternati
    const b = lampo ? 1 : corta ? 3 : 4, fetta = (t, i) => Math.round(t * (i + 1) / b) - Math.round(t * i / b), t = G.solo ? Math.max(b, Math.round(tot / G.p.length)) : tot;
    for (let i = 0; i < b; i++) { conosci(fetta(gruppo ? t / 2 : t, i)); if (gruppo) voi(fetta(t / 2, i)); }
  } else {
    if (Q.cultura) manche('Riscaldamento', 'Rispondete bene e in fretta: la velocità vale punti.', giro(Q.cultura, i => ({ c: cat[i % 6] })));
    if (Q.conosci) conosci(Q.conosci);
    if (Q.pop) manche('Pop e pettegolezzi', 'Canzoni, attori, videogiochi e famiglie famose.', giro(Q.pop, i => ({ c: usaPop[i % usaPop.length] })));
    if (Q.tempo) manche('Viaggio nel tempo', 'Chi viene prima? E poi tutto da mettere in ordine.', giro(Q.tempo, i => ({ da: 'tempo', ordine: i % 2 })));
    if (Q.voi) voi(Q.voi);
    if (Q.motivi) manche('Indovina il motivetto', 'Alzate il volume: parte la musica!', giro(Q.motivi, () => ({ da: 'motivo' })));
    if (Q.emoji) manche('La canzone in emoji', 'Niente musica: il titolo è nascosto nelle faccine.', giro(Q.emoji, () => ({ c: 24 })));
    if (Q.loghi) manche('Indovina il marchio', 'Niente scritte: solo il simbolo. Chi lo riconosce per primo?', giro(Q.loghi, () => ({ da: 'logo' })));
    if (Q.film) manche('Che film è?', 'Guardate gli oggetti: insieme raccontano un film.', giro(Q.film, () => ({ da: 'film' })));
    if (Q.attori) manche('Chi è questo attore?', 'La foto diventa nitida a poco a poco. Prima rispondete, più punti prendete.', giro(Q.attori, () => ({ da: 'attore' })));
    if (Q.coppie) manche('Collega le coppie', 'Sul telefono, unite col dito le caselle che vanno insieme.', dom(Q.coppie, () => ({ da: 'coppie', ordine: 1 })));
    if (Q.disegni) manche('Chi l\'ha disegnato?', 'Prima disegnate tutti la stessa cosa. Poi si indovina l\'artista, che deve stare zitto.', autori('disegna', Q.disegni));
    if (Q.sfide) manche('Ti sfido!', 'Due si sfidano su un tema, gli altri dicono chi vincerà. La domanda si vede solo dopo!', Array(Q.sfide).fill().flatMap(() => [{ k: 'sfida' }, { k: 'dom', da: 'sfida' }]));
    if (Q.detti) manche('Chi l\'ha detto?', 'Frasi celebri, dal latino al cinema.', giro(Q.detti, () => ({ c: 22 })));
    if (Q.finali) manche('Continua tu', 'Scrivete il finale che volete. Poi si indovina chi è stato, e l\'autore zitto!', autori('scrivi', Q.finali));
    if (Q.natale) manche('Sotto l\'albero', 'Domande di Natale, tra renne e panettoni.', giro(Q.natale, () => ({ c: 6 })));
    if (Q.nostre) manche('Casa nostra', 'Le domande scritte dalla famiglia. Qui volano i cuscini.', giro(Math.min(Q.nostre, nostre), () => ({ c: 7 })));
    if (Q.adulti) manche('Dopo le undici', 'I bambini a letto: domande maliziose.', giro(Q.adulti, () => ({ c: 8 })));
    if (Q.scegli) manche('Scegli tu', G.solo ? 'Ognuno sceglie la sua categoria.' : 'Chi è ultimo sceglie la categoria.', Array(Q.scegli).fill().flatMap(() => G.solo ? G.p.flatMap(p => [{ k: 'passa', turno: p.id }, { k: 'scegli', turno: p.id }, { k: 'dom', turno: p.id, da: 'scelta' }]) : [{ k: 'scegli' }, { k: 'dom', da: 'scelta' }]));
    if (Q.vf) manche('Vero o falso lampo', 'Dieci secondi, due pulsanti, nessuna pietà.', giro(Q.vf, () => ({ vf: 1 })));
    const catF = mescola([0, 1, 2, 3, 4, 5]), uno = premi.length < 2;
    a({ k: 'titolo', t: 'Gran finale', d: uno ? `Una domanda a testa da ${premi[0]} punti. Chi sbaglia non perde niente.` : `Tre domande da ${premi[0]}, ${premi[1]} e ${premi[2]} punti. Chi sbaglia non perde niente.`, fin: 1 }, ...giro(premi.length, i => ({ da: 'finale', c: catF[i], premio: premi[i], fin: 1 })));
  }
  if (l.length && l[l.length - 1].k === 'classifica') l.pop();
  if (haLei && casa.presenta === 'turno') { // il presentatore cambia a sorpresa, sempre fra una manche e l'altra: una volta nelle partite lampo, due nelle altre
    const posti = l.map((x, i) => x.k === 'titolo' && i > 6 ? i : 0).filter(Boolean), quante = lampo || corta ? 1 : 2, meta = Math.ceil(posti.length / quante);
    [...Array(quante)].map((_, i) => caso(posti.slice(i * meta, (i + 1) * meta))).filter(Boolean).reverse().forEach(i => l.splice(i, 0, { k: 'apertura', n: 'cambio' }));
  }
  if (punta) a({ k: 'verdetto', fin: noi ? 1 : 0 });
  if (casa.scene) a(...['sconfitta', 'spiega', 'perde', 'trionfo', 'vince'].map(n => ({ k: 'apertura', n, fin: 1 })));
  a({ k: 'trionfo', fin: 1 }); if (G.euro) a({ k: 'divisione', fin: 1 }); a({ k: 'fine', fin: 1 }); if (G.euro) a({ k: 'cassa', fin: 1 }, { k: 'sipario', fin: 1 }); return l;
}

function creaPartita(solo) {
  const sq = casa.squadre ? faiSquadre() : 0, manche = { ...casa.manche }; if (sq) manche.conosci = manche.voi = false;
  G = { v: 1, id: nuovoId(), codice: solo ? '' : [...Array(4)].map(() => caso([...'ABCDEFGHLMNPRSTUVZ'])).join(''), da: Date.now(), solo, modo: casa.modo, diff: casa.diff, tipo: sq ? 'quiz' : casa.tipo, lungo: casa.lungo, manche, sq, quanti: casa.quanti, rosa: casa.rosa.map(x => [x.n, x.av]), scommessa: casa.scommessa, frecce: casa.frecce, meta: casa.meta, torneo: casa.torneo, sec: casa.secondi, p: [], passi: [], i: -1, fase: 'lobby', n: 0, dice: '', fine: 0 };
  if (solo) G.p = (sq || casa.locali).map(x => giocatore(nuovoId(), x.n, x.av));
}
const avatar = v => { v = num(v) | 0; return v >= 0 && v < 12 + PROFILI.length ? v : 0; };
// nome e personaggio si cambiano solo in attesa, prima che la partita cominci
function rinomina(p, nome) { let n = nome, k = 2; while (G.p.some(x => x !== p && x.n.toLowerCase() === n.toLowerCase())) n = nome.slice(0, 12) + ' ' + k++; p.n = n; }
// un personaggio di famiglia è di uno solo: chi arriva secondo riceve un animale libero
function veste(p, av) {
  p.dv = av; av = avatar(av); if (G.sq) return p.av = av; const presi = G.p.filter(x => x !== p).map(x => x.av);
  p.av = av > 11 && presi.includes(av) ? ANIMALI.map((_, i) => i).find(i => !presi.includes(i)) ?? 0 : av;
}
const suggerito = n => !n || PROFILI.some(x => x.n === n.replace(/ \d+$/, ''));
let tuo = null;
function pannello() {
  $('#tu').dataset.p = 'tu';
  $('#tu').innerHTML = `<div class="col"><h3 style="font-size:26px">Nome e personaggio</h3><label class="c">Nome<input type="text" id="tuonome" maxlength="14" autocomplete="off" value="${E(tuo.n)}"></label>${sceltaAv(tuo.av, 'tuoav', S.p.filter(x => x[0] !== tuo.id).map(x => x[2]))}<div class="fondo">${bott('tuosalva', 'Salva')}${bott('tuochiudi', 'Annulla', 'pic vuoto')}</div></div>`;
}
const giocatore = (id, n, av) => ({ id, n, av, s: 0, g: 0, x: 0, f: 0, on: true, ok: 0, tot: 0, ms: 0, fila: 0, top: 0, con: 0, rv: 0, gran: 0, d: 0, ko: 0 });

function comincia() {
  if (!G.p.length) return;
  if (G.tipo === 'noi' && G.p.filter(vivo).length < 2) return avviso('Per le domande su di voi servono almeno due giocatori.');
  if (G.tipo !== 'noi' && !Object.values(G.manche).some(Boolean)) return avviso('Scegli almeno una manche.');
  if (G.sq && G.p.filter(vivo).length < 2) return avviso('Servono almeno due squadre collegate.');
  chiudiIngressi(); G.p.forEach(p => { delete p.po; }); G.scom = {}; G.arrivo = 0; G.pagato = 0; G.vinti = 0; G.hostPrima = num(G.host); G.host = haLei && casa.presenta !== 'lui' && (casa.presenta === 'lei' || G.visto && Math.random() < .5) ? 1 : 0; G.visto = 1; 
  G.p = G.p.filter(vivo);
  G.p.forEach(p => Object.assign(p, giocatore(p.id, p.n, p.av)));
  G.giro = Object.fromEntries(G.p.filter(p => p.av >= 12).map(p => [p.av, [prossimaScena('t', p.av), prossimaScena('s', p.av)]]));
  G.euro = !!G.torneo && G.p.length > 1; G.soldi = 0; // da soli non c'è montepremi
  if (G.euro) {
    if (leggiTorneo().n >= TORNEO.partite) mem.scrivi('torneo', torneoVuoto());
    const t = leggiTorneo(); G.quote = G.p.filter(p => iscritto(t, p).cap >= TORNEO.quota).map(p => p.id);
  }
  G.passi = scaletta(); G.riso = 0; G.i = -1; SUONI.sigla(); avanti();
}
function avanti() {
  if (G && G.fase === 'rullo') return chiudiDomanda();
  if (!G || G.fase === 'lobby' && !G.passi.length) return;
  if (G.fase === 'dom') return chiudiDomanda();
  if (G.fase === 'segreto' && G.segr < 0) return salta();
  if (G.fase === 'scegli' && G.scelta < 0) G.scelta = caso([0, 1, 2, 3, 4, 5]); // tempo scaduto: sceglie il caso
  if (G.i >= G.passi.length - 1) return;
  if (G.meta && !G.arrivo && G.fase === 'esito' && !G.passi.slice(0, G.i + 1).some(x => x.fin) && G.p.some(p => p.s >= G.meta)) {
    G.arrivo = 1; const f = G.passi.findIndex((x, i) => i > G.i && x.fin); if (f > 0) G.i = f - 1; avviso(punti(G)[0].n + ' ha raggiunto il traguardo!');
  }
  G.i++; entra(G.passi[G.i]);
}
function salta() { // chi doveva rispondere non c'è o non ha risposto: si passa oltre
  while (G.passi[G.i].da !== 'io') G.i++;
  G.fase = 'salto'; avanti();
}
const durata = s => { G.fine = s ? Date.now() + s * 1000 : 0; };
function entra(p) {
  G.n++; G.ris = {}; G.esiti = null; G.turno = p.turno || ''; G.chi = p.chi || ''; G.pausa = G.riparte = 0; clearTimeout(tRip);
  const chi = G.p.find(x => x.id === p.turno);
  if (p.k === 'titolo') { G.fase = 'titolo'; G.tit = p.t; G.desc = p.d + (G.i ? '' : ' ' + mancanze(G.p.length)); G.dice = p.fin ? frase('finale') : G.i ? frase('apre') : frase('inizio'); durata(G.i > 1 ? 4 : 6); }
  if (p.k === 'apertura') {
    const [vince, perde] = estremi(), chi = p.n === 'vince' ? vince : ['perde', 'sconfitta', 'spiega'].includes(p.n) ? perde : null, n = p.n === 'cambio' ? (G.host = G.host ? 0 : 1, G.host ? 'lei' : 'lui') : G.host && FILM['lei-' + p.n] ? 'lei-' + p.n : p.n === 'vince' ? scenaDi('t', chi?.av, G.giro) : p.n === 'perde' ? scenaDi('s', chi?.av, G.giro) : p.n;
    if (!filmati[n] || ['vince', 'perde', 'sconfitta', 'spiega'].includes(p.n) && !chi || p.n === 'spiega' && G.spiegata || G.host && ['colpo', 'nessuno', 'sconfitta', 'spiega', 'trionfo'].includes(n) || ['sconfitta', 'spiega'].includes(p.n) && inTorta(chi.av)
      || ['colpo', 'nessuno', 'sconfitta', 'trionfo'].includes(p.n) && G.generali?.[n] && !(p.n === 'trionfo' && !vince)) return avanti(); // niente botte ai ragazzi: torta in faccia
    (G.generali ??= {})[n] = 1; segnaScena(n); // i video uguali per tutti si vedono una volta a serata, poi restano quelli personali
    if (n === 'spiega') G.spiegata = 1; // la botte si spiega una volta a serata
    G.fase = 'apertura'; G.film = n; G.filmChi = p.n === 'vince' || p.n === 'perde' ? chi.n : ''; G.dice = (FILM[n] || FILM[p.n])[0]; durata(p.n === 'entrata' && voceOn && !muto ? FILM.entrata[1] + 2.6 : n === 't-18' ? 8.9 : (FILM[n] || FILM[p.n])[1]);
  }
  if (p.k === 'sfilata') {
    if (!chi) return avanti();
    const k = giroScena++, sc = suaScena(chi.av, chi.n, k); G.fase = 'sfilata'; G.sfila = [chi.av, chi.n, k]; G.dice = sc.entra && !G.host ? caso(sc.entra).split('{n}').join(chi.n) : frase('entra', chi.n); durata(p.tot > 7 ? 3.6 : p.tot > 4 ? 4.6 : 5.6);
  }
  if (p.k === 'colpo') { G.fase = 'colpo'; G.colpo = p.ev; G.dice = frase('colpo_' + p.ev); durata(3.6); }
  if (p.k === 'passa') { G.fase = 'passa'; G.dice = frase('passa', chi.n); durata(0); }
  if (p.k === 'segreto') {
    if (!chi || !vivo(chi)) return salta();
    G.fase = 'segreto'; G.per = pescaPersonale(G.modo, chi.n); G.segr = -1; G.cambi = 0; G.dice = frase('segreto', chi.n); durata(G.solo ? 0 : 40);
  }
  if (p.k === 'scegli') {
    const s = chi || [...G.p].filter(vivo).sort((a, b) => a.s - b.s)[0] || G.p[0];
    G.fase = 'scegli'; G.turno = s.id; G.scelta = -1; G.dice = chi ? 'Scegli la categoria. Le gemme mancanti valgono oro!' : frase('scelta', s.n); durata(chi ? 0 : 20);
  }
  if (p.k === 'montepremi') {
    const t = leggiTorneo(), l = G.p.filter(x => G.quote.includes(x.id)), tot = l.length * TORNEO.quota; G.fase = 'montepremi'; durata(9);
    G.soldi = [tot, premiTorneo(l.length), G.p.map(x => { const q = G.quote.includes(x.id), c = iscritto(t, x).cap; return [x.n, x.av, q ? c - TORNEO.quota : c, q ? 1 : 0]; }), t.n + 1, mancanze(G.p.length)];
    G.dice = frase('inizio') + ' ' + frase('palio', euro(tot));
  }
  if (p.k === 'divisione') {
    chiudiTorneo(); G.fase = 'divisione'; durata(11); const v = G.p.map(x => [x.n, x.av, num(G.vinti[conto(x.n)])]).filter(x => x[2]).sort((a, b) => b[2] - a[2]);
    G.soldi = [G.quote.length * TORNEO.quota, v]; G.dice = frase('divide') + (v[0] ? ` A ${v[0][0]} vanno ${euro(v[0][2])} euro quiz.` : '');
  }
  if (p.k === 'cassa') cassa();
  if (p.k === 'trionfo') { // chi vince in trionfo; nel barile (o sotto la torta) solo chi è ultimo da solo e senza un punto
    const l = punti(G), u = l[l.length - 1]; G.fase = 'trionfo'; durata(12);
    G.scena = { v: l.filter(x => x.s === l[0].s).slice(0, 2).map(x => [x.n, x.av, num(x.s) + ' punti']), p: !G.sq && estremi()[1] && l[0].s > 0 ? [[u.n, u.av, num(u.s) + ' punti']] : [] };
    const sq = G.sq && !(l.length > 1 && l[0].s === l[1].s) && G.sq.find(q => q.n === l[0].n);
    if (sq) { G.scena.v = sq.m.slice(0, 3).map(m => [m[0], m[1], sq.n]); if (G.scena.v.length > 2) G.scena.p = []; }
    G.dice = sq ? `Vince la squadra ${sq.n}: ${sq.m.map(m => m[0]).join(', ')}!` : l.length > 1 && l[0].s === l[1].s ? frase('pari') : frase('fine', l[0].n) + (G.scena.p.length && u.s <= 0 ? ' ' + battutaSua(u.av, u.n, 'verde') : '');
  }
  if (p.k === 'sipario') { // fine torneo: il salvadanaio più ricco e il più povero
    const l = Object.values(leggiTorneo().g).filter(x => x.cap < TORNEO.capitale).sort((a, b) => b.sal - a.sal || b.v - a.v || b.cap - a.cap), u = l[l.length - 1]; G.fase = 'sipario'; durata(0);
    G.scena = { v: l.filter(x => x.sal === l[0].sal && x.v === l[0].v).slice(0, 2).map(x => [x.n, x.av, euro(x.sal) + ' €Q']), p: l.length > 1 && u.sal < l[0].sal ? [[u.n, u.av, euro(u.sal) + ' €Q']] : [] };
    G.dice = `${l[0].n} vince il torneo!` + (G.scena.p.length ? ' ' + battutaSua(u.av, u.n, 'verde') : '');
  }
  if (p.k === 'scommetti') { G.fase = 'scommetti'; G.dice = chi ? chi.n + ', chi vincerà stasera?' : frase('scommetti'); durata(chi ? 0 : 45); }
  if (p.k === 'verdetto') {
    const l = punti(G), capi = l.filter(x => x.s === l[0].s).map(x => x.id); G.esito2 = [];
    for (const x of G.p) { const b = G.scom[x.id]; if (!b) continue; const v = capi.includes(b.su), d = v ? b.q : -Math.min(b.q, x.s); G.esito2.push([x.id, b.su, d]); }
    G.capo = capi; G.esito2.forEach(([a, , d]) => { G.p.find(x => x.id === a).s += d; });
    G.fase = 'verdetto'; const nuovi = punti(G); G.dice = !G.esito2.length ? 'Nessuna scommessa? Che famiglia prudente.' : capi.includes(nuovi[0].id) ? `In testa c'era ${nomeDi(capi[0])}. E le scommesse non cambiano il vincitore!` : `Colpo di scena! Le scommesse ribaltano tutto!`; durata(10);
  }
  if (p.k === 'sfida') { if (!lanciaSfida()) return avanti(); }
  if (p.k === 'scrivi') { G.fase = 'scrivi'; G.scritti = 1; G.tema = daContinuare(G.modo); G.fogli = {}; G.mostrati = []; G.lim = 60; G.dice = 'Come finisce? Decidete voi!'; durata(G.lim); }
  if (p.k === 'disegna') { G.fase = 'disegna'; G.scritti = 0; G.tema = daDisegnare(G.modo); G.fogli = {}; G.mostrati = []; G.lim = 60; G.dice = 'Matite pronte! Vietato copiare.'; durata(G.lim); }
  if (p.k === 'dom') {
    if (p.da !== 'sfida') G.duello = 0;
    const foglio = p.da === 'disegno' ? pescaDisegno() : 0; if (foglio === null) return avanti();
    G.q = p.da === 'io' ? { c: 9, t: G.per.t, o: G.per.o, ok: G.segr } : p.da === 'voto' ? pescaVoto(G.modo) : foglio ? foglio : p.da === 'logo' ? pescaLogo(G.modo, G.diff) : p.da === 'film' ? pescaFilm(G.modo, G.diff) : p.da === 'attore' ? pescaAttore(G.modo, G.diff) : p.da === 'coppie' ? pescaCoppie(G.modo, G.diff) : p.da === 'motivo' ? pescaMotivo() : p.da === 'tempo' ? pescaTempo(G.modo, G.diff, p.ordine) : p.vf ? pescaVF() : pesca(p.da === 'scelta' ? G.scelta : p.da === 'sfida' ? G.temaSfida : p.c, G.modo, G.diff);
    G.finale = p.da === 'finale'; G.premio = p.premio || 0; G.ev = p.ev || ''; G.fase = 'dom'; G.nd = num(G.nd) + 1; G.lim = p.vf ? 10 : G.finale ? G.sec + 5 : G.sec; if (p.da === 'io' || p.da === 'motivo') G.lim = G.sec + 10; if (G.q.ord) G.lim = G.sec + 20; G.dice = p.da === 'io' ? frase('indovina', nomeDi(G.chi)) : p.da === 'voto' ? frase('vota') : foglio ? (G.scritti ? 'Chi di voi ha risposto così?' : 'Di chi è questo capolavoro?') : p.da === 'logo' ? 'Che marchio è? Senza scritte!' : p.da === 'film' ? 'Che film è? Guardate bene gli oggetti!' : p.da === 'attore' ? 'Chi si nasconde in questa foto?' : p.da === 'coppie' ? 'Unite le coppie col dito!' : p.da === 'motivo' ? 'Orecchie aperte... Musica, maestro!' : frase('domanda'); durata(G.lim + 1);
  }
  if (p.k === 'classifica') {
    G.fase = 'classifica'; const l = punti(G); G.dice = l[0].s ? frase('classifica', l[0].n) : 'Tutti a zero. Partenza col botto!'; durata(G.p.length > 4 ? 6 : 4.5);
    const posto = x => l.filter(y => y.s > x.s).length, mossi = G.p.filter(x => x.po !== undefined && x.po !== posto(x)), su = mossi.filter(x => posto(x) < x.po), k = su.length && Math.random() < .5 ? 'u' : 'g', t = (G.bersaglio = '', l[0].s) && freccia(k, k === 'u' ? su : mossi.filter(x => !su.includes(x)));
    if (t) G.dice = t; G.p.forEach(x => x.po = posto(x));
  }
  if (p.k === 'fine') { finale(); }
  aggiorna(); salva();
}
const inGioco = () => G.solo ? G.p.filter(p => p.id === G.turno) : G.p.filter(p => p.on && p.id !== G.chi && (!G.duello || G.fase === 'classifica' || G.duello.includes(p.id) === (G.fase !== 'sfida')));

function ricevi(id, a) { // stato di un giocatore: tutto da controllare
  const p = G.p.find(x => x.id === id);
  if (G.pausa || !p || a.n !== G.n || (G.solo && id !== G.turno)) return;
  let nuovo = false;
  if (G.fase === 'scommetti') {
    if (G.scom[id] || typeof a.su !== 'string' || a.su === id && G.p.length > 2 || !G.p.some(x => x.id === a.su) || !poste().includes(a.b)) return;
    G.scom[id] = { su: a.su, q: a.b }; nuovo = true; SUONI.tocco();
    if (inGioco().every(y => G.scom[y.id])) return avanti();
  } else if (G.fase === 'sfida') {
    if (G.duello.includes(id) || G.tifo[id] !== undefined || ![0, 1].includes(a.d)) return;
    G.tifo[id] = a.d; nuovo = true; SUONI.tocco();
    if (inGioco().every(y => G.tifo[y.id] !== undefined)) return avanti();
  } else if (G.fase === 'segreto') {
    if (id !== G.turno) return;
    if (Number.isInteger(a.k) && a.k > G.cambi && G.cambi < 3) { G.cambi++; G.per = pescaPersonale(G.modo, p.n); nuovo = true; }
    else if (Number.isInteger(a.i) && a.i >= 0 && a.i < 4) { G.segr = a.i; return avanti(); }
  } else if (G.fase === 'disegna' || G.fase === 'scrivi') {
    const g = G.fase === 'scrivi' ? pulito(a.g) : foglioOk(a.g) && a.g; if (G.fogli[id] || !g) return; G.fogli[id] = g; nuovo = true; SUONI.tocco();
    if (inGioco().every(y => G.fogli[y.id])) return avanti();
  } else if (G.fase === 'dom' && id !== G.chi && (!G.duello || G.duello.includes(id))) {
    if (a.f === 1 && !G.duello && !p.f && !G.q.vf && !G.chi && !G.q.voto && !G.q.ord) { p.f = G.n; nuovo = true; }
    if (G.q.ord) {
      if (!G.ris[id] && Array.isArray(a.o) && a.o.length === 4 && [0, 1, 2, 3].every(i => a.o.includes(i))) {
        G.ris[id] = { i: -1, o: a.o.slice(), ms: Math.min(Math.max(num(a.ms, 1e9), 0), G.lim * 1000) }; nuovo = true; SUONI.tocco();
        if (inGioco().every(y => G.ris[y.id])) { chiudiDomanda(); return; }
      }
    } else if (Number.isInteger(a.i) && a.i >= 0 && a.i < G.q.o.length && !G.ris[id]) {
      const x = a.x === 1 && !G.duello && !p.x && !G.finale && !G.chi && !G.q.voto; if (x) p.x = G.n;
      G.ris[id] = { i: a.i, ms: Math.min(Math.max(num(a.ms, 1e9), 0), G.lim * 1000), x }; nuovo = true; SUONI.tocco();
      if (inGioco().every(y => G.ris[y.id])) { chiudiDomanda(); return; }
      stringi();
    }
  } else if (G.fase === 'scegli' && id === G.turno && G.scelta < 0 && Number.isInteger(a.c) && a.c >= 0 && a.c < 6) { G.scelta = a.c; return avanti(); }
  if (nuovo) { aggiorna(); salva(); }
}

// manca una persona sola: il tempo che resta si accorcia (8 secondi su 20, 12 su 30), così gli altri non aspettano
function stringi() {
  const l = inGioco(), max = G.lim * 400; if (G.solo || l.length < 3 || G.q.ord || G.finale || !G.fine || G.pausa || l.filter(p => !G.ris[p.id]).length !== 1) return;
  if (G.fine - Date.now() > max) G.fine = Date.now() + max;
}
function chiudiVoto() { // punti secondo la classifica dei voti: 150, 100, 50, poi 20; a pari voti stessi punti
  const v = G.q.ids.map(() => 0); Object.values(G.ris).forEach(r => v[r.i]++);
  const gradi = [...new Set(v.filter(Boolean))].sort((a, b) => b - a), primi = v.map((x, i) => i).filter(i => gradi.length && v[i] === gradi[0]);
  G.esiti = {}; G.bersaglio = ''; G.q.voti = v;
  G.q.ids.forEach((id, i) => { const p = G.p.find(x => x.id === id); if (p) p.rv += v[i]; });
  for (const p of G.p) { const r = G.ris[p.id]; if (!r && !vivo(p)) continue; const d = r ? [150, 100, 50][gradi.indexOf(v[r.i])] || 20 : 0; p.s += d; p.d = d; G.esiti[p.id] = [r ? -3 : -1, d, 0, 0, r ? r.i : -1]; }
  G.fase = 'esito'; G.dice = !primi.length ? frase('votoZero') : primi.length > 1 ? frase('votoPari') : frase('votato', G.q.o[primi[0]]);
  durata(8); aggiorna(); salva();
}
// ---------- frecciatine: mai due domande di fila, a turno fra tutti, senza ripetersi finché ce ne sono di nuove ----------
// le battute seguono il personaggio scelto; il nome conta solo per chi gioca con un animale
const suoNome = p => { const f = PROFILI[p.av - 12], n = p.n.toLowerCase(); return f && Object.hasOwn(FRECCE, f.n) ? f.n : Object.keys(FRECCE).find(x => x !== 'ospite' && x.toLowerCase() === n) || 'ospite'; };
function freccia(k, chi) {
  if (!G.frecce || G.sq || !chi.length) return ''; const lei = haLei && G.host, F = lei ? FRECCE_LEI : FRECCE;
  const noti = G.p.filter(p => p.fr !== undefined).map(p => p.fr), min = noti.length ? Math.min(...noti) : 0; G.p.forEach(p => { p.fr ??= min; });
  const l = mescola(chi).sort((a, b) => num(a.fr) - num(b.fr)).filter(p => num(p.fr) <= min + 1); // nessuno preso di mira
  for (const p of l) {
    const c = suoNome(p),  chiave = (lei ? 'g:' : 'f:') + c, gia = Array.isArray(dette[chiave]) ? dette[chiave] : [];
    const tutte = F[c].map((x, i) => [x, i]).filter(([x]) => x.replace('+', '')[0] === k && !(x[0] === '+' && G.modo === 'ragazzi') && (voceTipo !== 'vera' || !Object.keys(reg()).length || incisa(x.replace(/^\+?. /, '').split('{n}').join(p.n).split(c).join(p.n)))), nuove = tutte.filter(x => !gia.includes(x[1])); if (!tutte.length) continue;
    const [x, i] = caso(nuove.length ? nuove : tutte); dette[chiave] = [...gia.filter(j => nuove.length || !tutte.some(y => y[1] === j)), i]; G.bersaglio = p.id; poi('dette', () => dette);
    p.fr = num(p.fr) + 1; G.ultFr = G.nd; return x.replace(/^\+?. /, '').split('{n}').join(p.n).split(c).join(p.n);
  }
  return '';
}
function sollecita() { // a metà tempo, solo se qualcuno ha già risposto
  if (G.fase !== 'dom' || G.sollecito === G.n || G.pausa || !G.fine || G.q.mel || G.chi || G.q.voto) return;
  const r = G.fine - 1000 - Date.now(); if (r > G.lim * 500 || r < 4500) return;
  if (Date.now() < parlaFino) return; // prima finisce di parlare
  G.sollecito = G.n; if (num(G.nd) - num(G.ultFr, -9) < 3) return;
  const l = inGioco(), manca = l.filter(p => !G.ris[p.id]); if (!G.solo && manca.length === l.length) return;
  const t = freccia('t', manca); if (t) { G.dice = t; aggiorna(); }
}
function chiudiDomanda() {
  if (G.q.voto) return chiudiVoto();
  if (G.duello) return chiudiSfida();
  if (G.finale && !G.solo && G.fase === 'dom') { G.fase = 'rullo'; G.dice = 'E la risposta giusta è...'; durata(3.6); aggiorna(); salva(); return; }
  const giusti = [], gioc = inGioco(); G.esiti = {}; G.bersaglio = '';
  for (const p of gioc) {
    const r = G.ris[p.id], ok = !!r && r.i === G.q.ok; let d = 0, gemma = 0, conto = 0;
    if (G.chi) { if (ok) { giusti.push(p); p.con++; d = 150; } p.s += d; p.d = d; G.esiti[p.id] = [r ? r.i : -1, d, 0]; continue; }
    p.tot++;
    if (G.finale) {
      if (ok) { d = G.premio; p.gran = num(p.gran) + d; } // premio uguale per tutti, chi sbaglia non perde niente
    } else if (G.q.ord) { // tutto giusto 150 più velocità, altrimenti 30 per ogni posto indovinato
      const al = r ? r.o.filter((x, i) => x === G.q.ord[i]).length : 0;
      const v = al === 4 ? Math.round(50 * (1 - r.ms / (G.lim * 1000))) : 0; d = al === 4 ? 150 + v : al * 30;
      if (al === 4) { p.ok++; p.ms += r.ms; p.fila++; p.top = Math.max(p.top, p.fila); giusti.push(p); } else p.fila = 0;
      p.s += d; p.d = d; G.esiti[p.id] = [al, d, 0, r ? r.o : 0, -1, al === 4 ? [150, v, 0, 1] : 0]; continue;
    } else if (ok) {
      const base = G.q.vf ? 50 : 100; p.fila++; p.top = Math.max(p.top, p.fila);
      conto = [base, Math.round(base * (1 - r.ms / (G.lim * 1000))), Math.min(100, 20 * (p.fila - 1)), (r.x ? 2 : 1) * (G.ev === 'doppia' ? 2 : 1)];
      d = (conto[0] + conto[1] + conto[2]) * conto[3];
      if (G.q.c >= 0 && G.q.c < 6 && !(p.g >> G.q.c & 1)) { p.g |= 1 << G.q.c; gemma = 1; d += 50; if (p.g === 63) { gemma = 2; d += 500; } }
    } else p.fila = 0;
    if (ok) { p.ok++; p.ms += r.ms; giusti.push(p); }
    p.s += d; p.d = d; G.esiti[p.id] = [r ? r.i : -1, d, gemma, 0, -1, conto];
  }
  let furto = '';
  if (G.ev === 'furto' && giusti.length) { // chi risponde bene per primo ruba a chi è in testa (o al secondo, se in testa c'è già)
    const l = [...giusti].sort((a, b) => G.ris[a.id].ms - G.ris[b.id].ms)[0], v = punti(G).find(p => p !== l && p.s > 0), q = v ? Math.min(100, v.s) : 0;
    if (q) { l.s += q; l.d += q; v.s -= q; v.d = num(v.d) - q; if (G.esiti[l.id]) G.esiti[l.id][1] += q; if (G.esiti[v.id]) G.esiti[v.id][1] -= q; furto = `${l.n} ruba il bottino! ${v.n} perde ${q} punti.`; G.bersaglio = l.id; }
  }
  if (G.ev === 'trappola' && giusti.length && giusti.length < gioc.length) { // chi sbaglia paga, chi indovina incassa
    let pot = 0; for (const p of gioc) if (!giusti.includes(p)) { const q = Math.min(100, p.s); p.s -= q; p.d = -q; if (G.esiti[p.id]) G.esiti[p.id][1] -= q; pot += q; }
    const q = Math.floor(pot / giusti.length); giusti.forEach(p => { p.s += q; p.d += q; G.esiti[p.id][1] += q; });
  }
  G.fase = 'esito';
  const g = giusti.length, prot = G.p.find(p => p.id === G.chi);
  if (prot) { const d = 50 * g; prot.s += d; prot.d = d; G.esiti[prot.id] = [G.q.ok, d, 0]; }
  G.dice = prot ? frase(!g ? 'ioNessuno' : g === gioc.length ? 'ioTutti' : 'ioAlcuni', prot.n) : (G.solo || gioc.length < 2 ? frase(g ? 'soloSi' : 'soloNo') : !g ? frase('nessuno') : g === gioc.length && g > 1 ? frase('tutti') : g === 1 && gioc.length > 1 ? frase('uno', giusti[0].n) : frase('alcuni', [...giusti].sort((a, b) => G.ris[a.id].ms - G.ris[b.id].ms)[0].n));
  if (!prot && !furto && num(G.nd) - num(G.ultFr, -9) > (G.p.length > 4 ? 1 : 0) && Math.random() < .9) {
    const k = g && (g === gioc.length || Math.random() < .5) ? 'b' : 's', t = freccia(k, k === 'b' ? giusti : gioc.filter(p => G.ris[p.id] && !giusti.includes(p)));
    if (t) G.dice = t;
  }
  if (furto) G.dice = furto;
  for (const p of G.p) { const e = G.esiti[p.id]; if (e) p.ko = (G.q.ord ? e[0] === 4 : e[0] === G.q.ok) ? 0 : (p.ko || 0) + 1; }
  if (!prot && !g && !G.solo && gioc.length > 1 && !G.riso && !G.finale && casa.scene) { G.riso = 1; G.passi.splice(G.i + 1, 0, { k: 'apertura', n: 'nessuno' }); } // sbagliano tutti: la prima volta Lucifero ride di gusto
  durata(G.q.nota || G.q.ord || G.finale ? 8 : 5.5); aggiorna(); salva();
}

function cassa() {
  const t = leggiTorneo(), l = Object.values(t.g).sort((a, b) => b.sal - a.sal || b.v - a.v), resta = TORNEO.partite - t.n; G.fase = 'cassa'; durata(0);
  G.dice = resta > 0 ? `${l[0].n} guida il torneo. ${resta === 1 ? 'Manca una partita sola!' : 'Mancano ' + resta + ' partite.'}` : l[1] && l[1].sal === l[0].sal && l[1].v === l[0].v ? 'Il torneo finisce in parità! Dividetevi la gloria.' : `Capitali finiti! ${l[0].n} vince il torneo con ${euro(l[0].sal)} euro quiz!`;
}
function finale() {
  chiudiTorneo();
  const l = punti(G), a = [], dai = (t, p, d) => p && a.push([t, p.n, d]);
  G.fase = 'fine';
  G.dice = 'E ora i premi: quelli seri e quelli molto meno seri.';
  const pr = PREMI[G.modo];
  a.push(['Premio', l[0].n, caso(pr[0])]);
  const chi = f => { const m = Math.max(...l.map(f)); return m > 0 ? l.find(p => f(p) === m) : null; };
  const vel = l.filter(p => p.ok > 2).sort((x, y) => x.ms / x.ok - y.ms / y.ok)[0];
  dai('Fulmine', vel, vel && `risponde bene in ${(vel.ms / vel.ok / 1000).toFixed(1).replace('.', ',')} secondi di media`);
  const sec = chi(p => p.ok); dai('Cervellone', sec, sec && `${sec.ok} ${sec.ok === 1 ? "risposta giusta" : "risposte giuste"} su ${sec.tot}`);
  const fila = chi(p => p.top); dai('In serie', fila && fila.top > 1 ? fila : null, fila && fila.top > 1 ? `${fila.top} risposte giuste di fila` : 'una giusta alla volta, con calma');
  const con = chi(p => p.con); dai('Sesto senso', con, con && `ha indovinato ${con.con} ${con.con === 1 ? 'risposta segreta' : 'risposte segrete'}`);
  const rv = chi(p => p.rv); dai('Sulla bocca di tutti', rv, rv && `${rv.rv} ${rv.rv === 1 ? 'voto ricevuto' : 'voti ricevuti'} in Chi tra voi`);
  const gran = chi(p => num(p.gran)); dai('Cuor di leone', gran, gran && `${gran.gran} punti nel gran finale`);
  if (l.length > 1) a.push(['Cucchiaio di legno', l[l.length - 1].n, 'ultimo posto. Penitenza: ' + caso(pr[1])]);
  G.premi = a; durata(0);
  const albo = mem.leggi('albo', []); albo.unshift([l[0].n, l[0].s, new Date().toLocaleDateString('it-IT')]); mem.scrivi('albo', albo.slice(0, 20));
}

// quello che si perde se si è in pochi: va detto, altrimenti sembra un difetto
function mancanze(n) {
  if (!n || n > 2) return ''; const l = [], M = G.manche;
  if (n < 2 && G.torneo) l.push('euro quiz'); if (n < 2 && G.scommessa) l.push('scommessa iniziale');
  if (n < 2 && M.conosci) l.push('Quanto mi conosci'); if (!G.sq && !G.solo && M.voi) l.push('Chi tra voi');
  return l.length ? `${n < 2 ? 'Da soli' : G.sq ? 'Con due squadre' : 'In due'} manca: ${l.join(', ')}. Da tre in su c'è tutto.` : '';
}
// chi era segnato fra i presenti e non si è ancora collegato
function mancanti() {
  const c = G.p.map(p => p.n.toLowerCase());
  return (G.rosa || []).filter(x => !c.includes(x[0].toLowerCase()) && !(x[1] > 11 && G.p.some(p => p.av === x[1]))).slice(0, Math.max(0, G.quanti - G.p.length));
}
function vista() {
  const dom = ['dom', 'rullo', 'esito'].includes(G.fase);
  const tot = G.passi.filter(p => p.k === 'dom').length, fatte = G.passi.slice(0, G.i + 1).filter(p => p.k === 'dom').length;
  return {
    ruolo: 'regia', ho: G.host || 0, re: me?.r ? [...me.r, me.nome] : 0, da: G.da, id: G.id, f: G.fase, n: G.n, cod: G.codice, solo: G.solo ? 1 : 0, dice: G.dice, tit: G.fase === 'titolo' ? [G.tit, G.desc] : 0, av: [fatte, tot], turno: G.turno || '', chi: G.chi || '', cam: G.cambi || 0,
    fl: G.fase === 'apertura' ? G.film : '', gi: G.giro || 0, fn: G.fase === 'apertura' ? G.filmChi : '', lim: G.lim || 0, pz: G.pausa ? [G.riparte ? 2 : 1, G.chiPausa || ''] : 0, rg: G.modo === 'ragazzi' ? 1 : 0, ev: dom || G.fase === 'colpo' ? (G.fase === 'colpo' ? G.colpo : G.ev || '') : '', sf: G.fase === 'sfilata' ? G.sfila : 0, bt: ['esito', 'classifica'].includes(G.fase) && G.bersaglio || '',
    resta: G.pausa ? G.pausa : G.fine ? Math.max(0, G.fine - Date.now()) : 0, pausa: G.pausa ? 1 : 0,
    q: dom ? { c: G.q.c, t: G.q.t, o: G.q.o, via: G.q.via || 0, vf: G.q.vf || 0, fin: G.finale ? G.premio : 0, nota: G.fase === 'esito' && G.q.nota || 0, ord: G.q.ord ? (G.fase === 'esito' ? G.q.ord : 1) : 0, anni: G.fase === 'esito' && G.q.anni || 0, mel: G.q.mel || 0, voto: G.q.voto || 0, ids: G.q.ids || 0, lg: G.q.lg || 0, film: G.q.film || 0, att: G.q.att || 0, vela: G.q.vela || 0, dx: G.q.dx || 0, dis: G.q.dis || 0, voti: G.fase === 'esito' && G.q.voti || 0 } : G.fase === 'segreto' ? { c: 9, t: G.per.t, o: G.per.o } : 0,
    ok: G.fase === 'esito' ? G.q.ok : -1, es: G.fase === 'esito' ? G.esiti : 0,
    fatto: G.fase === 'dom' || G.fase === 'rullo' ? Object.keys(G.ris) : G.fase === 'scommetti' ? Object.keys(G.scom) : G.fase === 'sfida' ? Object.keys(G.tifo) : ['disegna', 'scrivi'].includes(G.fase) ? Object.keys(G.fogli) : [], dg: ['disegna', 'scrivi'].includes(G.fase) ? G.tema : 0, cf: G.fase === 'punta' ? G.catFin : -1,
    du: G.duello && (dom || G.fase === 'sfida') ? [...G.duello, G.temaSfida, G.fase === 'esito' ? G.vinceSfida : -1, G.fase === 'esito' ? G.tifo : 0] : 0,
    p: G.p.map(p => [p.id, p.n, p.av, p.s, p.g, p.x, p.f, vivo(p) ? 1 : 0, p.ko || 0, p.fila || 0]), sc: G.fase === 'verdetto' ? [G.capo, G.esito2] : 0, mt: G.meta || 0, ps: G.fase === 'scommetti' ? poste() : 0, to: vistaTorneo(), sq: G.sq ? G.sq.map(q => [q.n, q.av, q.m]) : 0, att: G.fase === 'lobby' && !G.sq && !G.solo ? [G.quanti, mancanti()] : 0, so: ['montepremi', 'divisione'].includes(G.fase) ? G.soldi : 0, nt: G.fase === 'lobby' ? mancanze(G.p.length) : '', sn: ['trionfo', 'sipario'].includes(G.fase) ? G.scena : 0, pr: G.fase === 'fine' ? G.premi : 0
  };
}
function aggiorna() { S = vista(); rete?.manda(S); mostra(); }
const salva = () => { const g = G, m = me; poi('partita', () => ({ G: g, me: m, quando: Date.now() })); };

// ---------- pausa: la chiede chiunque, dal tablet o dal telefono; si riparte dopo un 3, 2, 1 ----------
let tRip = 0; const pauseViste = new Map();
function pausa(chi) {
  if (!G || G.fase === 'lobby' || G.riparte) return;
  if (!G.pausa) { G.senza = !G.fine; G.pausa = G.fine ? Math.max(1, G.fine - Date.now()) : 1; G.chiPausa = chi || ''; zitto(); suonando.forEach(o => { try { o.stop(); } catch {} }); SUONI.pausa(); }
  else { G.riparte = 1; SUONI.via(); tRip = setTimeout(riparti, 3000); }
  aggiorna(); salva();
}
function riparti() { clearTimeout(tRip); if (!G || !G.pausa) return; G.fine = G.senza ? 0 : Date.now() + G.pausa; G.pausa = G.riparte = 0; aggiorna(); salva(); if (G.fase === 'dom' && G.q.mel) suona(G.q.mel, true); }
function presenti(l) { // la regia riceve l'elenco dei dispositivi collegati
  if (!G || G.solo) return;
  const vivi = new Set(me ? [me.id] : []), nuovi = []; let cambia = false;
  const gioc = l.filter(d => d && d.ruolo === 'gioca' && typeof d.id === 'string' && /^[a-z0-9]{3,12}$/.test(d.id));
  for (let d of gioc) {
    if (G.sq) { const q = G.sq[d.sq]; if (!q) continue; d = { ...d, nome: q.n, av: q.av }; }
    const n = String(d.nome || '').trim().slice(0, 14); if (!n) continue;
    vivi.add(d.id);
    const suo = G.p.find(p => p.id === d.id);
    if (suo) {
      if (G.fase === 'lobby' && suo.nd !== undefined) { if (suo.nd !== n && G.sq && G.p.some(p => p !== suo && p.n === n)) continue; if (suo.nd !== n) { suo.nd = n; rinomina(suo, n); cambia = true; } if (suo.dv !== d.av) { veste(suo, d.av); cambia = true; } }
      continue;
    }
    const vecchio = G.p.find(p => (p.n.toLowerCase() === n.toLowerCase() || p.nd === n) && !gioc.some(z => z.id === p.id) && p.id !== me?.id);
    if (vecchio) { if (G.scom) for (const b of Object.values(G.scom)) if (b.su === vecchio.id) b.su = d.id; if (G.quote) G.quote = G.quote.map(x => x === vecchio.id ? d.id : x); if (G.duello) G.duello = G.duello.map(x => x === vecchio.id ? d.id : x); for (const o of [G.ris, G.bet, G.esiti, G.scom, G.tifo, G.duelli]) if (o && o[vecchio.id] !== undefined) { o[d.id] = o[vecchio.id]; delete o[vecchio.id]; } if (G.turno === vecchio.id) G.turno = d.id; if (G.chi === vecchio.id) G.chi = d.id; if (G.q && G.q.ids) G.q.ids = G.q.ids.map(x => x === vecchio.id ? d.id : x); G.passi.forEach(x => { if (x.turno === vecchio.id) x.turno = d.id; if (x.chi === vecchio.id) x.chi = d.id; }); vecchio.id = d.id; vecchio.nd = n; vecchio.dv = d.av; cambia = true; }
    else if (G.sq && G.p.some(p => p.n === n)) continue;
    else if (G.p.length < MAX && !['trionfo', 'divisione', 'fine', 'cassa', 'sipario'].includes(G.fase)) {
      let nome = n, k = 2; while (G.p.some(p => p.n.toLowerCase() === nome.toLowerCase())) nome = n.slice(0, 12) + ' ' + k++;
      const p = giocatore(d.id, nome, 0); veste(p, d.av); p.nd = n; G.p.push(p); cambia = true; SUONI.via(); if (G.fase === 'lobby') nuovi.push(p);
    }
  }
  if (G.fase === 'lobby' && G.quanti < G.p.length) G.quanti = G.p.length;
  for (const p of G.p) if (p.on !== vivi.has(p.id)) { p.on = vivi.has(p.id); cambia = true; }
  if (G.fase === 'lobby') G.p = G.p.filter(p => p.on);
  for (const d of gioc) if (num(d.pz) && pauseViste.get(d.id) !== d.pz) { const prima = pauseViste.has(d.id); pauseViste.set(d.id, d.pz); if (prima || Date.now() - d.pz < 60000) { const p = G.p.find(x => x.id === d.id); if (p) pausa(p.n); } }
  reazioni(l);
  if (cambia) { aggiorna(); salva(); }
  nuovi.forEach(accogli);
  for (const d of gioc) if (d.a && typeof d.a === 'object') ricevi(d.id, d.a);
}

/* ---------- ingressi in attesa: uno alla volta, più corti se c'è coda; il codice resta sempre visibile ---------- */
const battutaSua = (av, n, k) => { const l = !(G && G.host) && suaScena(av, n)[k]; return l && l.length ? caso(l).split('{n}').join(n) : k === 'verde' && inTorta(av) && !(G && G.host) ? n + ' ha finito gli spiccioli, ma non lo stile.' : frase(k, n); };
giroScena = Math.random() * 6 | 0;
let codaIn = [], entrati = new Set(), tIn = 0;
function accogli(p) {
  if (!casa.scene || entrati.has(conto(p.n))) return; entrati.add(conto(p.n)); codaIn.push(p.id); if (!tIn) prossimo();
}
function prossimo() {
  clearTimeout(tIn); tIn = 0; let p; while (codaIn.length && !p) { const id = codaIn.shift(); p = G && G.p.find(x => x.id === id); }
  const el = $('#entrata'); if (!p || !G || G.fase !== 'lobby') { codaIn = []; el.hidden = true; el.innerHTML = ''; return; }
  const n = codaIn.length, sc = suaScena(p.av, p.n, giroScena++), d = (n > 3 ? 1700 : n ? 2600 : 4300) * (sc.sua ? 1.25 : 1), t = sc.entra ? caso(sc.entra).split('{n}').join(p.n) : frase('entra', p.n);
  const pan = $('.lobby #studio'), r = pan && pan.getBoundingClientRect(), stretto = innerWidth < 700;
  el.style.cssText = stretto || !r ? `left:8px;right:8px;bottom:${Math.max(84, innerHeight - ($('.lobby .com')?.getBoundingClientRect().top ?? innerHeight) + 8)}px;height:44%` : `left:${r.left}px;top:${Math.max(8, r.top)}px;width:${r.width}px;height:${Math.max(260, Math.min(r.bottom, innerHeight - 8) - Math.max(8, r.top))}px`;
  el.innerHTML = `<b class="chi">${E(p.n)}</b><div class="vano">${ingresso(p.av, E(p.n), sc)}</div><p>${E(t)}</p><div class="riga">${bott('saltain', 'Salta', 'pic vuoto')}${n ? bott('saltatutti', 'Salta tutti', 'pic vuoto') : ''}</div>`;
  el.hidden = false;
  if (el.getAnimations && sc.sua) el.getAnimations({ subtree: true }).forEach(a => { a.playbackRate = 5375 / d; }); // con la coda la scenetta va più veloce, ma si vede tutta
  if (sc.scossa && !matchMedia('(prefers-reduced-motion:reduce)').matches) for (const x of [el, $('.lobby')]) x && x.animate && x.animate([{ transform: 'none' }, { transform: 'translate(-7px,3px)' }, { transform: 'translate(6px,-4px)' }, { transform: 'none' }], { duration: 110, iterations: 9, delay: sc.scossa * d / 5375 });
  tIn = setTimeout(prossimo, d); if (n < 2) dici(t, true);
}
function chiudiIngressi() { codaIn = []; prossimo(); }
let ultimoTic = 0;
setInterval(() => {
  bocca();
  if (G && G.fine && !G.pausa && Date.now() > G.fine && !(parlante && G.fase !== 'dom' && Date.now() < parlaFino && Date.now() < G.fine + 4000)) avanti(); // non si taglia una battuta a metà
  if (G && G.fase === 'dom') sollecita();
  tempo();
}, 200);
function tempo() {
  const b = $('.tempo'); if (!b || !S) return;
  const r = S.pausa ? S.resta : Math.max(0, scade - Date.now()), q = Math.min(1, r / ((['dom', 'disegna', 'scrivi', 'sfida'].includes(S.f) ? S.lim : S.f === 'segreto' ? 40 : S.f === 'scommetti' ? 45 : 25) * 1000));
  if (['disegna', 'scrivi'].includes(S.f) && !S.pausa && r < 2200) consegna(); // tempo quasi finito: si consegna da solo
  b.firstElementChild.style.transform = `scaleX(${q})`; b.classList.toggle('fretta', r < 5000);
  if (S.f !== 'dom' || !G || !ticOn || S.pausa || !r || S.q.mel && r > 5000) return;
  // un colpo al secondo, due negli ultimi cinque, quattro negli ultimi due; piano mentre il presentatore parla
  const passo = r > 5000 ? 1000 : r > 2000 ? 500 : 250, k = Math.floor(r / passo) * passo, fra = (r - k) / 1000;
  if (k > 0 && k !== ultimoTic && fra < .25) { ultimoTic = k; const parla = voceOn && Date.now() < parlaFino; SUONI.tic(k / passo % 2 === 0, fra, (r > 5000 ? .07 : .12) * (parla ? .35 : 1)); }
}

/* ---------- lato giocatore ---------- */
let mio = {}, scade = 0, aperta = 0, chiave = '', perso = 0, attesa = 0;
const passati = () => scade ? Math.max(0, (S.lim + 1) * 1000 - (scade - Date.now())) : Date.now() - aperta; // le pause non contano
function gioca(patch) { // azione del giocatore di questo telefono
  mio = { ...(mio.n === S.n ? mio : {}), ...patch, n: S.n };
  if (G) ricevi(G.solo ? G.turno : me.id, mio);
  else spedisci();
  mostra();
}
const spedisci = () => rete?.manda({ ruolo: 'gioca', id: me.id, nome: me.nome, av: me.av, a: mio, r: me.r || 0, pz: me.pz || 0, sq: me.sq ?? -1 });
let voltiVisti = new Map();
function reazioni(l) {
  l = l.map(d => d?.ruolo === 'regia' && Array.isArray(d.re) ? { ruolo: 'gioca', id: 'regia', r: d.re, nome: d.re[2] } : d);
  for (const d of l) if (d?.ruolo === 'gioca' && Array.isArray(d.r) && voltiVisti.get(d.id) !== d.r[0]) { const primo = !voltiVisti.has(d.id) && Date.now() - num(d.r[0]) > 8000; voltiVisti.set(d.id, d.r[0]); if (!primo) volo(d.r[1], d.nome); }
}
const FACCE = ['👏', '😂', '😱', '🤔', '🎉'];
function volo(i, nome) {
  if (!FACCE[i]) return;
  const s = document.createElement('span'); s.textContent = FACCE[i]; s.style.left = 8 + Math.random() * 76 + '%';
  const n = document.createElement('small'); n.textContent = String(nome || '').slice(0, 14); s.append(n); $('#voli').append(s); setTimeout(() => s.remove(), 2700);
}
function daRegia(l) {
  reazioni(l);
  const r = l.filter(d => d?.ruolo === 'regia' && Array.isArray(d.p) && Array.isArray(d.av)).sort((a, b) => a.da - b.da)[0];
  if (!r) { if (S && !perso) perso = Date.now(); if (S) mostra(); return; }
  perso = 0; clearTimeout(attesa);
  const cambio = !S || S.n !== r.n || S.f !== r.f;
  if (!cambio && JSON.stringify(r) === JSON.stringify(S)) return;
  if (S && S.id !== r.id) mio = {};
  S = r; mostra();
}

async function entraPartita() {
  const c = casa.codice.toUpperCase().trim(), n = casa.nome.trim();
  if (!/^[A-Z]{4}$/.test(c)) return avviso('Il codice ha 4 lettere: è scritto sullo schermo della partita.');
  if (!n) return avviso('Scrivi il tuo nome.');
  mem.scrivi('nome', n); mem.scrivi('av', casa.av);
  const v = mem.leggi('ingresso', null);
  me = { id: v && v.c === c && Date.now() - v.t < 6e7 ? v.id : nuovoId(), nome: n, av: casa.av };
  if (v && v.id === me.id) me.sq = v.sq ?? null;
  mem.scrivi('ingresso', { c, id: me.id, t: Date.now(), nome: n, sq: me.sq ?? null });
  ruolo = 'gioca'; casa.pagina = 'attesa'; mostra();
  try {
    rete = await apriRete(c, me.id, daRegia, linea); spedisci();
    attesa = setTimeout(() => { if (!S) { esci(); casa.pagina = 'entra'; mostra(); avviso('Non trovo la partita ' + c + '. Controlla il codice e che lo schermo principale sia acceso.'); } }, 12000);
  } catch { erroreRete(); }
}
const linea = v => { inLinea = v; stato(); };
function erroreRete() {
  esci(); mostra();
  avviso(inClaude() ? 'Da qui non riesco a collegare più dispositivi. Puoi comunque giocare con un telefono solo.' : 'Non riesco a collegarmi. Controlla internet e riprova.');
}
async function apri(riprendi) {
  casa.pagina = 'attesa'; ruolo = 'regia'; if (!riprendi) mostra();
  try { rete = await apriRete(G.codice, 'regia' + G.id, presenti, linea); aggiorna(); salva(); if (!riprendi) { entrati = new Set(); G.p.forEach(accogli); } } catch { G = null; erroreRete(); }
}
function esci() { codaIn = []; clearTimeout(tIn); tIn = 0; $('#entrata').hidden = true; clearTimeout(attesa); rete?.chiudi(); rete = null; G = S = me = null; mio = {}; perso = 0; ruolo = ''; chiave = ''; casa.pagina = 'casa'; inLinea = true; avviso(''); clearTimeout(tRip); velo(); film(); zitto(); }

let tAvviso;
function avviso(t) { clearTimeout(tAvviso); $('#avviso').textContent = t; if (t) tAvviso = setTimeout(() => $('#avviso').textContent = '', 6000); }
function stato() {
  const e = $('#linea'); if (!e) return;
  e.textContent = perso ? 'Lo schermo principale si è scollegato: resta qui, riprendiamo appena torna.' : inLinea ? '' : 'Connessione persa, sto riprovando...';
}

/* ---------- disegno delle pagine ---------- */
const bott = (a, t, c = '', x = '') => `<button class="b ${c}" data-a="${a}" ${x}>${t}</button>`;
const seg = (k, opz) => `<div class="seg">${opz.map(([v, t]) => `<button data-a="opz" data-k="${k}" data-v="${v}" aria-pressed="${String(casa[k]) === String(v)}">${t}</button>`).join('')}</div>`;
const famiglia = (k, sel, presi = []) => PROFILI.length ? `<div class="avs fam">${PROFILI.map((p, i) => `<button data-a="${k}" data-v="${i + 12}" aria-pressed="${i + 12 === sel}" ${presi.includes(i + 12) ? 'disabled' : ''}>${animale(i + 12)}${E(p.n)}${presi.includes(i + 12) ? '<small>preso</small>' : ''}</button>`).join('')}</div>` : '';
const sceltaAv = (sel, k = 'av', presi) => `${famiglia(k, sel, presi)}<details class="bestie" ${casa.bestie ? 'open' : ''}><summary>Oppure un animale${sel < 12 ? ': ' + E(ANIMALI[sel][0]) : ''}</summary><div class="avs">${ANIMALI.map((a, i) => `<button data-a="${k}" data-v="${i}" aria-pressed="${i === sel}" aria-label="${a[0]}">${animale(i)}</button>`).join('')}</div></details>`;
const contatore = (k, v, min, max) => `<div class="conta">${bott('conta', '−', 'pic', `data-k="${k}" data-v="-1" aria-label="Uno in meno" ${v <= min ? 'disabled' : ''}`)}<b>${num(v)}</b>${bott('conta', '+', 'pic', `data-k="${k}" data-v="1" aria-label="Uno in più" ${v >= max ? 'disabled' : ''}`)}</div>`;
function chiGioca() { // elenco da toccare: personaggi di famiglia più eventuali ospiti
  const c = n => casa.rosa.some(x => x.n === n), osp = casa.rosa.filter(x => !PROFILI.some(p => p.n === x.n));
  return `<div class="avs fam">${PROFILI.map((p, i) => `<button data-a="chic" data-v="${E(p.n)}" aria-pressed="${c(p.n)}">${animale(i + 12)}${E(p.n)}</button>`).join('')}${osp.map(x => `<button data-a="chic" data-v="${E(x.n)}" aria-pressed="true">${animale(x.av)}${E(x.n)}</button>`).join('')}</div><label class="c">Manca qualcuno? Scrivi il nome<input type="text" id="ospite" maxlength="14" autocomplete="off"></label>${bott('ospite', 'Aggiungi', 'pic due')}`;
}
function comeSiGioca(solo) {
  const sq = casa.squadre;
  return `<div class="op"><b>Si gioca</b>${seg('squadre', [[false, 'Ognuno per sé'], [true, 'A squadre']])}${sq ? '<p class="small">Una risposta per squadra, decisa insieme.' + (solo ? ' Vi passate il telefono.' : ' Basta il telefono del capitano.') + '</p>' : ''}</div>
${sq ? `<div class="op"><b>Chi gioca? ${casa.rosa.length ? 'Siete in ' + casa.rosa.length : 'Toccate i presenti'}</b>${chiGioca()}</div>
<div class="op"><b>Quante squadre?</b>${contatore('sqn', casa.sqn, 2, 6)}${bott('sorteggia', 'Sorteggia le squadre', 'pic due', casa.rosa.length ? '' : 'disabled')}<p class="small">Per spostare qualcuno a mano, toccalo: passa alla squadra dopo.</p>
<div class="squadre">${[...Array(casa.sqn).keys()].map(i => `<div class="sq"><input type="text" data-sq="${i}" maxlength="14" autocomplete="off" aria-label="Nome della squadra ${i + 1}" value="${E(nomeSq(i))}"><div class="gente">${casa.rosa.map((x, j) => x.t === i ? `<button data-a="sposta" data-v="${j}">${animale(x.av)}${E(x.n)}</button>` : '').join('') || '<p class="small">Ancora nessuno</p>'}</div></div>`).join('')}</div></div>`
    : solo ? '' : `<div class="op"><b>Quanti giocate?</b>${contatore('quanti', casa.quanti, 2, 20)}${casa.quanti > MAX ? `<p class="small">Fino a ${MAX} si gioca ognuno per sé. Oltre, conviene fare le squadre.</p>${bott('opz', 'Gioca a squadre', 'pic due', 'data-k="squadre" data-v="true"')}` : ''}
<details class="chi" ${casa.chi ? 'open' : ''}><summary>Segna chi c'è${casa.rosa.length ? ': ' + casa.rosa.length : ' (se vuoi)'}</summary><div class="col"><p class="small">Così in attesa si vede chi manca.</p>${chiGioca()}</div></details></div>`}`;
}
const MODI = { ragazzi: 'Domande più semplici, adatte anche ai più giovani.', normale: 'Domande per tutta la famiglia.', adulti: 'Domande per tutti, più una manche maliziosa, mai esplicita. Solo se non ci sono minori.' };

const MANCHE = { cultura: 'Cultura generale', conosci: 'Quanto mi conosci?', voi: 'Chi tra voi...', pop: 'Pop e pettegolezzi', tempo: 'Viaggio nel tempo', motivi: 'Motivetti', emoji: 'Canzoni in emoji', loghi: 'Indovina il marchio', film: 'Che film è?', attori: 'Chi è questo attore?', coppie: 'Collega le coppie', disegni: 'Chi l\'ha disegnato?', sfide: 'Ti sfido!', finali: 'Continua tu', detti: 'Chi l\'ha detto?', vf: 'Vero o falso', natale: 'Natale' };
function opzioni(solo) {
  const quiz = casa.squadre || casa.tipo !== 'noi', t = QUANTE[casa.lungo] || 50;
  const tt = leggiTorneo(), corso = tt.n > 0 && tt.n < TORNEO.partite;
  return `${casa.squadre ? '' : `<div class="op"><b>Euro quiz (soldi finti)</b>${seg('torneo', [[true, 'Con montepremi'], [false, 'Senza']])}${casa.torneo ? `<p class="small">Ognuno parte con 10 e ne mette 2 a partita. A fine partita il montepremi si divide fra i primi. Dopo 5 partite vince il salvadanaio più ricco.${corso ? ` In corso: tocca alla partita ${tt.n + 1} di ${TORNEO.partite}.` : ''}</p>${corso ? bott('azzeratutto', 'Azzera euro quiz', 'pic due') : ''}` : ''}</div>
<div class="op"><b>Partita</b>${seg('tipo', [['quiz', 'Quiz completo'], ['noi', 'Solo domande su di noi']])}</div>`}
<div class="op"><b>Domande</b>${seg('modo', [['ragazzi', 'Ragazzi'], ['normale', 'Normale'], ['adulti', 'Solo adulti']])}<p class="small">${MODI[casa.modo]}</p></div>
${quiz ? `<div class="op"><b>Difficoltà</b>${seg('diff', [['leggera', 'Leggera'], ['giusta', 'Media'], ['tosta', 'Tosta']])}</div>
<div class="op"><b>Manche</b><div class="seg chips">${Object.entries(MANCHE).filter(([k]) => (k !== 'attori' || ATTORI.length > 3) && (!solo || k !== 'voi') && !(casa.squadre && (k === 'voi' || k === 'conosci'))).map(([k, n]) => `<button data-a="manche" data-v="${k}" aria-pressed="${!!casa.manche[k]}">${n}</button>`).join('')}</div><p class="small">Tocca per accendere o spegnere.</p></div>` : ''}
<div class="op"><b>Durata</b>${seg('lungo', [['lampo', 'Lampo'], ['breve', 'Veloce'], ['completa', 'Completa']])}<p class="small">${casa.lungo === 'lampo' ? 'Quattro manche a rotazione. ' : quiz ? 'Le domande si dividono in parti uguali fra le manche. ' : ''}Circa ${t} domande, più o meno ${{ lampo: 10, breve: 20, completa: 35 }[casa.lungo] || 35} minuti${casa.torneo ? ' a partita' : ''}.</p></div>
<details id="altre" ${casa.altre ? 'open' : ''}><summary>Altre opzioni: scommessa, traguardo, tempo, battute</summary><div class="col">
<div class="op"><b>Scommessa iniziale</b>${seg('scommessa', [[true, 'Sì'], [false, 'No']])}<p class="small">All'inizio si punta su chi vincerà.</p></div>
<div class="op"><b>La partita finisce</b>${seg('meta', [[0, 'A fine manche'], [3000, 'A 3000 punti'], [5000, 'A 5000 punti']])}<p class="small">Con il traguardo, appena qualcuno ci arriva si va al gran finale.</p></div>
<div class="op"><b>Tempo per rispondere</b>${seg('secondi', [[15, '15 secondi'], [20, '20 secondi'], [30, '30 secondi']])}</div>
${haLei ? `<div class="op"><b>Chi presenta</b>${seg('presenta', [['turno', 'A turno'], ['lui', 'Lucifero'], ['lei', 'Luciferina']])}<p class="small">A turno: si danno il cambio a sorpresa durante la partita.</p></div>` : ''}
${[['vlui', 'Lucifero', NUOVA_LUI], ['vlei', 'Luciferina', NUOVA_LEI]].map(([k, n, v]) => piena(v) ? `<div class="op"><b>Voce di ${n}</b>${seg(k, [['nuova', 'Nuova'], ['prima', 'Quella di prima']])}</div>` : '').join('')}
${casa.squadre ? '' : `<div class="op"><b>Frecciatine del presentatore</b>${seg('frecce', [[true, 'Sì'], [false, 'No']])}<p class="small">Battute personali a chi tarda, sbaglia o indovina.</p></div>`}
${solo ? '' : `<div class="op"><b>Scenetta quando uno entra</b>${seg('scene', [[true, 'Sì'], [false, 'No']])}</div>`}</div></details>`;
}
function nostre() {
  const l = mem.leggi('nostre', []);
  return `<details class="pan" id="nostre" ${casa.apri ? 'open' : ''}><summary>Domande scritte da voi (${l.length})</summary><div class="col"><p class="small">Per esempio: "Chi ha bruciato l'arrosto a Pasqua?". Restano su questo dispositivo e diventano una manche a parte.</p>
<label class="c">Domanda<input type="text" id="nq" maxlength="110"></label><label class="c">Risposta giusta<input type="text" id="n0" maxlength="40"></label>
<label class="c">Tre risposte sbagliate<input type="text" id="n1" maxlength="40"></label><input type="text" id="n2" maxlength="40" aria-label="Seconda risposta sbagliata"><input type="text" id="n3" maxlength="40" aria-label="Terza risposta sbagliata">
${bott('aggiungi', 'Aggiungi domanda', 'pic')}${l.map((x, i) => `<div class="dom"><span>${E(x[0])}</span>${bott('togli', 'Togli', 'pic vuoto', `data-v="${i}"`)}</div>`).join('')}</div></details>`;
}

const APPLE = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
const installa = () => APPLE && !navigator.standalone && !inClaude() ? '<p class="small">Per averlo fra le tue app: tocca Condividi e poi "Aggiungi alla schermata Home".</p>' : invito ? `<div class="pan riga"><span style="flex:1 1 200px">Vuoi Quizzarello fra le tue app?</span>${bott('installa', 'Installa', 'pic')}</div>` : '';
function pagina() {
  const p = casa.pagina, indietro = bott('casa', 'Indietro', 'pic vuoto');
  if (p === 'attesa') return `<div class="tit" style="margin:auto"><div style="width:150px;margin:auto">${gino(true)}</div><h1>Un attimo...</h1><p>Accendo le luci dello studio.</p>${bott('casa', 'Annulla', 'pic vuoto')}</div>`;
  if (p === 'crea') return `<div class="casa" style="max-width:640px"><div class="riga">${indietro}<h2 style="font-size:32px">Nuova partita</h2></div>
<div class="pan col"><div class="op"><b>Questo dispositivo</b>${seg('gioco', [[false, 'Fa da schermo (TV, tablet)'], [true, 'È il mio telefono, gioco']])}<p class="small">${casa.gioco ? 'Solo telefoni: ognuno vede domande e risposte sul suo.' : 'Le domande appaiono qui, le risposte si danno dai telefoni.'}</p></div>
${comeSiGioca()}${casa.gioco && !casa.squadre ? `<label class="c">Il tuo nome<input type="text" id="nome" maxlength="14" autocomplete="off" value="${E(casa.nome)}"></label>${sceltaAv(casa.av)}` : ''}${opzioni()}</div>${nostre()}<div class="fondo">${bott('apri', 'Apri lo studio')}</div></div>`;
  if (p === 'entra') return `<div class="casa" style="max-width:560px"><div class="riga">${indietro}<h2 style="font-size:32px">Entra nella partita</h2></div>
<div class="pan col"><label class="c">Codice sullo schermo<input type="text" id="codice" maxlength="4" autocomplete="off" autocapitalize="characters" value="${E(casa.codice)}"></label>
<label class="c">Il tuo nome<input type="text" id="nome" maxlength="14" autocomplete="off" value="${E(casa.nome)}"></label><b>Il tuo personaggio</b>${sceltaAv(casa.av)}</div><div class="fondo">${bott('entra', 'Entra')}</div></div>`;
  if (p === 'solo') return `<div class="casa" style="max-width:640px"><div class="riga">${indietro}<h2 style="font-size:32px">Un telefono solo</h2></div>
<div class="pan col">${comeSiGioca(true)}${casa.squadre ? '' : `<p>Vi passate il telefono: a ogni turno uno sceglie la categoria e risponde.</p>
<div class="gente">${casa.locali.map((g, i) => `<div>${animale(g.av)}${E(g.n)}<br>${bott('toglig', 'Togli', 'pic vuoto', `data-v="${i}"`)}</div>`).join('')}</div>
${PROFILI.length && casa.locali.length < MAX ? '<b>Tocca chi gioca</b>' + famiglia('famiglia', -1, casa.locali.map(g => g.av)) : ''}${casa.locali.length < MAX ? `<label class="c">Aggiungi giocatore<input type="text" id="nuovo" maxlength="14" autocomplete="off"></label>${bott('aggiungig', 'Aggiungi', 'due')}` : ''}`}</div>
<div class="pan col">${opzioni(true)}</div><div class="fondo">${bott('viasolo', 'Si comincia', '', casa.squadre || casa.locali.length ? '' : 'disabled')}</div></div>`;
  const s = (scarica(), mem.leggi('partita', null)), rip = s && s.G && !['fine', 'cassa', 'sipario'].includes(s.G.fase) && s.G.i >= 0 && Date.now() - s.quando < 6e6, albo = mem.leggi('albo', []), tn = leggiTorneo().n;
  return `<div class="casa"><div class="palco">${palco()}</div><h1 style="position:absolute;clip-path:inset(50%)">Quizzarello</h1><p class="motto">Il quiz simpatico come un tarzanello</p>
${!rip && lasciata() ? `<div class="pan riga"><span style="flex:1 1 200px">Eri nella partita ${E(lasciata().c)}.</span>${bott('rientra', 'Rientra', 'pic')}</div>` : ''}${rip ? `<div class="pan riga"><span style="flex:1 1 200px">C'è una partita rimasta a metà.</span>${bott('riprendi', 'Riprendi', 'pic')}</div>` : ''}
${tn > 0 || albo.length ? `<div class="pan riga"><span style="flex:1 1 200px">${!tn ? 'Volete ripartire da zero? Si svuotano classifiche e albo d\'oro.' : tn < TORNEO.partite ? `Torneo euro quiz: ${tn} ${tn === 1 ? 'partita giocata' : 'partite giocate'} su ${TORNEO.partite}. Continua con la prossima, oppure ricomincia da capo.` : 'Il torneo euro quiz è finito. La prossima partita ne apre uno nuovo.'}</span>${tn < TORNEO.partite ? bott('azzeratutto', 'Azzera euro quiz', 'pic due') : ''}</div>` : ''}
<div class="scelte"><button class="scelta" data-a="crea"><b>Crea una partita</b>Su TV, tablet o sul tuo telefono. Riceverai un codice per gli altri.</button>
<button class="scelta" data-a="vaientra"><b>Entra con il codice</b>Il telefono diventa la tua pulsantiera.</button>
<button class="scelta" data-a="vaisolo"><b>Un telefono solo</b>Ve lo passate a turno. Funziona anche con poca rete.</button></div>
${installa()}${albo.length ? `<div class="pan"><h3 style="font-size:24px">Albo d'oro</h3>${albo.slice(0, 5).map(a => `<div class="dom"><span>${E(a[0])}</span><span>${E(a[1])} punti, ${E(a[2])}</span></div>`).join('')}</div>` : ''}<div style="text-align:center">${bott('regole', 'Regole dei punti', 'pic vuoto')} ${ATTORI.length > 3 ? bott('crediti', 'Crediti delle foto', 'pic vuoto') : ''}</div><p class="small" style="text-align:center">Versione ${VERSIONE}</p></div>`;
}

const indirizzo = () => location.href.split('#')[0] + '#' + S.cod;
const membri = n => { const q = S.sq && S.sq.find(x => x[0] === n); return q ? `<small class="mem">${q[2].map(m => E(m[0])).join(', ')}</small>` : ''; };
const delSq = q => S.p.find(x => x[1] === q[0]);
function scegliSq() {
  return `<div class="casa" style="max-width:560px"><h2 style="font-size:32px">Di che squadra sei?</h2><p>Risponde un telefono solo per squadra: quello del capitano.</p>
${S.sq.map((q, i) => { const p = delSq(q), presa = p && p[7] && p[0] !== me.id; return `<button class="scelta sqs" data-a="sq" data-v="${i}" ${presa ? 'disabled' : ''}>${animale(q[1])}<span><b>${E(q[0])}</b>${q[2].map(m => E(m[0])).join(', ')}${presa ? '<br>Ha già il suo telefono' : ''}</span></button>`; }).join('')}
<div class="riga">${bott('guarda', 'Guardo e basta', 'pic due')}${bott('esci', 'Esci', 'pic vuoto')}</div></div>`;
}
function presenze() {
  if (S.sq) { const ok = S.sq.filter(q => delSq(q)).length; return `<h3 style="font-size:26px">Squadre pronte: ${ok} di ${S.sq.length}</h3><div class="squadre">${S.sq.map(q => `<div class="sq ${delSq(q) ? 'ok' : ''}">${animale(q[1])}<span><b>${E(q[0])}</b><small>${q[2].map(m => E(m[0])).join(', ')}</small><em>${delSq(q) ? 'Pronta' : 'Manca il capitano'}</em></span></div>`).join('')}</div>`; }
  const [tot, chi] = S.att, m = tot - S.p.length;
  const nota = S.nt ? `<p class="small">${E(S.nt)}</p>` : '';
  return `<div class="riga"><h3 style="font-size:26px;flex:1">In studio: ${S.p.length} di ${num(tot)}</h3>${G ? contatore('quanti', tot, Math.max(1, S.p.length), MAX) : ''}</div>${m > 0 ? `<p class="manca">${m === 1 ? 'Ne manca uno' : 'Ne mancano ' + num(m)}${chi.length ? ': ' + chi.map(x => E(x[0])).join(', ') : ''}</p>` : '<p class="manca ok">Ci siete tutti!</p>'}${nota}${S.to ? tabellone(S.to) : `<div class="gente">${S.p.map(p => `<div>${animale(p[2])}${E(p[1])}</div>`).join('')}${chi.map(x => `<div class="via">${animale(x[1])}${E(x[0])}</div>`).join('')}</div>`}`;
}
// tablet collegato alla TV: via barra del browser e barre di sistema, che rimpiccioliscono l'immagine
const intero = () => document.fullscreenElement || document.webkitFullscreenElement;
const tastoIntero = () => document.fullscreenEnabled || document.webkitFullscreenEnabled ? bott('intero', intero() ? 'Esci da schermo intero' : 'Schermo intero', 'pic vuoto') : '';
function lobby() {
  const tutti = S.sq ? S.sq.every(delSq) : S.p.length >= S.att[0], sq = S.sq && me ? S.sq[me.sq] : 0;
  const mioP = me && pp(me.id);
  let qr = '';
  if (!inClaude() && location.protocol.startsWith('http')) { const q = qrcode(0, 'M'); q.addData(indirizzo()); q.make(); qr = `<div class="qr">${q.createSvgTag({ scalable: true, margin: 1 })}</div>`; }
  return `<div class="lobby"><div class="largo pres">${gino()}<div class="fum">${G && tutti ? 'Ci siamo tutti! Quando volete, si comincia.' : G ? `${S.sq ? 'Benvenuti!' : S.p.length ? `Siete ${S.p.length} su ${num(S.att[0])}.` : `Vi aspetto in ${num(S.att[0])}!`} Prendete posto: ` + (qr ? 'inquadrate il codice o scrivete le quattro lettere.' : 'aprite Quizzarello sul telefono e scrivete le quattro lettere.') : sq ? 'Sei il capitano della squadra ' + E(sq[0]) + '. Decidete insieme e rispondi tu!' : !S.sq && mioP && mioP[2] !== me.av && PROFILI[me.av - 12] ? E(PROFILI[me.av - 12].n) + ' è già preso: scegli un altro personaggio!' : 'Sei in studio! Aspettiamo gli altri, poi si parte.'}</div></div>
<div class="pan col"><p style="text-align:center;font-weight:800">Codice della partita</p><div class="cod">${E(S.cod)}</div>${qr}</div>
<div class="pan col" id="studio" style="align-content:start">${presenze()}</div>
<div class="largo com">${G ? bott('via', tutti ? 'Si comincia!' : 'Comincia lo stesso', tutti ? '' : 'due', S.p.length ? '' : 'disabled') : ''}${S.sq && me ? bott('sq', sq ? 'Cambia squadra' : 'Scegli la squadra', 'pic vuoto', 'data-v=""') : ''}${mioP && !S.sq ? bott('tu', 'Cambia personaggio', G ? 'pic vuoto' : 'pic') : ''}${G ? bott('voce', voceOn ? 'Voce: sì' : 'Voce: no', 'pic vuoto') : ''}${!G || innerWidth > 699 ? bott('regole', 'Regole', 'pic vuoto') : ''}${G ? (innerWidth > 699 ? tastoIntero() : '') + bott('menu', 'Menu', 'pic vuoto') : bott('esci', 'Esci', 'pic vuoto')}</div><p id="linea" class="largo nota"></p></div>`;
}

const gemme = g => `<div class="gem" role="img" aria-label="${[0, 1, 2, 3, 4, 5].filter(i => g >> i & 1).length} gemme su 6">${[0, 1, 2, 3, 4, 5].map(i => `<i ${g >> i & 1 ? `style="background:${COLORI[i]};outline:2px solid #fff"` : ''}></i>`).join('')}</div>`;
const classifica = io => { const l = [...S.p].sort((a, b) => b[3] - a[3]); return `<div class="cls">${l.map(p => `<div class="p ${p[0] === io ? 'io' : ''}"><span class="n">${1 + l.filter(z => z[3] > p[3]).length}</span>${animale(p[2], l.length < 2 || l[0][3] === l[l.length - 1][3] ? '' : p[3] === l[0][3] ? 'festa' : p[3] === l[l.length - 1][3] ? 'giu' : '')}<div>${E(p[1])}${membri(p[1])}${gemme(p[4])}</div><span class="s">${num(p[3])}</span></div>`).join('')}</div>`; };

// Lucifero sbuca da una nuvola di fumo: solo un velo sopra la pagina, non tocca il gioco
let tFumo = 0;
function fumata(grande) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  $('#fumo')?.remove(); clearTimeout(tFumo);
  const r = (a, b) => (a + Math.random() * (b - a)).toFixed(1), n = grande ? 14 : 11, d = document.createElement('div');
  d.id = 'fumo'; d.className = grande ? 'grande' : 'sbuffo'; d.setAttribute('aria-hidden', 'true');
  const nube = fine => Array.from({ length: n }, (_, i) => { const g = i / n * 6.283; return `<i style="left:${(20 + Math.cos(g) * r(0, 24)).toFixed(1)}%;top:${(26 + Math.sin(g) * r(4, 32)).toFixed(1)}%;--x:${(Math.cos(g) * r(20, 60)).toFixed(1)}%;--y:${(Math.sin(g) * r(20, 50) - 25).toFixed(1)}%;--s:${r(1, 1.7)};--r:${r(-90, 90)}deg;animation-delay:${(fine + i * .018).toFixed(2)}s"></i>`; }).join('');
  d.innerHTML = `<div class="palla">${grande ? `<div class="diavolo">${gino(true, S ? num(S.ho) : 0)}</div>` : ''}<div class="nube">${nube(0)}${grande ? nube(2.15) : ''}</div><div class="scint">${Array.from({ length: grande ? 16 : 6 }, () => { const g = Math.random() * 6.283, l = grande ? r(90, 230) : r(30, 70); return `<b style="--x:${(Math.cos(g) * l).toFixed(0)}px;--y:${(Math.sin(g) * l - 40).toFixed(0)}px;animation-delay:${r(.05, .3)}s"></b>`; }).join('')}</div></div>`;
  if (!grande) { const g = $('.pres .gino')?.getBoundingClientRect(); if (!g || !g.width) return; const l = Math.max(g.width, g.height) * 1.15; Object.assign(d.firstChild.style, { left: g.left + g.width / 2 - l / 2 + 'px', top: g.top + g.height / 2 - l / 2 + 'px', width: l + 'px', height: l + 'px' }); }
  document.body.append(d); SUONI.fumo(grande); const st = $('.studio'); if (grande) { st?.classList.add('altrove'); setTimeout(() => SUONI.fumo(), 2150); }
  tFumo = setTimeout(() => { d.remove(); $('.studio')?.classList.remove('altrove'); }, grande ? 3100 : 1000);
}
// filmati a tutto schermo: si scaricano in anticipo e, se mancano, il gioco va avanti senza
const filmati = {}, pellicole = {}, FILM = { entrata: ['Buonasera! Sono Lucifero, e questa è la mia voce.', 6.6, 'Silenzio in sala: sta arrivando qualcuno.'], colpo: ['Colpo di scena!', 5, 'Che cosa sta combinando Lucifero?'], trionfo: ['Ecco il podio!', 6, 'Il podio aspetta chi ha vinto.'],
  nessuno: ['Nessuno!', 5.2, 'Lucifero sta ridendo di voi.'], sconfitta: ['E in fondo alla classifica...', 6.4, 'Chi finirà nel barile?'], spiega: ['Chi perde tutto resta in botte!', 7.2, 'Lucifero spiega la botte.'], perde: ['Coraggio!', 5.2, 'Nel barile!'], vince: ['Che trionfo!', 5.2, 'Sul podio!'] };
if (haLei) Object.assign(FILM, { lei: ['Largo, tesori! Adesso comando io.', 8.2, 'Odore di rose bruciate...'], lui: ['Eccomi di nuovo! Vi ero mancato?', 7.8, 'Odore di zolfo...'],
  'lei-nessuno': ['Nessuno!', 5.2, 'Luciferina sta ridendo di voi.'], 'lei-colpo': ['Colpo di scena!', 5.2, 'Che cosa sta combinando Luciferina?'], 'lei-trionfo': ['Ecco il podio!', 5.2, 'Il podio aspetta.'], 'lei-sconfitta': ['E in fondo alla classifica...', 5.2, 'Chi finirà nel barile?'] });
// ognuno ha tre scene per vincere e tre per perdere: il dispositivo ricorda l'ultima vista e passa alla successiva, partendo dalle più nuove
const nomeScena = (tipo, av, k) => `${tipo}-${av}${k ? '-' + (k + 1) : ''}`, SCENA_DA = 24; // Mirko parte dalla sua, le altre dalla seconda
const prossimaScena = (tipo, av) => { const u = (mem.leggi('scene3', null) || {})[tipo + av]; return Number.isInteger(u) ? (u + 1) % 3 : av === SCENA_DA ? 0 : 1; };
const scenaDi = (tipo, av, gi) => nomeScena(tipo, av, num(gi && gi[av] && gi[av][tipo === 't' ? 0 : 1]));
function segnaScena(n) { const x = /^([ts])-(\d+)(?:-(\d))?$/.exec(n); if (x) mem.scrivi('scene3', { ...mem.leggi('scene3', {}), [x[1] + x[2]]: x[3] ? x[3] - 1 : 0 }); }
// i filmati personali pesano: si scaricano solo quelli di chi è vicino alla cima o al fondo
function preparaFinale() {
  if (!S || S.sq || !casa.scene || !(S.av[1] && S.av[0] >= S.av[1] * .5 || ['verdetto', 'apertura'].includes(S.f) && S.av[0])) return;
  const l = [...S.p].sort((a, b) => b[3] - a[3]), d = x => x && x[2] >= 12;
  for (const x of l.slice(0, 3)) if (d(x)) preparaFilm(scenaDi('t', x[2], S.gi)); if (l.length > 1) for (const x of l.slice(-3)) if (d(x)) preparaFilm(scenaDi('s', x[2], S.gi));
}
async function preparaFilm(n) {
  if (n in filmati) return; filmati[n] = '';
  try { let x = await fetch('clip/' + n + '.mp4?v=' + VERSIONE); if (!x.ok && /-\d+-\d$/.test(n)) x = await fetch('clip/' + n.slice(0, -2) + '.mp4?v=' + VERSIONE); if (!x.ok) throw x.status; pellicole[n] = new Blob([await x.arrayBuffer()], { type: 'video/mp4' }); filmati[n] = URL.createObjectURL(pellicole[n]); } catch { delete filmati[n]; }
}
// se una scritta non sta nel suo riquadro (testo ingrandito dal sistema, schermi strani) si rimpicciolisce finché entra
function incastra() {
  const studio = $('.studio.tv'); if (!studio) return;
  const entra = e => e.scrollWidth <= e.clientWidth + 1 && e.scrollHeight <= e.clientHeight + 4;
  for (const e of studio.querySelectorAll('.dq, .dq h3, .ris .r, .ris button, .tit, .colpo, .g, .voti > *, .premi > div, .borse > div, .cats > *, figure')) {
    const righe = [e, ...e.querySelectorAll('*:not(svg):not(svg *)')].filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.data.trim()));
    righe.forEach(x => { if (x.dataset.st) { x.style.fontSize = ''; delete x.dataset.st; } });
    if (!e.clientWidth || entra(e)) continue;
    const base = righe.map(x => parseFloat(getComputedStyle(x).fontSize));
    for (let k = .92; k > .5 && !entra(e); k -= .08) righe.forEach((x, i) => { x.style.fontSize = base[i] * k + 'px'; x.dataset.st = 1; });
  }
  // l'intera scena non deve uscire dallo schermo né finire sotto i giocatori
  const s = $('#scena'); s.style.zoom = ''; if (innerWidth <= innerHeight || innerWidth < 800) return;
  const lati = () => { let su = 1e9, giu = 0; for (const e of s.children) { const r = e.getBoundingClientRect(); if (r.height) { su = Math.min(su, r.top); giu = Math.max(giu, r.bottom); } } return [su, giu]; };
  const troppo = () => { const [su, giu] = lati(), sotto = [...document.querySelectorAll('#strip .g, .com button')].map(e => e.getBoundingClientRect()).filter(r => r.height).reduce((m, r) => Math.min(m, r.top), innerHeight); return document.documentElement.scrollHeight > innerHeight + 4 || giu > sotto + 1 || su < -1; };
  for (let k = .95; k > .55 && troppo(); k -= .05) s.style.zoom = k;
}
// nei video d'entrata chi arriva parla solo quando si vede in faccia, e il video abbassa il volume per lasciargli la parola
const PARLA = { lei: 5200, lui: 5100 }; let appenaEntrato = false;
// L'audio dei filmati esce dallo stesso canale di voce ed effetti: su diversi telefoni un video che parte da solo viene lasciato muto.
function colonnaSonora(v, n) {
  if (!G || !audio || !pellicole[n]) return; v.canale = true; v.muted = true;
  let b = null, s = null, t0 = 0; const g = audio.createGain(); g.connect(audio.destination);
  const ferma = () => { if (s) { try { s.stop(); } catch {} s = null; } };
  const segui = () => {
    if (!b || v.paused || v.ended || v.readyState < 3 || muto || audio.state !== 'running') return ferma();
    g.gain.value = v.volume; if (s && Math.abs(audio.currentTime - t0 - v.currentTime) < .2) return;
    ferma(); if (v.currentTime >= b.duration) return; s = audio.createBufferSource(); s.buffer = b; s.connect(g); t0 = audio.currentTime - v.currentTime; s.start(0, v.currentTime);
  };
  for (const x of ['playing', 'pause', 'waiting', 'timeupdate']) v.addEventListener(x, segui);
  v.zitto = () => { ferma(); b = null; };
  pellicole[n].arrayBuffer().then(x => audio.decodeAudioData(x)).then(x => { b = x; segui(); }).catch(() => { v.canale = false; v.muted = muto || !G; });
}
function film() {
  let e = $('#film'); const si = S && S.f === 'apertura' && filmati[S.fl];
  if (e && (!si || e.dataset.n !== S.n + S.fl)) { const v = e.querySelector('video'); v.onerror = null; v.zitto?.(); v.pause(); v.removeAttribute('src'); v.load(); e.remove(); e = null; } // due filmati di fila: si riparte da capo
  if (!si) return;
  if (!e) {
    e = document.createElement('div'); e.id = 'film'; e.dataset.n = S.n + S.fl; e.innerHTML = `<video playsinline></video>${S.fn ? `<b>${E(S.fn)}</b>` : ''}${G ? bott('avanti', 'Salta', 'pic vuoto') : ''}`; document.body.append(e);
    const v = e.querySelector('video'); v.muted = muto || !G; v.src = filmati[S.fl]; colonnaSonora(v, S.fl);
    if (PARLA[S.fl]) { const t = PARLA[S.fl] / 1000 - .1; v.ontimeupdate = () => { v.volume = voceOn && v.currentTime > t ? .25 : 1; }; }
    v.onerror = () => { e.style.display = 'none'; };
  }
  const v = e.querySelector('video'); v.muted = muto || !G || !!v.canale;
  if (S.pausa) v.pause(); else if (v.paused && !v.ended) v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
}
const COLPI = { doppia: ['×2', 'Vale doppio!', 'Chi risponde bene prende il doppio dei punti.'], furto: ['🦹', 'Al ladro!', 'Il più veloce a rispondere bene ruba 100 punti a chi è in testa.'], trappola: ['💣', 'Chi sbaglia paga!', 'Chi sbaglia perde fino a 100 punti, che vanno a chi indovina.'] };
function scena() {
  const io = S.solo ? S.turno : me?.id, p = S.p.find(x => x[0] === io), m = mio.n === S.n ? mio : {}, chi = S.p.find(x => x[0] === S.turno);
  if (S.f === 'titolo') return `<div class="tit"><h1>${E(S.tit[0])}</h1><p>${E(S.tit[1])}</p></div>`;
  if (S.f === 'apertura') return `<div class="tit"><h1>Quizzarello</h1><p>${(FILM[S.fl] || (S.fl[0] === 't' ? FILM.vince : FILM.perde))[2].replace(/^Nel barile!$/, inTorta(parseInt(S.fl.slice(2))) ? 'Torta in faccia!' : 'Nel barile!')}</p></div>`;
  if (S.f === 'sfilata') { const [av, n, k] = S.sf, tua = me && S.turno === me.id; return `<div class="sfila"><h1>${E(n)}</h1><div class="vano">${ingresso(av, E(n), suaScena(av, n, k))}</div>${tua ? '<p class="esito">Sei tu! Fatti un applauso.</p>' : ''}</div>`; }
  if (S.f === 'colpo') { const c = COLPI[S.ev] || COLPI.doppia; return `<div class="colpo ${E(S.ev)}"><span>${c[0]}</span><h1>${c[1]}</h1><p>${c[2]}</p></div>`; }
  if (S.f === 'passa') return `<div class="tit"><div style="width:150px;margin:auto">${animale(chi?.[2])}</div><h1>${E(chi?.[1])}</h1><p>Tocca a te. Hai ${num(chi?.[3])} punti.</p></div>`;
  if (S.f === 'scegli') {
    const mia = io && io === S.turno, nomi = [0, 1, 2, 3, 4, 5];
    return `${mia ? '<p class="esito">Scegli la categoria</p>' : `<p class="nota">Sceglie ${E(chi?.[1])}</p>`}<div class="cats">${nomi.map(i => `<${mia ? 'button data-a="cat" data-v="' + i + '"' : 'div'} style="background:${COLORI[i]}">${CATEGORIE[i]}${mia && !(chi[4] >> i & 1) ? '<small style="font:800 14px Nunito,sans-serif">ti manca la gemma</small>' : ''}</${mia ? 'button' : 'div'}>`).join('')}</div>${S.solo ? '' : '<div class="tempo"><i></i></div>'}`;
  }
  if (S.f === 'scommetti') {
    if (!p) return `<div class="dq" style="--cat:#d1006c"><p>Scommessa segreta</p><h3>Chi vincerà stasera?</h3></div><div class="tempo"><i></i></div><p class="nota">Ognuno punta di nascosto dal telefono.</p>`;
    if (S.fatto.includes(io) || m.b) return '<div class="dq" style="--cat:#d1006c"><p>Scommessa segreta</p><h3>Scommessa fatta!</h3></div><p class="nota">Si scopre tutto a fine partita. Acqua in bocca.</p>';
    const inDue = S.p.length < 3, su = pp(casa.su === io && !inDue ? '' : casa.su), barra = S.solo ? '' : '<div class="tempo"><i></i></div>';
    return su ? `<div class="dq" style="--cat:#d1006c"><p>Punti su ${su[0] === io ? 'di te' : E(su[1])}</p><h3>Quanto scommetti?</h3></div>${barra}<div class="cats">${S.ps.map((v, i) => [v, [5, 0, 3, 6][i]]).map(([v, c]) => `<button data-a="punta" data-v="${v}" style="background:${COLORI[c]}">${v}<small style="font:800 15px Nunito,sans-serif">punti</small></button>`).join('')}</div><p class="nota">Se vince li guadagni, altrimenti li perdi.</p>${bott('su', 'Cambia giocatore', 'pic due', 'data-v=""')}`
      : `<div class="dq" style="--cat:#d1006c"><p>Scommessa segreta</p><h3>Chi vincerà stasera?</h3></div>${barra}<div class="voti">${S.p.filter(x => inDue || x[0] !== io).map(x => `<button data-a="su" data-v="${E(x[0])}">${animale(x[2])}${x[0] === io ? 'Io!' : E(x[1])}</button>`).join('')}</div>`;
  }
  if (S.f === 'verdetto') {
    const [capi, l] = S.sc;
    return `<div class="dq" style="--cat:#ffe14a"><p>Primo prima delle scommesse</p><h3>${capi.slice(0, 3).map(i => E(pp(i)?.[1])).join(', ')}</h3></div><div class="urna">${l.map(([a, su, d]) => `<div class="${d > 0 ? 'primo' : ''}">${animale(pp(a)?.[2], d > 0 ? 'festa' : d < 0 ? 'rabbia' : 'oh')}<span><b>${E(pp(a)?.[1])}</b><small>ha puntato su ${a === su ? 'di sé' : E(pp(su)?.[1])}</small></span><em>${d > 0 ? '+' : ''}${num(d)}</em></div>`).join('')}</div>`;
  }
  if (S.f === 'segreto') {
    const mia = io && io === S.turno, testa = `<div class="dq" style="--cat:${COLORI[9]}"><p>${mia ? 'Solo per te: scegli la risposta più vera' : CATEGORIE[9]}</p><h3>${E(S.q.t)}</h3></div>`;
    if (!mia) return `${testa}<div class="tempo"><i></i></div><p class="esito">${E(chi?.[1])} risponde in segreto...</p>`;
    if (m.i !== undefined) return `${testa}<p class="nota">Risposta segreta inviata!</p>`;
    return `${testa}${S.solo ? '' : '<div class="tempo"><i></i></div>'}<div class="ris">${S.q.o.map((o, i) => `<button class="r${i}" data-a="risp" data-v="${i}"><b>${'ABCD'[i]}</b><span>${E(o)}</span></button>`).join('')}</div>${S.cam < 3 ? `<div class="aiuti">${bott('cambia', 'Cambia domanda', 'pic due')}</div>` : ''}`;
  }
  if (S.f === 'sfida') return vistaSfida(io, m);
  if (S.f === 'disegna') return vistaDisegna(p, m);
  if (S.f === 'scrivi') return vistaScrivi(p, m);
  if (S.f === 'dom' || S.f === 'esito' || S.f === 'rullo') {
    const prot = S.chi && S.chi === io, p = prot || S.du && !S.du.slice(0, 2).includes(io) ? null : S.p.find(x => x[0] === io), q = S.q, es = S.f === 'esito', scelta = es ? S.es[io]?.[0] : m.i, tolte = p && q.via && (m.f || p[6] === S.n) ? q.via : [], rullo = S.f === 'rullo', libero = p && !es && !rullo && m.i === undefined;
    if (prot && !es && me && !S.solo) { // il protagonista non vede le risposte: sembrerebbe una domanda per lui
      const c = COLORI[q.c] || '#ffe14a';
      return `<div class="dq zitto" style="--cat:${c}">${animale(pp(io)?.[2], 'oh')}<h3>${rullo ? 'E la risposta è...' : 'Ora tocca agli altri!'}</h3><p>${q.c === 9 ? 'Stanno indovinando la tua risposta.' : 'Stanno indovinando l\'autore. Shhh, sei tu!'}</p>${q.c === 9 && segretoMio ? `<p>Hai detto: <b>${E(segretoMio)}</b></p>` : ''}</div>${rullo ? '' : '<div class="tempo"><i></i></div>'}<p class="esito">Non rispondere e non dire niente!</p><p class="nota">Prendi 50 punti per ognuno che indovina.</p>`;
    }
    if (q.dx) return vistaCoppie(q, es, pp(io), m);
    if (q.ord) return ordina(q, es, pp(io), m);
    if (q.voto) return voto(q, es, pp(io), m, scelta);
    const gente = q.c === 21 || q.c === 23;
    const risp = q.o.map((o, i) => { const viso = gente && pp(q.ids[i]), segno = viso ? animale(viso[2]) : `<b>${'ABCD'[i] || ''}</b>`, c = `r${i % 4} ${es ? (i === S.ok ? 'si' : 'no') : tolte.includes(i) ? 'no' : ''} ${scelta === i ? 'mia' : ''}`; return p && !es ? `<button class="${c}" data-a="risp" data-v="${i}" ${libero && !tolte.includes(i) ? '' : 'disabled'}>${segno}<span>${E(o)}</span></button>` : `<div class="r ${c}">${segno}<span>${E(o)}</span>${es && q.anni ? `<em>${E(q.anni[i])}</em>` : ''}${es ? facce((e, p) => e[0] === i && (!S.du || S.du.slice(0, 2).includes(p[0]))) : ''}</div>`; }).join('');
    let sotto = '';
    if (S.du && !rullo && (es || !p || m.i === undefined)) sotto = sottoSfida(io, es);
    else if (rullo) sotto = '<p class="esito rullo">E la risposta giusta è...</p>';
    else if (prot) sotto = es ? `<p class="esito">${num(S.es[io]?.[1]) ? '+' + num(S.es[io][1]) + ' punti: ti conoscono!' : 'Sei un mistero per tutti!'}</p>` : '<p class="nota">Stanno indovinando la tua risposta. Faccia da poker!</p>';
    else if (es && p) { const [, d, g] = S.es[io] || [-1, 0, 0]; sotto = `<p class="esito faccia">${S.es[io] ? animale(p[2], umore(S.es[io], p)) : ''}<span>${d > 0 ? '+' + num(d) + ' punti!' : S.es[io]?.[0] === S.ok ? 'Esatto!' : d < 0 ? num(d) + ' punti' : 'Niente punti'}${dettaglio(S.es[io])}</span></p>${g ? `<p class="nota">${g === 2 ? 'Tutte e sei le gemme: 500 punti in più!' : 'Hai vinto la gemma ' + CATEGORIE[q.c] + '.'}</p>` : ''}`; }
    else if (p && libero && !q.vf && !q.fin && !S.chi) sotto = `<div class="aiuti">${bott('doppio', m.x ? 'Raddoppio attivo' : 'Raddoppia', 'pic due ' + (m.x ? 'on' : ''), p[5] || m.x ? 'disabled' : '')}${bott('mezzi', '50 e 50', 'pic due', p[6] || m.f ? 'disabled' : '')}</div>`;
    else if (p && !es && m.i !== undefined && !S.solo) sotto = '<p class="esito">Risposta inviata!</p>';
    return `<div class="dq${q.c === 24 ? ' faccine' : ''}" style="--cat:${COLORI[q.c] || '#ffe14a'}"><p>${S.ev && COLPI[S.ev] ? `<b class="ev">${COLPI[S.ev][0]} ${COLPI[S.ev][1]}</b> ` : ''}${q.fin ? `Vale ${num(q.fin)} punti. ` : ''}${q.vf ? 'Vero o falso?' : CATEGORIE[q.c]}</p><h3>${es && (q.lg || q.film || q.att) ? 'È ' + E(q.o[S.ok]) + '!' : E(q.t)}</h3>${q.lg ? vistaLogo(q, es) : q.film ? vistaFilm(q, es) : q.att ? vistaAttore(q, es) : q.dis ? foglioSvg(q.dis) : ''}</div>${es || rullo ? '' : '<div class="tempo"><i></i></div>'}<div class="ris${gente ? ' gente' + (q.o.length > 4 ? ' tanta' : '') : ''}">${risp}</div>${q.nota ? `<p class="nota">${E(q.nota)}</p>` : ''}${sotto}${es && !p && !prot && !S.du ? botta() : ''}${q.mel && (G || S.solo) ? `<div class="aiuti">${bott('riascolta', 'Riascolta', 'pic due')}</div>` : ''}`;
  }
  if (S.f === 'classifica') return `<div class="tit" style="padding:0"><h2 style="font-size:clamp(30px,5vw,56px)">Classifica</h2></div>${classifica(io)}`;
  if (S.f === 'cassa') return tabellone(S.to, true);
  if (S.f === 'montepremi') { const [tot, pr, l, , nota] = S.so; return `<div class="dq oro"><p>Montepremi</p><h3 class="soldi">${euro(tot)} €Q</h3><p>${pr.map((x, i) => `${i + 1}° posto ${euro(x)}`).join(' &nbsp; ')}</p></div><p class="nota">Ognuno mette ${euro(TORNEO.quota)} euro quiz. Ecco quanto resta in tasca:</p><div class="borse">${l.map(x => `<div>${animale(x[1])}<span><b>${E(x[0])}</b>${x[3] ? euro(x[2]) + ' €Q' : 'gioca senza quota'}</span></div>`).join('')}</div>${nota ? `<p class="nota">${E(nota)}</p>` : ''}`; }
  if (S.f === 'divisione') { const [tot, v] = S.so; return `<div class="dq oro"><p>Il montepremi si divide così</p><h3 class="soldi">${euro(tot)} €Q</h3></div><div class="borse vinte">${v.map(x => `<div>${animale(x[1], 'festa')}<span><b>${E(x[0])}</b><i>+${euro(x[2])} €Q</i></span></div>`).join('')}</div><p class="nota">Vanno nel salvadanaio. Dopo cinque partite vince il più ricco.</p>`; }
  if (S.f === 'trionfo' || S.f === 'sipario') { const quadro = (x, f, c) => `<figure class="${c}">${f}<figcaption><b>${E(x[0])}</b>${E(x[2])}</figcaption></figure>`; return `<div class="sce">${S.sn.v.map(x => quadro(x, trionfo(x[1], E(x[0])), 'su')).join('')}${S.sn.p.map(x => quadro(x, alVerde(x[1], E(x[0]), E(x[2])), 'gi')).join('')}</div>`; }
  if (S.f === 'fine') {
    const l = [...S.p].sort((a, b) => b[3] - a[3]), pod = (i) => l[i] ? `<div class="p${i}">${animale(l[i][2], i ? '' : 'festa')}${E(l[i][1])}<b>${1 + l.filter(z => z[3] > l[i][3]).length}</b></div>` : '';
    return `<div class="podio">${pod(1)}${pod(0)}${pod(2)}</div><div class="premi">${(S.pr || []).map((x, i) => `<div class="${i ? '' : 'oro'}"><b>${E(x[0])}: ${E(x[1])}</b>${E(x[2])}</div>`).join('')}</div>${classifica(io)}`;
  }
  return '';
}
function riprendiTorneo() { const n = leggiTorneo().n; if (n > 0 && n < TORNEO.partite && !casa.torneo && !casa.squadre) { casa.torneo = true; casa.lungo = 'lampo'; } }
function tabellone(t, fine) {
  const tanti = t.l.length > 12 ? ' tanti pieni' : t.l.length > 7 ? ' tanti' : '';
  return `${!fine ? `<p style="font-weight:800">Torneo euro quiz, partita ${num(t.n)} di ${TORNEO.partite}. Montepremi ${euro(t.q * TORNEO.quota)}, premi ${t.pr.map(euro).join(' / ')}.</p>` : `<div class="dq" style="--cat:#ffe14a"><p>Torneo degli euro quiz</p><h3>${t.n >= TORNEO.partite ? 'Classifica finale' : `Dopo ${num(t.n)} ${t.n === 1 ? 'partita' : 'partite'} su ${TORNEO.partite}`}</h3></div>`}
<table class="cassa${tanti}"><tr><th>Giocatore</th><th>Capitale</th><th>Salvadanaio</th></tr>${t.l.map(x => `<tr><td>${animale(x[1], x[4] ? 'festa' : '')}<span>${E(x[0])}${x[4] ? `<small>+${euro(x[4])}</small>` : ''}</span></td><td>${euro(x[2])}</td><td><b>${euro(x[3])}</b></td></tr>`).join('')}</table>`;
}
const pp = id => S.p.find(x => x[0] === id);
// da dove arrivano i punti, voce per voce: la somma torna sempre con il totale
function dettaglio(e) {
  const c = e && e[5]; if (!Array.isArray(c)) return '';
  const [b, v, f, x] = c.map(y => num(y)), g = [0, 50, 550][num(e[2])] || 0, resto = num(e[1]) - (b + v + f) * x - g;
  const l = [`${b} risposta`, v && `${v} velocità`, f && `${f} serie`].filter(Boolean).join(' + ');
  return `<small class="conto">${x > 1 ? `${l.includes('+') ? `(${l})` : l} × ${x}` : l}${g ? ` + ${g} ${g > 50 ? 'gemme' : 'gemma'}` : ''}${resto > 0 ? ` + ${resto} bottino` : resto < 0 ? ` − ${-resto} rubati` : ''}</small>`;
}
const giusto = e => S.q && S.q.voto ? e[1] === 150 : S.q && S.q.ord ? e[0] === 4 : e[0] === S.ok;
function ordina(q, es, p, m) {
  const testa = `<div class="dq" style="--cat:${COLORI[12]}"><p>${CATEGORIE[12]}</p><h3>${E(q.t)}</h3></div>`;
  if (es) {
    const e = p && S.es[p[0]], suo = e && e[3];
    return `${testa}<div class="ris fila">${q.ord.map((x, i) => `<div class="r ${suo && suo[i] === x ? 'si' : 'r' + i}"><b>${i + 1}</b><span>${E(q.o[x])}</span><em>${E(q.anni[x])}</em></div>`).join('')}</div>${quantiPosti()}${e ? `<p class="esito faccia">${animale(p[2], umore(e, p))}<span>${e[1] ? '+' + num(e[1]) + ' punti!' : 'Niente punti'}${dettaglio(e)}</span></p><p class="nota">${suo ? num(e[0]) + ' su 4 al posto giusto' : 'Tempo scaduto'}</p>` : ''}`;
  }
  const o = m.o || [], fatto = o.length === 4;
  return `${testa}<div class="tempo"><i></i></div><div class="ris ${p ? 'fila' : ''}">${q.o.map((t, i) => { const n = o.indexOf(i); return p ? `<button class="r${i} ${n >= 0 ? 'mia' : ''}" data-a="metti" data-v="${i}" ${n >= 0 || fatto ? 'disabled' : ''}><b>${n >= 0 ? n + 1 : ''}</b><span>${E(t)}</span></button>` : `<div class="r r${i}"><b>?</b><span>${E(t)}</span></div>`; }).join('')}</div>${!p ? '' : fatto ? '<p class="esito">Ordine inviato!</p>' : `<div class="aiuti">${bott('azzera', o.length ? 'Ricomincia' : 'Toccali in ordine', 'pic due', o.length ? '' : 'disabled')}</div>`}`;
}
function voto(q, es, p, m) {
  const testa = `<div class="dq" style="--cat:${COLORI[10]}"><p>${es ? 'Il verdetto' : 'Si vota'}</p><h3>${E(q.t)}</h3></div>`, viso = i => animale(pp(q.ids[i])?.[2] || 0);
  if (es) {
    const max = Math.max(1, ...q.voti), l = q.voti.map((v, i) => [v, i]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).slice(0, 5), e = p && S.es[p[0]];
    return `${testa}<div class="urna">${l.map(([v, i]) => `<div class="${v === max ? 'primo' : ''}">${viso(i)}<span><b>${E(q.o[i])}</b><i style="width:${v / max * 100}%"></i></span><em>${v} ${v === 1 ? 'voto' : 'voti'}</em>${facce(e => e[4] === i)}</div>`).join('')}</div>${e ? `<p class="esito">${e[1] ? '+' + num(e[1]) + ' punti!' : 'Non hai votato'}</p>` : ''}`;
  }
  const fatto = p && m.i !== undefined;
  return `${testa}<div class="tempo"><i></i></div><div class="voti">${q.o.map((n, i) => p ? `<button data-a="risp" data-v="${i}" class="${m.i === i ? 'mia' : ''}" ${fatto ? 'disabled' : ''}>${viso(i)}${E(n)}</button>` : `<div>${viso(i)}${E(n)}</div>`).join('')}</div>${fatto ? '<p class="esito">Voto inviato! Dopo si scopre chi ha votato chi.</p>' : ''}`;
}
// chi ha scelto cosa: le faccine sulla risposta data (solo alla soluzione)
const facce = (quali, scritta = () => '') => { const l = S.p.filter(p => S.es[p[0]] && quali(S.es[p[0]], p)); return l.length ? `<i class="chi${l.length > 6 ? ' folla' : ''}">${l.map(p => { const t = scritta(S.es[p[0]]); return `<u title="${E(p[1])}">${animale(p[2], umore(S.es[p[0]], p))}${t ? `<s>${E(t)}</s>` : ''}</u>`; }).join('')}</i>` : ''; };
const quantiPosti = () => S.solo ? '' : `<div class="posti">${facce(() => true, e => e[3] ? num(e[0]) + '/4' : '-')}</div>`;
// la faccia segue il gioco: esulta se indovina, si arrabbia se perde punti o sbaglia due volte di fila, resta di sasso se il tempo scade
const umore = (e, p) => giusto(e) ? 'festa' : e[1] < 0 || p[8] > 1 && !S.q.voto ? 'rabbia' : S.q.voto ? (e[1] ? '' : 'oh') : e[0] === -1 || S.q.ord && !e[3] ? 'oh' : 'giu';
// sul grande schermo il personaggio preso di mira salta fuori con la sua faccia
const botta = () => { const p = S.bt && pp(S.bt), e = p && S.es && S.es[S.bt]; return p ? `<div class="botta">${animale(p[2], e ? umore(e, p) : 'festa')}<b>${E(p[1])}</b></div>` : ''; };
const striscia = () => ['apertura', 'sfilata', 'colpo', 'classifica', 'montepremi', 'divisione', 'trionfo', 'fine', 'cassa', 'sipario', 'passa', 'verdetto'].includes(S.f) ? [] : S.p.map(p => { const e = S.es && S.es[p[0]], primo = p[3] > 0 && S.p.every(z => z[3] <= p[3]); return `<div class="g ${S.fatto.includes(p[0]) ? 'fatto' : ''} ${p[7] ? '' : 'via'} ${e && giusto(e) ? 'giusto' : ''}">${animale(p[2], e && umore(e, p))}${primo ? '👑 ' : ''}${E(p[1])}<span>${num(p[3])}${e && num(e[1]) ? `<i class="${e[1] > 0 ? 'su' : 'giu'}">${e[1] > 0 ? '+' : ''}${num(e[1])}</i>` : p[9] > 1 ? `<i class="fila">🔥${num(p[9])}</i>` : ''}</span></div>`; });

// si rifà solo la casella che cambia, non tutti i disegni a ogni risposta
function ridisegna(el, l) {
  while (el.children.length > l.length) el.lastChild.remove();
  l.forEach((h, i) => { const c = el.children[i]; if (c && c.h === h) return; const t = document.createElement('template'); t.innerHTML = h; const n = t.content.firstChild; n.h = h; c ? c.replaceWith(n) : el.append(n); });
}

let mostrata = '';
function mostra() {
  const metti = (k, html) => { if (k !== chiave) { chiave = k; app.innerHTML = html(); } };
  if (!S) return metti('casa' + JSON.stringify([casa.pagina, casa.modo, casa.diff, casa.lungo, casa.secondi, casa.manche, casa.scommessa, casa.meta, casa.scene, casa.presenta, casa.frecce, casa.torneo, casa.sicuro, casa.giro, !S && leggiTorneo().n, casa.tipo, casa.gioco, casa.av, casa.locali, casa.giro, casa.pagina === 'casa' && !!invito, casa.quanti, casa.squadre, casa.sqn, casa.rosa]), pagina);
  if (S.sq && me && !G && me.sq != null) { const p = delSq(S.sq[me.sq] || ['']); if (!S.sq[me.sq] || p && p[7] && p[0] !== me.id) { me.sq = null; avviso('Quella squadra ha già il suo telefono.'); } }
  if (S.sq && me && me.sq == null && !me.guarda) { mostrata = ''; velo(); return metti('sq' + JSON.stringify([S.sq, S.p.map(p => [p[0], p[7]])]), scegliSq); }
  if (S.f === 'lobby') { metti('lobby' + !!intero() + S.p.map(p => p[0] + p[1] + '.' + p[2]) + voceOn + me?.av + me?.sq + JSON.stringify([S.to, S.att, S.sq, S.nt]), lobby); mostrata = ''; stato(); return; }
  if (!$('.studio') || chiave !== 'studio' + S.id) {
    chiave = 'studio' + S.id; mostrata = '';
    app.innerHTML = `<div class="studio ${me ? '' : 'tv'}"><div class="testa"><div><h2 id="prog"></h2>${S.cod ? `<small class="cod2">Codice partita <b>${E(S.cod)}</b></small>` : ''}</div><div class="riga">${G ? bott('voce', '', 'pic vuoto', 'id="bv"') : ''}${G ? '' : bott('pausa', 'Pausa', 'pic fermo', 'id="bp"')}${bott('muto', '', 'pic vuoto', 'id="bm"')}</div></div>
<div class="pres">${gino(false, S.ho)}<div class="fum" id="fum"></div></div><div id="scena"></div><p id="linea" class="nota"></p><div class="strip" id="strip"></div>
<div class="com" id="com"></div></div>`;
  }
  $('.studio').dataset.f = S.f; if ($('.pres').dataset.ho !== String(num(S.ho))) { $('.pres').dataset.ho = num(S.ho); $('.pres .gino').outerHTML = gino(false, num(S.ho)); }
  const buoni = S.es ? Object.entries(S.es).filter(([id, e]) => id !== S.chi && giusto(e)).length : 0;
  $('.pres .gino').dataset.u = ['montepremi', 'trionfo', 'divisione', 'fine', 'cassa', 'sipario'].includes(S.f) ? 'festa' : S.f === 'esito' ? (buoni ? 'festa' : 'giu') : '';
  const passo = S.n + S.f, m = mio.n === S.n ? mio : {}, k = [passo, S.cam, m.i, m.d, m.x, m.f, m.b, m.g ? 1 : 0, ['disegna', 'scrivi'].includes(S.f) ? S.fatto.length * !me : 0, (m.o || []).join(''), casa.su, m.i !== undefined || S.f !== 'dom' ? '' : S.p.find(p => p[0] === me?.id)?.slice(5, 7)].join();
  if (!mostrata.startsWith(passo + ',')) {
    scade = Date.now() + num(S.resta); aperta = Date.now(); ultimoTic = 0;
    $('#fum').textContent = S.dice; if (S.q && S.q.mel && G) { zitto(); if (S.f === 'dom') setTimeout(() => S && S.f === 'dom' && suona(S.q.mel, true), 700); else suonando.forEach(o => { try { o.stop(); } catch {} }); }
    dici(S.f === 'dom' && voceTipo === 'tablet' && S.q.c !== 24 ? S.q.t : S.dice, !!G && !(S.q && S.q.mel && S.f === 'dom'), !muto && (S.f === 'dom' || S.f === 'titolo') ? 800 : S.f === 'apertura' ? (PARLA[S.fl] || (S.fl === 'entrata' ? 5500 : 500)) : 160); // prima il ta-daa, poi la voce
    if (S.f !== 'scommetti' || !S.solo || S.turno !== casa.suDi) { casa.su = ''; casa.suDi = S.turno; }
    if (S.f === 'dom' && G && !S.q.mel) SUONI.tadaa(); if (S.f === 'titolo' && G && S.n > 1) SUONI.sigla();
    if (S.f === 'esito') { const e = S.es[S.solo ? S.turno : me?.id]; e ? (giusto(e) ? SUONI.giusto() : SUONI.sbagliato()) : SUONI.rivela(); if (e && e[2]) coriandoli(40); try { if (e && !S.solo) navigator.vibrate?.(giusto(e) ? [60, 40, 60] : 200); } catch {} }
    if (S.f === 'sfida' && G) SUONI.colpo();
    if (S.f === 'rullo') G ? SUONI.rullo(3.2) : navigator.vibrate?.([40, 60, 40, 60, 40, 60, 40]); if (S.f === 'colpo') { if (G) SUONI.colpo(); navigator.vibrate?.([80, 50, 160]); }
    if (S.f === 'sfilata') { if (G) { SUONI.via(); setTimeout(() => S && S.f === 'sfilata' && SUONI.applauso(.8), 900); } }
    if (G && S.f === 'esito') { if (buoni) setTimeout(() => SUONI.applauso(buoni > 1 ? .9 : .5), 350); if (S.bt) setTimeout(() => S && S.f === 'esito' && SUONI.batteria(), 1500); }
    if (S.f === 'trionfo' || S.f === 'sipario') { SUONI.trionfo(); if (G) { SUONI.applauso(1.6); setTimeout(() => SUONI.applauso(1.4), 1700); } coriandoli(130); }
    if (G && !S.pausa) { if (S.f === 'titolo' && appenaEntrato) ; else if (S.f === 'titolo' || S.f === 'colpo') fumata(true); else if (S.f === 'dom') fumata(false); }
    appenaEntrato = S.f === 'apertura' && !!PARLA[S.fl]; // chi è appena arrivato col video non rientra subito dal fumo
    if (S.f !== 'dom') scrollTo(0, 0);
  } else {
    if (S.f === 'dom' && $('#fum').textContent !== S.dice) { $('#fum').textContent = S.dice; if (G) dici(S.dice, true); }
    if (S.pausa !== eraPausa) scade = Date.now() + num(S.resta);
  }
  eraPausa = S.pausa; velo(); film(); if (['esito', 'classifica', 'verdetto', 'apertura', 'punta'].includes(S.f)) preparaFinale(); if (G) scortaVoci();
  if (k !== mostrata) {
    const nuova = !mostrata.startsWith(passo + ','); mostrata = k; const s = $('#scena'); s.innerHTML = scena(); if (S.f === 'sfilata' && s.getAnimations && S.resta < 5300) s.getAnimations({ subtree: true }).forEach(a => a.playbackRate = 5375 / Math.max(2500, S.resta));
    if (nuova && s.animate && !matchMedia('(prefers-reduced-motion:reduce)').matches) s.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'ease-out' });
  }
  $('#prog').textContent = S.f === 'apertura' ? 'Silenzio in sala' : S.f === 'sfilata' ? 'Ecco i concorrenti' : S.f === 'scommetti' ? 'La scommessa' : S.f === 'sfida' ? 'Ti sfido!' : S.f === 'colpo' ? 'Colpo di scena' : S.f === 'montepremi' ? `Euro quiz, partita ${num(S.so[3])} di ${TORNEO.partite}` : S.f === 'divisione' ? 'Il montepremi' : S.f === 'trionfo' ? 'Il trionfo' : S.f === 'sipario' ? 'Gran finale del torneo' : S.f === 'cassa' ? 'La cassa' : S.f === 'fine' ? 'Premiazione' : S.f === 'verdetto' ? 'Le scommesse' : S.mt ? `Si vince a ${S.mt}` : S.av[1] ? `Domanda ${Math.max(1, S.av[0])} di ${S.av[1]}` : '';
  ridisegna($('#strip'), striscia()); if (S.q && S.q.dx) fili(); ridisegnaFoglio();
  incastra();
  const bm = $('#bm'); bm.textContent = muto ? 'Audio: no' : G && audio?.state !== 'running' ? 'Audio: tocca qui' : 'Audio: sì'; if ($('#bv')) $('#bv').textContent = voceOn ? 'Voce: sì' : 'Voce: no';
  const senzaPausa = ['passa', 'fine', 'cassa', 'sipario'].includes(S.f), com = G ? (S.f === 'sipario' ? bott('rivincita', 'Nuovo torneo', 'grande') : S.f === 'cassa' ? (S.to.n >= TORNEO.partite ? bott('avanti', 'Gran finale', 'grande') : bott('rivincita', 'Prossima partita', 'grande')) : S.f === 'fine' ? (S.to ? bott('avanti', 'Vai alla cassa', 'grande') : bott('rivincita', 'Rivincita', 'grande')) : S.f === 'passa' ? bott('avanti', 'Ci sono!', 'grande') : (S.solo && ['scegli', 'punta', 'dom', 'segreto', 'scommetti'].includes(S.f)) ? '' : (S.f === 'dom' || S.f === 'apertura' ? '' : S.f === 'segreto' || S.f === 'scommetti' ? bott('avanti', 'Salta', 'pic vuoto') : bott('avanti', 'Avanti', 'pic grande')) + (S.f === 'sfilata' ? bott('saltasfila', 'Salta tutti', 'pic vuoto') : '')) + (['dom', 'esito'].includes(S.f) && !S.q.mel ? bott('ripeti', 'Ripeti', 'pic vuoto') : '') + (senzaPausa ? '' : bott('pausa', 'Pausa', 'pic fermo')) + bott('menu', 'Menu', 'pic vuoto') : bott('esci', 'Esci', 'pic vuoto'); if ($('#bp')) $('#bp').hidden = senzaPausa;
  if (com !== $('#com').dataset.h) { $('#com').dataset.h = com; $('#com').innerHTML = com; }
  stato(); tempo();
}
let eraPausa = 0, segretoMio = '';
function velo() { // la pausa copre tutto: niente vantaggi per chi intanto pensa
  const e = $('#pausa'), z = S && S.pz, m = $('#tu').open && $('#tu').dataset.p === 'menu', sceglie = S && S.sq && me && me.sq == null && !me.guarda, h = z && !m && !sceglie ? z.join() : ''; if (e.dataset.h === h) return; e.dataset.h = h; e.hidden = !h; if (!h) { e.innerHTML = ''; return; }
  e.innerHTML = z[0] === 2 ? '<h1>Si riparte!</h1><div class="conto3"><b>3</b><b>2</b><b>1</b></div>' : `<div class="cuscino">${gino(false, num(S.ho))}</div><h1>Pausa</h1><p>${z[1] ? (z[1] === 'Menu' ? 'Un attimo solo' : 'La chiede ' + E(z[1])) + '.' : ''} Bevete, mangiate, tornate: il tempo è fermo.</p>${bott('pausa', 'Riprendi', 'grande')}`;
}

/* ---------- comandi ---------- */
let sicuro = 0, fermoIo = 0;
$('#tu').addEventListener('close', () => { if (fermoIo && G && G.pausa) riparti(); fermoIo = 0; if (S) velo(); });
const AZIONI = {
  installa() { const i = invito; invito = null; i?.prompt(); },
  casa: () => { esci(); casa.pagina = 'casa'; }, crea: () => { casa.pagina = 'crea'; riprendiTorneo(); }, vaientra: () => casa.pagina = 'entra', vaisolo: () => { casa.pagina = 'solo'; riprendiTorneo(); },
  opz(v, b) { const k = b.dataset.k; casa[k] = v === 'true' ? true : v === 'false' ? false : k === 'secondi' || k === 'meta' ? +v : v; if (k === 'scene' || k === 'frecce' || k === 'presenta' || k === 'vlui' || k === 'vlei') mem.scrivi(k, casa[k]); if (k === 'torneo') { mem.scrivi('usaTorneo', casa.torneo); if (casa.torneo) casa.lungo = 'lampo'; } if (k === 'squadre') { casa.torneo = !casa.squadre && mem.leggi('usaTorneo', true); if (casa.squadre) sistemaSq(); } },
  conta(v, b) {
    if (S && G) { G.quanti = Math.min(MAX, Math.max(1, G.p.length, G.quanti + +v)); mem.scrivi('quanti', Math.max(2, G.quanti)); return aggiorna(); }
    const k = b.dataset.k; casa[k] = Math.min(k === 'sqn' ? 6 : 20, Math.max(2, casa[k] + +v)); if (k === 'sqn') sistemaSq(); segnaRosa();
  },
  chic(v) {
    const i = casa.rosa.findIndex(x => x.n === v), pari = casa.quanti === casa.rosa.length;
    if (i >= 0) casa.rosa.splice(i, 1); else if (casa.rosa.length < 24) casa.rosa.push({ n: v, av: PROFILI.findIndex(p => p.n === v) + 12, t: -1 });
    casa.quanti = Math.min(20, Math.max(2, pari ? 0 : casa.quanti, casa.rosa.length)); sistemaSq(); segnaRosa();
  },
  ospite() {
    const n = $('#ospite').value.trim(); if (!n) return avviso('Scrivi un nome.');
    if (casa.rosa.some(x => x.n.toLowerCase() === n.toLowerCase())) return avviso('Questo nome c\'è già.');
    const p = PROFILI.find(x => x.n.toLowerCase() === n.toLowerCase()); if (p) return AZIONI.chic(p.n);
    const l = ANIMALI.map((_, i) => i), liberi = l.filter(i => !casa.rosa.some(x => x.av === i)); casa.rosa.push({ n, av: caso(liberi.length ? liberi : l), t: -1 });
    casa.quanti = Math.min(20, Math.max(casa.quanti, casa.rosa.length)); sistemaSq(); segnaRosa();
  },
  sorteggia() { mescola(casa.rosa).forEach((x, i) => x.t = i % casa.sqn); segnaRosa(); },
  sposta(v) { const x = casa.rosa[v]; x.t = (x.t + 1) % casa.sqn; segnaRosa(); },
  guarda: () => { me.guarda = 1; },
  sq(v) {
    if (v === '') { me.sq = null; me.guarda = 0; if (G) { G.p = G.p.filter(p => p.id !== me.id); aggiorna(); } else spedisci(); return; }
    const q = S.sq[v]; me.sq = +v; me.nome = q[0];
    if (G) { G.p = G.p.filter(p => p.id !== me.id); if (G.p.some(p => p.n === q[0])) { me.sq = null; return; } G.p.push(giocatore(me.id, q[0], q[1])); aggiorna(); salva(); }
    else { const i = mem.leggi('ingresso', null); if (i) mem.scrivi('ingresso', { ...i, sq: +v }); spedisci(); }
  },
  av(v) { casa.av = +v; const p = PROFILI[v - 12], n = casa.nome.trim(); if (p && suggerito(n)) casa.nome = p.n; },
  famiglia(v) { const p = PROFILI[v - 12]; if (casa.locali.length >= MAX) return; if (casa.locali.some(g => g.n.toLowerCase() === p.n.toLowerCase())) return avviso('Il nome ' + p.n + ' c\'è già.'); casa.locali.push({ n: p.n, av: +v }); },
  tu() { const p = S && S.f === 'lobby' && pp(me?.id); if (!p) return; tuo = { id: p[0], n: p[1], av: p[2] }; pannello(); $('#tu').showModal(); }, entra: entraPartita,
  apri() {
    if (casa.squadre && !faiSquadre()) return avviso('Ogni squadra deve avere almeno una persona.');
    if (!casa.squadre && casa.quanti > MAX) return avviso('Ognuno per sé si gioca al massimo in ' + MAX + '. Scegli A squadre.');
    if (casa.gioco && !casa.squadre && !casa.nome.trim()) return avviso('Scrivi il tuo nome.');
    creaPartita(false);
    if (casa.gioco && casa.squadre) me = { id: nuovoId(), nome: '', av: 0, sq: null }; else if (casa.gioco) { mem.scrivi('nome', casa.nome.trim()); mem.scrivi('av', casa.av); me = { id: nuovoId(), nome: casa.nome.trim(), av: casa.av }; G.p.push(giocatore(me.id, me.nome.slice(0, 14), me.av)); }
    apri();
  },
  aggiungig() { const n = $('#nuovo').value.trim(); if (!n) return avviso('Scrivi un nome.'); if (casa.locali.some(g => g.n.toLowerCase() === n.toLowerCase())) return avviso('Questo nome c\'è già.'); const liberi = ANIMALI.map((_, i) => i).filter(i => !casa.locali.some(g => g.av === i)); casa.locali.push({ n, av: caso(liberi) }); setTimeout(() => $('#nuovo')?.focus()); },
  toglig: v => casa.locali.splice(+v, 1),
  viasolo() { if (casa.squadre && !faiSquadre()) return avviso('Ogni squadra deve avere almeno una persona.'); creaPartita(true); ruolo = 'regia'; comincia(); },
  aggiungi() {
    const v = ['nq', 'n0', 'n1', 'n2', 'n3'].map(i => $('#' + i).value.trim());
    if (v.some(x => !x)) return avviso('Servono la domanda e quattro risposte.');
    if (new Set(v.slice(1).map(x => x.toLowerCase())).size < 4) return avviso('Le quattro risposte devono essere diverse.');
    mem.scrivi('nostre', [...mem.leggi('nostre', []), v].slice(-60)); casa.apri = 1; casa.giro = nuovoId();
  },
  togli(v) { const l = mem.leggi('nostre', []); l.splice(+v, 1); mem.scrivi('nostre', l); casa.apri = 1; casa.giro = nuovoId(); },
  riprendi() { const s = (scarica(), mem.leggi('partita', null)); if (!s) return; G = s.G; me = s.me; G.pausa = G.riparte = 0; if (G.fine) G.fine = Date.now() + 15000; ruolo = 'regia'; G.solo ? aggiorna() : apri(true); },
  via: comincia, avanti: () => { if (G) { G.pausa = G.riparte = 0; avanti(); } },
  pausa() { if (Date.now() - num(me?.pz) < 1200) return; if (G) return pausa(me ? me.nome : ''); me.pz = Date.now(); spedisci(); },
  ripeti() { dici((S.f === 'dom' || S.f === 'rullo') && S.q.c !== 24 ? S.q.t : S.dice, true, 60, true); }, saltasfila() { while (G.passi[G.i + 1]?.k === 'sfilata') G.i++; avanti(); },
  esci() { if (S && S.f !== 'fine' && S.f !== 'lobby' && Date.now() - sicuro > 4000) { sicuro = Date.now(); return avviso('Tocca di nuovo Esci per lasciare la partita.'); } saluta(); esci(); },
  rivincita() { G.id = nuovoId(); G.i = -1; G.pausa = G.riparte = G.fine = 0; zitto(); suonando.forEach(o => { try { o.stop(); } catch {} }); if (G.solo) return comincia(); G.passi = []; G.fase = 'lobby'; G.n++; G.p = G.p.filter(vivo); mio = {}; aggiorna(); salva(); },
  risp: v => { if (mio.n !== S.n || mio.i === undefined) { if (S.f === 'segreto') segretoMio = S.q.o[v]; SUONI.tocco(); gioca({ i: +v, ms: passati() }); } },
  tuoav(v) { tuo.n = $('#tuonome').value; const p = PROFILI[v - 12], n = tuo.n.trim(); tuo.av = +v; if (p && suggerito(n)) tuo.n = p.n; pannello(); },
  tuochiudi: () => $('#tu').close(),
  regole() {
    const v = (t, l) => `<h4>${t}</h4><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`;
    $('#tu').dataset.p = 'regole';
    $('#tu').innerHTML = `<div class="col regole"><h3 style="font-size:26px">Come si fanno i punti</h3>
${v('Risposta giusta', ['<b>100 punti</b> (50 nel vero o falso).', '<b>Velocità:</b> fino ad altri 100 (50 nel vero o falso). Subito valgono quasi tutti, a metà tempo la metà, alla fine zero.', '<b>Serie:</b> +20 alla seconda giusta di fila, +40 alla terza, fino a +100. Chi sbaglia riparte da zero.', '<b>Gemma:</b> +50 la prima volta che indovini una categoria. Con tutte e sei, altri 500.', 'Se sbagli, di solito non perdi niente.'])}
${v('Aiuti, una volta a partita', ['<b>Raddoppia:</b> se indovini, risposta, velocità e serie valgono doppio.', '<b>50 e 50:</b> toglie due risposte sbagliate.'])}
${v('Colpi di scena', Object.values(COLPI).map(c => `<b>${c[1]}</b> ${c[2]}`))}
${v('Altre manche', ['<b>In ordine e coppie:</b> tutto giusto 150, più fino a 50 di velocità. Altrimenti 30 per ogni posto o coppia giusta.', '<b>Votazioni:</b> 150 a chi vota come la maggioranza, poi 100, 50 e 20.', ...(ATTORI.length > 3 ? ['<b>Chi è questo attore?</b> La foto parte sfocata: vale la velocità, come nelle altre domande.'] : []), '<b>Quanto mi conosci, disegni e finali:</b> 150 a chi indovina, 50 al protagonista per ognuno che ci riesce.', '<b>Ti sfido:</b> 200 a chi vince la sfida, 100 a chi ha indovinato il vincitore. Se rispondono bene tutti e due vince il più veloce; se sbagliano tutti e due, niente punti. Nessuno perde niente.'])}
${v('Gran finale', ['Tre domande a premio alto, uguale per tutti: 300, 400 e 500 punti. Nella Veloce 200, 300 e 400, nella Lampo 100, 200 e 300.', 'Velocità e serie non contano. <b>Chi sbaglia non perde niente.</b>'])}
${v('Scommessa iniziale', ['Se il tuo favorito è in testa alla fine vinci i punti puntati, altrimenti li perdi.', 'Sotto zero non si va mai.'])}
<div class="fondo">${bott('tuochiudi', 'Ho capito')}</div></div>`;
    if (!$('#tu').open) $('#tu').showModal(); $('#tu').scrollTop = 0;
  },
  crediti() {
    $('#tu').dataset.p = 'regole'; $('#tu').innerHTML = `<div class="col regole"><h3 style="font-size:26px">Crediti delle foto</h3>${crediti()}<div class="fondo">${bott('tuochiudi', 'Chiudi')}</div></div>`;
    if (!$('#tu').open) $('#tu').showModal(); $('#tu').scrollTop = 0;
  },
  tuosalva() {
    const n = $('#tuonome').value.trim(); if (!n) return $('#tuonome').focus();
    $('#tu').close(); if (!S || S.f !== 'lobby') return avviso('La partita è già cominciata.');
    casa.nome = n; casa.av = tuo.av; mem.scrivi('nome', n); mem.scrivi('av', tuo.av); me.nome = n; me.av = tuo.av;
    if (G) { const p = G.p.find(x => x.id === tuo.id); if (p) { rinomina(p, n); veste(p, tuo.av); aggiorna(); salva(); } }
    else { const v = mem.leggi('ingresso', null); if (v) mem.scrivi('ingresso', { ...v, nome: n }); spedisci(); }
  },
  menu() {
    const b = (a, t, d, c = 'due') => `<div class="col voce">${bott(a, t, c)}<p class="small">${d}</p></div>`, t = leggiTorneo().n;
    $('#tu').dataset.p = 'menu';
    $('#tu').innerHTML = `<div class="col"><h3 style="font-size:26px">Menu</h3>${S.f === 'lobby' ? '' : b('nuovapartita', 'Nuova partita', (G.solo ? 'Ricomincia subito con gli stessi giocatori.' : 'Si torna alla sala d\'attesa: i telefoni restano collegati.') + (G.euro && !G.pagato ? ' Questa partita non conta e nessuno paga la quota.' : ''))}
${b('azzeratutto', 'Azzera euro quiz', t ? 'Euro quiz e salvadanai da capo per tutti.' : 'Il torneo degli euro quiz è già all\'inizio.')}${b('escidavvero', 'Esci', 'Chiude lo studio e scollega i telefoni. Gli euro quiz restano salvati.', 'vuoto')}${tastoIntero()}${bott('regole', 'Regole dei punti', 'pic vuoto')}${bott('tic', ticOn ? 'Tic-tac: sì' : 'Tic-tac: no', 'pic vuoto')}${G.sq ? '' : bott('frecce', G.frecce ? 'Frecciatine: sì' : 'Frecciatine: no', 'pic vuoto')}<div class="fondo">${bott('tuochiudi', 'Continua')}</div></div>`;
    if (!$('#tu').open) $('#tu').showModal();
    if (G.fine && !G.pausa) { pausa('Menu'); fermoIo = 1; } // col menu aperto il tempo si ferma
  },
  async intero() { const d = document, e = d.documentElement; try { await (intero() ? (d.exitFullscreen || d.webkitExitFullscreen).call(d) : (e.requestFullscreen || e.webkitRequestFullscreen).call(e, { navigationUI: 'hide' })); } catch { avviso('Questo dispositivo non lo permette.'); } if ($('#tu').open && $('#tu').dataset.p === 'menu') AZIONI.menu(); },
  tic() { ticOn = !ticOn; mem.scrivi('tic', ticOn); AZIONI.menu(); },
  frecce() { G.frecce = casa.frecce = !G.frecce; mem.scrivi('frecce', G.frecce); salva(); AZIONI.menu(); },
  azzeratutto() {
    $('#tu').dataset.p = 'azzera';
    $('#tu').innerHTML = `<div class="col"><h3 style="font-size:26px">Azzerare gli euro quiz?</h3><p>Tutti tornano a 10 euro quiz e i salvadanai e l'albo d'oro si svuotano.${G && S.f !== 'lobby' ? ' La partita in corso si chiude.' : ''} Non si può annullare.</p><p class="small">Le domande già uscite restano ricordate, così non si ripetono.</p><div class="fondo">${bott('azzeraok', 'Sì, azzera')}${bott('tuochiudi', 'Annulla', 'pic vuoto')}</div></div>`;
    if (!$('#tu').open) $('#tu').showModal();
  },
  azzeraok() {
    $('#tu').close(); scarica(); AZZERA.forEach(mem.via); for (const k in dette) delete dette[k];
    if (G) AZIONI.rivincita(); casa.giro = nuovoId();
    avviso('Fatto: euro quiz, salvadanai e albo d\'oro da capo.');
  },
  nuovapartita() { $('#tu').close(); AZIONI.rivincita(); }, escidavvero() { $('#tu').close(); saluta(); esci(); }, rientra() { const v = lasciata(); if (v) rientra(v); },
  saltain: prossimo, saltatutti: chiudiIngressi,
  su: v => casa.su = v,
  metti(v) { const o = mio.n === S.n && mio.o || []; if (o.length > 3 || o.includes(+v)) return; const x = [...o, +v]; if (x.length === 3) x.push([0, 1, 2, 3].find(i => !x.includes(i))); SUONI.tocco(); if (x.length === 4) gioca({ o: x, ms: passati() }); else { mio = { n: S.n, o: x }; mostra(); } },
  coppiefatte() { const L = legami(); if (L.m.every(x => x >= 0) && !(mio.n === S.n && mio.o)) { SUONI.tocco(); gioca({ o: L.m, ms: passati() }); } },
  penna(v) { mioFoglio().c = +v; ridisegnaFoglio(); }, cancella() { mioFoglio().t.pop(); poi('foglio', () => foglio); ridisegnaFoglio(); }, consegna,
  azzera() { mio = { n: S.n }; }, riascolta: () => suona(S.q.mel, true), manche: v => casa.manche[v] = !casa.manche[v],
  cambia: () => gioca({ k: S.cam + 1 }),
  tifa: v => gioca({ d: +v }), doppio: () => gioca({ x: 1 }), mezzi: () => gioca({ f: 1 }), cat: v => gioca({ c: +v }), punta: v => gioca(S.f === 'scommetti' ? { su: casa.su, b: +v } : { b: +v }),
  faccia(v) { if (Date.now() - num(me.r?.[0]) < 700) return; me.r = [Date.now(), +v]; volo(+v, me.nome); if (G) aggiorna(); else spedisci(); },
  muto(v, b) { if (!muto && b.textContent.includes('tocca')) return; muto = !muto; mem.scrivi('muto', muto); }, voce() { pannelloVoce(); if (!$('#tu').open) $('#tu').showModal(); },
  voceacc(v) { voceTipo = v; voceOn = !!v; mem.scrivi('voceTipo', v); zitto(); pannelloVoce(); },
  tono(v) { mem.scrivi('tono', v); pannelloVoce(); AZIONI.voceprova(); }, voceuri(v) { mem.scrivi('voceUri', v); pannelloVoce(); AZIONI.voceprova(); },
  voceprova: () => dici('Buonasera! Sono Lucifero, e questa è la mia voce.', true)
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  sveglia(); if (b.dataset.a !== 'faccia' && b.dataset.a !== 'risp' && !S) SUONI.tocco();
  AZIONI[b.dataset.a](b.dataset.v, b); mostra();
});
document.addEventListener('pointerdown', () => { if (S && audio?.state !== 'running') sveglia(); });
document.addEventListener('input', e => { if (e.target.id === 'nome') casa.nome = e.target.value; if (e.target.dataset.sq) { casa.nomi[e.target.dataset.sq] = e.target.value; mem.scrivi('nomi', casa.nomi); } if (e.target.id === 'codice') casa.codice = e.target.value.toUpperCase(); });
document.addEventListener('toggle', e => { if (e.target.id === 'nostre') casa.apri = e.target.open; if (e.target.id === 'altre') casa.altre = e.target.open; if (e.target.className === 'bestie') casa.bestie = e.target.open; if (e.target.className === 'chi') casa.chi = e.target.open; }, true);
document.addEventListener('keydown', e => { if (e.key !== 'Enter') return; const b = { nuovo: 'aggiungig', ospite: 'ospite', nome: 'entra', codice: 'entra' }[e.target.id]; if (b) $(`[data-a=${b}]`)?.click(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && S) sveglia(); });

/* ---------- coriandoli ---------- */
const tela = $('#festa'), cx = tela.getContext('2d'); let pezzi = [], gira = false;
function coriandoli(n) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  tela.width = innerWidth; tela.height = innerHeight;
  for (let i = 0; i < n; i++) pezzi.push({ x: Math.random() * innerWidth, y: -Math.random() * innerHeight * .6, vx: Math.random() * 2 - 1, vy: 2 + Math.random() * 3, a: Math.random() * 6, c: caso(['#ffe14a', '#fff', '#ff7ab0', '#4fc3f7', '#69d58c']) });
  if (!gira) { gira = true; requestAnimationFrame(cade); }
}
function cade() {
  cx.clearRect(0, 0, tela.width, tela.height);
  for (const p of pezzi) { p.x += p.vx; p.y += p.vy; p.a += .12; cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.c; cx.fillRect(-5, -3, 10, 6 * Math.abs(Math.cos(p.a))); cx.restore(); }
  pezzi = pezzi.filter(p => p.y < tela.height + 20);
  if (pezzi.length) requestAnimationFrame(cade); else { gira = false; cx.clearRect(0, 0, tela.width, tela.height); }
}

// il codice arriva dall'indirizzo: anche quando l'app è già aperta e si inquadra un altro QR
function daIndirizzo() { const c = location.hash.slice(1).toUpperCase(); if (S || G || me || !/^[A-Z]{4}$/.test(c)) return; casa.codice = c; casa.pagina = 'entra'; }
daIndirizzo();
addEventListener('hashchange', () => { daIndirizzo(); mostra(); });
// Il gesto "Indietro" di Android parte dal bordo e, mentre si disegna, faceva uscire dalla partita: qui finisce su una pagina di riserva
const riparo = () => { try { if ((G || me) && !inClaude() && !history.state?.riparo) history.pushState({ riparo: 1 }, ''); } catch {} };
for (const e of ['pointerup', 'click']) document.addEventListener(e, riparo);
addEventListener('popstate', () => { if (!(G || me)) return; riparo(); avviso('Sei ancora in partita. Per uscire ' + (G ? 'usa Menu, poi Esci.' : 'tocca Esci.')); });
// chi è uscito per sbaglio rientra con i suoi punti
const lasciata = () => { const v = mem.leggi('ingresso', null); return v && !v.via && /^[A-Z]{4}$/.test(v.c) && v.nome && Date.now() - v.t < 4 * 36e5 ? v : null; };
const rientra = v => { casa.codice = v.c; casa.nome = v.nome; casa.av = mem.leggi('av', casa.av); entraPartita(); };
const saluta = () => { const v = mem.leggi('ingresso', null); if (v && me) mem.scrivi('ingresso', { ...v, via: 1 }); };

/* ---------- app installabile (solo sul sito, non dentro Claude) ---------- */
let invito = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); invito = e; mostra(); });
addEventListener('appinstalled', () => { invito = null; mostra(); });
if (!inClaude() && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
// altezza davvero visibile: con la barra del browser aperta "vh" è più alto dello schermo
const misura = () => document.documentElement.style.setProperty('--vh', innerHeight / 100 + 'px');
for (const e of ['fullscreenchange', 'webkitfullscreenchange']) addEventListener(e, () => { if (S && S.f === 'lobby') mostra(); });
misura(); addEventListener('resize', () => { misura(); if (S) incastra(); });
document.fonts?.ready.then(() => S && incastra());
setTimeout(async () => { for (const n in FILM) if (n !== 'vince' && n !== 'perde') await preparaFilm(n); }, 1200); // uno alla volta: prima quello che serve subito
{ const v = lasciata(); if (v && casa.pagina === 'entra' && casa.codice === v.c) rientra(v); }
mostra();
