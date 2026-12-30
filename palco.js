// Il palco dello show: luci, archi, fumo, buco e passaggi. Si aggiunge sopra gioco.js senza cambiarne le regole:
// sostituisce solo le funzioni che disegnano (mostra, fumata, film, tempo, coriandoli) e il modo in cui esce la voce.
(() => { // tutto chiuso qui dentro: nessun nome si mescola con quelli di gioco.js
const CALMO = matchMedia('(prefers-reduced-motion:reduce)').matches;
const tra = (a, b) => a + Math.random() * (b - a), ora = () => performance.now();
const crea = (tag, id, dove) => { const e = document.createElement(tag); e.id = id; e.setAttribute('aria-hidden', 'true'); (dove || document.body).append(e); return e; };
const LU = crea('canvas', 'luci'), lx = LU.getContext('2d'), FE = $('#festa'), fx = FE.getContext('2d');
let W = 0, H = 0, tv = false, u = 1, q = 1, qf = 1, lento = 1, fermo = CALMO, hy = 0;
let fondo = null, lampade = [], umore = 'normale', faro = null, lampo = 0, crepe = 0, nebbia = 0, occhi = 0, volo = 0, pezzi = [], buca = null;

/* ---------- il fondale ---------- */
const bagliore = c => { const k = document.createElement('canvas'); k.width = k.height = 64; const x = k.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, '#fff'); g.addColorStop(.16, c); g.addColorStop(.4, c + '55'); g.addColorStop(1, c + '00'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); return k; };
const GL = { oro: bagliore('#ffb52e'), rosso: bagliore('#ff3b2e'), verde: bagliore('#ffe680') };
function dipingi() {
  W = innerWidth; H = innerHeight; tv = W >= 800 && W > H; u = tv ? H / 720 : Math.min(1.7, W / 412); hy = H * .6;
  q = Math.min(tv ? 1 : 1.4, devicePixelRatio || 1, 1600 / W) * lento; qf = q;
  LU.width = W * q; LU.height = H * q; FE.width = W * qf; FE.height = H * qf;
  fondo = document.createElement('canvas'); fondo.width = LU.width; fondo.height = LU.height; lampade = [];
  const x = fondo.getContext('2d'), cx = W / 2; x.scale(q, q);
  let g = x.createRadialGradient(cx, hy * .7, 0, cx, hy * .7, Math.max(W, H) * .62); g.addColorStop(0, '#ff7a3a'); g.addColorStop(.16, '#c21a35'); g.addColorStop(.5, '#5a0a20'); g.addColorStop(1, '#1b030b'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  // archi uno dentro l'altro: danno la profondità
  const n = 6, larg = tv ? W * .52 : W * .8, alt = hy * (tv ? 1.12 : 1.05);
  for (let i = n - 1; i >= 0; i--) {
    const s = 1 - i * .135, w = larg * s, top = hy - alt * s, sp = (tv ? 34 : 18) * u * s, r = Math.min(w, hy - top) * .55, k = i / n;
    const arco = (w, top, r) => { x.moveTo(cx - w, hy + 2); x.lineTo(cx - w, top + r); x.quadraticCurveTo(cx - w, top, cx - w + r, top); x.lineTo(cx + w - r, top); x.quadraticCurveTo(cx + w, top, cx + w, top + r); x.lineTo(cx + w, hy + 2); };
    x.beginPath(); arco(w + sp, top - sp, r + sp); x.lineTo(cx + w, hy + 2); x.lineTo(cx + w, top + r); x.quadraticCurveTo(cx + w, top, cx + w - r, top); x.lineTo(cx - w + r, top); x.quadraticCurveTo(cx - w, top, cx - w, top + r); x.lineTo(cx - w, hy + 2); x.closePath();
    const b = x.createLinearGradient(0, top - sp, 0, hy); b.addColorStop(0, `rgb(${70 + 130 * k},${10 + 26 * k},${26 + 24 * k})`); b.addColorStop(1, `rgb(${34 + 120 * k},${4 + 24 * k},${14 + 20 * k})`); x.fillStyle = b; x.fill();
    x.lineWidth = 2.4 * s * u; x.strokeStyle = '#ffb400'; x.beginPath(); arco(w, top, r); x.stroke(); x.strokeStyle = '#0006'; x.beginPath(); arco(w + sp, top - sp, r + sp); x.stroke();
    const m = w + sp / 2, t = top - sp / 2, passo = (tv ? 40 : 23) * u * s, rr = r + sp / 2, pt = [];
    for (let y = hy - passo / 2; y > t + rr; y -= passo) pt.push([cx - m, y]);
    const nc = Math.max(2, Math.round(rr * 1.45 / passo)); for (let j = 0; j <= nc; j++) { const a = j / nc, v = 1 - a; pt.push([v * v * (cx - m) + 2 * a * v * (cx - m) + a * a * (cx - m + rr), v * v * (t + rr) + 2 * a * v * t + a * a * t]); }
    const meta = pt.map(([a, b]) => [2 * cx - a, b]).reverse(), piatto = 2 * (m - rr), nn = Math.floor(piatto / passo); for (let j = 1; j < nn; j++) pt.push([cx - m + rr + piatto * j / nn, t]);
    pt.concat(meta).forEach(([a, b], j) => { if (a > -20 && a < W + 20 && b > -20) lampade.push([a, b, (tv ? 7 : 4.4) * u * s, j, i]); });
  }
  // pavimento lucido: riflette il palco
  x.save(); x.beginPath(); x.rect(0, hy, W, H - hy); x.clip(); x.fillStyle = '#1a030a'; x.fillRect(0, hy, W, H - hy);
  x.globalAlpha = .42; x.setTransform(1, 0, 0, -.8, 0, hy * q * 1.8); x.drawImage(fondo, 0, 0, LU.width, hy * q, 0, 0, LU.width, hy * q); x.setTransform(q, 0, 0, q, 0, 0); x.globalAlpha = 1;
  g = x.createLinearGradient(0, hy, 0, H); g.addColorStop(0, '#1a030a22'); g.addColorStop(1, '#1a030af0'); x.fillStyle = g; x.fillRect(0, hy, W, H - hy);
  x.strokeStyle = '#ffb4002e'; x.lineWidth = 1.5; for (let i = -12; i <= 12; i++) { x.beginPath(); x.moveTo(cx + i * W * .055, hy); x.lineTo(cx + i * W * .22, H); x.stroke(); }
  for (let i = 1; i < 7; i++) { const y = hy + (H - hy) * (i / 7) ** 2; x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); x.stroke(); }
  x.restore(); x.fillStyle = '#ffd21f'; x.fillRect(0, hy - 1.5, W, 3);
}
const TINTE = { normale: [[255, 214, 120], [255, 120, 90]], suspense: [[210, 225, 255], [120, 140, 255]], giusto: [[255, 236, 140], [255, 255, 255]], falso: [[255, 60, 40], [255, 20, 20]], lei: [[255, 90, 110], [255, 190, 90]], buio: [[120, 10, 20], [90, 0, 10]] };
const polvere = [...Array(34)].map(() => [Math.random(), Math.random(), tra(.4, 1.3), tra(0, 6)]), misto = [[255, 214, 120], [255, 120, 90]];
function luci(t) {
  const x = lx, cx = W / 2, um = umore === 'normale' && S && S.ho ? 'lei' : umore; x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.drawImage(fondo, 0, 0); x.setTransform(q, 0, 0, q, 0, 0); x.globalCompositeOperation = 'lighter';
  TINTE[um].forEach((c, i) => c.forEach((v, k) => misto[i][k] += (v - misto[i][k]) * .12));
  const g = um === 'falso' ? GL.rosso : um === 'giusto' ? GL.verde : GL.oro, vel = um === 'giusto' ? 14 : um === 'suspense' ? 3 : 5;
  for (const [a, b, r, k, i] of lampade) { const on = ((k - i * 2 - Math.floor(t * vel)) % 4 + 4) % 4, d = r * (on === 0 ? 5 : 3.4); x.globalAlpha = (um === 'buio' ? .25 : 1) * (on === 0 ? 1 : on === 1 ? .5 : .2); x.drawImage(g, a - d / 2, b - d / 2, d, d); }
  const n = lento < 1 ? 5 : tv ? 8 : 6, forza = um === 'buio' ? .05 : um === 'suspense' ? .1 : um === 'giusto' ? .34 : .23;
  for (let i = 0; i < n; i++) {
    const c = misto[i % 2].map(Math.round), px = W * (i + .5) / n, sp = um === 'giusto' ? 2.2 : .55, ang = Math.sin(t * sp + i * 1.9) * .5 + (cx - px) / W * .5, lun = hy * 1.55, ex = px + Math.sin(ang) * lun, ey = Math.cos(ang) * lun, la = lun * .1, gr = x.createLinearGradient(px, 0, ex, ey);
    gr.addColorStop(0, `rgba(${c},${forza * 1.9})`); gr.addColorStop(1, `rgba(${c},0)`); x.globalAlpha = 1; x.fillStyle = gr; x.beginPath(); x.moveTo(px - 3, -4); x.lineTo(px + 3, -4); x.lineTo(ex + la, ey); x.lineTo(ex - la, ey); x.fill();
    x.globalAlpha = forza; x.fillStyle = `rgb(${c})`; x.beginPath(); x.ellipse(px + Math.sin(ang) * hy * 1.2, hy + (H - hy) * .16, W * .07, W * .014, 0, 0, 7); x.fill();
  }
  if (faro) { const [bx, by, bw] = faro, gg = x.createLinearGradient(0, 0, 0, by); gg.addColorStop(0, 'rgba(255,245,215,.32)'); gg.addColorStop(1, 'rgba(255,245,215,0)'); x.globalAlpha = 1; x.fillStyle = gg; x.beginPath(); x.moveTo(bx - 8, 0); x.lineTo(bx + 8, 0); x.lineTo(bx + bw, by); x.lineTo(bx - bw, by); x.fill(); }
  x.fillStyle = '#ffe9b0'; for (const p of polvere) { x.globalAlpha = .25 + .25 * Math.sin(t * 2 + p[3]); x.fillRect((p[0] + Math.sin(t * .2 + p[3]) * .04) * W, ((p[1] - t * .012 * p[2]) % 1 + 1) % 1 * hy, p[2] * 2, p[2] * 2); }
  if (buca) crepeENebbia(x, t);
  if (lampo > .02) { x.globalCompositeOperation = 'lighter'; x.globalAlpha = lampo; x.fillStyle = '#ff9a4a'; x.fillRect(0, 0, W, H); lampo *= .88; }
}

/* ---------- entrata: il pavimento si spacca attorno alla botola, poi resta una nebbia bassa ---------- */
const RAMI = [...Array(15)].map((_, i) => { const a = i / 15 * Math.PI * 2 + tra(-.15, .15), l = tra(1.35, 2.1), p = [[a, .96]]; for (let k = 1; k <= 5; k++) p.push([a + tra(-.13, .13), .96 + (l - .96) * k / 5]); return p; });
function crepeENebbia(x, t) {
  const [bx, by, hw] = buca, rx = hw / 2, ry = hw * .13;
  if (crepe > 0) { x.globalCompositeOperation = 'lighter'; x.lineJoin = 'round';
    x.save(); x.translate(bx, by); x.globalAlpha = Math.min(1, crepe) * (.8 + .2 * Math.sin(t * 40));
    for (const [w, c] of [[13, '#ff3a0a33'], [6, '#ff7a1a88'], [2.4, '#fff1b0']]) { x.lineWidth = w * u; x.strokeStyle = c; x.beginPath(); for (const r of RAMI) { const n = Math.min(5, crepe * 5); r.forEach(([a, d], k) => { if (k > n + 1) return; const e = k > n ? r[k - 1][1] + (d - r[k - 1][1]) * (n - k + 1) : d; x[k ? 'lineTo' : 'moveTo'](Math.cos(a) * rx * e, Math.sin(a) * ry * e * 1.25); }); } x.stroke(); }
    for (let i = 0; i < 9; i++) { const a = (i - 4) * .19 + Math.sin(t * 1.4 + i) * .06, l = hw * 1.6 * crepe, sx = (i - 4) * rx * .2, g = x.createLinearGradient(0, 0, 0, -l); g.addColorStop(0, '#ffc04a88'); g.addColorStop(1, '#ffc04a00'); x.fillStyle = g; x.beginPath(); x.moveTo(sx - 4, 0); x.lineTo(sx + Math.sin(a) * l - hw * .05, -l); x.lineTo(sx + Math.sin(a) * l + hw * .05, -l); x.lineTo(sx + 4, 0); x.fill(); } x.restore(); }
  if (nebbia > 0) { x.globalCompositeOperation = 'source-over'; for (let i = 0; i < 9; i++) { const d = hw * (.7 + (i % 3) * .16), a = (i / 9 + t * .018) % 1; x.globalAlpha = nebbia * .34 * Math.sin(a * Math.PI); x.drawImage(NUBI[1][i % 3], bx + (a - .5) * hw * 3.2 - d / 2, by - d * .36 + Math.sin(t * .7 + i) * 5, d, d * .55); } }
}
const nube = (chiaro, medio, scuro) => { // sbuffi irregolari: prima la massa scura, poi i lobi illuminati dall'alto
  const k = document.createElement('canvas'); k.width = k.height = 200; const x = k.getContext('2d'), macchia = (px, py, r, c) => { const g = x.createRadialGradient(px, py, 0, px, py, r); c.forEach(([p, q]) => g.addColorStop(p, q)); x.fillStyle = g; x.fillRect(0, 0, 200, 200); };
  macchia(100, 100, 98, [[0, scuro + 'ff'], [.45, scuro + 'd8'], [1, scuro + '00']]);
  for (let i = 0; i < 9; i++) { const a = tra(0, 6.3), d = tra(8, 46), r = tra(26, 50), px = 100 + Math.cos(a) * d, py = 104 + Math.sin(a) * d; macchia(px, py + r * .15, r, [[0, scuro + 'a0'], [1, scuro + '00']]); macchia(px - r * .12, py - r * .25, r * .85, [[0, medio + 'b8'], [.5, medio + '66'], [1, medio + '00']]); if (i % 3 === 0) macchia(px - r * .2, py - r * .42, r * .5, [[0, chiaro + 'a8'], [1, chiaro + '00']]); }
  return k; };
const NUBI = [['#fff0a0', '#ff8a1c', '#c2200c'], ['#ff7a4a', '#c21a22', '#6a0614'], ['#a01522', '#6a0a18', '#2e030b']].map(c => [0, 1, 2].map(() => nube(...c)));
const TINTEF = ['#ffd21f', '#fff3b0', '#ff5a3a', '#fff', '#ff9d1e'];
function sbuffo(n, x, y, hw, spinta) { if (CALMO) return; for (let i = 0; i < n * (lento < 1 ? .55 : 1); i++) { const a = tra(-Math.PI, 0) + tra(-.25, .25), v = tra(.3, 1.9) * hw * spinta; pezzi.push({ t: 'f', m: i % 3, x: x + tra(-.3, .3) * hw, y: y - tra(0, .5) * hw * spinta, vx: Math.cos(a) * v, vy: Math.sin(a) * v * .9, s: tra(.5, 1.25) * hw, r: tra(0, 6), vr: tra(-.5, .5), v: tra(1.7, 2.7), n: 0 }); } }
function scintille(n, x, y, hw, petali) { if (CALMO) return; for (let i = 0; i < n; i++) { const a = tra(-Math.PI, 0), v = tra(1.2, 4) * hw; pezzi.push({ t: petali ? 'c' : 's', x, y: y - hw * .3, vx: Math.cos(a) * v * (petali ? .6 : 1), vy: Math.sin(a) * v * (petali ? .7 : 1), r: tra(0, 6), vr: tra(-6, 6), s: tra(8, 13) * hw / 290, c: ['#e8001c', '#ff5a6a', '#8a0014'][i % 3], f: petali ? 3 : 0, v: petali ? tra(2.4, 4) : tra(.6, 1.4), n: 0 }); } }
function scoppio(n, x, y, forza = 1) { if (CALMO) return; for (let i = 0; i < n * (lento < 1 ? .5 : 1); i++) { const a = tra(0, 6.28), v = tra(200, 620) * forza * u; pezzi.push({ t: 'c', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 120 * u, r: tra(0, 6), vr: tra(-9, 9), s: tra(5, 10) * u, c: TINTEF[i % 5], f: i % 4, v: tra(2.2, 4), n: 0 }); } }
function fuochi(x, y, forza = 1) { if (CALMO) return; const n = lento < 1 ? 26 : 54, c = [['#fff3b0', '#ffd21f'], ['#ffd0dc', '#ff4a6e'], ['#fff', '#ffb52e']][Math.floor(tra(0, 3))]; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + tra(-.06, .06), v = (i % 3 ? tra(.86, 1) : tra(.4, .6)) * 520 * forza * u; pezzi.push({ t: 'b', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c, v: tra(1, 1.7), n: 0 }); } }
function fontana(x, y, h) { if (CALMO) return; for (let i = 0; i < (lento < 1 ? 1 : 2); i++) pezzi.push({ t: 's', x: x + tra(-3, 3), y, vx: tra(-70, 70) * u, vy: -tra(.6, 1) * h * 2.1, v: tra(.5, 1), n: 0 }); }
function gettoni(da, a) { if (CALMO) return; for (let i = 0; i < 6; i++) pezzi.push({ t: 'g', x0: da[0] + tra(-40, 40) * u, y0: da[1], x1: a[0], y1: a[1], h: tra(50, 150) * u, n: -i * .07, v: .75 }); }
function disegnaFumo(p, a, k) { const m = Math.min(1, a * 7) * Math.min(1, (1 - a) * 2.2), d = p.s * (.55 + a * .95), cal = Math.max(0, 1 - a * 2.6); fx.setTransform(k * Math.cos(p.r), k * Math.sin(p.r), -k * Math.sin(p.r), k * Math.cos(p.r), p.x * k, p.y * k); fx.globalAlpha = m * .95; fx.drawImage(NUBI[a > .55 ? 2 : 1][p.m], -d / 2, -d / 2, d, d); if (cal) { fx.globalAlpha = m * cal; fx.drawImage(NUBI[0][p.m], -d * .42, -d * .42, d * .84, d * .84); } }
function disegnaOcchi(k) { if (!buca) return; const [bx, by, hw] = buca, w = hw * .62 / 154, y = by + hw * .13 - 156 * w; fx.setTransform(k, 0, 0, k, bx * k, y * k); fx.globalAlpha = occhi * .85; { const g = fx.createRadialGradient(0, 0, 0, 0, 0, 100 * w); g.addColorStop(0, '#160003'); g.addColorStop(.5, '#160003e0'); g.addColorStop(1, '#16000300'); fx.fillStyle = g; fx.fillRect(-100 * w, -100 * w, 200 * w, 200 * w); } for (const l of [-1, 1]) { fx.setTransform(k, 0, 0, k, (bx + l * 21 * w) * k, y * k); fx.globalAlpha = occhi; fx.drawImage(GL.rosso, -40 * w, -40 * w, 80 * w, 80 * w); fx.rotate(l * -.32); fx.fillStyle = '#ff2a1a'; fx.beginPath(); fx.ellipse(0, 0, 16 * w, 7 * w, 0, 0, 7); fx.fill(); fx.fillStyle = '#fff6e0'; fx.beginPath(); fx.ellipse(0, 0, 9 * w, 3.6 * w, 0, 0, 7); fx.fill(); } fx.globalAlpha = 1; }

