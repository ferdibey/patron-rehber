// "Hizmet anlayışımız" kitapçığı (Aralık 2026). Sayfalar kitap/ klasöründe, PDF'ten bire bir resim olarak alındı.
// Kitapçık yenilenince: sayfa resimlerini ve PDF'i değiştir, sonra buradaki başlıkları ve sayfa numaralarını kontrol et.
// ara: aramada bulunsun diye eklenen kelimeler; ekranda görünmez
const KITAP=[
 {ad:'Kapak',r:'jpg'},
 {ad:'İyi kesim zaten bekleniyor',ara:'başlarken'},
 {ad:'Beş sözümüz',ara:'kurallar ilke değerler hizmet anlayışı'},
 {ad:'Kapıdan koltuğa',ara:'karşılama kapı hoş geldiniz selam ikram kahve çay içecek yeni müşteri sürekli gelen hazırlık'},
 {ad:'Koltuktan kapıya',ara:'tıraş ayna uğurlama telefon randevu değiştirme kimde'},
 {ad:'Makastan önce iki dakika',ara:'dört soru konuşma danışma istek model ne istiyor dinle sakal'},
 {ad:'Sonra geri söyle',ara:'özet onay evet fotoğraf gösterirse yapay zeka görsel model yakışmaz yakışmayacaksa'},
 {ad:'Saat, verdiğimiz sözdür',ara:'gecikme geciktim gecikiyorum geç kaldım kalacağım bekletme bekliyor 5 dakika 10 dakika 15 dakika müşteri gelmedi randevu iptal dakik'},
 {ad:'Mini bakım',ara:'kil maskesi el peelingi idm concept ritüel standart tanıtım cümlesi 5 dakika yıkama'},
 {ad:'Hijyen, kırmızı çizgimiz',r:'jpg'},
 {ad:'Görmediği temizlik yok sayılır',ara:'temizlik hijyen steril paket havlu jilet ustura dezenfekte kesik kan eldiven yere düşen alet yara kızarıklık önlük'},
 {ad:'Sohbeti o açar',ara:'sohbet konuşma sessizlik gizlilik dedikodu siyaset din para özel oda sakin'},
 {ad:'Fotoğraf izni',ara:'instagram paylaşım video çekim whatsapp onay çocuk fotoğrafı kvkk'},
 {ad:'Kalkmadan önce',ara:'ayna ense uğurlama evde kullanım google yorumu yorum isteme bitiş'},
 {ad:'Haklı çıkma, düzelt',ara:'beğenmedi içine sinmedi memnun değil kalmadı şikayet kötü yorum düzeltme ücretsiz yanlış kesim kızgın'},
 {ad:'Böyle olunca',ara:'gerçek durumlar'},
 {ad:'Bir de bunlar olur',ara:'gerçek durumlar'},
 {ad:'İlk haftan',ara:'yeni başlayan çalışan eğitim deneme stajyer plan gün'},
 {ad:'Her gün',ara:'liste açmadan kapatırken'},
 {ad:'Burada patron sizsiniz',r:'jpg'}
];
// 16. ve 17. sayfadaki durumlar: aramada başlığıyla çıkar, dokununca o sayfa açılır
const ANLAR=[
 {s:16,ad:'“Bana yakışanı yap” dedi',ara:'sen bilirsin karar model öneri'},
 {s:16,ad:'Tıraşın ortasında telefonu çaldı',ara:'telefon arama konuşuyor'},
 {s:16,ad:'Başka ustanın müşterisi sana oturdu',ara:'farklı usta başkasının müşterisi'},
 {s:16,ad:'Aynaya baktı ve sustu',ara:'sessiz tepki vermedi'},
 {s:16,ad:'Çocuğunu da kestirmek istiyor',ara:'çocuk tıraşı oğlu bebek küçük'},
 {s:16,ad:'Araya ek bir işlem girecek',ara:'kaş bakım boya ek ücret ilave'},
 {s:17,ad:'Fiyatı sordu',ara:'fiyat ne kadar ücret kaç para pahalı indirim pazarlık kdv tl'},
 {s:17,ad:'İki müşteri aynı anda geldi',ara:'aynı anda kalabalık sıra bekleyen'},
 {s:17,ad:'Randevusuz biri geldi',ara:'randevusu yok boş yer kapıdan'},
 {s:17,ad:'Başka bir kuaförü kötülüyor',ara:'rakip berber kötülüyor dedikodu'},
 {s:17,ad:'Bizden birine kızgın',ara:'sinirli şikayet kavga tartışma öfkeli'},
 {s:17,ad:'Ne yapacağını bilmiyorsun',ara:'emin değilim bilmiyorum soru'}
];

