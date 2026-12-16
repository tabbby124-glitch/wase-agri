const CACHE='wase-agri-v12';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg','./fuel/index.html','./warehouse/index.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;
if(r.mode==='navigate'){const key=u.pathname.endsWith('/warehouse/')||u.pathname.endsWith('/warehouse/index.html')?'./warehouse/index.html':u.pathname.endsWith('/fuel/')||u.pathname.endsWith('/fuel/index.html')?'./fuel/index.html':'./index.html';e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(key,cp))}return res}).catch(()=>caches.match(key).then(x=>x||caches.match('./index.html'))));return}
e.respondWith(caches.match(r).then(x=>x||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})))});
