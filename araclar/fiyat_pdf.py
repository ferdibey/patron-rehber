# Çalıştır: python3 araclar/fiyat_pdf.py   (önce: python3 -m pip install weasyprint)
# fiyat.js içindeki hizmet fiyatlarından tek sayfalık A5 PDF üretir; A4'e büyütülünce de düzgün basılır.
import html, json, pathlib, subprocess
from weasyprint import HTML
KOK = pathlib.Path(__file__).resolve().parent.parent
veri = json.loads(subprocess.check_output(['node', '-p', 'JSON.stringify(require("./fiyat.js").FIYAT)'], cwd=KOK, text=True))
satir = lambda a, f: f'<div class="r"><span>{html.escape(a)}</span><b>{html.escape(f)}</b></div>'
govde = ''.join(f'<h2>{html.escape(b["ad"])}</h2>' + ''.join(satir(*m) for m in b['m']) for b in veri)
yazi = ''.join(f'@font-face{{font-family:{a};font-weight:{w};src:url(font/{d}-{w}.woff2) format("woff2")}}' for a, d, w in
               [('Baslik', 'baslik', 500), ('Baslik', 'baslik', 600), ('Metin', 'metin', 400), ('Metin', 'metin', 600)])
sayfa = f'''<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Patron, Fiyat listesi</title><style>{yazi}
@page{{size:148mm 210mm;margin:11mm 15mm 0;background:#f6f4ee}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{font:400 11pt/1.25 Metin;color:#2b2d26}}
.ust{{font-size:9pt;font-weight:600;color:#7a4e33;margin-bottom:1.2mm}}
h1{{font:500 27pt/1.02 Baslik;color:#23261f;font-feature-settings:"lnum"}}
h2{{font:600 14.5pt/1.1 Baslik;color:#7a4e33;margin:3mm 0 .9mm}}
.r{{display:flex;justify-content:space-between;border-top:.25mm solid #d3d1c4;padding:.6mm 0 .7mm}}
b{{font-weight:600}}
.kdv{{margin-top:3.5mm;font-size:9.5pt;color:#5c5d53}}
</style></head><body><p class="ust">Patron Erkek Kuaförü</p><h1>Fiyat listesi</h1>{govde}<p class="kdv">Tüm fiyatlara KDV dahildir.</p></body></html>'''
hedef = KOK / 'fiyat'
hedef.mkdir(exist_ok=True)
belge = HTML(string=sayfa, base_url=str(KOK) + '/').render()
assert len(belge.pages) == 1, f'{len(belge.pages)} sayfa oldu, tek sayfaya sığmıyor'
belge.write_pdf(hedef / 'Patron-Fiyat-Listesi.pdf')
print('tek sayfa', sum(len(b['m']) for b in veri), 'satır')
