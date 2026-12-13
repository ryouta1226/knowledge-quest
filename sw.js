const prefix='KQ-'+self.registration.scope,name=prefix+'-1797076909020'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["./","./192.png","./512.png","./index.html","./manifest.webmanifest","./assets/index-C0B5HmcN.js","./assets/index-Ce3TLVhT.css","./assets/sky-C3V8lUgS.webp"])))
self.onactivate=e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==name)await caches.delete(k);await clients.claim()})())
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(name).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))}
