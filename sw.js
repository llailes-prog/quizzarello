// Prima la rete, sempre: così una versione nuova arriva subito. La copia locale serve solo se la rete manca.
const COPIA = 'casa-quiz';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith(rispondi(e.request, u, e));
});
async function rispondi(r, u, e) {
  try {
    const x = await fetch(r.mode === 'navigate' ? new Request(u.origin + u.pathname, { cache: 'no-cache' }) : r);
    if (x.ok) e.waitUntil(conserva(u, x.clone()));
    return x;
  } catch (errore) {
    const c = await caches.open(COPIA), x = await c.match(u.pathname + u.search) || await c.match(u.pathname, { ignoreSearch: true });
    if (x) return x;
    throw errore;
  }
}
async function conserva(u, x) { // di ogni file resta una copia sola, l'ultima
  const c = await caches.open(COPIA), k = u.pathname + u.search;
  await c.put(k, x);
  for (const v of await c.keys()) { const w = new URL(v.url); if (w.pathname === u.pathname && w.search !== u.search) await c.delete(v); }
}
