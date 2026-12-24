const CACHE='life-os-v15';
const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg','./apple-touch-icon.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith((async()=>{try{let r=await fetch(e.request);if(r&&r.ok){let c=await caches.open(CACHE);c.put(e.request,r.clone())}return r}catch(err){let c=await caches.match(e.request);if(c)return c;if(e.request.mode==='navigate')return caches.match('./index.html');throw err}})())});
