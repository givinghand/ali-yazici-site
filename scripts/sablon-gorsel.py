"""Şablon ekran görüntüleri: public/sablonlar/onizleme/<ad>.webp (liste), <ad>-1…3.webp (ayrıntı sayfası), <ad>-yakin.webp (listede başlık ve örnek satırlar).

Dosyalar soffice ile PDF'e çevrilir, seçilen sayfalar kırpılıp webp yazılır; ölçüler src/data/sablon-gorsel.json'a işlenir.
Kullanım: python3 scripts/sablon-gorsel.py [ad …]   ·   yalnız yakın önizlemeler: python3 scripts/sablon-gorsel.py --yakin
"""
import json, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageChops

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SAB = os.path.join(KOK, 'public', 'sablonlar'); ON = os.path.join(SAB, 'onizleme'); JS = os.path.join(KOK, 'src', 'data', 'sablon-gorsel.json')
# ad → (sayfa, gösterilecek yükseklik payı)
SEC = {
    'hakedis-icmal-sablonu': [('Hakediş raporu', 1), ('Yeşil defter', .62), ('Kesintiler', 1)],
    'gunluk-santiye-raporu-sablonu': [('Günlük rapor', 1), ('Aylık özet', 1), ('Bekleme', .4)],
    'nakit-akisi-s-egrisi-sablonu': [('Özet', 1), ('Nakit akışı', 1), ('Vade', 1)],
    'birim-fiyat-analizi-sablonu': [('Analiz 1', 1), ('Özet', 1), ('Teklif karşılaştırma', 1)],
    'metraj-cetveli-sablonu': [('Metraj', .55), ('Beton ve kalıp', .55), ('İcmal', .6)],
    'beton-dokum-onay-formu': [('Döküm raporu', 1), ('Onay ve izin', 1), ('Numune', 1)],
    'uc-haftalik-detay-plan-sablonu': [('Plan', .45), ('Ekip kapasitesi', .6), ('PPC', 1)],
    'kazanilmis-deger-evm-sablonu': [('Özet', 1), ('WBS durumu', .45), ('EVM', .6)],
    'ek-is-takip-tablosu': [('Özet', 1), ('Teklif formu', 1), ('Kayıt', .28)],
    'rfi-ve-dokuman-kayit-listesi': [('Özet', 1), ('RFI formu', 1), ('Güncel revizyonlar', .4)],
    'eksik-kusur-listesi': [('Özet', 1), ('Mahal matrisi', .45), ('Kabul durumu', 1)],
}

# Listedeki yakın önizleme: sütun başlıkları ile ilk örnek satırlar. ad → (kaçıncı ekran görüntüsü, üst kenar, yükseklik)
YAKIN = {
    'hakedis-icmal-sablonu': (2, 150, 262), 'gunluk-santiye-raporu-sablonu': (1, 290, 250), 'nakit-akisi-s-egrisi-sablonu': (2, 118, 236),
    'birim-fiyat-analizi-sablonu': (1, 310, 292), 'metraj-cetveli-sablonu': (2, 142, 290), 'beton-dokum-onay-formu': (2, 113, 272),
    'uc-haftalik-detay-plan-sablonu': (2, 148, 268), 'kazanilmis-deger-evm-sablonu': (2, 148, 250), 'ek-is-takip-tablosu': (2, 468, 340),
    'rfi-ve-dokuman-kayit-listesi': (3, 157, 226), 'eksik-kusur-listesi': (1, 397, 300),
}

# Sayılar ve tarihler Türkçe Excel'deki gibi görünsün
YEREL = '''<?xml version="1.0" encoding="UTF-8"?>
<oor:items xmlns:oor="http://openoffice.org/2001/registry" xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<item oor:path="/org.openoffice.Setup/L10N"><prop oor:name="ooSetupSystemLocale" oor:op="fuse"><value>tr-TR</value></prop></item>
</oor:items>'''

def kirp(im):
    """Beyaz kenarları atar, 14 px pay bırakır."""
    b = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).getbbox()
    return im.crop((max(0, b[0] - 14), max(0, b[1] - 14), min(im.width, b[2] + 14), min(im.height, b[3] + 14)))

def yaz(im, ad, gen=1400):
    if im.width != gen: im = im.resize((gen, round(im.height * gen / im.width)), Image.LANCZOS)
    im.save(os.path.join(ON, ad + '.webp'), 'WEBP', quality=82, method=6); return [im.width, im.height]

def yakin(ad):
    n, y, h = YAKIN[ad]; im = Image.open(os.path.join(ON, f'{ad}-{n}.webp')).convert('RGB').crop((0, y, 1240, y + h))
    im.save(os.path.join(ON, ad + '-yakin.webp'), 'WEBP', quality=84, method=6); return [n, im.width, im.height]

def isle(ad):
    with tempfile.TemporaryDirectory() as d:
        os.makedirs(f'{d}/p/user'); open(f'{d}/p/user/registrymodifications.xcu', 'w').write(YEREL)
        ort = {**os.environ, 'MAX_CONCURRENCY': '1'}
        subprocess.run(['soffice', f'-env:UserInstallation=file://{d}/p', '--headless', '--convert-to', 'pdf', '--outdir', d, os.path.join(SAB, ad + '.xlsx')], check=True, capture_output=True, env=ort)
        pdf = os.path.join(d, ad + '.pdf'); sayfa = subprocess.run(['pdftotext', '-layout', pdf, '-'], check=True, capture_output=True, text=True).stdout.split('\f'); cikti = []
        for i, (ws, pay) in enumerate(SEC[ad], 1):
            p = next(n for n, t in enumerate(sayfa, 1) if re.search(r'(^|\s)' + re.escape(ws) + r'(\s|$)', '\n'.join(t.rstrip().split('\n')[-3:])))   # ad alt bilgide
            subprocess.run(['pdftoppm', '-r', '190', '-f', str(p), '-l', str(p), '-singlefile', '-png', pdf, f'{d}/{i}'], check=True)
            im = Image.open(f'{d}/{i}.png').convert('RGB'); im = kirp(im.crop((0, 0, im.width, round(im.height * .945))))   # alt bilgi dışarıda
            if pay < 1: im = im.crop((0, 0, im.width, round(im.height * pay)))
            cikti.append([ws, *yaz(im, f'{ad}-{i}', 2000 if im.width > 1.6 * im.height else 1400)])
            if i == 1: ana = yaz(im.crop((0, 0, im.width, min(im.height, round(im.width * .62)))), ad)
        return ad, dict(ana=ana, sayfalar=cikti)

if __name__ == '__main__':
    secim = [a for a in sys.argv[1:] if a in SEC] or list(SEC); v = json.load(open(JS, encoding='utf8')) if os.path.exists(JS) else {}
    if '--yakin' not in sys.argv:
        with ThreadPoolExecutor(3) as h:
            for ad, x in h.map(isle, secim): v[ad] = x; print(ad, x['ana'])
    for ad in secim: v[ad]['yakin'] = yakin(ad)
    json.dump({a: v[a] for a in SEC if a in v}, open(JS, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
