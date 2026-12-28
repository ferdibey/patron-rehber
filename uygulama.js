{
const $=s=>document.querySelector(s);
const ekran=$('#ekran'),soru=$('#soru'),sil=$('#sil');
const ara=aramaKur(belgeleriHazirla({URUN,KAT,TUTUS,HIZMET,DURUM,LISTE,KURAL}));
const urunBul=Object.fromEntries(URUN.map(x=>[x.id,x]));
const bul=(l,id)=>l.find(x=>x.id===id);
// Metni güvenli yazar, **kalın** işaretini uygular
const yaz=m=>kacis(m).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const depo={al(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},koy(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
try{localStorage.removeItem('patron-rehber')}catch(e){} // eski sürüm son aramayı burada tutuyordu

/* parçalar */
const nokta=t=>`<span><span class="nokta" aria-hidden="true">${[1,2,3,4,5].map(n=>`<i class="${n<=t?'dolu':''}"></i>`).join('')}</span>${TUTUS[t]} tutuş</span>`;
const satir=(yol,ad,alt,on='')=>`<a class="satir" href="#${yol}">${on}<span><b>${ad}</b>${alt?`<small>${alt}</small>`:''}</span></a>`;
const urunSatir=(x,t)=>satir('urun-'+x.id,isaretle(x.ad,t),(x.ilk?'<span class="ilk">Salonun ilk tercihi</span> · ':'')+isaretle(x.marka,t)+' · '+isaretle(x.tutus?`${TUTUS[x.tutus]} tutuş, ${(x.gorunum||'').toLocaleLowerCase('tr')}`:x.ne,t),`<img src="img/${x.id}.jpg" alt="" width="58" height="58" loading="lazy">`);
const soz=(l,et,hayir)=>`<div class="soz${hayir?' hayir':''}"><small>${kacis(et||(hayir?'Böyle söyleme':'Böyle söyle'))}</small>${l.map(x=>`<p>“${kacis(x)}”</p>`).join('')}</div>`;
const durumKart=(x,t)=>`<div class="cevap"><b>${isaretle(x.ad,t)}</b><p>${kacis(x.p)}</p>${x.soyle?soz([x.soyle]):''}${x.link?`<a class="dis" href="${kacis(x.link[0])}" target="_blank" rel="noopener">${kacis(x.link[1])}</a>`:''}</div>`;
const sirali=l=>`<ol class="adim">${l.map((x,i)=>`<li><span class="n">${i+1}</span><span>${yaz(x)}</span></li>`).join('')}</ol>`;
const git=(yol,ad)=>`<a class="git" href="#${yol}">${kacis(ad)}</a>`;
const BLOK={
 p:b=>`<p>${yaz(b.p)}</p>`,
 h:b=>`<h2>${kacis(b.h)}</h2>`,
 soyle:b=>soz(b.soyle,b.et),
 soyleme:b=>soz(b.soyleme,b.et,true),
 yaz:b=>`<div class="soz"><small>${kacis(b.et)}</small><p>${kacis(b.yaz)}</p><button type="button" data-kopya="${kacis(b.yaz)}">Mesajı kopyala</button></div>`,
 adim:b=>`<ol class="adim">${b.adim.map(([a,m,y],i)=>`<li><span class="n">${i+1}</span><span><b class="bas">${kacis(a)}</b>${yaz(m)}${y?`<br><a href="#hizmet-${y}">Nasıl yapılır?</a>`:''}</span></li>`).join('')}</ol>`,
 sira:b=>sirali(b.sira),
 madde:b=>`<ul class="madde">${b.madde.map(x=>`<li>${yaz(x)}</li>`).join('')}</ul>`,
 saat:b=>`<ul class="saat">${b.saat.map(([z,k,m])=>`<li><div>${kacis(z)}<small>${kacis(k)}</small></div><span>${yaz(m)}</span></li>`).join('')}</ul>`,
 iki:b=>b.iki.map(([a,l])=>`<h2>${kacis(a)}</h2><ul class="madde">${l.map(x=>`<li>${yaz(x)}</li>`).join('')}</ul>`).join(''),
 renk:b=>`<ul class="renk">${b.renk.map(([a,r,i,k])=>`<li><i style="background:${r}"></i><span><b>${kacis(a)}</b>: ${kacis(k)}<small>${kacis(i)}</small></span></li>`).join('')}</ul>`,
 git:b=>git('hizmet-'+b.git[0],b.git[1])
};
const bloklar=l=>`<div class="metin">${l.map(b=>BLOK[Object.keys(b).find(k=>BLOK[k]&&k!=='et')](b)).join('')}</div>`;

/* ekranlar */
const suz={kat:'',marka:''};
const HIZLI=[['hizmet-saat','Gecikiyorum'],['hizmet-begenmediyse','Beğenmedi'],['durum-fiyat','Fiyatı sordu'],['durum-randevusuz','Randevusuz geldi'],['durum-cocuk','Çocuğunu getirdi'],['hizmet-mini-bakim','Mini bakım cümlesi']];
const E={
 ana:()=>`<h2>Müşteri ne istiyor?</h2><div class="dugmeler">${IHTIYAC.map(x=>`<a href="#ihtiyac-${x.id}">${kacis(x.ad)}</a>`).join('')}</div>
  <h2>Şu an ne oldu?</h2><div class="durumlar">${HIZLI.map(([y,a])=>`<a href="#${y}">${a}</a>`).join('')}</div>`,
 urunler(){
  const kural=KURAL.filter(k=>!suz.kat||k.kat.includes(suz.kat)||k.kat.includes('all'));
  const l=URUN.filter(x=>(!suz.kat||x.kat===suz.kat)&&(!suz.marka||x.marka===suz.marka)).sort((a,b)=>(b.ilk||0)-(a.ilk||0));
  return`<h1>Ürünler</h1><div class="suzgec" role="group" aria-label="Kategori">${[['','Tümü'],...Object.entries(KAT)].map(([k,a])=>`<button type="button" data-kat="${k}" aria-pressed="${suz.kat===k}">${a}</button>`).join('')}</div>
  <div class="bilgi"><span>${l.length} ürün</span><label>Marka <select id="marka"><option value="">Tümü</option>${[...new Set(URUN.map(x=>x.marka))].map(m=>`<option${m===suz.marka?' selected':''}>${kacis(m)}</option>`).join('')}</select></label></div>
  <div class="satirlar">${l.map(x=>urunSatir(x)).join('')||'<p class="cevap">Bu markanın bu kategoride ürünü yok.</p>'}</div>
  <h2>Nasıl uygulanır?</h2><div class="satirlar">${kural.map(k=>satir('kural-'+k.id,kacis(k.ad),kacis(k.oz))).join('')}</div>
  <div class="dip"><b>Rehbere eklenecekler</b><ul>${EKLENECEK.map(x=>`<li>${kacis(x)}</li>`).join('')}</ul><p style="margin-top:12px">Ürün fiyatları salondaki güncel fiyat listelerindedir. Rehber: Aralık 2026.</p></div>`},
 ihtiyac(id){const x=bul(IHTIYAC,id);if(!x)return;return`${geri()}<h1>${kacis(x.ad)}</h1>${x.not?`<p class="alt">${kacis(x.not)}</p>`:''}<div class="satirlar" style="margin-top:14px">${x.urun.map(i=>urunSatir(urunBul[i])).join('')}</div>`},
 urun(id){const x=urunBul[id];if(!x)return;return`${geri()}<div class="kunye"><button type="button" data-buyut aria-label="Fotoğrafı büyüt"><img src="img/${x.id}.jpg" alt="${kacis(x.marka+' '+x.ad)}" width="128" height="128"></button><div><p class="marka">${kacis(x.marka)}</p><h1>${kacis(x.ad)}</h1><p>${kacis(KAT[x.kat]+' · '+x.boyut)}</p>${x.ilk?'<p class="ilk">Salonun ilk tercihi</p>':''}</div></div>
  ${x.tutus||x.gorunum?`<div class="olcu">${x.tutus?nokta(x.tutus):''}${x.gorunum?`<span>Görünüm: <b>${kacis(x.gorunum)}</b></span>`:''}</div>`:''}
  <p class="ne">${kacis(x.ne)}</p>
  <div class="metin"><h2>Kime?</h2><p>${kacis(x.kime)}</p>${x.tip?`<p><b>${TIP[x.kat]}:</b> ${kacis(x.tip)}</p>`:''}<h2>Nasıl kullanılır?</h2>${sirali(x.adim)}${x.dikkat?`<div class="dikkat"><b>Dikkat:</b> ${kacis(x.dikkat)}</div>`:''}</div>`},
 kural(id){const x=bul(KURAL,id);if(!x)return;return`${geri()}<h1>${kacis(x.ad)}</h1>${bloklar(x.bl)}`},
 hizmet(id){
  if(id){const x=bul(HIZMET,id);if(!x)return;return`${geri()}<h1>${kacis(x.ad)}</h1>${bloklar(x.bl)}`}
  const grup=(g,no)=>`<div class="satirlar">${HIZMET.filter(x=>x.grup===g).map((x,i)=>satir('hizmet-'+x.id,kacis(x.ad),kacis(x.oz),no?`<span class="sira">${i+1}</span>`:'')).join('')}</div>`;
  return`<h1>Hizmet anlayışımız</h1><p class="alt">Burada patron, koltukta oturandır.</p><h2>Bir ziyaret, baştan sona</h2>${grup('ziyaret',1)}<h2>Her zaman</h2>${grup('her')}<h2>Böyle olunca</h2><div class="satirlar">${DURUM.map(x=>satir('durum-'+x.id,kacis(x.ad),'')).join('')}</div><h2>Başlarken</h2>${grup('basla')}`},
 durum(id){const x=bul(DURUM,id);if(!x)return;const i=DURUM.indexOf(x),s=DURUM[(i+1)%DURUM.length];
  return`${geri()}<h1>${kacis(x.ad)}</h1><div class="metin"><p class="ne">${kacis(x.p)}</p>${x.soyle?soz([x.soyle]):''}${x.link?`<a class="dis" href="${kacis(x.link[0])}" target="_blank" rel="noopener">${kacis(x.link[1])}</a>`:''}</div>${git('durum-'+s.id,'Başka durum: '+s.ad)}`},
 liste(){const t=isler();return`<h1>Günlük liste</h1><p class="alt">İşaretler yalnız bu telefonda durur, ertesi gün sıfırlanır.</p>${LISTE.map(l=>`<div class="listebas"><h2>${kacis(l.ad)}</h2>${l.tekrar?`<button type="button" data-sifirla="${l.id}">${kacis(l.tekrar)}</button>`:''}</div><div class="satirlar">${l.m.map((m,i)=>`<label class="kutu"><input type="checkbox" data-is="${l.id}-${i}"${t[l.id+'-'+i]?' checked':''}><span>${kacis(m)}</span></label>`).join('')}</div>`).join('')}`},
 ara(){
  const q=soru.value.trim();if(q.length<2)return E.ana();
  const r=ara(q);
  if(!r.sonuc.length)return`<h1>Sonuç yok</h1><p class="alt">“${kacis(q)}” rehberde geçmiyor. Daha kısa yaz ya da birini dene:</p><div class="dugmeler" style="margin-top:14px">${['kepek','mat','gecikme','fiyat','mini bakım'].map(x=>`<button type="button" data-soru="${x}">${x}</button>`).join('')}</div>`;
  const g={hizmet:[],urun:[]};for(const s of r.sonuc)g[s.tur].push(s);
  const ciz=s=>s.tip==='durum'?durumKart(s.x,r.terimler):s.tip==='urun'?urunSatir(s.x,r.terimler):satir(s.yol,isaretle(s.x.ad,r.terimler),isaretle(s.tip==='liste'?'Günlük liste':s.x.oz,r.terimler));
  const bolum=k=>{const l=g[k];if(!l.length)return'';const n=acik[k]?l.length:l.length>9?8:l.length;
   return`<h2>${k==='urun'?'Ürünler':'Ne yapmalı?'}</h2><div class="satirlar">${l.slice(0,n).map(ciz).join('')}${n<l.length?`<button type="button" class="daha" data-daha="${k}">${l.length-n} sonuç daha göster</button>`:''}</div>`};
  const once=(g.hizmet[0]?.p||0)>=(g.urun[0]?.p||0)?['hizmet','urun']:['urun','hizmet'];
  return(r.yakin?'<p class="alt" style="margin:0 0 -14px">Tam eşleşme yok, en yakınları:</p>':'')+once.map(bolum).join('')}
};
let acik={};
const bugun=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const isler=()=>{const k=depo.al('patron-liste');return k&&k.g===bugun()&&k.t||{}};

/* gezinme */
const yolda=()=>(location.hash||'#ana').slice(1);
const adi=y=>{const [t,...k]=y.split('-'),id=k.join('-');return y==='ara'?'Arama':({ana:'Ana sayfa',urunler:'Ürünler',liste:'Liste'})[y]||(t==='hizmet'&&!id?'Hizmet':(bul(({hizmet:HIZMET,urun:URUN,durum:DURUM,kural:KURAL,ihtiyac:IHTIYAC})[t]||[],id)||{}).ad)};
const ust=y=>/^(hizmet|durum)-/.test(y)?'hizmet':/^(urun|kural)-/.test(y)?'urunler':'ana';
const KOK=['ana','urunler','hizmet','liste'];const iz=[];const yer={};let simdi='';
const onceki=()=>iz.length>1?iz[iz.length-2]:ust(simdi);
const geri=()=>{const a=adi(onceki())||'Geri';return`<button type="button" class="geri" data-geri>${kacis(a)}</button>`};
const cerceve=(()=>{try{return window.top!==window}catch(e){return true}})();
function geriGit(){if(iz.length>1&&!cerceve)history.back();else location.hash=onceki()}
function ciz(kaydir){
 const [t,...k]=simdi.split('-'),id=k.join('-');
 const h=E[t]&&E[t](id);
 if(!h){iz.length=0;simdi='ana';iz.push('ana');try{history.replaceState(null,'','#ana')}catch(e){}ekran.innerHTML=E.ana()}else ekran.innerHTML=h;
 const sekme=simdi==='ara'?'':KOK.includes(simdi)?simdi:ust(simdi);
 document.querySelectorAll('nav a').forEach(a=>a.dataset.sekme===sekme?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(kaydir!==undefined)window.scrollTo(0,kaydir);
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
 else if(b=h('[data-kat]')){suz.kat=b.dataset.kat;const s=$('.suzgec').scrollLeft;ciz();$('.suzgec').scrollLeft=s;const u=ekran.getBoundingClientRect().top+window.scrollY;if(window.scrollY>u+60)window.scrollTo(0,u)}
 else if(b=h('[data-daha]')){acik[b.dataset.daha]=1;ciz()}
 else if(b=h('[data-soru]')){soru.value=b.dataset.soru;sorDegisti()}
 else if(b=h('[data-sifirla]')){const t=isler();for(const k in t)if(k.startsWith(b.dataset.sifirla+'-'))delete t[k];depo.koy('patron-liste',{g:bugun(),t});ciz()}
 else if(b=h('[data-kopya]')){const s=b.textContent;const bitti=m=>{b.textContent=m;setTimeout(()=>b.textContent='Mesajı kopyala',2500)};
  (navigator.clipboard?navigator.clipboard.writeText(b.dataset.kopya):Promise.reject()).then(()=>bitti('Kopyalandı'),()=>bitti('Kopyalanamadı, metne basılı tut'))}
 else if(b=h('[data-buyut]')){const i=b.querySelector('img'),z=$('#buyut img');z.src=i.src;z.alt=i.alt;$('#buyut').hidden=false}
 else if(h('#buyut'))$('#buyut').hidden=true;
 else if(h('nav a')&&h('nav a').dataset.sekme===simdi)window.scrollTo(0,0);
});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#buyut').hidden=true});
document.addEventListener('change',e=>{
 if(e.target.id==='marka'){suz.marka=e.target.value;ciz()}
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
