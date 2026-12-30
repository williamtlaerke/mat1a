// Kubi Folkeskole uden net: åbn straks fra den gemte kopi, og hent en nyere version i baggrunden, når der er net.
// build_pwa.py sætter versionen ind. Cachenavnet må ikke begynde med "mat1a-", for Mat1a rydder dem op på samme adresse.
const CACHE='kubifs-33f56aa9b4';
const FILES=['./','reg.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>{const g=ks.filter(k=>k.startsWith('kubifs-')&&k!==CACHE);
  return Promise.all(g.map(k=>caches.delete(k))).then(()=>self.clients.claim()).then(()=>g.length?self.clients.matchAll({type:'window'}):[])}).then(cs=>cs.forEach(c=>c.postMessage({type:'mat1a-update'}))))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const f=r.mode==='navigate'?'./':new URL(r.url).pathname.split('/').pop()||'./',key=f==='index.html'?'./':f;
  // filerne skiftes kun samlet, når en ny sw.js er installeret, så en halv opdatering aldrig bliver gemt
  e.respondWith(caches.open(CACHE).then(async c=>(await c.match(key,{ignoreSearch:true}))||fetch(r).catch(()=>new Response('Ingen forbindelse',{status:503}))))});
