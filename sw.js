const CACHE="calculae-v3-guides";
const FILES=["./", "./index.html", "./manifest.webmanifest", "./privacy.html", "./termos.html", "./sobre.html", "./guias.css", "./sitemap.xml", "./guia-desconto.html", "./guia-porcentagem.html", "./guia-parcelamento.html", "./guia-dividir-conta.html", "./guia-gasolina-etanol.html", "./guia-meta-economia.html", "./guia-salario-por-dia.html", "./guia-conversor-medidas.html"];

self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET") return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin) return;
  event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
    return response;
  }).catch(()=>caches.match("./index.html"))));
});
