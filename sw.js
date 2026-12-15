/* Nghĩa SMC Invest - service worker: luôn lấy bản mới khi có mạng, mất mạng thì dùng bản đã lưu */
const C='nsmc-v2',SHELL=['/','/index.html','/chart.html','/manifest.webmanifest','/app/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.origin===location.origin||u.hostname==='unpkg.com'){e.respondWith(fetch(u.origin===location.origin?new Request(r,{cache:'no-cache'}):r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:u.origin===location.origin})))}});
