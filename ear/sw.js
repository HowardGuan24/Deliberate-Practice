// 离线可用：有网时取最新页面，没网时用上次的缓存。只管 ear/ 目录，不碰 GitHub 接口。
const C='ear-v1',F=['./','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),hit=await c.match(e.request,{ignoreSearch:true});
const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(!hit)return net;net.catch(()=>{});
return Promise.race([net.catch(()=>hit),new Promise(r=>setTimeout(()=>r(hit),2500))])})())});