/* ---------- davanti a tutto: volo negli archi, fumo, scintille, coriandoli, gettoni ---------- */
const DURA = 2300;
function tunnel(x) {
  const a0 = (ora() - volo) / DURA; if (a0 >= 1) return; const vela = Math.min(1, a0 * 9, (1 - a0) * 6), cx = W / 2, cy = H * .47, viag = (a0 < .5 ? 2 * a0 * a0 : 1 - 2 * (1 - a0) ** 2) * 9; x.setTransform(qf, 0, 0, qf, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = vela;
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, Math.hypot(W, H) * .55); g.addColorStop(0, '#ffb45a'); g.addColorStop(.09, '#e03a3a'); g.addColorStop(.38, '#6b0c24'); g.addColorStop(1, '#17020a'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const b = (tv ? 74 : 46) * u, a = (tv ? 46 : 74) * u;
  for (let k = 9; k >= 0; k--) { const z = ((k - viag) % 10 + 10) % 10, s = 14 * Math.exp(-z * .42), w = b * s, h = a * s, r = Math.min(w, h) * .55; if (w > W * 1.5 && h > H * 1.5) continue; const luce = Math.min(1, (10 - z) / 3) * vela;
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = luce; x.beginPath(); if (x.roundRect) x.roundRect(cx - w, cy - h, 2 * w, 2 * h, r); else x.rect(cx - w, cy - h, 2 * w, 2 * h); x.lineWidth = 9 * s * u; x.strokeStyle = '#8a1230'; x.stroke(); x.lineWidth = 1.3 * s * u; x.strokeStyle = '#ffc93a'; x.stroke();
    x.globalCompositeOperation = 'lighter'; const n = lento < 1 ? 5 : 9, d = 11 * s * u; for (let i = 0; i < n; i++) for (const l of [-1, 1]) { x.globalAlpha = luce * ((i + k) % 2 ? 1 : .45); const q1 = (i / (n - 1) - .5) * 2; x.drawImage(GL.oro, cx + q1 * (w - r) - d / 2, cy + l * h - d / 2, d, d); x.drawImage(GL.oro, cx + l * w - d / 2, cy + q1 * (h - r) - d / 2, d, d); } }
  x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
}
let sporco = false;
function festa(dt) {
  if (!pezzi.length && !volo && !occhi) { if (sporco) { fx.setTransform(1, 0, 0, 1, 0, 0); fx.clearRect(0, 0, FE.width, FE.height); sporco = false; } return; }
  sporco = true; const k = qf; fx.setTransform(1, 0, 0, 1, 0, 0); fx.globalAlpha = 1; fx.clearRect(0, 0, FE.width, FE.height); if (volo) tunnel(fx);
  const max = lento < 1 ? 160 : 360; if (pezzi.length > max) pezzi.splice(0, pezzi.length - max);
  let visti = false; pezzi.sort((a, b) => (b.t === 'f') - (a.t === 'f'));
  pezzi = pezzi.filter(p => {
    p.n += dt; if (p.n > p.v) return false; if (p.n < 0) return true; const a = p.n / p.v;
    if (p.t === 'g') { const e = a * a * (3 - 2 * a), x = p.x0 + (p.x1 - p.x0) * e, y = p.y0 + (p.y1 - p.y0) * e - Math.sin(a * Math.PI) * p.h, z = u * 1.3; fx.setTransform(k * z * Math.max(.15, Math.abs(Math.cos(p.n * 12))), 0, 0, k * z, x * k, y * k); for (const [c, r, o] of [['#b87900', 9, 1.5], ['#ffd21f', 9, 0], ['#fff6c0', 5, 0]]) { fx.fillStyle = c; fx.beginPath(); fx.arc(0, o, r, 0, 7); fx.fill(); } return true; }
    p.x += p.vx * dt; p.y += p.vy * dt;
    if (p.t === 'f') { p.vx *= .95; p.vy *= .95; p.r += p.vr * dt; disegnaFumo(p, a, k); fx.globalAlpha = 1; return true; }
    if (!visti) { visti = true; if (occhi > 0) disegnaOcchi(k); }
    if (p.t === 'b') { p.vx *= .955; p.vy = p.vy * .955 + 70 * dt * u; fx.setTransform(k, 0, 0, k, p.x * k, p.y * k); fx.globalAlpha = Math.min(1, (1 - a) * 1.6) * (a > .6 && Math.random() < .35 ? .3 : 1); fx.strokeStyle = p.c[a < .3 ? 0 : 1]; fx.lineWidth = 2.6 * u; fx.beginPath(); fx.moveTo(0, 0); fx.lineTo(-p.vx * .07, -p.vy * .07); fx.stroke(); fx.globalAlpha = 1; return true; }
    if (p.t === 's') { p.vy += 500 * dt; fx.setTransform(k, 0, 0, k, p.x * k, p.y * k); fx.globalAlpha = 1 - a; fx.strokeStyle = a < .4 ? '#fff3b0' : '#ff8a1c'; fx.lineWidth = 2.4 * u; fx.beginPath(); fx.moveTo(0, 0); fx.lineTo(-p.vx * .035, -p.vy * .035); fx.stroke(); fx.globalAlpha = 1; return true; }
    fx.globalAlpha = Math.min(1, (1 - a) * 3); p.vy = Math.min(p.vy + 620 * dt * u, 230 * u); p.vx *= .985; p.r += p.vr * dt;
    const s = p.s, fl = Math.cos(p.n * 7 + p.vr), co = Math.cos(p.r), se = Math.sin(p.r); fx.setTransform(co * k, se * k, -se * k * fl, co * k * fl, p.x * k, p.y * k); fx.fillStyle = p.c; fx.beginPath();
    if (p.f === 1) fx.arc(0, 0, s * .6, 0, 7); else if (p.f === 2) { fx.moveTo(0, -s * .7); fx.lineTo(s * .7, s * .6); fx.lineTo(-s * .7, s * .6); } else fx.rect(-s / 2, -s / 3.3, s, s / 1.6); fx.fill(); fx.globalAlpha = 1; return p.y < H + 40;
  });
  if (!visti && occhi > 0) disegnaOcchi(k);
}
coriandoli = n => { if (CALMO) return; for (let i = 0; i < n * (lento < 1 ? .5 : 1); i++) pezzi.push({ t: 'c', x: Math.random() * W, y: -Math.random() * H * .5, vx: tra(-40, 40), vy: tra(80, 200) * u, r: tra(0, 6), vr: tra(-9, 9), s: tra(6, 11) * u, c: TINTEF[i % 5], f: i % 4, v: tra(3.5, 6), n: 0 }); };

/* ---------- il motore: si alleggerisce da solo se il dispositivo fatica ---------- */
let prima = 0, ultimoFondo = 0, conto = 0, daQuando = 0, piani = 0;
function giro(t) {
  requestAnimationFrame(giro); if (innerWidth !== W || Math.abs(innerHeight - H) > 90) dipingi();
  const dt = Math.min(.05, (t - prima) / 1000 || 0), svelto = lampo > .02 || crepe > 0; prima = t;
  // il fondale va a 30 al secondo, che bastano e non scaldano il telefono; gli effetti vanno al massimo
  if ((svelto || t - ultimoFondo > (fermo ? 1e9 : 31))) { ultimoFondo = t; if (!volo || ora() - volo < 250 || ora() - volo > DURA - 420) luci(t / 1000); }
  festa(dt); muoviBocca(t / 1000);
  if (document.hidden) { daQuando = 0; return; }
  if (!daQuando) { daQuando = t; conto = 0; return; } conto++;
  if (t - daQuando > 3000) { const fps = conto * 1000 / (t - daQuando); daQuando = t; conto = 0; window.__fps = Math.round(fps);
    if (fps < 38 && ++piani > 1 && !fermo) { piani = 0; if (lento === 1) { lento = .6; dipingi(); } else if (fps < 24) { fermo = true; umore = 'normale'; luci(1); } } else if (fps >= 38) piani = 0; }
}

/* ---------- suoni e voce ---------- */
const effetti = {}, attese = {}; let caricati = false;
// si scaricano subito, prima ancora del primo tocco: l'apertura può essere la prima cosa che si guarda
const scaricati = ['apertura', 'volo', 'caduta', 'entrata-lui', 'entrata-lei', 'festa', 'scena'].map(n => [n, fetch('suoni/' + n + '.mp3?v=' + VERSIONE).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(() => null)]);
function caricaEffetti() {
  if (caricati || !audio) return; caricati = true; audio.addEventListener('statechange', recupera);
  for (const [n, p] of scaricati) p.then(b => b && audio.decodeAudioData(b)).then(b => { if (b) { effetti[n] = b; recupera(); } }).catch(() => {});
}
function suona(n, vol, da) { const s = audio.createBufferSource(), g = audio.createGain(); s.buffer = effetti[n]; g.gain.value = vol; s.connect(g); g.connect(audio.destination); s.start(0, da); s.g = g.gain; return s; }
// un suono lungo non ancora pronto parte appena può, già al punto giusto della scena
function recupera() { if (audio.state !== 'running' || muto) return; for (const n in attese) { const { vol, t, k } = attese[n], da = (ora() - t) / 1000; if (!S || S.n !== k || da > 7) delete attese[n]; else if (effetti[n]) { delete attese[n]; if (da < effetti[n].duration) suona(n, vol, da); } } }
function effetto(n, vol = 1) {
  if (!G || muto || !audio) return false;
  if (audio.state !== 'running' || !effetti[n]) { if (n !== 'volo' && S) attese[n] = { vol, t: ora(), k: S.n }; return false; }
  return suona(n, vol, 0);
}
let ana = null, onde = null, apre = 0;
// come prima, ma passa da un misuratore di volume: la bocca segue la voce vera
vocevera = async function (l) {
  const mia = parlante = [], b = (await Promise.all(l.map(caricaVoce))).filter(Boolean); if (parlante !== mia || !b.length || !audio || muto) return;
  if (!ana) { ana = audio.createAnalyser(); ana.fftSize = 512; onde = new Uint8Array(512); ana.connect(audio.destination); }
  let t = audio.currentTime + .02; for (const x of b) { const s = audio.createBufferSource(); s.buffer = x; s.connect(livello(x, ana)); s.start(t); t += x.duration + .12; mia.push(s); }
  parlaFino = Date.now() + (t - audio.currentTime) * 1000; bocca();
};
const volumeVoce = t => { const parla = Date.now() < parlaFino; if (parla && parlante && parlante.length && ana) { ana.getByteTimeDomainData(onde); let m = 0; for (const o of onde) m = Math.max(m, Math.abs(o - 128)); return .25 + Math.min(1, m / 60); } return parla ? .7 + .45 * Math.sin(t * 26) : .3; };
function muoviBocca(t) {
  const parla = Date.now() < parlaFino, g = document.querySelectorAll('.pres .gino .bocca, #vivo .gino .bocca'); if (!g.length) return;
  let v = 1; if (parla && parlante && parlante.length && ana) { ana.getByteTimeDomainData(onde); let m = 0; for (const o of onde) m = Math.max(m, Math.abs(o - 128)); v = .25 + Math.min(1, m / 60); } else if (parla) v = .7 + .45 * Math.sin(t * 26);
  if (Math.abs(v - apre) < .01 && !parla) return; apre += (v - apre) * .45; for (const b of g) if (b.closest('.gino').dataset.u !== 'giu') b.style.transform = `scaleY(${apre.toFixed(2)})`; else b.style.transform = '';
}
const siglaVecchia = SUONI.sigla; SUONI.sigla = () => { if (voloDi && effetto('volo')) return; if (G && G.i === -1 && VIVE.entrata && G.passi?.[0]?.n === 'entrata') return; // l'apertura ha già la sua musica
  siglaVecchia(); };
const diciVecchia = dici; dici = function (t, forte, attesa, tablet) { return diciVecchia(t, forte, voloDi && S && S.f === 'titolo' && attesa === 800 ? DURA - 250 : attesa, tablet); };

/* ---------- scritte che stanno sempre dentro lo schermo ---------- */
// conta la parola più larga: si rimpicciolisce il carattere, mai spezzata e mai tagliata
function stringi(e, largo) {
  e.style.fontSize = ''; const parole = [...e.querySelectorAll('span')], max = Math.max(...parole.map(p => p.offsetWidth), 1);
  if (max > largo) e.style.fontSize = Math.floor(parseFloat(getComputedStyle(e).fontSize) * largo / max * 10) / 10 + 'px';
}
function aggiusta() {
  const h = document.querySelector('.tit h1'); if (h && !h.dataset.ok) { h.dataset.ok = 1; h.style.overflowWrap = 'normal'; const base = parseFloat(getComputedStyle(h).fontSize); for (let k = .94; k > .4 && h.scrollWidth > h.clientWidth + 1; k -= .06) h.style.fontSize = base * k + 'px'; }
  const c = $('#com'); if (!c || !c.children.length) return; const b = [...c.children], segno = c.dataset.h + W; if (c.dataset.w === segno) return; c.dataset.w = segno; b.forEach(e => { e.style.fontSize = ''; e.style.paddingInline = ''; });
  const troppo = () => c.scrollWidth > c.clientWidth + 1 || b.some(e => e.scrollWidth > e.clientWidth + 1);
  for (let k = .94; k > .6 && troppo(); k -= .06) b.forEach(e => { e.style.fontSize = ''; e.style.fontSize = parseFloat(getComputedStyle(e).fontSize) * k + 'px'; e.style.paddingInline = '6px'; });
}

/* ---------- passaggio fra le manche ---------- */
const TI = crea('div', 'titolone'); let voloDi = '', tVolo = 0;
function vola() {
  const testo = S.tit[0], mio = voloDi = S.n + S.f; let n = 0;
  TI.innerHTML = `<b>${testo.split(' ').map(w => `<span>${[...w].map(c => `<i style="--i:${n++}">${E(c)}</i>`).join('')}</span>`).join(' ')}</b>`;
  TI.style.setProperty('--n', n); TI.className = 'misura'; stringi(TI.firstChild, W * .84); TI.className = ''; void TI.offsetWidth; TI.className = 'on'; document.body.classList.add('volo'); volo = ora(); clearTimeout(tVolo);
  tVolo = setTimeout(() => { document.body.classList.remove('volo'); tVolo = setTimeout(() => { fineVolo(); if (S && S.n + S.f === mio) spunta(); }, 380); }, DURA - 380);
}
function fineVolo() { clearTimeout(tVolo); volo = 0; voloDi = ''; TI.className = ''; TI.textContent = ''; document.body.classList.remove('volo'); }

/* ---------- il presentatore esce dal suo buco ---------- */
const dovePres = () => { const g = $('.pres .gino')?.getBoundingClientRect(); return g && g.width ? [g.left + g.width / 2, g.bottom - g.height * .04, g.width * 1.15] : null; };
function spunta(forte = true) {
  const p = dovePres(), g = $('.pres .gino'); if (!p || CALMO) return;
  g.classList.remove('sbuca'); void g.getBoundingClientRect(); g.classList.add('sbuca'); setTimeout(() => g.classList.remove('sbuca'), 900);
  sbuffo(forte ? 16 : 6, p[0], p[1], p[2], forte ? .5 : .32); if (forte) scintille(26, p[0], p[1], p[2], S && S.ho === 1);
}
fumata = grande => { if (!voloDi && grande) spunta(true); }; // nei titoli ci pensa il volo

/* ---------- l'insegna a lampadine ---------- */
const insegna = (t, c = '') => `<div class="insegna ${c}"><b>${t.split(' ').map((w, k) => `<span>${[...w].map((l, i) => `<i style="--i:${i + k * 4}">${E(l)}</i>`).join('')}</span>`).join(' ')}</b></div>`;

/* ---------- cambio di presentatore dal vivo: uno casca, l'altra arriva ---------- */
const VIVE = CALMO ? {} : { entrata: 1, lei: 1, lui: 1 }, ARRIVO = { lei: 3.3, lui: 3.9, entrata: 3.9 }, CASCA = 1.9, INSEGNA = 2.4;
if (!CALMO) { for (const n in VIVE) if (FILM[n]) filmati[n] = 'palco'; FILM.entrata[1] = 8.4; PARLA.entrata = (INSEGNA + ARRIVO.entrata + .5) * 1000; if (FILM.lei) { FILM.lei[1] = 9.2; FILM.lui[1] = 9.6; PARLA.lei = (CASCA + ARRIVO.lei + .45) * 1000; PARLA.lui = (CASCA + ARRIVO.lui + .45) * 1000; } }
let vivoN = '', tVivi = [];
const fra = (s, f) => tVivi.push(setTimeout(f, s * 1000));
function sfuma(da, a, ms, f) { const t0 = ora(), mio = vivoN; (function g() { if (vivoN !== mio) return; const v = Math.min(1, (ora() - t0) / ms); f(da + (a - da) * v); if (v < 1) requestAnimationFrame(g); })(); }
function chiudiVivo() { if (!vivoN) return; vivoN = ''; tVivi.forEach(clearTimeout); tVivi = []; crepe = nebbia = occhi = 0; buca = null; umore = 'normale'; $('#vivo')?.remove(); document.body.classList.remove('dalvivo', 'trema', 'botto'); }
function entraDalVivo() {
  const id = S.n + S.fl; if (vivoN === id) return; chiudiVivo(); vivoN = id;
  const ap = S.fl === 'entrata', via = ap ? INSEGNA : CASCA, lei = S.fl === 'lei', nuovo = num(S.ho), tardi = S.resta < 6000, e = document.createElement('div'); e.id = 'vivo';
  e.innerHTML = `${ap ? insegna('QUIZZARELLO', tardi ? 'on' : 'cala') : ''}<div class="botola${ap && !tardi ? ' chiusa' : ''}"><div class="buco"></div><div class="tana"><div class="host${ap && !tardi ? '' : ' su'}">${gino(false, ap || tardi ? nuovo : 1 - nuovo)}</div></div><div class="orlo"></div></div><div class="fum">${E(S.dice)}</div>${G ? bott('avanti', 'Salta', 'pic vuoto') : ''}`;
  if (ap) e.className = 'prima'; document.body.append(e); document.body.classList.add('dalvivo'); const h = e.querySelector('.host'), f = e.querySelector('.fum'), b = e.querySelector('.botola').getBoundingClientRect(), hw = e.querySelector('.buco').offsetWidth, x = b.left, y = b.top; buca = [x, y, hw]; faro = [x, y, hw * .55];
  if (tardi) { f.classList.add('on'); return; }
  const ins = e.querySelector('.insegna');
  if (ap) { // l'insegna scende, si accende lettera per lettera, poi salta la luce: qualcuno sta arrivando
    umore = 'buio'; effetto('apertura'); fra(.52, () => { document.body.classList.add('botto'); ins.classList.add('on'); }); fra(1.62, () => { umore = 'giusto'; lampo = .5; }); fra(2.08, () => { umore = 'buio'; ins.classList.add('spenta'); document.body.classList.remove('botto'); });
  } else { fra(.45, () => { h.className = 'host cade'; effetto('caduta'); }); fra(1.4, () => { sbuffo(14, x, y, hw, .35); scintille(24, x, y, hw); }); }
  const [botto, sguardo] = lei ? [1.5, 2] : [1.8, 2.4], arrivo = ARRIVO[S.fl], a = (s, g) => fra(via + s, g), corpo = document.body.classList;
  a(0, () => { h.innerHTML = gino(false, nuovo); h.className = 'host'; umore = 'buio'; if (!ap) effetto(lei ? 'entrata-lei' : 'entrata-lui'); sfuma(0, 1, botto * 950, v => crepe = v); corpo.add('trema'); });
  a(botto, () => { corpo.remove('trema'); corpo.add('botto'); e.querySelector('.botola').classList.remove('chiusa'); lampo = 1; sbuffo(38, x, y, hw, 1); scintille(60, x, y, hw); try { navigator.vibrate?.([60, 40, 200]); } catch {} });
  a(botto + .3, () => sbuffo(20, x, y, hw, .55)); a(sguardo, () => { sfuma(0, 1, 250, v => occhi = v); sbuffo(14, x, y, hw, .45); corpo.remove('botto'); });
  a(arrivo - .75, () => sbuffo(18, x, y, hw, .42)); a(arrivo - .35, () => { h.className = 'host su fermo'; sfuma(1, 0, 900, v => crepe = v); });
  a(arrivo, () => { sfuma(1, 0, 200, v => occhi = v); lampo = .8; umore = 'giusto'; corpo.add('botto'); scintille(50, x, y, hw, lei); sfuma(0, 1, 900, v => nebbia = v);
    for (const p of pezzi) if (p.t === 'f') { const dx = p.x - x, dy = p.y - (y - hw * .6), l = Math.hypot(dx, dy) || 1; p.vx = dx / l * hw * 7; p.vy = dy / l * hw * 5; p.v = p.n + Math.min(p.v - p.n, tra(.45, .9)); } });
  if (ap) { // torna la luce tutta insieme: insegna, fontane, fuochi e coriandoli
    a(arrivo, () => { ins.classList.remove('spenta'); ins.classList.add('piena'); coriandoli(70); }); for (const [s, px, py] of [[.15, .16, .3], [.42, .84, .26], [1, .1, .5], [1.35, .9, .46]]) a(arrivo + s, () => fuochi(W * px, H * py, tv ? 1 : .7));
    for (let i = 0; i < 60; i++) a(arrivo + i * .04, () => { for (const px of tv ? [.07, .22, .78, .93] : [.06, .94]) fontana(W * px, hy, H * .3); });
  }
  a(arrivo + .45, () => f.classList.add('on')); a(arrivo + 1.3, () => { corpo.remove('botto'); umore = 'normale'; });
}
const filmVecchio = film; film = function () {
  if (S && S.f === 'apertura' && VIVE[S.fl] && !CALMO) { const v = $('#film video'); if (v) { v.onerror = null; v.pause(); $('#film').remove(); } return entraDalVivo(); }
  chiudiVivo(); filmVecchio(); vesti();
};

/* ---------- i filmati stanno sul palco: luci attorno, nome in lampadine, festa davanti ---------- */
let tFilm = [], vestito = '';
// le lampadine corrono lungo la cornice, curve comprese, a distanza sempre uguale
function cornice(m) { const n = Math.round((m.clientWidth + m.clientHeight) * 2 / (innerHeight * .034) / 2), r = c => `<rect class="${c}" pathLength="${n * 2}"/>`; m.insertAdjacentHTML('beforeend', `<svg aria-hidden="true">${r('alone a')}${r('alone b')}${r('a')}${r('b')}</svg>`); }
function vesti() {
  const e = $('#film'), id = e && e.style.display !== 'none' ? e.dataset.n : ''; if (id === vestito) return; vestito = id; tFilm.forEach(clearTimeout); tFilm = []; document.body.classList.toggle('infilm', !!id); if (!id) return;
  const n = S.fl, vince = n.startsWith('t-') || n === 'vince', perde = n.startsWith('s-') || n === 'perde', podio = n.endsWith('trionfo'), b = e.querySelector(':scope > b'), poi = (s, f) => tFilm.push(setTimeout(() => { if (vestito === id && !S?.pausa) f(); }, s * 1000));
  tFilm.push(setTimeout(() => { if (vestito === id) umore = vince || podio ? 'giusto' : 'suspense'; }, 0));
  if (b) { b.outerHTML = insegna(S.fn, vince ? 'nome piena' : 'nome'); const i = e.querySelector('.insegna'); stringi(i.firstChild, W * .7); if (S.resta < 3000) return i.classList.add('on'); poi(vince ? 2.3 : 1.2, () => i.classList.add('on')); if (perde) poi(2.6, () => i.classList.add('guasta')); }
  const v = e.querySelector('video'); if (!CALMO) { e.insertAdjacentHTML('beforeend', '<div class="maxi"></div>'); const m = e.querySelector('.maxi'); m.append(v); cornice(m); if (v.paused && !S.pausa) v.play().catch(() => {}); e.classList.add(vince || podio ? 'gioia' : 'attesa'); if (S.resta > 3000) { e.classList.add('entra'); lampo = .8; effetto('scena', .55); } }
  if (CALMO || !(vince || podio) || S.resta < 3000) return; const da = podio ? 2.6 : 2.3;
  poi(da, () => { effetto('festa', podio ? .5 : .6); coriandoli(80); }); [[.05, .12, .3], [.4, .88, .26], [.95, .2, .16], [1.5, .8, .4]].forEach(([s, px, py]) => poi(da + s, () => fuochi(W * px, H * py, tv ? .9 : .6)));
}

/* ---------- tempo a lampadine ---------- */
const tempoVecchio = tempo; tempo = function () {
  tempoVecchio(); const b = $('.tempo'); if (!b) return; const m = /scaleX\(([\d.e-]+)\)/.exec(b.firstElementChild.style.transform), v = Math.ceil((m ? +m[1] : 1) * 20 - .02) / 20;
  if (b.dataset.q !== String(v)) { b.dataset.q = v; b.style.setProperty('--q', v); }
};

/* ---------- la luce gira sulle risposte e si ferma su quella giusta ---------- */
let corsa = null, fatta = '', ultimo = '', tRullo = 0;
const caselle = () => [...document.querySelectorAll('#scena .ris > *')];
function accendi(l, j) { l.forEach((e, i) => e.classList.toggle('lume', i === j)); }
const tic = i => { if (G) SUONI.tic(i % 2 === 0, 0, .1); };
function conSuspense(k) {
  const l = caselle(), da = ultimo; if (CALMO || document.hidden || l.length < 2 || !S.q || S.q.ord || S.q.voto || S.q.dx || !(S.ok >= 0 && l[S.ok]) || da !== S.n + 'dom' && da !== S.n + 'rullo' || S.resta < 3000 || S.pausa) return false;
  const vive = l.map((e, i) => i).filter(i => i === S.ok || !l[i].classList.contains('no')), n = vive.length; if (n < 2) return false;
  const passi = da.endsWith('rullo') ? 5 : n < 3 ? 6 : 10, posto = vive.indexOf(S.ok), tempi = []; let t = 0;
  for (let i = 0; i < passi; i++) { tempi.push(t); t += (da.endsWith('rullo') ? 130 : 62) + i * i * (n < 3 ? 6 : 2.6); } t += 260;
  clearInterval(tRullo); corsa = { k, t: [] }; umore = 'suspense'; $('.studio')?.classList.add('suspense');
  if (G && G.fine) G.fine += t; // chi legge la soluzione non perde tempo
  tempi.forEach((x, i) => corsa.t.push(setTimeout(() => { accendi(l, vive[((posto - (passi - 1 - i)) % n + n * 9) % n]); tic(i); }, x)));
  corsa.t.push(setTimeout(() => { corsa = null; fatta = k; mostra(); }, t)); return true;
}
function rulla() { const l = caselle(); if (CALMO || l.length < 2) return; let j = 0; umore = 'suspense'; $('.studio')?.classList.add('suspense'); clearInterval(tRullo); tRullo = setInterval(() => { if (!S || S.f !== 'rullo') return clearInterval(tRullo); accendi(caselle(), j++ % l.length); }, 170); }

const centro = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
function dopo() { // una volta sola per ogni momento nuovo della partita
  const f = S ? S.f : '', io = S && S.es && S.es[S.solo ? S.turno : me?.id]; umore = 'normale';
  if (f === 'rullo') rulla(); else { clearInterval(tRullo); $('.studio')?.classList.remove('suspense'); }
  if (f === 'esito') {
    const buoni = Object.entries(S.es).filter(([id, e]) => id !== S.chi && e[1] > 0), bene = io ? io[1] > 0 : buoni.length > 0; umore = bene ? 'giusto' : 'falso'; setTimeout(() => { if (S && S.f === 'esito') umore = 'normale'; }, 2600);
    const c = $('#scena .ris .si') || $('#scena .dq'); if (c && bene) { const p = centro(c); scoppio(io ? 46 : 60, p[0], p[1], .8);
      if (!me) buoni.slice(0, 8).forEach(([id]) => { const i = S.p.findIndex(x => x[0] === id), g = $('#strip')?.children[i]; if (g) gettoni(p, centro(g)); }); }
  }
  if (f === 'colpo') { umore = 'falso'; lampo = .6; setTimeout(() => { if (S && S.f === 'colpo') umore = 'normale'; }, 1500); }
  if (['trionfo', 'fine', 'sipario'].includes(f)) umore = 'giusto'; if (f === 'fine') coriandoli(90);
}
const mostraVecchia = mostra; mostra = function () {
  const k = S ? S.n + S.f : ''; caricaEffetti();
  if (corsa) { if (corsa.k === k && !S.pausa) return; corsa.t.forEach(clearTimeout); corsa = null; }
  const nuovo = k !== ultimo; if (nuovo && S && S.f === 'esito' && fatta !== k && $('.studio') && conSuspense(k)) return;
  if (nuovo && voloDi && voloDi !== k) fineVolo();
  if (nuovo && S && S.f === 'titolo' && !CALMO && !document.hidden && !S.pausa && ultimo && !appenaEntrato && S.resta > 3000) { if (G && G.fine) { G.fine += 1900; } vola(); }
  if (nuovo && !(S && S.f === 'apertura')) chiudiVivo();
  mostraVecchia(); if (S) aggiusta(); if (nuovo) { ultimo = k; dopo(); }
  document.body.dataset.f = S ? S.f : 'casa'; if (!vivoN) { const p = S && !['lobby'].includes(S.f) && dovePres(); faro = p ? [p[0], p[1], p[2] * .62] : null; }
};
dipingi(); requestAnimationFrame(giro); if (fermo) luci(1); ultimo = S ? S.n + S.f : ''; mostra();
})();
