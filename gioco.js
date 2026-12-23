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
const nuovoId = () => Math.random().toString(36).slice(2, 9);
const MAX = 12;

/* ---------- domande ---------- */
const DOMANDE = DOMANDE_TESTO.map((t, c) => t.split('\n').filter(Boolean).map(r => { const [d, q, ...o] = r.split('|'); return { d: +d, c, q, o }; }));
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
  let l = tutte.filter(x => !usate.has(x.q));
  if (!l.length) { tutte.forEach(x => usate.delete(x.q)); l = tutte; }
  const x = caso(l); segna(x.q);
  const o = mescola(x.o.slice(0, 4)), ok = o.indexOf(x.o[0]);
  return { c, t: x.q, o, ok, via: mescola([0, 1, 2, 3].filter(i => i !== ok)).slice(0, 2) };
}
function pescaVF() {
  let l = VERO_FALSO.filter(x => !usate.has(x[0]));
  if (!l.length) { VERO_FALSO.forEach(x => usate.delete(x[0])); l = VERO_FALSO; }
  const x = caso(l); segna(x[0]);
  return { c: -1, t: x[0], o: ['Vero', 'Falso'], ok: x[1] ? 0 : 1, nota: x[2], vf: 1 };
}
function segna(q) { usate.add(q); mem.scrivi('usate', [...usate]); }

/* ---------- suoni e voce ---------- */
let audio, muto = mem.leggi('muto', false), voceOn = mem.leggi('voce', true);
function sveglia() {
  try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch {}
  try { navigator.wakeLock?.request('screen').catch(() => {}); } catch {}
}
function nota(f, t = 0, d = .15, tipo = 'triangle', v = .16) {
  if (muto || !audio || audio.state !== 'running') return;
  const o = audio.createOscillator(), g = audio.createGain(), a = audio.currentTime + t;
  o.type = tipo; o.frequency.value = f; g.gain.setValueAtTime(v, a); g.gain.exponentialRampToValueAtTime(.001, a + d);
  o.connect(g).connect(audio.destination); o.start(a); o.stop(a + d);
}
const SUONI = {
  sigla: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nota(f, i * .13, .25)),
  via: () => [392, 587].forEach((f, i) => nota(f, i * .1, .2)),
  tocco: () => nota(880, 0, .08, 'square', .06),
  tic: () => nota(1200, 0, .04, 'square', .05),
  giusto: () => [659, 880, 1175].forEach((f, i) => nota(f, i * .09, .22)),
  sbagliato: () => [220, 165].forEach((f, i) => nota(f, i * .17, .28, 'sawtooth', .09)),
  rivela: () => [440, 554, 659].forEach((f, i) => nota(f, i * .07, .2)),
  trionfo: () => [523, 523, 523, 698, 880, 784, 698, 1047].forEach((f, i) => nota(f, i * .16, .4)),
  suspense: () => [0, 1, 2, 3, 4, 5].forEach(i => nota(110 + i * 8, i * .22, .2, 'sine', .25))
};
let parlaFino = 0;
function dici(t, forte) {
  parlaFino = Date.now() + Math.min(7000, 900 + t.length * 60);
  if (!forte || !voceOn || !window.speechSynthesis) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t), v = speechSynthesis.getVoices().filter(x => x.lang.startsWith('it'));
    u.lang = 'it-IT'; if (v.length) u.voice = v[0]; u.rate = 1.08; u.pitch = 1.05;
    u.onstart = () => { parlaFino = Date.now() + 20000; bocca(); }; u.onend = u.onerror = () => { parlaFino = Date.now(); };
    speechSynthesis.speak(u);
  } catch {}
}
const bocca = () => document.querySelectorAll('.pres .gino').forEach(g => g.classList.toggle('parla', Date.now() < parlaFino));

/* ---------- battute del presentatore ---------- */
const FRASI = {
  inizio: ['Buonasera e benvenuti a Casa Quiz! Io sono Gino Lustrini, e questa giacca brilla più di me.', 'Signore e signori, spegnete il forno e accendete il cervello: si gioca!'],
  apre: ['Scaldate i pollici!', 'Silenzio in studio, anche la zia.', 'Chi sbaglia porta il caffè.'],
  domanda: ['Attenzione alla domanda.', 'Questa la sapeva pure mia nonna.', 'Qui si vede chi ha studiato.', 'Mani sui telefoni!', 'Vietato chiedere al vicino di divano.', 'Pensateci bene, ma in fretta.'],
  tutti: ['Tutti giusti! Ma chi siete, un\'enciclopedia?', 'Che squadra! Mi commuovo, e si rovina il trucco.'],
  nessuno: ['Nessuno?! Fingiamo che non sia successo.', 'Silenzio imbarazzante. Lo adoro.', 'Zero su tutta la linea. La regia piange.'],
  alcuni: ['Bravo chi ha risposto bene. Agli altri, un panettone di consolazione.', 'C\'è chi sa e c\'è chi tira a caso. Funziona uguale!', 'Che tensione, mi si scollano i baffi!'],
  uno: ['Solo {n} ci ha preso! Applauso!', '{n} contro tutti, e la spunta!'],
  classifica: ['In testa c\'è {n}. Gli altri facciano finta di niente.', '{n} guida la classifica, ma il divano è lungo.', 'Occhio a {n}, che oggi vola!'],
  scelta: ['{n}, scegli la categoria. Con saggezza, o almeno con stile.', 'Tocca a {n}: chi è in coda sceglie. È la dura legge del varietà.'],
  punta: ['È la finale! Quanto rischiate? Chi non risica non rosica.', 'Ultima domanda. Puntate, ma non la casa.'],
  fine: ['Vince {n}! Musica, luci, coriandoli!', 'E il campione di stasera è... {n}! Che serata!'],
  pari: ['Finale in parità! Che eleganza.'],
  passa: ['Passate il telefono a {n}. Con delicatezza!', 'Tocca a {n}. Gli altri, muti come pesci.']
};
let ultimaFrase = '';
function frase(k, n) {
  let f; do f = caso(FRASI[k]); while (f === ultimaFrase && FRASI[k].length > 1);
  ultimaFrase = f; return f.replace('{n}', n || '');
}
const PREMI = {
  ragazzi: [['sceglie il film o il gioco di stasera', 'non apparecchia fino a domani', 'ha diritto alla fetta di dolce più grande'], ['imita un animale scelto dal vincitore', 'canta il ritornello di una canzone', 'fa dieci saltelli su un piede solo']],
  normale: [['sceglie il film di stasera', 'non sparecchia e non lava i piatti', 'ha il posto migliore sul divano per tutta la serata'], ['prepara il caffè per tutti', 'racconta la sua figuraccia peggiore', 'fa un brindisi in rima al vincitore']],
  adulti: [['riceve un massaggio alle spalle da chi vuole, se chi vuole ci sta', 'non sparecchia e si fa versare da bere', 'fa una domanda imbarazzante a chi vuole'], ['racconta il suo primo appuntamento disastroso', 'fa una sfilata sexy dal divano alla cucina', 'legge ad alta voce l\'ultimo messaggio inviato, oppure prepara il caffè']]
};

