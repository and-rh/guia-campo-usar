// Guarda la guía en el teléfono. Abre siempre la copia guardada y baja la nueva cuando hay señal.
const C='guia-usar-8d9ed3aba3',A=['./','manifest.webmanifest','icono-192.png','icono-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('guia-usar-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C);return(await c.match(e.request.mode==='navigate'?'./':e.request))||fetch(e.request)})())});
