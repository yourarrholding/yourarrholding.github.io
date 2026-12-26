const cache='ride7x-v1'
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./game.bin'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(u.search||u.origin!==location.origin||!['/ride-7x/','/ride-7x/game.bin'].includes(u.pathname))return
 e.respondWith(fetch(e.request).then(async r=>{if(r.ok){let c=await caches.open(cache);await c.put(e.request,r.clone())}return r}).catch(()=>caches.open(cache).then(c=>c.match(e.request))))})