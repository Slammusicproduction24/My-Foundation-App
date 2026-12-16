const C='foundation-original-v1',F=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('foundation')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true}),net=fetch(r).then(n=>{if(n.ok)c.put(r,n.clone());return n});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
