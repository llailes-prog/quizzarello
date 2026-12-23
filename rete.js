// Collegamento fra i dispositivi. Ogni dispositivo pubblica solo il proprio stato,
// completo ogni volta: se un messaggio si perde, il successivo rimedia.
// - dentro Claude usa la "stanza" della pagina;
// - su un sito qualsiasi usa due server MQTT pubblici insieme, così se uno è giù resta l'altro.
const inClaude = () => !!(window.claude && window.claude.use);

async function apriRete(codice, mioId, suCambio, suLinea) {
  return inClaude() ? reteClaude(codice, suCambio, suLinea) : reteMqtt(codice, mioId, suCambio, suLinea);
}

async function reteClaude(codice, suCambio, suLinea) {
  const limite = new Promise(r => setTimeout(() => r(null), 12000));
  const room = await Promise.race([claude.use('room'), limite]);
  if (!room) throw new Error('stanza');
  const st = await room.join('quiz-' + codice.toLowerCase());
  const via = [
    st.onPeers(c => suCambio(c.peers.filter(p => !p.sameTab && p.presence.d).map(p => p.presence.d)), () => suLinea(false)),
    st.onConnection(suLinea, () => suLinea(false))
  ];
  return {
    manda: d => st.presence({ d }).catch(() => suLinea(false)),
    chiudi() { via.forEach(f => f()); st.leave().catch(() => {}); }
  };
}

function carica(src) {
  return new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok; s.onerror = () => no(new Error(src));
    document.head.append(s);
  });
}

const SERVER = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];

async function reteMqtt(codice, mioId, suCambio, suLinea) {
  if (!window.mqtt) await carica('mqtt.min.js');
  let prova = null;
  try { prova = JSON.parse(localStorage.getItem('cq_server')); } catch {}
  const base = 'casaquiz-v1/' + codice + '/', altri = new Map();
  let mio = null, ultimo = 0, rapido;
  const attivi = () => clienti.some(c => c.connected);
  const elenco = () => suCambio([...altri.values()].filter(a => a.d).map(a => a.d));
  const invia = () => {
    if (!mio) return;
    ultimo = Math.max(ultimo + 1, Date.now());
    const m = JSON.stringify({ s: ultimo, d: mio });
    clienti.forEach(c => c.connected && c.publish(base + mioId, m));
  };
  const clienti = (prova || SERVER).map(u => {
    const c = mqtt.connect(u, { reconnectPeriod: 2500, connectTimeout: 9000, keepalive: 30, queueQoSZero: false });
    c.on('connect', () => { c.subscribe(base + '+', () => invia()); suLinea(true); });
    c.on('close', () => { if (!attivi()) suLinea(false); });
    c.on('error', () => {});
    c.on('message', (t, buf) => {
      const id = t.slice(base.length);
      if (id === mioId || buf.length > 9000) return;
      let m; try { m = JSON.parse(buf.toString()); } catch { return; }
      if (!m || typeof m.s !== 'number') return;
      const v = altri.get(id);
      if (v && m.s <= v.s) return;
      if (!v && altri.size > 40) return;
      altri.set(id, { s: m.s, d: m.d, t: Date.now() });
      if (!v || JSON.stringify(v.d) !== JSON.stringify(m.d)) elenco();
    });
    return c;
  });
  const battito = setInterval(() => {
    invia();
    let via = false;
    for (const [k, a] of altri) if (Date.now() - a.t > 14000) { altri.delete(k); via = true; }
    if (via) elenco();
  }, 3000);
  await new Promise((ok, no) => {
    const fine = Date.now() + 15000;
    const g = setInterval(() => {
      if (attivi()) { clearInterval(g); ok(); }
      else if (Date.now() > fine) { clearInterval(g); clearInterval(battito); clienti.forEach(c => c.end(true)); no(new Error('rete')); }
    }, 100);
  });
  return {
    manda(d) { mio = d; invia(); clearTimeout(rapido); rapido = setTimeout(invia, 500); },
    chiudi() { clearInterval(battito); clearTimeout(rapido); mio = null; clienti.forEach(c => { c.publish(base + mioId, JSON.stringify({ s: Date.now() + 1, d: null })); c.end(); }); }
  };
}
