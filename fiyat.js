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
// Farklıysa URUN_FIYAT'a kimliğiyle yaz: tek fiyat sayı, birden çok boy ya da ürün [ad, fiyat] listesi olur.
// Davines, Silhouette ve aşağıdaki Proraso fiyatları 31 Aralık 2026'da Ferdi'nin gönderdiği listelerden.
const MARKA_FIYAT={'Uppercut Deluxe':2000,'Tenax':850,"L'Oréal Tecni.Art":1100,"L'Oréal Professionnel":2000,'Proraso':850};
const URUN_FIYAT={
 'schwarzkopf-silhouette':1200,
 'davines-this-is-a-curl-building-serum':2000,
 'davines-this-is-a-curl-gel-oil':2000,
 'davines-love-curl-cream':2600,
 'davines-solu':[['Şampuan, 250 ml',1900],['Şampuan, 1000 ml',5900]],
 'davines-momo':[['Şampuan, 250 ml',1900],['Şampuan, 1000 ml',5900]],
 'davines-nounou':[['Şampuan, 250 ml',1900],['Şampuan, 1000 ml',5900],['Saç maskesi, 250 ml',2900],['Saç maskesi, 1000 ml',9000]],
 'davines-volu':[['Şampuan, 250 ml',1900],['Şampuan, 1000 ml',5900],['Hair Mist, 250 ml',2600]],
 'davines-melu':[['Şampuan, 250 ml',1900],['Şampuan, 1000 ml',5900],['Saç kremi, 250 ml',2350],['Saç kremi, 1000 ml',7000],['Hair Shield, 250 ml',2600]],
 'davines-oi':[['Şampuan, 280 ml',2300],['Şampuan, 500 ml',4000],['Hair Butter, 250 ml',4000],['OI Oil, 50 ml',2100],['OI Oil, 135 ml',4000],['All in One Milk, 50 ml',1400],['All in One Milk, 135 ml',2950],['Liquid Luster, 100 ml',1625],['Liquid Luster, 300 ml',4000]],
 'davines-purifying':[['Şampuan, 250 ml',2150],['Jel, 150 ml',3000]],
 'davines-rebalancing':[['Şampuan, 250 ml',2150],['Cleansing Treatment, 250 ml',3100]],
 'davines-calming':2150,
 'davines-energizing':[['Şampuan, 250 ml',2150],['Thickening Tonic, 100 ml',6050]],
 'davines-replumping':[['Şampuan, 250 ml',2150],['Hair Filler Superactive, 100 ml',2800]],
 'davines-nourishing':[['Şampuan, 250 ml',2150],['Hair Building Pak, 250 ml',4000],['Keratin Sealer, 100 ml',3450]],
 'davines-renewing':2150,
 'davines-detoxifying':2150,
 'proraso-tiras-sonrasi-losyon':[['100 ml',800],['Salon boyu',1750]],
 'proraso-tiras-sonrasi-nemlendirici':800,
 'proraso-primadopo':1750,
 'proraso-klasik-metal-set-ve-beard-kit':[['Klasik Metal Set',4000],['Beard Kit',2500]],
 'proraso-eau-de-cologne':1400
};
const tl=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'.')+' TL';
const fiyatHam=x=>x.id in URUN_FIYAT?URUN_FIYAT[x.id]:MARKA_FIYAT[x.marka];
// Listelerde ve ürün başlığında görünen tek satır; birden çok fiyat varsa en düşük ve en yüksek
const urunFiyat=x=>{const f=fiyatHam(x);if(!f)return'';if(!Array.isArray(f))return(x.seri?'Her biri ':'')+tl(f);
 const s=f.map(k=>k[1]),a=Math.min(...s),b=Math.max(...s);return a===b?tl(a):tl(a).replace(' TL','')+' – '+tl(b)};
// Ürün sayfasındaki ayrıntılı liste
const urunKalem=x=>{const f=fiyatHam(x);return Array.isArray(f)?f.map(([a,n])=>[a,tl(n)]):[]};
if(typeof module!=='undefined')module.exports={FIYAT,MARKA_FIYAT,URUN_FIYAT,tl,urunFiyat,urunKalem};
