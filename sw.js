/* Gibiteca Kapow: guarda o app no aparelho e o abre sem internet */
const V="gibiteca-3e0ea7099c",FILES=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-mask.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("gibiteca-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=="GET"||u.origin!==location.origin||!r.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(V).then(c=>c.match(r.mode==="navigate"?"./":r,{ignoreSearch:true})).then(x=>x||(navigator.onLine===false?Response.error():fetch(r))));
});