/* ---------- regia: vive sul dispositivo che crea la partita ---------- */
let G = null, me = null, rete = null, S = null, inLinea = true, ruolo = '';
const casa = { pagina: 'casa', codice: '', nome: mem.leggi('nome', ''), av: mem.leggi('av', Math.random() * 12 | 0), modo: 'normale', diff: 'giusta', lungo: 'completa', natale: true, secondi: 20, gioco: false, locali: [] };
{ const m = new Date(); casa.natale = m.getMonth() === 11 || (m.getMonth() === 0 && m.getDate() < 7); }

const punti = G => [...G.p].sort((a, b) => b.s - a.s);
const vivo = p => G.solo || p.on;
const nomeDi = id => G.p.find(p => p.id === id)?.n || '';

function scaletta() {
  const l = [], cat = mescola([0, 1, 2, 3, 4, 5]), corta = G.lungo === 'breve', a = (...x) => l.push(...x);
  if (G.solo) {
    const giri = corta ? 3 : 6;
    a({ k: 'titolo', t: 'Si comincia!', d: `${giri} giri a testa, poi la domanda finale.` });
    for (let g = 0; g < giri; g++) {
      G.p.forEach(p => a({ k: 'passa', turno: p.id }, { k: 'scegli', turno: p.id }, { k: 'dom', turno: p.id, da: 'scelta' }));
      if (g < giri - 1 && g % 2) a({ k: 'classifica' });
    }
    a({ k: 'titolo', t: 'Gran finale', d: 'Puntate i vostri punti su una sola domanda.' });
    G.p.forEach(p => a({ k: 'passa', turno: p.id }, { k: 'punta', turno: p.id }, { k: 'dom', turno: p.id, da: 'finale' }));
    a({ k: 'fine' }); return l;
  }
  const manche = (t, d, passi) => { a({ k: 'titolo', t, d }, ...passi, { k: 'classifica' }); };
  manche('Riscaldamento', 'Rispondete bene e in fretta: la velocità vale punti.', cat.slice(0, corta ? 4 : 6).map(c => ({ k: 'dom', c })));
  if (G.natale) manche('Sotto l\'albero', 'Domande di Natale, tra renne e panettoni.', Array(corta ? 3 : 5).fill().map(() => ({ k: 'dom', c: 6 })));
  const nostre = Math.min(5, mem.leggi('nostre', []).length);
  if (nostre) manche('Casa nostra', 'Le domande scritte dalla famiglia. Qui volano i cuscini.', Array(nostre).fill().map(() => ({ k: 'dom', c: 7 })));
  if (G.modo === 'adulti') manche('Dopo le undici', 'I bambini a letto: domande maliziose.', Array(corta ? 4 : 6).fill().map(() => ({ k: 'dom', c: 8 })));
  if (!corta) manche('Scegli tu', 'Chi è ultimo sceglie la categoria.', Array(5).fill().flatMap(() => [{ k: 'scegli' }, { k: 'dom', da: 'scelta' }]));
  manche('Vero o falso lampo', 'Dieci secondi, due pulsanti, nessuna pietà.', Array(corta ? 4 : 6).fill().map(() => ({ k: 'dom', vf: 1 })));
  a({ k: 'titolo', t: 'Gran finale', d: 'Una domanda sola: puntate i vostri punti.' }, { k: 'punta' }, { k: 'dom', da: 'finale' }, { k: 'fine' });
  return l;
}

function creaPartita(solo) {
  G = { v: 1, id: nuovoId(), codice: solo ? '' : [...Array(4)].map(() => caso([...'ABCDEFGHLMNPRSTUVZ'])).join(''), da: Date.now(), solo, modo: casa.modo, diff: casa.diff, lungo: casa.lungo, natale: casa.natale, sec: casa.secondi, p: [], passi: [], i: -1, fase: 'lobby', n: 0, dice: '', fine: 0 };
  if (solo) G.p = casa.locali.map(x => giocatore(nuovoId(), x.n, x.av));
}
const giocatore = (id, n, av) => ({ id, n, av, s: 0, g: 0, x: 0, f: 0, on: true, ok: 0, tot: 0, ms: 0, fila: 0, top: 0, rischio: 0, d: 0 });

