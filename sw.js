// Brazuka City 0.41.0: gerado por tools/site.mjs
const CACHE='brazuka-0.41.0';
const ARQUIVOS=['./','img/logo.webp','img/computador.webp','img/tablet.webp','img/celular.webp','jogo/','jogo/three.min.js','jogo/manifest.webmanifest','jogo/icone-180.png','jogo/icone-192.png','jogo/icone-512.png','jogo/icone-maskable-512.png'];
const BASE=new URL('./',self.location).pathname;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQUIVOS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  // o painel do dono (/painel) tem página própria e nunca passa por este cache
  if(u.pathname.startsWith(BASE+'painel'))return;
  // a página tenta a internet primeiro (pega a versão nova) e cai no que está guardado sem internet;
  // cada página fica guardada no seu endereço (a apresentação em ./ e o jogo em jogo/)
  if(r.mode==='navigate'){const jogo=u.pathname.startsWith(BASE+'jogo'),chave=new URL(jogo?'jogo/':'./',self.location).href;
    e.respondWith(fetch(r).then(res=>{if(res.ok&&!u.search&&(u.pathname===BASE||u.pathname===BASE+'index.html'||u.pathname===BASE+'jogo/'||u.pathname===BASE+'jogo/index.html')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(chave,cp))}return res}).catch(()=>caches.match(chave)));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
