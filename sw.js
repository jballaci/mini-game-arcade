const C="arcade-v4";
const FILES=["./","index.html","zenaya.html","blaster.html","slime.html","pizza.html","tycoon.html","manifest.json","icon-192.png","icon-512.png","apple-touch-icon.png"];
// Install: grab fresh copies (skip the browser's own cache) so updates show straight away
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>fetch(f,{cache:"reload"}).then(r=>{if(r.ok)return c.put(f,r)}).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Network first: always the newest games when online, saved copy only when offline
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request,{cache:"no-store"}).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(e.request,copy)).catch(()=>{})}return res}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
