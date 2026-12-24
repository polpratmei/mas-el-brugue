/* Mas el Brugué sense internet. VERSIO la canvia xifra.ps1 cada vegada: així els mòbils agafen la versió nova sencera. */
const VERSIO='20261224-103355';
const CAU='brugue-'+VERSIO,LLETRES='brugue-lletres';
const LOCAL=['./','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png','icons/icon-512.png','contingut/meta.json','contingut/nucli.enc','contingut/fotos-1.enc','contingut/fotos-2.enc','contingut/fotos-3.enc','contingut/veu-ca.enc','contingut/veu-es.enc','contingut/veu-en.enc'];
const CSS='https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500&family=Figtree:wght@400;600;700&display=swap';
async function lletres(){
  try{const c=await caches.open(LLETRES),r=await fetch(CSS);if(!r.ok)return;const t=await r.clone().text();await c.put(CSS,r);
    await Promise.all([...t.matchAll(/\/\* latin(?:-ext)? \*\/[^}]*?url\(([^)]+)\)/g)].map(async m=>{if(!await c.match(m[1])){const f=await fetch(m[1]);if(f.ok)await c.put(m[1],f)}}))}catch{}
}
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CAU);await c.addAll(LOCAL.map(u=>new Request(u,{cache:'reload'})));await lletres();await self.skipWaiting()})()));
/* esborra només les versions velles d'aquesta app: al mateix domini n'hi ha d'altres */
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('brugue-')&&k!==CAU&&k!==LLETRES)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(u.origin===location.origin)e.respondWith((async()=>{const c=await caches.open(CAU);return await c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true})||fetch(q)})());
  else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith((async()=>{const c=await caches.open(LLETRES);return await c.match(q.url)||fetch(q)})());
});
