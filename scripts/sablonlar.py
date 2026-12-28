# Ücretsiz Excel şablonlarını iki dilde üretir (public/sablonlar): Türkçe <ad>.xlsx ve <ad>-bos.xlsx, İngilizce <en-ad>.xlsx ve <en-ad>-blank.xlsx.
# Türkçe sayfalar Türkçe dosyayı, öteki 6 dil İngilizce dosyayı indirir. Dil ortak.dil_sec ile seçilir.
# Kurgu scripts/sablon/ altında, her şablon ayrı dosyada. Site için sayfa listesi src/data/sablon-sayfalar.json'a yazılır.
# Kullanım: python3 scripts/sablonlar.py [şablon-adı …]   (openpyxl ve soffice gerekir)
import importlib, json, os, runpy, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sablon import deger, ortak

MODUL = ['hakedis', 'gunluk', 'nakit', 'birimfiyat', 'metraj', 'beton', 'lookahead', 'evm', 'ekis', 'rfi', 'kusur']
sec = [a for a in sys.argv[1:] if a in MODUL] or MODUL
yollar, sayfalar = [], {}
for m in sec:
    mod = importlib.import_module('sablon.' + m)
    for dil in ('en', 'tr'):
        ortak.dil_sec(dil)
        for ornek in (True, False):
            k = mod.kur(ornek); yollar.append(k.bitir())
    sayfalar[k.dosya] = [dict(ad=a.split('|')[0], ad_en=a.split('|')[1], tur=t, tr=x.split('|')[0], en=x.split('|')[1]) for a, t, x in k.sayfalar]
hesap = deger.hesapla(yollar); hata = []
for y in yollar:
    h = deger.isle(y, hesap[y]); hata += [(os.path.basename(y), *x) for x in h]; print(os.path.relpath(y), os.path.getsize(y) // 1024, 'KB')
JS = os.path.join(ortak.KOK, 'src', 'data', 'sablon-sayfalar.json')
eski = json.load(open(JS, encoding='utf8')) if os.path.exists(JS) else {}
json.dump({**eski, **sayfalar}, open(JS, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'xlsx-meta.py'), run_name='__main__')
if hata: print('HATALI HÜCRE', len(hata), hata[:20]); sys.exit(1)
