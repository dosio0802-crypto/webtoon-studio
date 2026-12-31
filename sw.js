// 한 번 받은 파일은 기기에 두고 인터넷이 없어도 연다. 잠긴 파일 그대로 둔다
const N='wt-1.2.7-mybk0kcn';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(['./','manifest.json','icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==N&&x.startsWith('wt-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;if(e.request.mode==='navigate')return e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(N).then(x=>x.put('./',c));return r}).catch(()=>caches.match('./')));
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(N).then(x=>x.put(e.request,c)).catch(()=>{})}return r})))});
