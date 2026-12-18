/* Rapido offline cache: pages are fetched fresh when online (so updates show),
   everything else (3D library, fonts, images) is served from the cache after the first visit. */
const V='rapido-v1';
const CORE=['./','index.html','about.html','logo-dark.webp','logo-light.webp','img/earth-day-s.webp',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,{mode:u.startsWith('http')?'cors':'same-origin'})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.hostname.includes('emailjs')||u.hostname.includes('formsubmit'))return;
  const page=r.mode==='navigate'||(u.origin===location.origin&&u.pathname.endsWith('.html'));
  if(page){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r,c));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  const asset=u.origin===location.origin||/cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|fonts\.(googleapis|gstatic)\.com/.test(u.hostname);
  if(!asset)return;
  const immutable=u.origin!==location.origin; /* versioned library files and fonts never change */
  if(immutable){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})));return}
  e.respondWith(caches.match(r).then(m=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>m);
    if(m&&u.origin===location.origin&&!/\.(webp|jpg|png)$/.test(u.pathname))return m; /* same-origin scripts: serve cache, refresh in background */
    return m||net}))});
