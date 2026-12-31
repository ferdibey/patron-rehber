{
const $=s=>document.querySelector(s);
const ekran=$('#ekran'),soru=$('#soru'),sil=$('#sil');
const ara=aramaKur(belgeleriHazirla({URUN,KAT,TUTUS,KITAP,ANLAR,LISTE,KURAL,FIYAT,urunFiyat}));
const urunBul=Object.fromEntries(URUN.map(x=>[x.id,x]));
const bul=(l,id)=>l.find(x=>x.id===id);
// Markalar ürün listesindeki sırayla; yeni marka eklenince kendiliğinden çıkar
const MARKA=[...new Set(URUN.map(x=>x.marka))].map(ad=>({ad,id:markaId(ad),urun:URUN.filter(x=>x.marka===ad)}));
const siraliKat=l=>Object.keys(KAT).filter(k=>l.some(x=>x.kat===k));
const depo={al(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},koy(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
try{localStorage.removeItem('patron-rehber')}catch(e){} // eski sürüm son aramayı burada tutuyordu

/* parçalar */
const nokta=t=>`<span><span class="nokta" aria-hidden="true">${[1,2,3,4,5].map(n=>`<i class="${n<=t?'dolu':''}"></i>`).join('')}</span>${TUTUS[t]} tutuş</span>`;
const satir=(yol,ad,alt,on='',fiyat='')=>`<a class="satir" href="#${yol}">${on}<span><b>${ad}</b>${alt?`<small>${alt}</small>`:''}${fiyat?`<span class="fiyat">${fiyat}</span>`:''}</span></a>`;
const urunSatir=(x,t,markasiz)=>satir('urun-'+x.id,isaretle(x.ad,t),(x.ilk?'<span class="ilk">Salonun ilk tercihi</span> · ':'')+(markasiz?'':isaretle(x.marka,t)+' · ')+isaretle(x.tutus?`${TUTUS[x.tutus]} tutuş, ${(x.gorunum||'').toLocaleLowerCase('tr')}`:x.ne,t),`<img src="img/${x.id}.jpg" alt="" width="58" height="58" loading="lazy">`,urunFiyat(x));
const sirali=l=>`<ol class="adim">${l.map((x,i)=>`<li><span class="n">${i+1}</span><span>${kacis(x)}</span></li>`).join('')}</ol>`;
const BLOK={
 h:b=>`<h2>${kacis(b.h)}</h2>`,
 sira:b=>sirali(b.sira),
 renk:b=>`<ul class="renk">${b.renk.map(([a,r,i,k])=>`<li><i style="background:${r}"></i><span><b>${kacis(a)}</b>: ${kacis(k)}<small>${kacis(i)}</small></span></li>`).join('')}</ul>`
};
const bloklar=l=>`<div class="metin">${l.map(b=>BLOK[Object.keys(b)[0]](b)).join('')}</div>`;

/* ekranlar */
const E={
 ana:()=>`<h2>Müşteri ne istiyor?</h2><div class="dugmeler">${IHTIYAC.map(x=>`<a href="#ihtiyac-${x.id}">${kacis(x.ad)}</a>`).join('')}</div>
  <h2>Hizmet kitapçığı</h2><a class="kapak" href="#kitap"><img src="kitap/kapak.jpg" alt="" width="84" height="119"><span><b>Hizmet anlayışımız</b><small>${KITAP.length} sayfa</small></span></a>`,
 urunler:()=>`<h1>Ürünler</h1><div class="satirlar" style="margin-top:14px">${MARKA.map(m=>satir('marka-'+m.id,kacis(m.ad),`${m.urun.length} ürün · ${siraliKat(m.urun).map(k=>KAT[k]).join(', ')}`,`<img src="img/${(m.urun.find(x=>x.ilk)||m.urun[0]).id}.jpg" alt="" width="58" height="58">`)).join('')}</div>
  <h2>Nasıl uygulanır?</h2><div class="satirlar">${KURAL.map(k=>satir('kural-'+k.id,kacis(k.ad),kacis(k.oz))).join('')}</div>
  <div class="dip"><b>Rehbere eklenecekler</b><ul>${EKLENECEK.map(x=>`<li>${kacis(x)}</li>`).join('')}</ul><p style="margin-top:12px">Ürün fiyatlarına KDV dahildir. Rehber: Aralık 2026.</p></div>`,
 marka(id){const m=bul(MARKA,id);if(!m)return;const k=siraliKat(m.urun);
  return`${geri()}<h1>${kacis(m.ad)}</h1>${k.map(t=>{const l=m.urun.filter(x=>x.kat===t).sort((a,b)=>(b.ilk||0)-(a.ilk||0));return(k.length>1?`<h2>${KAT[t]}</h2>`:'')+`<div class="satirlar"${k.length>1?'':' style="margin-top:14px"'}>${l.map(x=>urunSatir(x,null,true)).join('')}</div>`}).join('')}`},
 ihtiyac(id){const x=bul(IHTIYAC,id);if(!x)return;return`${geri()}<h1>${kacis(x.ad)}</h1>${x.not?`<p class="alt">${kacis(x.not)}</p>`:''}<div class="satirlar" style="margin-top:14px">${x.urun.map(i=>urunSatir(urunBul[i])).join('')}</div>`},
 urun(id){const x=urunBul[id];if(!x)return;return`${geri()}<div class="kunye"><button type="button" data-buyut aria-label="Fotoğrafı büyüt"><img src="img/${x.id}.jpg" alt="${kacis(x.marka+' '+x.ad)}" width="128" height="128"></button><div><p class="marka">${kacis(x.marka)}</p><h1>${kacis(x.ad)}</h1><p>${kacis(KAT[x.kat]+' · '+x.boyut)}</p>${x.ilk?'<p class="ilk">Salonun ilk tercihi</p>':''}${urunFiyat(x)?`<p class="fiyat">${urunFiyat(x)}</p>`:''}</div></div>
  ${urunKalem(x).length?`<dl class="kalem">${urunKalem(x).map(([a,f])=>`<div><dt>${kacis(a)}</dt><dd>${f}</dd></div>`).join('')}</dl>`:''}
  ${x.tutus||x.gorunum?`<div class="olcu">${x.tutus?nokta(x.tutus):''}${x.gorunum?`<span>Görünüm: <b>${kacis(x.gorunum)}</b></span>`:''}</div>`:''}
  <p class="ne">${kacis(x.ne)}</p>
  <div class="metin"><h2>Kime?</h2><p>${kacis(x.kime)}</p>${x.tip?`<p><b>${TIP[x.kat]}:</b> ${kacis(x.tip)}</p>`:''}<h2>Nasıl kullanılır?</h2>${sirali(x.adim)}${x.dikkat?`<div class="dikkat"><b>Dikkat:</b> ${kacis(x.dikkat)}</div>`:''}</div>`},
 kural(id){const x=bul(KURAL,id);if(!x)return;return`${geri()}<h1>${kacis(x.ad)}</h1>${bloklar(x.bl)}`},
 // Kitapçık: sayfalar yan yana, parmakla çevrilir. #kitap kalınan sayfayı, #kitap-8 sekizinci sayfayı açar
 kitap(id){
  if(id){const n=+id;if(!KITAP[n-1])return;sayfa=n}
  return`<div class="kitap">${id?geri():''}<div class="sayfalar" tabindex="0" aria-label="Hizmet anlayışımız kitapçığı">${KITAP.map((x,i)=>`<div class="sayfa"><img data-src="kitap/${String(i+1).padStart(2,'0')}.${x.r||'png'}" alt="${i+1}. sayfa: ${kacis(x.ad)}" width="1240" height="1760" decoding="async"></div>`).join('')}</div>
  <div class="cevir"><button type="button" data-cevir="-1" aria-label="Önceki sayfa"></button><label><span aria-hidden="true"></span><select id="sayfa" aria-label="Sayfa seç">${KITAP.map((x,i)=>`<option value="${i+1}">${i+1}. ${kacis(x.ad)}</option>`).join('')}</select></label><button type="button" data-cevir="1" aria-label="Sonraki sayfa"></button>${cerceve?'':'<a href="kitap/Patron-Hizmet-Anlayisimiz.pdf" target="_blank" rel="noopener">PDF</a>'}</div></div>`},
 // Fiyat listesi: kitapçık sayfası gibi tek sayfa, PDF'i aynı veriden çıkar
 fiyatlar:()=>`<div class="kagit"><div class="kagitbas"><div><p class="ust">Patron Erkek Kuaförü</p><h1>Fiyat listesi</h1></div>${cerceve?'':'<a href="fiyat/Patron-Fiyat-Listesi.pdf" target="_blank" rel="noopener">PDF</a>'}</div>${FIYAT.map(b=>`<h2>${kacis(b.ad)}</h2><dl>${b.m.map(([a,f])=>`<div><dt>${kacis(a)}</dt><dd>${kacis(f)}</dd></div>`).join('')}</dl>`).join('')}<p class="kdv">Tüm fiyatlara KDV dahildir.</p></div>`,
 liste(){const t=isler();return`<h1>Günlük liste</h1><p class="alt">İşaretler yalnız bu telefonda durur, ertesi gün sıfırlanır.</p>${LISTE.map(l=>`<div class="listebas"><h2>${kacis(l.ad)}</h2>${l.tekrar?`<button type="button" data-sifirla="${l.id}">${kacis(l.tekrar)}</button>`:''}</div><div class="satirlar">${l.m.map((m,i)=>`<label class="kutu"><input type="checkbox" data-is="${l.id}-${i}"${t[l.id+'-'+i]?' checked':''}><span>${kacis(m)}</span></label>`).join('')}</div>`).join('')}`},
 ara(){
  const q=soru.value.trim();if(q.length<2)return E.ana();
  const r=ara(q);
  if(!r.sonuc.length)return`<h1>Sonuç yok</h1><p class="alt">“${kacis(q)}” rehberde geçmiyor. Daha kısa yaz ya da birini dene:</p><div class="dugmeler" style="margin-top:14px">${['kepek','mat','sakal','gecikme','mini bakım'].map(x=>`<button type="button" data-soru="${x}">${x}</button>`).join('')}</div>`;
  const g={kitap:[],urun:[],fiyat:[]};for(const s of r.sonuc)g[s.tur].push(s);
  const ciz=s=>s.tip==='urun'?urunSatir(s.x,r.terimler):satir(s.yol,isaretle(s.x.ad,r.terimler),s.tip==='kitap'?`Kitapçık, ${s.s}. sayfa`:s.tip==='liste'?'Günlük liste':s.tip==='fiyat'?(s.x.f||'Hizmet fiyatları, tek sayfa'):isaretle(s.x.oz,r.terimler));
  const bolum=k=>{const l=g[k];if(!l.length)return'';const n=acik[k]?l.length:l.length>9?8:l.length;
   return`<h2>${{urun:'Ürünler',kitap:'Kitapçık ve liste',fiyat:'Fiyatlar'}[k]}</h2><div class="satirlar">${l.slice(0,n).map(ciz).join('')}${n<l.length?`<button type="button" class="daha" data-daha="${k}">${l.length-n} sonuç daha göster</button>`:''}</div>`};
  const once=['kitap','urun','fiyat'].sort((a,b)=>(g[b][0]?.p||0)-(g[a][0]?.p||0)); // eşitlikte sıra korunur
  return(r.yakin?'<p class="alt" style="margin:0 0 -14px">Tam eşleşme yok, en yakınları:</p>':'')+once.map(bolum).join('')}
};
let acik={};
/* kitapçık */
let sayfa=1,cevrilen=0;
const ray=()=>$('.sayfalar');
// Yalnız açık sayfanın iki yanı yüklenir, eski telefonda da takılmaz
function sayfaYaz(){const s=$('#sayfa');if(!s)return;
 document.querySelectorAll('.sayfa img').forEach((m,i)=>{if(Math.abs(i+1-sayfa)<3&&!m.getAttribute('src'))m.src=m.dataset.src});
 s.value=sayfa;s.previousElementSibling.textContent=`${sayfa} / ${KITAP.length}`;$('[data-cevir="-1"]').disabled=sayfa===1;$('[data-cevir="1"]').disabled=sayfa===KITAP.length}
function sayfayaGit(n,yumusak){const r=ray();if(!r)return;sayfa=Math.min(KITAP.length,Math.max(1,n));const x=(sayfa-1)*r.clientWidth;if(yumusak)r.scrollTo({left:x,behavior:'smooth'});else{cevrilen=0;r.scrollLeft=x}sayfaYaz()}
function kitapKur(){const r=ray();if(!r)return;let en=r.clientWidth;sayfayaGit(sayfa);
 r.addEventListener('scroll',()=>{if(r.clientWidth!==en)return; // telefon dönerken sayfa kaymasın
  const n=Math.round(r.scrollLeft/en)+1;if(cevrilen){if(n===cevrilen)cevrilen=0;return}if(n!==sayfa){sayfa=n;sayfaYaz()}},{passive:true});
 r.addEventListener('pointerdown',()=>cevrilen=0,{passive:true});
 r._yerles=()=>{en=r.clientWidth;sayfayaGit(sayfa)}}
addEventListener('resize',()=>{const r=ray();if(r)r._yerles()});
// İki parmakla büyütünce parmak sayfayı çevirmez, büyük sayfanın içinde gezer
if(window.visualViewport)visualViewport.addEventListener('resize',()=>{const r=ray();if(r)r.classList.toggle('buyuk',visualViewport.scale>1.05)});
const cevir=n=>{const h=Math.min(KITAP.length,Math.max(1,n));if(h===sayfa)return;cevrilen=h;sayfayaGit(h,Math.abs(h-sayfa)<2)};
const bugun=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const isler=()=>{const k=depo.al('patron-liste');return k&&k.g===bugun()&&k.t||{}};

/* gezinme */
const yolda=()=>(location.hash||'#ana').slice(1);
const adi=y=>{const [t,...k]=y.split('-'),id=k.join('-');return y==='ara'?'Arama':({ana:'Ana sayfa',urunler:'Ürünler',fiyatlar:'Fiyatlar',liste:'Liste'})[y]||(t==='kitap'?'Kitapçık':(bul(({urun:URUN,marka:MARKA,kural:KURAL,ihtiyac:IHTIYAC})[t]||[],id)||{}).ad)};
const ust=y=>y.startsWith('urun-')&&urunBul[y.slice(5)]?'marka-'+markaId(urunBul[y.slice(5)].marka):/^(marka|kural)-/.test(y)?'urunler':y.startsWith('kitap-')?'kitap':'ana';
const sekmesi=y=>y==='ara'?'':KOK.includes(y)?y:/^(urun|marka|kural)-/.test(y)?'urunler':ust(y);
const KOK=['ana','urunler','fiyatlar','kitap','liste'];const iz=[];const yer={};let simdi='';
const onceki=()=>iz.length>1?iz[iz.length-2]:ust(simdi);
const geri=()=>{const a=adi(onceki())||'Geri';return`<button type="button" class="geri" data-geri>${kacis(a)}</button>`};
const cerceve=(()=>{try{return window.top!==window}catch(e){return true}})();
function geriGit(){if(iz.length>1&&!cerceve)history.back();else location.hash=onceki()}
function ciz(kaydir){
 const [t,...k]=simdi.split('-'),id=k.join('-');
 const h=E[t]&&E[t](id);
 if(!h){iz.length=0;simdi='ana';iz.push('ana');try{history.replaceState(null,'','#ana')}catch(e){}ekran.innerHTML=E.ana()}else ekran.innerHTML=h;
 const sekme=sekmesi(simdi);
 document.body.classList.toggle('kitapta',sekme==='kitap');document.body.classList.toggle('fiyatta',sekme==='fiyatlar');
 document.querySelectorAll('nav a').forEach(a=>a.dataset.sekme===sekme?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(kaydir!==undefined)window.scrollTo(0,kaydir);
 if(sekme==='kitap')kitapKur();
}
function degis(){
 const y=yolda();if(y===simdi)return;
 let kaydir=0;
 const kok=KOK.includes(y);
 if(iz.length>1&&iz[iz.length-2]===y){iz.pop();kaydir=yer[y]||0}else{if(kok)iz.length=0;iz.push(y);if(iz.length>40)iz.shift()}
 simdi=y;
 if(kok){soru.value='';sil.hidden=true} // sekmeye dönünce arama biter
 ciz(kaydir);
 if(document.activeElement!==soru)ekran.focus({preventScroll:true});
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
let bekle=0;addEventListener('scroll',()=>{if(!bekle)bekle=requestAnimationFrame(()=>{bekle=0;yer[simdi]=window.scrollY})},{passive:true});
addEventListener('hashchange',degis);

/* arama kutusu */
function sorDegisti(){
 sil.hidden=!soru.value;acik={};
 if(soru.value.trim().length>=2){if(simdi==='ara')ciz(0);else location.hash='ara'}
 else if(simdi==='ara')ciz(0);
}
soru.addEventListener('input',sorDegisti);
$('form.ara').addEventListener('submit',e=>{e.preventDefault();soru.blur()});
sil.addEventListener('click',()=>{soru.value='';sil.hidden=true;if(simdi==='ara')location.hash=onceki();soru.focus()});

/* dokunmalar */
document.addEventListener('click',e=>{
 const h=s=>e.target.closest(s);let b;
 if(h('[data-geri]'))geriGit();
 else if(b=h('[data-cevir]'))cevir(sayfa+ +b.dataset.cevir);
 else if(b=h('[data-daha]')){acik[b.dataset.daha]=1;ciz()}
 else if(b=h('[data-soru]')){soru.value=b.dataset.soru;sorDegisti()}
 else if(b=h('[data-sifirla]')){const t=isler();for(const k in t)if(k.startsWith(b.dataset.sifirla+'-'))delete t[k];depo.koy('patron-liste',{g:bugun(),t});ciz()}
 else if(b=h('[data-buyut]')){const i=b.querySelector('img'),z=$('#buyut img');z.src=i.src;z.alt=i.alt;$('#buyut').hidden=false}
 else if(h('#buyut'))$('#buyut').hidden=true;
 else if(h('nav a')&&h('nav a').dataset.sekme===simdi){if(simdi==='kitap')sayfayaGit(1);else window.scrollTo(0,0)}
});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#buyut').hidden=true;
 if(ray()&&e.target.id!=='sayfa'&&/^Arrow(Left|Right)$/.test(e.key)){e.preventDefault();cevir(sayfa+(e.key==='ArrowRight'?1:-1))}});
document.addEventListener('change',e=>{
 if(e.target.id==='sayfa')cevir(+e.target.value);
 else if(e.target.dataset.is){const t=isler();if(e.target.checked)t[e.target.dataset.is]=1;else delete t[e.target.dataset.is];depo.koy('patron-liste',{g:bugun(),t})}
});
// Uygulama ertesi gün arka plandan açılırsa listeyi tazele
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&simdi==='liste')ciz()});

simdi='';degis();

/* çevrimdışı çalışma ve güncelleme */
if('serviceWorker' in navigator&&!cerceve){
 const vardi=!!navigator.serviceWorker.controller;let dokundu=false;
 addEventListener('pointerdown',()=>dokundu=true,{once:true});
 addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(k=>{
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)k.update().catch(()=>{})})}).catch(()=>{}));
 navigator.serviceWorker.addEventListener('message',e=>{ // yeni sürüm yüklendi
  if(!e.data||e.data.tur!=='yeni-surum'||!vardi)return;
  if(!dokundu)location.reload();else $('#yeni').hidden=false});
 $('#yeni button').addEventListener('click',()=>location.reload());
}
}
