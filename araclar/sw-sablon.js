// Bu dosyayı araclar/surum.js üretir. İçerik değişince sürüm numarası kendiliğinden değişir, telefonlar güncellenir.
const SURUM='patron-rehber-__SURUM__';
const DOSYA=__DOSYA__;
self.addEventListener('install',e=>e.waitUntil(caches.open(SURUM).then(c=>c.addAll(DOSYA.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const eski=(await caches.keys()).filter(k=>k!==SURUM&&k.startsWith('patron-rehber'));
 await Promise.all(eski.map(k=>caches.delete(k)));
 await self.clients.claim();
 // v4 ve öncesi sayfayı zaten ağdan alıyordu, ona haber gerekmez; sonraki sürümlerde açık sayfa yenilenir
 if(eski.some(k=>!/-v\d$/.test(k)))for(const c of await self.clients.matchAll({type:'window'}))c.postMessage({tur:'yeni-surum'});
})()));
// Önce telefondaki kopya: zayıf internette de hemen açılır. Yeni sürüm arkada iner.
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||u.pathname.endsWith('.pdf'))return; // PDF doğrudan açılır
 e.respondWith(caches.open(SURUM).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
