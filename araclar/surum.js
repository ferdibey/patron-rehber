// Çalıştır: node araclar/surum.js   (rehberde bir şey değişince, yayından önce)
// Çevrimdışı dosya listesini ve sürüm numarasını yeniler; telefonlar bu numaradan yeni sürümü anlar.
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const ust=path.join(__dirname,'..'),S=fs.existsSync(path.join(ust,'site'))?path.join(ust,'site'):ust;
const gez=d=>fs.readdirSync(path.join(S,d),{withFileTypes:true}).filter(f=>!f.name.startsWith('.')&&f.name!=='araclar').flatMap(f=>f.isDirectory()?gez(path.join(d,f.name)):[path.join(d,f.name)]);
const dosya=gez('').filter(f=>f!=='sw.js'&&f!=='README.md').sort();
const h=crypto.createHash('sha256');for(const f of dosya){h.update(f);h.update(fs.readFileSync(path.join(S,f)))}
const surum=h.digest('hex').slice(0,10);
const sw=fs.readFileSync(path.join(__dirname,'sw-sablon.js'),'utf8').replace('__SURUM__',surum).replace('__DOSYA__',JSON.stringify(['./',...dosya.filter(f=>!f.endsWith('.pdf'))]));
fs.writeFileSync(path.join(S,'sw.js'),sw);console.log(surum,dosya.length,'dosya');
