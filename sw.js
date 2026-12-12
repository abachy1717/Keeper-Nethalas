const V="kn-keeper-v5",ASSETS=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(ASSETS.map(a=>fetch(a,{cache:"reload"}).then(r=>c.put(a,r))))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
if(r.mode==="navigate"){e.respondWith(fetch(r.url,{cache:"no-cache"}).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(r,c));return n}).catch(()=>caches.match(r).then(h=>h||caches.match("index.html"))));return}
e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(n=>{if(n&&(n.ok||n.type==="opaque"))caches.open(V).then(c=>c.put(r,n.clone()));return n}).catch(()=>hit);return hit||net}))});
