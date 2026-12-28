// Fiyatlar. Hepsi KDV dahil ve TL.
// Hizmetler patronerkekkuaforu.com/fiyatlar sayfasıyla aynı olmalı (28 Aralık 2026'da oradan alındı).
// Fiyat değişince: burayı düzelt, "python3 araclar/fiyat_pdf.py" ile PDF'i yenile, sonra "node araclar/surum.js".
const FIYAT=[
 {ad:'Tıraşlar',m:[['Saç tıraşı','1.100 TL'],['Sakal tıraşı','600 TL'],['Saç & sakal tıraşı','1.600 TL'],['Ferdi Bakır saç tıraşı','1.500 TL'],['Ferdi Bakır sakal tıraşı','700 TL'],['Ferdi Bakır saç & sakal tıraşı','2.000 TL']]},
 {ad:'Özel oda tıraşları',m:[['Ferdi Bakır','3.500 TL'],['Eren Doğan','3.000 TL'],['Özgür Oyanık','3.000 TL']]},
 {ad:'Bakımlar',m:[['Kaş alımı','500 TL'],['Cila-boya','1.100 TL'],['Davines saç bakımı','1.500 TL'],['Cilt bakımı','2.000 TL'],['Manikür','900 TL'],['Pedikür','1.400 TL'],['Pedikür ekstralar','200 TL’den']]},
 {ad:'Paketler',m:[['Damat tıraşı paketi','7.500 TL']]},
 {ad:'Ekstralar',m:[['Keratin','2.000 TL’den'],['Perma','5.000 TL’den']]}
];
// Ürünler: markanın bütün ürünleri tek fiyatsa marka adıyla yaz.
// Bir ürün farklıysa URUN_FIYAT'a kimliğiyle yaz ('davines-momo':1500); fiyatı bilinmeyen null kalır ve ekranda çıkmaz.
const MARKA_FIYAT={'Uppercut Deluxe':2000,'Tenax':850,"L'Oréal Tecni.Art":1100,"L'Oréal Professionnel":2000,'Proraso':850};
const URUN_FIYAT={'proraso-klasik-metal-set-ve-beard-kit':null};
const tl=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.')+' TL';
const urunFiyat=x=>{const f=x.id in URUN_FIYAT?URUN_FIYAT[x.id]:MARKA_FIYAT[x.marka];return f?(x.seri?'Her biri ':'')+tl(f):''};
if(typeof module!=='undefined')module.exports={FIYAT,MARKA_FIYAT,URUN_FIYAT,tl,urunFiyat};