function comincia() {
  if (!G.p.length) return;
  G.p = G.p.filter(vivo);
  G.p.forEach(p => Object.assign(p, giocatore(p.id, p.n, p.av)));
  G.passi = scaletta(); G.i = -1; SUONI.sigla(); avanti();
}
function avanti() {
  if (!G || G.fase === 'lobby' && !G.passi.length) return;
  if (G.fase === 'dom') return chiudiDomanda();
  if (G.i >= G.passi.length - 1) return;
  G.i++; entra(G.passi[G.i]);
}
const durata = s => { G.fine = s ? Date.now() + s * 1000 : 0; };
function entra(p) {
  G.n++; G.ris = {}; G.esiti = null; G.turno = p.turno || ''; G.pausa = 0;
  const chi = G.p.find(x => x.id === p.turno);
  if (p.k === 'titolo') { G.fase = 'titolo'; G.tit = p.t; G.desc = p.d; G.dice = G.i ? frase('apre') : frase('inizio'); durata(G.i ? 6 : 9); }
  if (p.k === 'passa') { G.fase = 'passa'; G.dice = frase('passa', chi.n); durata(0); }
  if (p.k === 'scegli') {
    const s = chi || [...G.p].filter(vivo).sort((a, b) => a.s - b.s)[0] || G.p[0];
    G.fase = 'scegli'; G.turno = s.id; G.scelta = -1; G.dice = chi ? 'Scegli la categoria. Le gemme mancanti valgono oro!' : frase('scelta', s.n); durata(chi ? 0 : 20);
  }
  if (p.k === 'punta') { G.fase = 'punta'; G.catFin = caso([0, 1, 2, 3, 4, 5]); G.bet = {}; G.dice = frase('punta'); durata(G.solo ? 0 : 25); }
  if (p.k === 'dom') {
    G.q = p.vf ? pescaVF() : pesca(p.da === 'scelta' ? G.scelta : p.da === 'finale' ? G.catFin : p.c, G.modo, G.diff);
    G.finale = p.da === 'finale'; G.fase = 'dom'; G.lim = p.vf ? 10 : G.finale ? G.sec + 5 : G.sec; G.dice = frase('domanda'); durata(G.lim + 1);
  }
  if (p.k === 'classifica') { G.fase = 'classifica'; const l = punti(G); G.dice = l[0].s ? frase('classifica', l[0].n) : 'Tutti a zero. Partenza col botto!'; durata(9); }
  if (p.k === 'fine') { finale(); }
  aggiorna(); salva();
}
const inGioco = () => G.solo ? G.p.filter(p => p.id === G.turno) : G.p.filter(p => p.on);

function ricevi(id, a) { // stato di un giocatore: tutto da controllare
  const p = G.p.find(x => x.id === id);
  if (!p || a.n !== G.n || (G.solo && id !== G.turno)) return;
  let nuovo = false;
  if (G.fase === 'dom') {
    if (a.f === 1 && !p.f && !G.q.vf) { p.f = G.n; nuovo = true; }
    if (Number.isInteger(a.i) && a.i >= 0 && a.i < G.q.o.length && !G.ris[id]) {
      const x = a.x === 1 && !p.x && !G.finale; if (x) p.x = G.n;
      G.ris[id] = { i: a.i, ms: Math.min(Math.max(num(a.ms, 1e9), 0), G.lim * 1000), x }; nuovo = true; SUONI.tocco();
      if (inGioco().every(y => G.ris[y.id])) { chiudiDomanda(); return; }
    }
  } else if (G.fase === 'scegli' && id === G.turno && G.scelta < 0 && Number.isInteger(a.c) && a.c >= 0 && a.c < 6) { G.scelta = a.c; return avanti(); }
  else if (G.fase === 'punta' && [0, 25, 50, 100].includes(a.b) && G.bet[id] === undefined) {
    G.bet[id] = a.b; nuovo = true; if (inGioco().every(y => G.bet[y.id] !== undefined)) return avanti();
  }
  if (nuovo) { aggiorna(); salva(); }
}

function chiudiDomanda() {
  const giusti = [], gioc = inGioco(); G.esiti = {};
  for (const p of gioc) {
    const r = G.ris[p.id], ok = !!r && r.i === G.q.ok; let d = 0, gemma = 0;
    p.tot++;
    if (G.finale) {
      const b = G.bet[p.id] || 0, v = Math.round(Math.max(p.s, 300) * b / 100);
      d = ok ? v + 100 : -Math.min(v, p.s); p.rischio = Math.max(p.rischio, b);
    } else if (ok) {
      const base = G.q.vf ? 50 : 100; p.fila++; p.top = Math.max(p.top, p.fila);
      d = base + Math.round(base * (1 - r.ms / (G.lim * 1000))) + Math.min(100, 20 * (p.fila - 1));
      if (r.x) d *= 2;
      if (G.q.c >= 0 && G.q.c < 6 && !(p.g >> G.q.c & 1)) { p.g |= 1 << G.q.c; gemma = 1; d += 50; if (p.g === 63) { gemma = 2; d += 500; } }
    } else p.fila = 0;
    if (ok) { p.ok++; p.ms += r.ms; giusti.push(p); }
    if (r?.x) p.rischio += 10;
    p.s += d; p.d = d; G.esiti[p.id] = [r ? r.i : -1, d, gemma];
  }
  G.fase = 'esito';
  const g = giusti.length;
  G.dice = G.q.nota || (G.solo ? (g ? 'Esatto! Il pubblico impazzisce, cioè il gatto.' : 'Peccato! Ma con che stile.') : !g ? frase('nessuno') : g === gioc.length && g > 1 ? frase('tutti') : g === 1 && gioc.length > 1 ? frase('uno', giusti[0].n) : frase('alcuni'));
  durata(9); aggiorna(); salva();
}

function finale() {
  const l = punti(G), a = [], dai = (t, p, d) => p && a.push([t, p.n, d]);
  G.fase = 'fine';
  const pari = l.length > 1 && l[0].s === l[1].s;
  G.dice = pari ? frase('pari') : frase('fine', l[0].n);
  const pr = PREMI[G.modo];
  a.push(['Premio', l[0].n, caso(pr[0])]);
  const chi = f => { const m = Math.max(...l.map(f)); return m > 0 ? l.find(p => f(p) === m) : null; };
  const vel = l.filter(p => p.ok > 2).sort((x, y) => x.ms / x.ok - y.ms / y.ok)[0];
  dai('Fulmine', vel, vel && `risponde bene in ${(vel.ms / vel.ok / 1000).toFixed(1).replace('.', ',')} secondi di media`);
  const sec = chi(p => p.ok); dai('Cervellone', sec, sec && `${sec.ok} ${sec.ok === 1 ? "risposta giusta" : "risposte giuste"} su ${sec.tot}`);
  const fila = chi(p => p.top); dai('In serie', fila, fila && fila.top > 1 ? `${fila.top} risposte giuste di fila` : 'una giusta alla volta, con calma');
  const ris = chi(p => p.rischio); dai('Cuor di leone', ris, 'ha rischiato più di tutti');
  if (l.length > 1) a.push(['Cucchiaio di legno', l[l.length - 1].n, 'ultimo posto. Penitenza: ' + caso(pr[1])]);
  G.premi = a; durata(0);
  const albo = mem.leggi('albo', []); albo.unshift([l[0].n, l[0].s, new Date().toLocaleDateString('it-IT')]); mem.scrivi('albo', albo.slice(0, 20));
}

