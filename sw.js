const CACHE="calculae-v2";
const FILES=["./","./index.html","./manifest.webmanifest","./privacy.html","./termos.html"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET") return;
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    const copy=response.clone();
    if(response.ok && new URL(event.request.url).origin===self.location.origin){caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
    return response;
  })));
});
