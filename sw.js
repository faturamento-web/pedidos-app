const V='pedidos-v7',F=['./','index.html','config.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Com internet: sempre busca a versão mais nova. Sem internet (ou lenta, mais de 4 s): usa a guardada.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(new Promise(res=>{const t=setTimeout(()=>caches.match(r,{ignoreSearch:true}).then(m=>m&&res(m)),4000);
fetch(r,{cache:'no-cache'}).then(n=>{clearTimeout(t);const c=n.clone();caches.open(V).then(ch=>ch.put(r,c));res(n)}).catch(()=>{clearTimeout(t);caches.match(r,{ignoreSearch:true}).then(m=>res(m||caches.match('index.html')))})}))});