function vista() {
  const dom = G.fase === 'dom' || G.fase === 'esito';
  const tot = G.passi.filter(p => p.k === 'dom').length, fatte = G.passi.slice(0, G.i + 1).filter(p => p.k === 'dom').length;
  return {
    ruolo: 'regia', re: me?.r ? [...me.r, me.nome] : 0, da: G.da, id: G.id, f: G.fase, n: G.n, cod: G.codice, solo: G.solo ? 1 : 0, dice: G.dice, tit: G.fase === 'titolo' ? [G.tit, G.desc] : 0, av: [fatte, tot], turno: G.turno || '',
    lim: G.lim || 0, resta: G.pausa ? G.pausa : G.fine ? Math.max(0, G.fine - Date.now()) : 0, pausa: G.pausa ? 1 : 0,
    q: dom ? { c: G.q.c, t: G.q.t, o: G.q.o, via: G.q.via || 0, vf: G.q.vf || 0, fin: G.finale ? 1 : 0 } : 0,
    ok: G.fase === 'esito' ? G.q.ok : -1, es: G.fase === 'esito' ? G.esiti : 0,
    fatto: G.fase === 'dom' ? Object.keys(G.ris) : G.fase === 'punta' ? Object.keys(G.bet) : [], cf: G.fase === 'punta' ? G.catFin : -1,
    p: G.p.map(p => [p.id, p.n, p.av, p.s, p.g, p.x, p.f, vivo(p) ? 1 : 0]), pr: G.fase === 'fine' ? G.premi : 0
  };
}
function aggiorna() { S = vista(); rete?.manda(S); mostra(); }
const salva = () => mem.scrivi('partita', { G, me, quando: Date.now() });

function presenti(l) { // la regia riceve l'elenco dei dispositivi collegati
  if (!G || G.solo) return;
  const vivi = new Set(me ? [me.id] : []); let cambia = false;
  const gioc = l.filter(d => d && d.ruolo === 'gioca' && typeof d.id === 'string' && /^[a-z0-9]{3,12}$/.test(d.id));
  for (const d of gioc) {
    const n = String(d.nome || '').trim().slice(0, 14); if (!n) continue;
    vivi.add(d.id);
    if (G.p.some(p => p.id === d.id)) continue;
    const vecchio = G.p.find(p => p.n.toLowerCase() === n.toLowerCase() && !gioc.some(z => z.id === p.id) && p.id !== me?.id);
    if (vecchio) { for (const o of [G.ris, G.bet, G.esiti]) if (o && o[vecchio.id] !== undefined) { o[d.id] = o[vecchio.id]; delete o[vecchio.id]; } if (G.turno === vecchio.id) G.turno = d.id; vecchio.id = d.id; cambia = true; }
    else if (G.p.length < MAX && G.fase !== 'fine') {
      let nome = n, k = 2; while (G.p.some(p => p.n.toLowerCase() === nome.toLowerCase())) nome = n.slice(0, 12) + ' ' + k++;
      G.p.push(giocatore(d.id, nome, Math.min(11, Math.max(0, num(d.av) | 0)))); cambia = true; SUONI.via();
    }
  }
  for (const p of G.p) if (p.on !== vivi.has(p.id)) { p.on = vivi.has(p.id); cambia = true; }
  if (G.fase === 'lobby') G.p = G.p.filter(p => p.on);
  reazioni(l);
  if (cambia) { aggiorna(); salva(); }
  for (const d of gioc) if (d.a && typeof d.a === 'object') ricevi(d.id, d.a);
}

let ultimoTic = 0;
setInterval(() => {
  bocca();
  if (G && G.fine && !G.pausa && Date.now() > G.fine) avanti();
  tempo();
}, 200);
function tempo() {
  const b = $('.tempo'); if (!b || !S) return;
  const r = S.pausa ? S.resta : Math.max(0, scade - Date.now()), q = Math.min(1, r / ((S.f === 'dom' ? S.lim : 25) * 1000));
  b.firstElementChild.style.transform = `scaleX(${q})`; b.classList.toggle('fretta', r < 5000);
  const s = Math.ceil(r / 1000);
  if (S.f === 'dom' && s <= 5 && s > 0 && s !== ultimoTic && !S.pausa) { ultimoTic = s; if (G) SUONI.tic(); }
}

/* ---------- lato giocatore ---------- */
let mio = {}, scade = 0, aperta = 0, chiave = '', perso = 0, attesa = 0;
function gioca(patch) { // azione del giocatore di questo telefono
  mio = { ...mio, ...patch, n: S.n };
  if (G) ricevi(G.solo ? G.turno : me.id, mio);
  else spedisci();
  mostra();
}
const spedisci = () => rete?.manda({ ruolo: 'gioca', id: me.id, nome: me.nome, av: me.av, a: mio, r: me.r || 0 });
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
  mem.scrivi('ingresso', { c, id: me.id, t: Date.now(), nome: n });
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
  try { rete = await apriRete(G.codice, 'regia' + G.id, presenti, linea); aggiorna(); salva(); } catch { G = null; erroreRete(); }
}
function esci() { clearTimeout(attesa); rete?.chiudi(); rete = null; G = S = me = null; mio = {}; perso = 0; ruolo = ''; chiave = ''; casa.pagina = 'casa'; inLinea = true; avviso(''); try { speechSynthesis.cancel(); } catch {} }

let tAvviso;
function avviso(t) { clearTimeout(tAvviso); $('#avviso').textContent = t; if (t) tAvviso = setTimeout(() => $('#avviso').textContent = '', 6000); }
function stato() {
  const e = $('#linea'); if (!e) return;
  e.textContent = perso ? 'Lo schermo principale si è scollegato: resta qui, riprendiamo appena torna.' : inLinea ? '' : 'Connessione persa, sto riprovando...';
}

