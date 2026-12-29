// Only cache the ear app. Use one offline copy across query strings.
const cacheName='ear-v2', root=self.registration.scope;
const manifest=new URL('manifest.webmanifest',root).href;
async function fresh(key){
 const url=new URL(key);
 url.searchParams.set('build','ear-v2');
 const response=await fetch(url,{cache:'no-store'});
 if(!response.ok)throw Error('offline');
 const cache=await caches.open(cacheName);
 await cache.put(key,response.clone());
 return response;
}
self.addEventListener('install',event=>event.waitUntil((async()=>{
 await Promise.all([fresh(root),fresh(manifest)]);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim();
 await caches.delete('ear-v1');
})()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 url.search=url.hash='';
 const key=url.href===root+'index.html'?root:url.href;
 if(event.request.method!=='GET'||(key!==root&&key!==manifest))return;
 event.respondWith(fresh(key).catch(async()=>{
  const cache=await caches.open(cacheName);
  return await cache.match(key)||Response.error();
 }));
});
