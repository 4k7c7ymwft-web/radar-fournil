/* Radar Fournil : fonctionnement hors ligne. Les fichiers de l'appli sont gardés dans le téléphone. */
const VERSION='rf-v2.0.0';
const CORE=['./','index.html','manifest.webmanifest','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png',
  'fonts/pjs-400.woff2','fonts/pjs-500.woff2','fonts/pjs-600.woff2','fonts/pjs-700.woff2','fonts/pjs-800.woff2','vendor/xlsx.full.min.js'];
const OPTIONAL=['data/carte.json','data/prospects.json'];
self.addEventListener('install',ev=>{
  ev.waitUntil((async()=>{
    const c=await caches.open(VERSION);
    await c.addAll(CORE);
    await Promise.all(OPTIONAL.map(u=>c.add(u).catch(()=>{})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',ev=>{
  ev.waitUntil((async()=>{
    for(const k of await caches.keys())if(k!==VERSION)await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',ev=>{
  const req=ev.request,url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==location.origin)return;
  ev.respondWith((async()=>{
    const c=await caches.open(VERSION);
    const hit=await c.match(req,{ignoreSearch:true})||(req.mode==='navigate'?await c.match('index.html'):null);
    const net=fetch(req).then(r=>{if(r&&r.ok&&r.type==='basic')c.put(req,r.clone());return r;}).catch(()=>null);
    if(hit){ev.waitUntil(net);return hit;}
    return (await net)||new Response('Hors ligne',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});
  })());
});
self.addEventListener('notificationclick',ev=>{
  ev.notification.close();
  ev.waitUntil(self.clients.matchAll({type:'window'}).then(l=>l.length?l[0].focus():self.clients.openWindow('./#agenda')));
});