/* ---------- disegno delle pagine ---------- */
const bott = (a, t, c = '', x = '') => `<button class="b ${c}" data-a="${a}" ${x}>${t}</button>`;
const seg = (k, opz) => `<div class="seg">${opz.map(([v, t]) => `<button data-a="opz" data-k="${k}" data-v="${v}" aria-pressed="${String(casa[k]) === String(v)}">${t}</button>`).join('')}</div>`;
const sceltaAv = (sel, k = 'av') => `<div class="avs">${ANIMALI.map((a, i) => `<button data-a="${k}" data-v="${i}" aria-pressed="${i === sel}" aria-label="${a[0]}">${animale(i)}</button>`).join('')}</div>`;
const MODI = { ragazzi: 'Domande più semplici, adatte anche ai più giovani.', normale: 'Domande per tutta la famiglia.', adulti: 'Domande per tutti, più una manche maliziosa, mai esplicita. Solo se non ci sono minori.' };

function opzioni(solo) {
  return `<div class="op"><b>Domande</b>${seg('modo', [['ragazzi', 'Ragazzi'], ['normale', 'Normale'], ['adulti', 'Solo adulti']])}<p class="small">${MODI[casa.modo]}</p></div>
<div class="op"><b>Difficoltà</b>${seg('diff', [['leggera', 'Leggera'], ['giusta', 'Media'], ['tosta', 'Tosta']])}</div>
<div class="op"><b>Durata</b>${seg('lungo', [['breve', 'Breve'], ['completa', 'Completa']])}</div>
<div class="op"><b>Tempo per rispondere</b>${seg('secondi', [[15, '15 secondi'], [20, '20 secondi'], [30, '30 secondi']])}</div>
${solo ? '' : `<div class="op"><b>Manche di Natale</b>${seg('natale', [[true, 'Sì'], [false, 'No']])}</div>`}`;
}
function nostre() {
  const l = mem.leggi('nostre', []);
  return `<details class="pan" id="nostre" ${casa.apri ? 'open' : ''}><summary>Domande scritte da voi (${l.length})</summary><div class="col"><p class="small">Per esempio: "Chi ha bruciato l'arrosto a Pasqua?". Restano su questo dispositivo e diventano una manche a parte.</p>
<label class="c">Domanda<input type="text" id="nq" maxlength="110"></label><label class="c">Risposta giusta<input type="text" id="n0" maxlength="40"></label>
<label class="c">Tre risposte sbagliate<input type="text" id="n1" maxlength="40"></label><input type="text" id="n2" maxlength="40" aria-label="Seconda risposta sbagliata"><input type="text" id="n3" maxlength="40" aria-label="Terza risposta sbagliata">
${bott('aggiungi', 'Aggiungi domanda', 'pic')}${l.map((x, i) => `<div class="dom"><span>${E(x[0])}</span>${bott('togli', 'Togli', 'pic vuoto', `data-v="${i}"`)}</div>`).join('')}</div></details>`;
}

