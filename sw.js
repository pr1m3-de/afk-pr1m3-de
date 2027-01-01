// Haelt AFK offline bereit. Online kommt die Seite immer frisch aus dem Netz.
const LAGER='afk-67f2a4a53a',DATEIEN=['./','manifest.webmanifest','favicon.svg','symbol-192.png','symbol-512.png','symbol-rand-512.png','schrift/sora-latin-200-normal.woff2','schrift/sora-latin-400-normal.woff2','schrift/sora-latin-600-normal.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(LAGER).then(c=>c.addAll(DATEIEN)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('afk-')&&n!==LAGER).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){
    const netz=fetch(r).then(a=>{if(a.ok&&!a.redirected){const k=a.clone();e.waitUntil(caches.open(LAGER).then(c=>c.put('./',k)))}return a});
    const warten=new Promise(g=>setTimeout(g,3500)).then(()=>caches.match('./'));
    e.respondWith(Promise.race([netz,warten.then(a=>a||netz)]).catch(()=>caches.match('./')));
  }else e.respondWith(caches.match(r).then(a=>a||fetch(r).then(b=>{ // gerenderte Kulissen nach dem ersten Ansehen behalten
    if(b.ok&&r.url.includes('/bilder/')){const k=b.clone();e.waitUntil(caches.open(LAGER).then(c=>c.put(r,k)))}return b})));
});
