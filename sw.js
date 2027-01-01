// Guarda el juego en el aparato para abrirlo sin internet.
const C='plato-c93b8033';
const F=['./','index.html','manifest.webmanifest','icono-180.png','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plato-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const copia=r=>caches.open(C).then(c=>c.match(r,{ignoreSearch:true}));
async function pagina(){
  const red=fetch('./',{cache:'no-cache'}).then(async r=>{if(!r.ok)throw 0;const c=await caches.open(C);await c.put('./',r.clone());return r});
  red.catch(()=>{});
  try{return await Promise.race([red,new Promise((_,no)=>setTimeout(no,3000))])}catch(e){return await copia('./')||red}
}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(e.request.mode==='navigate'?pagina():copia(e.request).then(r=>r||fetch(e.request)))});
