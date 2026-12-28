// Hizmet anlayışı: "Hizmet anlayışımız" kitapçığından (Aralık 2026). Metni değiştirince önce kitapçıkla karşılaştır.
// Blok türleri: p, h, soyle, soyleme, yaz, adim (numaralı), madde, saat, iki (iki liste), git (bağlantı)
// Metin içinde **kalın** yazılabilir. ara: aramada bulunsun diye eklenen kelimeler.
const HIZMET=[
{id:'karsilama',grup:'ziyaret',ad:'Karşılama ve ikram',oz:'10 saniyede selam, adıyla karşıla, ne içeceğini sor.',ara:'kapı hoş geldiniz selam kahve çay içecek yeni müşteri sürekli gelen hazırlık',bl:[
 {adim:[
  ['Gelmeden önce','Takvimde adına bak. Daha önce geldiyse geçen sefer ne yapıldığını hatırla. Koltuk, havlu ve aletler randevudan **5 dakika önce** hazır olsun.'],
  ['Kapı','İçeri girdiği ilk **10 saniyede** göz göze gel ve selam ver. Elin doluysa başınla işaret etmen yeter. Adını biliyorsan adıyla karşıla.'],
  ['İkram','Ne içeceğini sor. Nasıl içtiğini hatırlıyorsan söyle. Mini bakımla başlıyorsan bu soru zaten tanıtım cümlesinin içinde.']]},
 {soyle:['Hoş geldiniz. Soğuk kahveniz mi, yoksa bugün başka bir şey mi?'],et:'Sürekli gelene böyle söyle'},
 {git:['konusma','Sıradaki: makastan önce iki dakika']}]},

{id:'konusma',grup:'ziyaret',ad:'Makastan önce iki dakika',oz:'Dört soru sor, geri söyle, “evet”i duymadan başlama.',ara:'dört soru konuşma danışma istek model ne istiyor dinle sakal',bl:[
 {p:'Müşteriyi en çok üzen, çıkan tıraşın istediği tıraş olmamasıdır. O yüzden günün en önemli iki dakikası makas daha eline gelmeden geçer.'},
 {adim:[
  ['Bugün ne düşünüyorsunuz?','Fotoğrafı varsa göstersin. Yoksa sen model adı söyleme, onun anlatmasını bekle.'],
  ['Neresi kısalsın, neresi kalsın?','Numara ve parmakla konuş. Saçını tut, “buradan mı?” diye göster.'],
  ['Sabah saçınızı nasıl yapıyorsunuz?','Fön kullanmıyorsa saçın kendi yönüne oturan bir kesim öner.'],
  ['Geçen sefer içinize sinmeyen yer oldu mu?','Çoğu kişi sormazsan söylemez.']]},
 {p:'**Sakalda ayrıca:** kalacak uzunluk, yanak ve boyun çizgisi, bir de ürünlere hassasiyeti olup olmadığı. Hassasiyeti her gelişinde sor.'},
 {git:['geri-soyle','Sıradaki: geri söyle']}]},

{id:'geri-soyle',grup:'ziyaret',ad:'Geri söyle, onayını al',oz:'Kendi cümlenle özetle. Fotoğrafla ya da yapay zekâ görseliyle gelirse ne yapacağın da burada.',ara:'özet onay evet fotoğraf gösterirse yapay zeka görsel model yakışmaz yakışmayacaksa',bl:[
 {p:'Kendi cümlenle özetle. “Evet”i duymadan makineyi açma.'},
 {soyle:['Yanlar iki numara, üstten iki parmak alıyorum, enseyi doğal bırakıyorum. Doğru mu?']},
 {h:'Fotoğraf gösterirse'},{p:'Hangi ayrıntıyı beğendiğini sor: yanların kısalığı mı, üstün dokusu mu? Sonra kendi saçında nasıl duracağını anlat.'},
 {h:'Yapay zekâ fotoğrafıyla gelirse'},{p:'Artık geliyor. O saç gerçek değil. Gülme, “olmaz” deyip kapatma. Sevdiği yanı bul, kendi saçında yapabileceğini söyle.'},
 {soyle:['Bu görselde üst çok dolgun. Sizin saçınızda aynı havayı üstü biraz uzun bırakarak veririm.']},
 {h:'Yakışmayacaksa'},{p:'Bir kez açıkça söyle, önerini göster. Son karar onun.'},
 {git:['mini-bakim','Sıradaki: mini bakım']}]},

{id:'mini-bakim',grup:'ziyaret',ad:'Mini bakım',oz:'Yüze kil maskesi, ele peeling. Herkese, tıraştan önce ya da sonra.',ara:'kil maskesi el peelingi idm concept ritüel standart tanıtım cümlesi 5 dakika yıkama bekletme',bl:[
 {p:'Bizim imzamız, her müşteriye standart. Duruma göre **tıraştan önce ya da sonra** yapılır. Başlamadan önce mutlaka tanıt.'},
 {soyle:['Her müşterimize standart olarak sunduğumuz bir bakım ritüelimiz var. Yüzünüze kil maskesi, elinize peeling yapacağız. 5 dakika bekleyip sonrasında yıkayacağız. Beklerken ne içmek istersiniz?'],et:'Başlamadan böyle söyle'},
 {h:'Kil maskesi, yüze'},{p:'Ciltteki fazla yağı ve kiri çeker, gözenekleri temizler. Yüz daha mat ve ferah görünür.'},
 {h:'El peelingi, ele (IDM Concept)'},{p:'İçindeki taneciklerle ölü deriyi alır. El yumuşar, pürüzsüz ve bakımlı görünür.'},
 {h:'Dikkat et'},
 {madde:['**5 dakikayı geçirme.** Kil uzun kalırsa cildi kurutur.','**Hassasiyetini sor.** Yara, kesik ya da kızarıklık olan yere sürme.','**Tamamen yıka, kurula.** Sakal dibinde ve kulak önünde kil kalmasın.']},
 {git:['tiras','Sıradaki: tıraş, ayna, uğurlama']}]},

{id:'tiras',grup:'ziyaret',ad:'Tıraş, ayna, uğurlama',oz:'Yarısında bir kez aynaya baktır. Kalkmadan “değiştirmemi istediğiniz yer var mı?” diye sor.',ara:'kalkmadan önce ayna ense uğurlama kapı evde kullanım google yorumu yorum isteme telefon bitiş',bl:[
 {h:'Tıraş sırasında'},{p:'Yıkama, kesim, geçişler, ense. Yarısında **bir kez** dur ve aynaya baktır. Telefonun cebinde kalsın.'},
 {h:'Ayna'},{p:'İnsan bir ziyaretin en çok sonunu hatırlar, acele etme. Önü, yanları, enseyi göster. “Nasıl oldu?” dersen “iyi” der, geçer. Beğenmediği yeri söylemesini kolaylaştır.'},
 {soyle:['Değiştirmemi istediğiniz bir yer var mı?']},
 {h:'Evde kullanım'},{p:'Hangi ürünü ne kadar sürdüğünü göster. Emin değilsen bu rehberde ürünü ara. Bir kez öner, ısrar etme.'},
 {h:'Uğurlama'},{p:'Yüzünde ve ensesinde tek saç teli kalmasın, kapıya kadar geçir. Yeni randevu isterse Sıla Hanım’a yönlendir.'},
 {h:'Google yorumu'},{p:'Salonda yorum yazdırma, adının geçmesini isteme, karşılığında indirim ya da hediye verme. Google bunları yasaklıyor.'},
 {git:['begenmediyse','İçine sinmediyse ne yaparsın?']}]},

{id:'begenmediyse',grup:'ziyaret',ad:'İçine sinmediyse',oz:'Haklı çıkma, düzelt: dinle, hemen düzelt, haber ver.',ara:'beğenmedi memnun değil kalmadı şikayet kötü olmuş düzeltme ücretsiz 7 gün yanlış kesim kızgın',bl:[
 {p:'Beğenmediğini sana söyleyen müşteri bize ikinci bir şans veriyor.'},
 {adim:[
  ['Dinle','Sözünü kesme, savunma yapma. “Tam nerede?” diye sor.'],
  ['Hemen düzelt','Kalkmadan, aynı koltukta. Evde fark ettiyse **7 gün içinde** gelsin, ücretsiz düzeltiriz.'],
  ['Haber ver','Çözemiyorsan müşteri çıkmadan Ferdi’ye ya da Sıla Hanım’a söyle.'],
  ['Nota ekle','Neyi beğenmediğini yaz. Bir dahaki gelişinde ilk onu sor.']]},
 {soyle:['Haklısınız, sağ taraf dolgun kalmış. Hemen eşitliyorum.']},
 {soyleme:['Siz böyle istediniz.','Onu başka arkadaş kesmiş.']},
 {p:'**Kötü yorum gelirse** Ferdi’ye ilet, cevabı o verir.'}]},

{id:'saat',grup:'her',ad:'Gecikme ve randevu',oz:'Gecikeceksen hemen Sıla Hanım’a söyle, müşteriye o anlatır.',ara:'geciktim gecikiyorum geç kaldım kalacağım bekletme bekliyor 5 dakika 10 dakika 15 dakika müşteri gelmedi randevu değiştirme iptal saat dakik',bl:[
 {p:'Sitemizde “Bekleme yok, randevuyla dakik servis” yazıyor.'},
 {h:'Geciken biz olursak'},{p:'Müşteriye sen anlatma. Sıla Hanım’a söyle, müşteriye o anlatır.'},
 {saat:[
  ['5 dakika','gecikeceksen','Hemen Sıla Hanım’a söyle. Kaç dakika olduğunu net ver, “birazdan” bir süre değildir.'],
  ['10 dakika','ve üstü','Yine Sıla Hanım’a söyle. Beklemek mi, başka saat mi, boştaki usta mı, müşteriyle o konuşur.']]},
 {p:'Geciktin diye elini hızlandırma. Bizde “hızlıca bitsin, sıradaki gelsin” yok.'},
 {h:'Geciken o olursa'},
 {saat:[
  ['10. dakika','hâlâ gelmediyse','Sıla Hanım’a haber ver.'],
  ['15. dakika','ve sonrası','Sıradaki müşterinin saatini bozma. Kalan sürede ne yetişeceğine Sıla Hanım’la karar ver.']]},
 {h:'Randevu kimde?'},{p:'Randevu ve randevu mesajları tek yerde: **Sıla Hanım’da.** Müşteri sana saat sorarsa ya da değiştirmek isterse söz verme, Sıla Hanım’a yönlendir.'}]},

{id:'temizlik',grup:'her',ad:'Temizlik',oz:'Paketi müşterinin önünde aç. Görmediği temizlik yok sayılır.',ara:'hijyen steril paket havlu jilet ustura dezenfekte kesik kan eldiven yere düşen alet yara kızarıklık önlük',bl:[
 {p:'Paketi arkada açarsan temizdir ama müşteri bilmez. Önünde aç.'},
 {iki:[['Müşteriden önce',['Ellerini yıka.','Temiz havlu, temiz önlük.','Makas, tarak ve makine başlığı temiz ve dezenfekte.','Usturaya yeni jilet, önünde tak.','Manikür ve pedikürde steril paketi önünde aç.']],
       ['Müşteriden sonra',['Yerdeki saçı hemen topla.','Koltuğu, tezgâhı, aynayı sil.','Kirli havluyu ayrı yere koy.','Aletleri temizle, dezenfekte et.','Tek kullanımlık ne varsa at.']]]},
 {h:'Üç kırmızı çizgi'},
 {madde:['**Yere düşen alet** dezenfekte edilmeden müşteriye değmez.','**Kesik olursa** dur, söyle, eldivenini tak ve temizle. O aleti kenara ayır.','**Yara ya da kızarıklık görürsen** oradan ustura geçirme, müşteriye söyle.']}]},

{id:'sohbet',grup:'her',ad:'Sohbet ve mahremiyet',oz:'Sohbeti o açar. Koltukta konuşulan koltukta kalır.',ara:'konuşma sessizlik gizlilik dedikodu siyaset din para özel oda sakin',bl:[
 {p:'Müşterilerimizin çoğu bütün gün insanlarla konuşan iş insanları. Kimi sohbet ister, kimi gözünü kapatıp dinlenmek. İki soruna kısa cevap veriyorsa cevabını almışsındır: sessizlik istiyor.'},
 {h:'Duyduğun orada kalır'},{p:'Koltukta duyduğunu başka müşteriye, arkadaşına ya da evde anlatma. Kimin geldiğini de. Bu, buradan ayrıldıktan sonra da geçerli; kişisel bilgide kanun da böyle diyor.'},
 {h:'Sen açma'},{p:'Para, siyaset, din, aile, sağlık. Dökülme, beyaz, kilo da öyle: o sormadıkça yorum yok.'},
 {soyle:['Üst taraf ince telli. Bu boyda bırakırsak daha dolgun durur.']},
 {soyleme:['Sizin saç baya dökülmüş.']},
 {h:'Özel oda'},{p:'Daha sakin bir yer isteyene göster. Ücretinin ayrı olduğunu baştan söyle, ısrar etme.'}]},

{id:'fotograf',grup:'her',ad:'Fotoğraf izni',oz:'Çekmeden önce sor, paylaşmak için ayrıca yazılı izin al.',ara:'instagram paylaşım video çekim whatsapp onay izin çocuk fotoğrafı kvkk',bl:[
 {p:'**Çekmeden önce sor. Paylaşmak için ayrıca sor** ve cevabı WhatsApp’tan yazılı al. “Hayır” dediyse konu kapanır. Çocuksa izni anne babası verir. Kendi hesabın için de kural aynı.'},
 {yaz:'Tıraşınızın fotoğrafını Patron’un Instagram hesabında paylaşmak isteriz. Uygunsa “onaylıyorum” yazmanız yeterli. İstediğiniz zaman kaldırırız.',et:'WhatsApp’tan böyle yaz'}]},

{id:'bes-soz',grup:'basla',ad:'Beş sözümüz',oz:'Dinleriz, saatine uyarız, mini bakım yaparız, temizliği gösteririz, koltukta kalır.',ara:'kurallar ilke değerler',bl:[
 {p:'Patron’a gelen biri iyi tıraş olacağını bilerek gelir. Onu bir daha getiren, tıraşın etrafındaki her şeydir. Kapıdan çıkarken şunu düşünsün: beni dinlediler, beni bekletmediler, her yer tertemizdi.'},
 {adim:[
  ['Önce dinleriz, sonra keseriz','Makası eline almadan ne istediğini anlar, ona geri söyler, onayını alırız.','konusma'],
  ['Randevu saatine uyarız','Gecikeceksek Sıla Hanım’a söyleriz, müşteriye o anlatır.','saat'],
  ['Mini bakım herkese yapılır','Yüze kil maskesi, ele peeling. Duruma göre tıraştan önce ya da sonra. Bu bizim imzamız.','mini-bakim'],
  ['Temizliği gösteririz','Steril paket, temiz havlu, yıkanmış el: hepsi müşterinin gözünün önünde.','temizlik'],
  ['Koltukta konuşulan koltukta kalır','Sohbeti de sessizliği de müşteri seçer.','sohbet']]}]},

{id:'ilk-hafta',grup:'basla',ad:'İlk haftan',oz:'Yeni başladıysan altı günlük plan.',ara:'yeni başlayan çalışan eğitim deneme stajyer plan gün',bl:[
 {p:'Tıraşı biliyorsun. Bu hafta bizim müşterimizi ve düzenimizi öğreniyorsun. Her gün bir şeye özellikle dikkat et.'},
 {saat:[
  ['1. gün','izle','Bir müşteriyi kapıdan uğurlamaya kadar izle. Mini bakımı uygulamalı öğren. Patron Rehber’i telefonuna kur.'],
  ['2. gün','karşıla','Kapıyı ve ikramı sen üstlen. Gelenlerin adını öğren.'],
  ['3. gün','sor','Her müşteride dört soruyu sor ve geri söyle. Eskilerden biri yanında dinlesin.'],
  ['4. gün','bitir','Mini bakımı kendi cümlesiyle tanıt. Ayna ve evde kullanımı atlama.'],
  ['5. gün','prova yap','“Böyle olunca” listesinden üç durum seç. Bir arkadaşın müşteri olsun, sen cevap ver.'],
  ['6. gün','konuş','Ferdi’yle on beş dakika otur: ne rahat gitti, ne zor geldi, burada hangi kural işlemiyor?']]},
 {p:'Müşteri senin yeni olduğunu sorarsa saklama.'},
 {soyle:['Evet, bu hafta başladım. Sizi iyi dinleyeceğim.'],et:'Bu kadarı yeter'}]}
];