function pagina() {
  const p = casa.pagina, indietro = bott('casa', 'Indietro', 'pic vuoto');
  if (p === 'attesa') return `<div class="tit" style="margin:auto"><div style="width:150px;margin:auto">${gino(true)}</div><h1>Un attimo...</h1><p>Accendo le luci dello studio.</p>${bott('casa', 'Annulla', 'pic vuoto')}</div>`;
  if (p === 'crea') return `<div class="casa" style="max-width:640px"><div class="riga">${indietro}<h2 style="font-size:32px">Nuova partita</h2></div>
<div class="pan col"><div class="op"><b>Questo dispositivo</b>${seg('gioco', [[false, 'Fa da schermo (TV, tablet)'], [true, 'È il mio telefono, gioco']])}<p class="small">${casa.gioco ? 'Solo telefoni: ognuno vede domande e risposte sul suo.' : 'Le domande appaiono qui, le risposte si danno dai telefoni.'}</p></div>
${casa.gioco ? `<label class="c">Il tuo nome<input type="text" id="nome" maxlength="14" autocomplete="off" value="${E(casa.nome)}"></label>${sceltaAv(casa.av)}` : ''}${opzioni()}</div>${nostre()}<div class="fondo">${bott('apri', 'Apri lo studio')}</div></div>`;
  if (p === 'entra') return `<div class="casa" style="max-width:560px"><div class="riga">${indietro}<h2 style="font-size:32px">Entra nella partita</h2></div>
<div class="pan col"><label class="c">Codice sullo schermo<input type="text" id="codice" maxlength="4" autocomplete="off" autocapitalize="characters" value="${E(casa.codice)}"></label>
<label class="c">Il tuo nome<input type="text" id="nome" maxlength="14" autocomplete="off" value="${E(casa.nome)}"></label><b>Il tuo personaggio</b>${sceltaAv(casa.av)}</div><div class="fondo">${bott('entra', 'Entra')}</div></div>`;
  if (p === 'solo') return `<div class="casa" style="max-width:640px"><div class="riga">${indietro}<h2 style="font-size:32px">Un telefono solo</h2></div>
<div class="pan col"><p>Vi passate il telefono: a ogni turno uno sceglie la categoria e risponde.</p>
<div class="gente">${casa.locali.map((g, i) => `<div>${animale(g.av)}${E(g.n)}<br>${bott('toglig', 'Togli', 'pic vuoto', `data-v="${i}"`)}</div>`).join('')}</div>
${casa.locali.length < MAX ? `<label class="c">Aggiungi giocatore<input type="text" id="nuovo" maxlength="14" autocomplete="off"></label>${bott('aggiungig', 'Aggiungi', 'due')}` : ''}</div>
<div class="pan col">${opzioni(true)}</div><div class="fondo">${bott('viasolo', 'Si comincia', '', casa.locali.length ? '' : 'disabled')}</div></div>`;
  const s = mem.leggi('partita', null), rip = s && s.G && s.G.fase !== 'fine' && s.G.i >= 0 && Date.now() - s.quando < 6e6, albo = mem.leggi('albo', []);
  return `<div class="casa"><div class="palco">${palco()}</div><h1 style="position:absolute;clip-path:inset(50%)">Casa Quiz</h1>
${rip ? `<div class="pan riga"><span style="flex:1 1 200px">C'è una partita rimasta a metà.</span>${bott('riprendi', 'Riprendi', 'pic')}</div>` : ''}
<div class="scelte"><button class="scelta" data-a="crea"><b>Crea una partita</b>Su TV, tablet o sul tuo telefono. Riceverai un codice per gli altri.</button>
<button class="scelta" data-a="vaientra"><b>Entra con il codice</b>Il telefono diventa la tua pulsantiera.</button>
<button class="scelta" data-a="vaisolo"><b>Un telefono solo</b>Ve lo passate a turno. Funziona anche con poca rete.</button></div>
${albo.length ? `<div class="pan"><h3 style="font-size:24px">Albo d'oro</h3>${albo.slice(0, 5).map(a => `<div class="dom"><span>${E(a[0])}</span><span>${E(a[1])} punti, ${E(a[2])}</span></div>`).join('')}</div>` : ''}</div>`;
}

const indirizzo = () => location.href.split('#')[0] + '#' + S.cod;
function lobby() {
  let qr = '';
  if (!inClaude() && location.protocol.startsWith('http')) { const q = qrcode(0, 'M'); q.addData(indirizzo()); q.make(); qr = `<div class="qr">${q.createSvgTag({ scalable: true, margin: 1 })}</div>`; }
  return `<div class="lobby"><div class="largo pres">${gino()}<div class="fum">${G ? 'Benvenuti! Prendete posto: ' + (qr ? 'inquadrate il codice o scrivete le quattro lettere.' : 'aprite Casa Quiz sul telefono e scrivete le quattro lettere.') : 'Sei in studio! Aspettiamo gli altri, poi si parte.'}</div></div>
<div class="pan col"><p style="text-align:center;font-weight:800">Codice della partita</p><div class="cod">${E(S.cod)}</div>${qr}</div>
<div class="pan col" style="align-content:start"><h3 style="font-size:26px">In studio: ${S.p.length}</h3><div class="gente">${S.p.map(p => `<div>${animale(p[2])}${E(p[1])}</div>`).join('')}</div></div>
<div class="largo com">${G ? bott('via', 'Si comincia!', '', S.p.length ? '' : 'disabled') : ''}${G ? bott('voce', voceOn ? 'Voce: sì' : 'Voce: no', 'pic vuoto') : ''}${bott('esci', 'Esci', 'pic vuoto')}</div><p id="linea" class="largo nota"></p></div>`;
}

const gemme = g => `<div class="gem" role="img" aria-label="${[0, 1, 2, 3, 4, 5].filter(i => g >> i & 1).length} gemme su 6">${[0, 1, 2, 3, 4, 5].map(i => `<i ${g >> i & 1 ? `style="background:${COLORI[i]};outline:2px solid #fff"` : ''}></i>`).join('')}</div>`;
const classifica = io => { const l = [...S.p].sort((a, b) => b[3] - a[3]); return `<div class="cls">${l.map(p => `<div class="p ${p[0] === io ? 'io' : ''}"><span class="n">${1 + l.filter(z => z[3] > p[3]).length}</span>${animale(p[2])}<div>${E(p[1])}${gemme(p[4])}</div><span class="s">${num(p[3])}</span></div>`).join('')}</div>`; };

function scena() {
  const io = S.solo ? S.turno : me?.id, p = S.p.find(x => x[0] === io), m = mio.n === S.n ? mio : {}, chi = S.p.find(x => x[0] === S.turno);
  if (S.f === 'titolo') return `<div class="tit"><h1>${E(S.tit[0])}</h1><p>${E(S.tit[1])}</p></div>`;
  if (S.f === 'passa') return `<div class="tit"><div style="width:150px;margin:auto">${animale(chi?.[2])}</div><h1>${E(chi?.[1])}</h1><p>Tocca a te. Hai ${num(chi?.[3])} punti.</p></div>`;
  if (S.f === 'scegli') {
    const mia = io && io === S.turno, nomi = [0, 1, 2, 3, 4, 5];
    return `${mia ? '<p class="esito">Scegli la categoria</p>' : `<p class="nota">Sceglie ${E(chi?.[1])}</p>`}<div class="cats">${nomi.map(i => `<${mia ? 'button data-a="cat" data-v="' + i + '"' : 'div'} style="background:${COLORI[i]}">${CATEGORIE[i]}${mia && !(chi[4] >> i & 1) ? '<small style="font:800 14px Nunito,sans-serif">ti manca la gemma</small>' : ''}</${mia ? 'button' : 'div'}>`).join('')}</div>${S.solo ? '' : '<div class="tempo"><i></i></div>'}`;
  }
  if (S.f === 'punta') {
    const base = Math.max(num(p?.[3]), 300);
    return `<div class="dq" style="--cat:${COLORI[S.cf]}"><p>Domanda finale</p><h3>${CATEGORIE[S.cf]}</h3></div>${p ? m.b !== undefined ? '<p class="nota">Puntata fatta. Si aspettano gli altri.</p>' : `<p class="nota">Hai ${num(p[3])} punti. Quanto rischi?</p><div class="cats">${[[0, 'Niente'], [25, 'Un quarto'], [50, 'Metà'], [100, 'Tutto!']].map(([v, t], i) => `<button data-a="punta" data-v="${v}" style="background:${COLORI[[5, 0, 3, 6][i]]}">${t}<small style="font:800 15px Nunito,sans-serif">${Math.round(base * v / 100)} punti</small></button>`).join('')}</div>` : '<p class="nota">Scegliete la puntata sul telefono.</p>'}${S.solo ? '' : '<div class="tempo"><i></i></div>'}`;
  }
  if (S.f === 'dom' || S.f === 'esito') {
    const q = S.q, es = S.f === 'esito', scelta = es ? S.es[io]?.[0] : m.i, tolte = p && q.via && (m.f || p[6] === S.n) ? q.via : [], libero = p && !es && m.i === undefined;
    const risp = q.o.map((o, i) => { const c = `r${i} ${es ? (i === S.ok ? 'si' : 'no') : tolte.includes(i) ? 'no' : ''} ${scelta === i ? 'mia' : ''}`; return p && !es ? `<button class="${c}" data-a="risp" data-v="${i}" ${libero && !tolte.includes(i) ? '' : 'disabled'}><b>${'ABCD'[i]}</b><span>${E(o)}</span></button>` : `<div class="r ${c}"><b>${'ABCD'[i]}</b><span>${E(o)}</span></div>`; }).join('');
    let sotto = '';
    if (es && p) { const [, d, g] = S.es[io] || [-1, 0, 0]; sotto = `<p class="esito">${d > 0 ? '+' + num(d) + ' punti!' : S.es[io]?.[0] === S.ok ? 'Esatto!' : d < 0 ? num(d) + ' punti' : 'Niente punti'}</p>${g ? `<p class="nota">${g === 2 ? 'Tutte e sei le gemme: 500 punti in più!' : 'Hai vinto la gemma ' + CATEGORIE[q.c] + '.'}</p>` : ''}`; }
    else if (p && libero && !q.vf && !q.fin) sotto = `<div class="aiuti">${bott('doppio', m.x ? 'Raddoppio attivo' : 'Raddoppia', 'pic due ' + (m.x ? 'on' : ''), p[5] || m.x ? 'disabled' : '')}${bott('mezzi', '50 e 50', 'pic due', p[6] || m.f ? 'disabled' : '')}</div>`;
    else if (p && !es && m.i !== undefined && !S.solo) sotto = '<p class="nota">Risposta inviata!</p>';
    return `<div class="dq" style="--cat:${COLORI[q.c] || '#ffe14a'}"><p>${q.fin ? 'Finale, ' : ''}${q.vf ? 'Vero o falso?' : CATEGORIE[q.c]}</p><h3>${E(q.t)}</h3></div>${es ? '' : '<div class="tempo"><i></i></div>'}<div class="ris">${risp}</div>${sotto}`;
  }
  if (S.f === 'classifica') return `<div class="tit" style="padding:0"><h2 style="font-size:clamp(30px,5vw,56px)">Classifica</h2></div>${classifica(io)}`;
  if (S.f === 'fine') {
    const l = [...S.p].sort((a, b) => b[3] - a[3]), pod = (i) => l[i] ? `<div class="p${i}">${animale(l[i][2])}${E(l[i][1])}<b>${1 + l.filter(z => z[3] > l[i][3]).length}</b></div>` : '';
    return `<div class="podio">${pod(1)}${pod(0)}${pod(2)}</div><div class="premi">${(S.pr || []).map((x, i) => `<div class="${i ? '' : 'oro'}"><b>${E(x[0])}: ${E(x[1])}</b>${E(x[2])}</div>`).join('')}</div>${classifica(io)}`;
  }
  return '';
}
const striscia = () => ['classifica', 'fine', 'passa'].includes(S.f) ? '' : S.p.map(p => { const e = S.es && S.es[p[0]]; return `<div class="g ${S.fatto.includes(p[0]) ? 'fatto' : ''} ${p[7] ? '' : 'via'} ${e && e[0] === S.ok ? 'giusto' : ''}">${animale(p[2], e && e[0] !== S.ok ? 'giu' : '')}${E(p[1])}<span>${num(p[3])}</span></div>`; }).join('');

let mostrata = '';
function mostra() {
  const metti = (k, html) => { if (k !== chiave) { chiave = k; app.innerHTML = html(); } };
  if (!S) return metti('casa' + JSON.stringify([casa.pagina, casa.modo, casa.diff, casa.lungo, casa.secondi, casa.natale, casa.gioco, casa.av, casa.locali, casa.giro]), pagina);
  if (S.f === 'lobby') { metti('lobby' + S.p.map(p => p[0] + p[1]) + voceOn, lobby); mostrata = ''; stato(); return; }
  if (!$('.studio') || chiave !== 'studio' + S.id) {
    chiave = 'studio' + S.id; mostrata = '';
    app.innerHTML = `<div class="studio ${me ? '' : 'tv'}"><div class="testa"><h2 id="prog"></h2><div class="riga">${G ? bott('voce', '', 'pic vuoto', 'id="bv"') : ''}${bott('muto', '', 'pic vuoto', 'id="bm"')}</div></div>
<div class="pres">${gino()}<div class="fum" id="fum"></div></div><div id="scena"></div><p id="linea" class="nota"></p><div class="strip" id="strip"></div>
${me && !G || me && !S.solo ? `<div class="rea">${FACCE.map((f, i) => `<button data-a="faccia" data-v="${i}" aria-label="Reazione ${i + 1}">${f}</button>`).join('')}</div>` : ''}<div class="com" id="com"></div></div>`;
  }
  const passo = S.n + S.f, m = mio.n === S.n ? mio : {}, k = [passo, m.i, m.x, m.f, m.b, m.i !== undefined || S.f !== 'dom' ? '' : S.p.find(p => p[0] === me?.id)?.slice(5, 7)].join();
  if (!mostrata.startsWith(passo + ',')) {
    scade = Date.now() + num(S.resta); aperta = Date.now(); ultimoTic = 0;
    $('#fum').textContent = S.dice; dici(S.f === 'dom' ? S.q.t : S.dice, !!G);
    if (S.f === 'dom' && G) SUONI.via();
    if (S.f === 'esito') { const e = S.es[S.solo ? S.turno : me?.id]; e ? (e[0] === S.ok ? SUONI.giusto() : SUONI.sbagliato()) : SUONI.rivela(); if (e && e[2]) coriandoli(40); try { if (e && !S.solo) navigator.vibrate?.(e[0] === S.ok ? [60, 40, 60] : 200); } catch {} }
    if (S.f === 'punta') SUONI.suspense();
    if (S.f === 'fine') { SUONI.trionfo(); coriandoli(220); }
    if (S.f !== 'dom') scrollTo(0, 0);
  } else if (S.pausa !== eraPausa) scade = Date.now() + num(S.resta);
  eraPausa = S.pausa;
  if (k !== mostrata) { mostrata = k; $('#scena').innerHTML = scena(); }
  $('#prog').textContent = S.f === 'fine' ? 'Premiazione' : S.av[1] ? `Domanda ${Math.max(1, S.av[0])} di ${S.av[1]}` : '';
  const st = striscia(); if (st !== $('#strip').dataset.h) { $('#strip').dataset.h = st; $('#strip').innerHTML = st; }
  const bm = $('#bm'); bm.textContent = muto ? 'Audio: no' : 'Audio: sì'; if ($('#bv')) $('#bv').textContent = voceOn ? 'Voce: sì' : 'Voce: no';
  const com = G ? (S.f === 'fine' ? bott('rivincita', 'Rivincita', 'grande') : S.f === 'passa' ? bott('avanti', 'Ci sono!', 'grande') : (S.solo && ['scegli', 'punta', 'dom'].includes(S.f)) ? '' : (S.f === 'dom' ? '' : bott('avanti', 'Avanti', 'pic grande')) + (S.solo || !S.resta ? '' : bott('pausa', S.pausa ? 'Riprendi' : 'Pausa', 'pic vuoto'))) + bott('esci', 'Esci', 'pic vuoto') : bott('esci', 'Esci', 'pic vuoto');
  if (com !== $('#com').dataset.h) { $('#com').dataset.h = com; $('#com').innerHTML = com; }
  stato(); tempo();
}
let eraPausa = 0;

/* ---------- comandi ---------- */
let sicuro = 0;
const AZIONI = {
  casa: () => { esci(); casa.pagina = 'casa'; }, crea: () => casa.pagina = 'crea', vaientra: () => casa.pagina = 'entra', vaisolo: () => casa.pagina = 'solo',
  opz(v, b) { const k = b.dataset.k; casa[k] = v === 'true' ? true : v === 'false' ? false : k === 'secondi' ? +v : v; },
  av: v => casa.av = +v, entra: entraPartita,
  apri() {
    if (casa.gioco && !casa.nome.trim()) return avviso('Scrivi il tuo nome.');
    creaPartita(false);
    if (casa.gioco) { mem.scrivi('nome', casa.nome.trim()); mem.scrivi('av', casa.av); me = { id: nuovoId(), nome: casa.nome.trim(), av: casa.av }; G.p.push(giocatore(me.id, me.nome.slice(0, 14), me.av)); }
    apri();
  },
  aggiungig() { const n = $('#nuovo').value.trim(); if (!n) return avviso('Scrivi un nome.'); if (casa.locali.some(g => g.n.toLowerCase() === n.toLowerCase())) return avviso('Questo nome c\'è già.'); const liberi = ANIMALI.map((_, i) => i).filter(i => !casa.locali.some(g => g.av === i)); casa.locali.push({ n, av: caso(liberi) }); setTimeout(() => $('#nuovo')?.focus()); },
  toglig: v => casa.locali.splice(+v, 1),
  viasolo() { creaPartita(true); ruolo = 'regia'; comincia(); },
  aggiungi() {
    const v = ['nq', 'n0', 'n1', 'n2', 'n3'].map(i => $('#' + i).value.trim());
    if (v.some(x => !x)) return avviso('Servono la domanda e quattro risposte.');
    if (new Set(v.slice(1).map(x => x.toLowerCase())).size < 4) return avviso('Le quattro risposte devono essere diverse.');
    mem.scrivi('nostre', [...mem.leggi('nostre', []), v].slice(-60)); casa.apri = 1; casa.giro = nuovoId();
  },
  togli(v) { const l = mem.leggi('nostre', []); l.splice(+v, 1); mem.scrivi('nostre', l); casa.apri = 1; casa.giro = nuovoId(); },
  riprendi() { const s = mem.leggi('partita', null); if (!s) return; G = s.G; me = s.me; if (G.fine) G.fine = Date.now() + 15000; ruolo = 'regia'; G.solo ? aggiorna() : apri(true); },
  via: comincia, avanti: () => { if (G) { G.pausa = 0; avanti(); } },
  pausa() { if (G.pausa) { G.fine = Date.now() + G.pausa; G.pausa = 0; } else G.pausa = Math.max(1, G.fine - Date.now()); aggiorna(); },
  esci() { if (S && S.f !== 'fine' && S.f !== 'lobby' && Date.now() - sicuro > 4000) { sicuro = Date.now(); return avviso('Tocca di nuovo Esci per lasciare la partita.'); } esci(); },
  rivincita() { G.id = nuovoId(); G.i = -1; if (G.solo) return comincia(); G.passi = []; G.fase = 'lobby'; G.n++; G.p = G.p.filter(vivo); mio = {}; aggiorna(); },
  risp: v => { if (mio.n !== S.n || mio.i === undefined) { SUONI.tocco(); gioca({ i: +v, ms: Date.now() - aperta }); } },
  doppio: () => gioca({ x: 1 }), mezzi: () => gioca({ f: 1 }), cat: v => gioca({ c: +v }), punta: v => gioca({ b: +v }),
  faccia(v) { if (Date.now() - num(me.r?.[0]) < 700) return; me.r = [Date.now(), +v]; volo(+v, me.nome); if (G) aggiorna(); else spedisci(); },
  muto() { muto = !muto; mem.scrivi('muto', muto); }, voce() { voceOn = !voceOn; mem.scrivi('voce', voceOn); if (!voceOn) try { speechSynthesis.cancel(); } catch {} }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b) return;
  sveglia(); if (b.dataset.a !== 'faccia' && b.dataset.a !== 'risp' && !S) SUONI.tocco();
  AZIONI[b.dataset.a](b.dataset.v, b); mostra();
});
document.addEventListener('input', e => { if (e.target.id === 'nome') casa.nome = e.target.value; if (e.target.id === 'codice') casa.codice = e.target.value.toUpperCase(); });
document.addEventListener('toggle', e => { if (e.target.id === 'nostre') casa.apri = e.target.open; }, true);
document.addEventListener('keydown', e => { if (e.key !== 'Enter') return; const b = { nuovo: 'aggiungig', nome: 'entra', codice: 'entra' }[e.target.id]; if (b) $(`[data-a=${b}]`)?.click(); });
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

{ const c = location.hash.slice(1).toUpperCase(); if (/^[A-Z]{4}$/.test(c)) { casa.codice = c; casa.pagina = 'entra'; } }
mostra();
