// Arama: Türkçe ekleri, kesme işaretini, eş anlamlıları ve küçük yazım hatalarını tolere eder.
const sade=s=>String(s).toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'})[c]).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/['’`´]/g,'');
const kelimeler=s=>sade(s).split(/[^a-z0-9]+/).filter(Boolean);
// Müşterinin ağzından yazılan, aramayı daraltmayan kelimeler
const BOS=new Set(kelimeler('ve ile için bir bu şu o ne nasıl var yok çok az de da mi mı ki ben bana benim sen müşteri müşterinin müşteriye müşterim istiyor ister isteyen diyor dedi olan olsun oldu lazım gerek hangi en gibi ürün ürünü ya veya'));
const ESLER={pomat:'pomad',briyantin:'pomad',vaks:'wax',vax:'wax',joleli:'jole',jel:'jole jel',after:'sonrasi',shave:'tiras',aftershave:'tiras sonrasi',spray:'sprey',serom:'serum',rezervasyon:'randevu',gec:'gecik',ucret:'fiyat',para:'fiyat',sampuan:'sampuan',losyon:'losyon',peruk:'',tirasi:'tiras',selfie:'fotograf',foto:'fotograf',resim:'fotograf',insta:'instagram',curl:'bukle',kivirtma:'bukle',dandruff:'kepek',ai:'yapay zeka'};
const EKLER=['iyorum','uyorum','iyor','uyor','diginda','digimde','ecegim','acagim','ecek','acak','lari','leri','lar','ler','mek','mak','mis','mus','tim','dim','tum','dum','nin','nun','den','dan','ten','tan','lik','luk','siz','suz','li','lu','me','ma','di','du','ti','tu','de','da','te','ta','ye','ya','yi','yu','si','su','in','un','im','um','en','an','i','u','e','a'];
const govde=k=>{let w=k;for(let t=0;t<3;t++){const e=EKLER.find(x=>w.endsWith(x)&&w.length-x.length>=(t?4:3));if(!e)break;w=w.slice(0,-e.length)}
 return w.replace(/g$/,'k').replace(/b$/,'p').replace(/d$/,'t')};
const birHata=(a,b)=>{if(Math.abs(a.length-b.length)>1||a===b)return a===b;let i=0,j=0,h=0;while(i<a.length&&j<b.length){if(a[i]===b[j]){i++;j++;continue}if(++h>1)return false;if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}}return h+(a.length-i)+(b.length-j)<=1};

// Marka adından adres: L'Oréal Tecni.Art → loreal-tecni-art
const markaId=ad=>kelimeler(ad).join('-');
// belge: {yol,tur,alan:[[metin,ağırlık],...]}  →  kur() her kelimenin en yüksek ağırlığını tutar
function aramaKur(belgeler){
 const D=belgeler.map((b,sira)=>{const k=new Map();for(const [m,a] of b.alan)for(const w of kelimeler(m))if((k.get(w)||0)<a)k.set(w,a);
  return{...b,sira,k,g:[...k].map(([w,a])=>[w,govde(w),a])}});
 const hepsi=new Set(D.flatMap(d=>[...d.k.keys()]));
 const uyum=(t,tg,w,wg)=>w===t?1:(t.length>=2&&w.startsWith(t))?.85:(t.length<4?0:wg===tg?.8:(Math.min(tg.length,wg.length)>=5&&(wg.startsWith(tg)||tg.startsWith(wg)))?.5:0);
 return function ara(soru){
  let ts=kelimeler(soru).flatMap(t=>{const e=ESLER[t];return e===undefined?[t]:e.split(' ').filter(Boolean)});
  const dolu=ts.filter(t=>!BOS.has(t));if(dolu.length)ts=dolu;ts=[...new Set(ts)];
  if(!ts.length)return{sonuc:[],yakin:false,terimler:[]};
  const puan=ts.map(t=>{const tg=govde(t);let m=new Map();
   for(const d of D){let e=0;for(const [w,wg,a] of d.g){const u=uyum(t,tg,w,wg);if(u*a>e)e=u*a}if(e)m.set(d,e)}
   if(!m.size&&t.length>=4){const yakin=[...hepsi].filter(w=>w.length>=4&&w[0]===t[0]&&(birHata(t,w)||birHata(tg,govde(w))));
    for(const d of D){let e=0;for(const w of yakin)e=Math.max(e,(d.k.get(w)||0)*.5);if(e)m.set(d,e)}}
   return{m,az:Math.log(1+D.length/(m.size||D.length*9))}});
  const topla=d=>puan.reduce((s,p)=>s+(p.m.get(d)||0)*p.az,0)+(d.ilk?.6:0);
  let bul=D.filter(d=>puan.every(p=>p.m.has(d))),yakin=false;
  if(!bul.length){yakin=true;const enaz=puan.filter(p=>p.m.size);if(enaz.length){const s=enaz.sort((a,b)=>b.az-a.az)[0];bul=D.filter(d=>s.m.has(d))}}
  const r=bul.map(d=>({d,p:topla(d)})).sort((a,b)=>b.p-a.p||a.d.sira-b.d.sira);
  const esik=r.length?r[0].p*.2:0;
  return{sonuc:r.filter(x=>x.p>=esik).map(x=>({...x.d,p:x.p})),yakin:yakin&&r.length>0,terimler:ts};
 };
}
// Uygulamadaki her şeyi aranabilir belgelere çevirir
function belgeleriHazirla({URUN,KAT,TUTUS,KITAP,ANLAR,LISTE,KURAL,FIYAT,urunFiyat}){
 const FIYATSOR='fiyat fiyatı fiyatları kaç tl lira ne kadar';
 const duz=bl=>bl.map(b=>Object.values(b).flat(4).join(' ')).join(' ');
 return[
  ...ANLAR.map(x=>({yol:'kitap-'+x.s,s:x.s,tur:'kitap',tip:'kitap',x,alan:[[x.ad,10],[x.ara,8]]})),
  ...KITAP.map((x,i)=>({yol:'kitap-'+(i+1),s:i+1,tur:'kitap',tip:'kitap',x,alan:[[x.ad,10],[x.ara||'',8]]})),
  ...LISTE.map(x=>({yol:'liste',tur:'kitap',tip:'liste',x,alan:[[x.ad+' günlük kontrol listesi',7],[x.m.join(' '),2]]})),
  {yol:'fiyatlar',tur:'fiyat',tip:'fiyat',x:{ad:'Fiyat listesi'},alan:[['Fiyat listesi hizmet tıraş bakım',10],[FIYATSOR,10]]},
  ...FIYAT.flatMap(b=>b.m.map(([ad,f])=>({yol:'fiyatlar',tur:'fiyat',tip:'fiyat',x:{ad:/ oda/.test(b.ad)?'Özel oda, '+ad:ad,f},alan:[[ad+(/ oda/.test(b.ad)?' özel oda tıraşı vip':''),9],[FIYATSOR+' listesi',1]]}))),
  ...KURAL.map(x=>({yol:'kural-'+x.id,tur:'urun',tip:'kural',x,alan:[[x.ad,9],[x.ara,6],[x.oz,4],[duz(x.bl),2]]})),
  ...URUN.map(x=>({yol:'urun-'+x.id,tur:'urun',tip:'urun',x,ilk:x.ilk,alan:[[x.ad,10],[x.marka,8],[x.ek||'',7],[KAT[x.kat]+' '+(x.gorunum||'')+' '+(x.boyut||''),6],[x.ne+' '+(x.tutus?TUTUS[x.tutus]+' tutuş':''),5],[x.kimeKisa+' '+(x.kullanimKisa||''),4],[[x.tip,x.kime].join(' '),3],[[...(x.adim||[]),x.dikkat||''].join(' '),1],[urunFiyat(x)?FIYATSOR:'',.5]]}))
 ];
}
// Eşleşen kelimeleri işaretler; metni güvenli hale getirir
const kacis=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
function isaretle(metin,terimler){
 if(!terimler||!terimler.length)return kacis(metin);
 const tg=terimler.map(t=>[t,govde(t)]);
 return String(metin).split(/([^\s.,;:!?()“”"\/–-]+)/).map((p,i)=>{if(i%2===0)return kacis(p);const w=sade(p),g=govde(w);
  const e=tg.some(([t,s])=>w===t||(t.length>=2&&w.startsWith(t))||(t.length>=4&&g===s));return e?'<mark>'+kacis(p)+'</mark>':kacis(p)}).join('');
}
if(typeof module!=='undefined')module.exports={sade,govde,kelimeler,aramaKur,belgeleriHazirla,isaretle,birHata,markaId};