// Gerçek durumlar: başlık, cevap, varsa söylenecek cümle, arama kelimeleri
const DURUM=[
{id:'yakisani-yap',ad:'“Bana yakışanı yap” dedi',p:'Tek başına karar verme, iki seçenek sun.',soyle:'Yanları kısaltıp üstü bırakabiliriz ya da hepsini dengeli alırız. Hangisi size yakın?',ara:'sen bilirsin karar model öneri'},
{id:'telefonu-caldi',ad:'Tıraşın ortasında telefonu çaldı',p:'Makineyi kapat, bir adım geri çekil, bekle. Konuşmaya bakma, bitince kaldığın yerden sessizce devam et.',ara:'telefon arama konuşuyor'},
{id:'baska-usta',ad:'Başka ustanın müşterisi sana oturdu',p:'Notuna bak, sonra yine dört soruyu sor. Önceki tıraş için “yanlış kesmiş” deme.',soyle:'Geçen seferkinin aynısı mı olsun, değiştirmek istediğiniz yer var mı?',ara:'farklı usta başkasının müşterisi'},
{id:'aynada-sustu',ad:'Aynaya baktı ve sustu',p:'Susmak beğendi demek değildir. Belirli bir yer göster.',soyle:'Şakakları biraz daha alayım mı, böyle mi kalsın?',ara:'sessiz tepki vermedi'},
{id:'cocuk',ad:'Çocuğunu da kestirmek istiyor',p:'Çocuk tıraşı hizmetimiz değil. Söz verme, Ferdi’ye sor.',ara:'çocuk tıraşı oğlu bebek küçük'},
{id:'ek-islem',ad:'Araya ek bir işlem girecek',p:'Kaş, bakım, boya: ne olursa olsun önce ücretini söyle, sonra başla. Koltukta sürpriz ücret çıkmaz.',ara:'kaş bakım boya ek ücret ilave'},
{id:'fiyat',ad:'Fiyatı sordu',p:'Sitedeki fiyatı söyle, KDV dahil olduğunu ekle. Pazarlığa da savunmaya da girme. Bilmiyorsan bakıp söyle, tahmin yürütme.',link:['https://www.patronerkekkuaforu.com/fiyatlar','Sitedeki fiyatları aç'],ara:'fiyat ne kadar ücret kaç para pahalı indirim pazarlık kdv tl'},
{id:'iki-musteri',ad:'İki müşteri aynı anda geldi',p:'İkisine de selam ver, kendi müşterini al. Diğerini ayakta bırakma, yer göster ve ustasına haber ver.',ara:'aynı anda kalabalık sıra bekleyen'},
{id:'randevusuz',ad:'Randevusuz biri geldi',p:'Kapıdan çevirme. İçeri al, oturt ve Sıla Hanım’a yönlendir. Takvime o bakar.',ara:'randevusu yok boş yer walk in kapıdan'},
{id:'baska-kuafor',ad:'Başka bir kuaförü kötülüyor',p:'Katılma, ekleme yapma. Konuyu kendi saçına getir.',soyle:'Bugün nasıl olsun istersiniz?',ara:'rakip berber kötülüyor dedikodu'},
{id:'bize-kizgin',ad:'Bizden birine kızgın',p:'Tarafını tutma, arkadaşını da harcama. Dinle, düzeltilecek şey varsa düzelt, kapanmadan Ferdi’ye ya da Sıla Hanım’a haber ver.',ara:'sinirli şikayet kavga tartışma öfkeli'},
{id:'bilmiyorsun',ad:'Ne yapacağını bilmiyorsun',p:'Sor. Sormak ayıp değil, uydurmak ayıp.',soyle:'Hemen öğrenip geliyorum.',ara:'emin değilim bilmiyorum soru'}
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
if(typeof module!=='undefined')module.exports={HIZMET,DURUM,LISTE,KURAL,EKLENECEK};
