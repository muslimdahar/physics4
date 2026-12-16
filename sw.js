/* بحر الفيزياء — offline cache */
const V='bahr-v9';
const CORE=['./','index.html','book.css','book.js','labs.js','cover-art.jpg','manifest.webmanifest','icon-192.png','icon-512.png','fonts/qomariah.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    /* online: always take the newest copy (and save it); offline: use the saved copy */
    e.respondWith(caches.open(V).then(c=>fetch(r,{cache:'no-cache'}).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res})
      .catch(()=>c.match(r,{ignoreSearch:true}).then(h=>h||c.match('index.html')))));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(V).then(async c=>{
      const hit=await c.match(r);if(hit)return hit;
      const res=await fetch(r);if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}));
  }
});