// Günlük listeler
const LISTE=[
{id:'acmadan',ad:'Açmadan, 08.45',m:['Takvime baktım, günün müşterilerini biliyorum.','Koltuk, ayna, tezgâh ve tuvalet temiz.','Havlu, jilet, steril paket, kil maskesi ve peeling yeterli.']},
{id:'musteride',ad:'Her müşteride',tekrar:'Yeni müşteri',m:['5 dakika önce hazırdım, 10 saniyede selam verdim.','Dört soruyu sordum, geri söyledim, “evet”i duydum.','Yarısında bir kez aynaya baktırdım.','Mini bakımı tanıttım ve yaptım.','Değiştirmek istediği yer var mı diye sordum.','Notunu güncelledim.']},
{id:'kapatirken',ad:'Kapatırken, 20.00',m:['Aletler dezenfekte, havlular ayrıldı.','Geciktiğim müşteri olduysa Sıla Hanım’a önceden söyledim.','Memnun kalmayan olduysa Ferdi ya da Sıla Hanım biliyor.']}
];

// Ürün uygulama kuralları (eski rehberdeki "Salon kuralları ve rutinler")
const KURAL=[
{id:'sekillendirici',ad:'Şekillendirici uygulama kuralları',oz:'Ne kadar, nereden başlayarak, ıslak mı kuru mu.',kat:['sekil'],ara:'pomad kil wax sprey köpük pudra force tutuş miktar nohut',bl:[{sira:['Kil, mat pomad ve wax kuru ya da havlu kurusu saça uygulanır.','Nohut tanesi kadar al, avuçta ısıt; enseden ve arkadan başla, en son öne ve perçeme gel.','Su bazlı pomad nemli saçta daha parlak, kuru saçta daha kontrollü sonuç verir.','Köpük, pudra ve kök ürünleri köke uygulanır; uçlara sürülmez.','Sprey her zaman en son adımdır, 25–30 cm uzaktan.','Tecni.Art kutusundaki "Force" tutuş gücüdür: 1 en hafif, 6 en güçlü.']}]},
{id:'bukle',ad:'Bukle rutini',oz:'Yıkamadan kurutmaya beş adım.',kat:['bukle'],ara:'kıvırcık dalgalı difüzör scrunch curl',bl:[{sira:['Nemlendirici bir şampuanla yıka: L\'Oréal Curl Expression veya Davines Momo.','Saç kremini parmakla açarak durula. Havluyla ovma, sıkarak suyunu al.','Saç ıslakken Davines Curl Building Serum\'u avuçta yay, aşağıdan yukarı sıkıştırarak (scrunch) uygula.','Ekstra tutuş için üstüne Curl Gel Oil, kabarma için Love Curl Cream ekle.','Difüzörle düşük ısıda kurut ya da kendi kurumaya bırak. Kuruduktan sonra tarak ve fırça yok.']}]},
{id:'proraso',ad:'Proraso: hangi renk kime, tıraş adımları',oz:'Yeşil normal, beyaz hassas, kırmızı sert sakal, mavi kuru cilt.',kat:['tiras','sakal'],ara:'yeşil beyaz kırmızı mavi seri kutu rengi hassas cilt sert sakal tıraş sırası',bl:[
 {renk:[['Yeşil','#3f7d4e','Okaliptüs ve mentol','Normal cilt, ferahlık; salonun standart serisi'],['Beyaz','#ffffff','Yulaf ve yeşil çay','Hassas, kolay tahriş olan cilt'],['Kırmızı','#a83a32','Shea yağı ve sandal ağacı','Sert, kalın sakal'],['Mavi','#3b6a9c','Aloe vera ve E vitamini','Koruma isteyen, kuru cilt']]},
 {h:'Tıraş adımları'},{sira:['Tıraş öncesi kremi: sakalı yumuşatır, cildi korur.','Tıraş kremi, sabun veya köpük ile köpürt.','Kesik olursa kesik jeli.','Tıraş sonrası losyon: ferahlatır, dezenfekte eder.','Tıraş sonrası balsam / nemlendirici.']}]},
{id:'onerme',ad:'Müşteriye ürün önerme',oz:'Sor, göster, tek cümleyle anlat.',kat:['all'],ara:'satış öneri evde kullanım satmak seri',bl:[{sira:['Tıraş sırasında saçını ya da sakalını evde nasıl şekillendirdiğini sor.','Kullandığın ürünün adını söyle, kutusunu göster, avucuna biraz koyup dokusunu hissettir.','Evde nasıl uygulanacağını tek cümleyle anlat: ne kadar, ne zaman, ıslak mı kuru mu.','Aynada sonucu göster: "Evde de böyle durur."','Tek ürün yerine seri öner: şampuan + saç kremi, sakal şampuanı + yağ. Fiyat için salondaki listeyi göster.']}]}
];
const EKLENECEK=['Perma ürünleri: marka ve ürünler','Keratin ürünleri: marka','Cilt bakımında kullanılan ürünler'];
if(typeof module!=='undefined')module.exports={KITAP,ANLAR,LISTE,KURAL,EKLENECEK};
