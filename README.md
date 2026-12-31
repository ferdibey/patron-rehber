Patron Rehber: Patron Erkek Kuaförü ekibinin telefonda kullandığı ürün rehberi, hizmet kitapçığı ve günlük liste.

- Ürün eklemek ya da değiştirmek: `urunler.js` (fotoğraf `img/<id>.jpg`). Yeni marka ürünler sayfasında kendiliğinden çıkar.
- Fiyatlar: hizmet ve ürün fiyatlarının hepsi `fiyat.js` içinde; birden çok boyu ya da ürünü olan kartta fiyatlar ürün sayfasında tek tek görünür. Değişince `python3 araclar/fiyat_pdf.py` ile PDF'i yenile.
- Günlük liste ve uygulama kuralları: `kitap.js`.
- Kitapçık: sayfa resimleri ve PDF `kitap/` klasöründe, başlıklar ve sayfa numaraları `kitap.js` içinde.
- Her değişiklikten sonra `node araclar/surum.js` çalıştır; telefonlar yeni sürümü bundan anlar.
