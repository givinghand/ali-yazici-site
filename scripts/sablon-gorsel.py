"""Şablon ekran görüntüleri: public/sablonlar/onizleme/<ad>.webp (liste), <ad>-1…4.webp (ayrıntı sayfası), <ad>-yakin.webp (listede başlık ve örnek satırlar).
Her şablonun Türkçe ve İngilizce dosyası ayrı ayrı çekilir; <ad> o dilin dosya adıdır.

Dosyalar soffice ile PDF'e çevrilir, seçilen sayfalar kırpılıp webp yazılır; ölçüler src/data/sablon-gorsel.json'a işlenir.
Kullanım: python3 scripts/sablon-gorsel.py [ad …]   ·   yalnız yakın önizlemeler: python3 scripts/sablon-gorsel.py --yakin
"""
import json, os, re, subprocess, sys, tempfile, zipfile
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageChops

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sablon.ortak import AD_EN

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SAB = os.path.join(KOK, 'public', 'sablonlar'); ON = os.path.join(SAB, 'onizleme'); JS = os.path.join(KOK, 'src', 'data', 'sablon-gorsel.json')
SAYFA = json.load(open(os.path.join(KOK, 'src', 'data', 'sablon-sayfalar.json'), encoding='utf8'))
# ad → (sayfa, gösterilecek yükseklik payı)
SEC = {
    'hakedis-icmal-sablonu': [('Ön kapak', 1), ('Arka kapak', 1), ('İcmal', .62), ('Yeşil defter', .62)],
    'gunluk-santiye-raporu-sablonu': [('Günlük rapor', 1), ('Aylık özet', 1), ('Bekleme', .4)],
    'nakit-akisi-s-egrisi-sablonu': [('Özet', 1), ('Nakit akışı', 1), ('S-eğrisi', 1)],
    'birim-fiyat-analizi-sablonu': [('Analiz 1', 1), ('Özet', 1), ('Rayiç', .6)],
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
    'hakedis-icmal-sablonu': (4, 206, 262), 'gunluk-santiye-raporu-sablonu': (1, 397, 260), 'nakit-akisi-s-egrisi-sablonu': (2, 164, 236),
    'birim-fiyat-analizi-sablonu': (1, 424, 250), 'metraj-cetveli-sablonu': (2, 222, 260), 'beton-dokum-onay-formu': (2, 156, 250),
    'uc-haftalik-detay-plan-sablonu': (2, 231, 268), 'kazanilmis-deger-evm-sablonu': (2, 214, 250), 'ek-is-takip-tablosu': (2, 644, 300),
    'rfi-ve-dokuman-kayit-listesi': (3, 333, 290), 'eksik-kusur-listesi': (1, 420, 300),
}

# Sayılar ve tarihler Türkçe Excel'deki gibi görünsün
YEREL = '''<?xml version="1.0" encoding="UTF-8"?>
<oor:items xmlns:oor="http://openoffice.org/2001/registry" xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<item oor:path="/org.openoffice.Setup/L10N"><prop oor:name="ooSetupSystemLocale" oor:op="fuse"><value>%s</value></prop></item>
</oor:items>'''

def kirp(im):
    """Beyaz kenarları atar, 14 px pay bırakır."""
    b = ImageChops.difference(im, Image.new('RGB', im.size, 'white')).getbbox()
    return im.crop((max(0, b[0] - 14), max(0, b[1] - 14), min(im.width, b[2] + 14), min(im.height, b[3] + 14)))

def yaz(im, ad, gen=1400):
    if im.width != gen: im = im.resize((gen, round(im.height * gen / im.width)), Image.LANCZOS)
    im.save(os.path.join(ON, ad + '.webp'), 'WEBP', quality=82, method=6); return [im.width, im.height]

def yakin(id, ad):
    n, y, h = YAKIN[id]; im = Image.open(os.path.join(ON, f'{ad}-{n}.webp')).convert('RGB').crop((0, y, 1240, y + h))
    im.save(os.path.join(ON, ad + '-yakin.webp'), 'WEBP', quality=84, method=6); return [n, im.width, im.height]

def isle(is_):
    id, dil = is_; ad = AD_EN[id] if dil == 'en' else id
    with tempfile.TemporaryDirectory() as d:
        os.makedirs(f'{d}/p/user'); open(f'{d}/p/user/registrymodifications.xcu', 'w').write(YEREL % ('en-GB' if dil == 'en' else 'tr-TR'))
        ort = {**os.environ, 'MAX_CONCURRENCY': '1'}
        with zipfile.ZipFile(os.path.join(SAB, ad + '.xlsx')) as k, zipfile.ZipFile(f'{d}/{ad}.xlsx', 'w') as h:   # geçici kopyada alt bilgiye sayfa adı eklenir
            for n in k.namelist(): h.writestr(n, re.sub(rb'<oddFooter>.*?</oddFooter>', b'<oddFooter>&amp;C&amp;8&amp;A</oddFooter>', k.read(n)))
        subprocess.run(['soffice', f'-env:UserInstallation=file://{d}/p', '--headless', '--convert-to', 'pdf', '--outdir', d, f'{d}/{ad}.xlsx'], check=True, capture_output=True, env=ort)
        pdf = os.path.join(d, ad + '.pdf'); sayfa = subprocess.run(['pdftotext', '-layout', pdf, '-'], check=True, capture_output=True, text=True).stdout.split('\f'); cikti = []
        for i, (ws, pay) in enumerate(SEC[id], 1):
            if dil == 'en': ws = next(x['ad_en'] for x in SAYFA[id] if x['ad'] == ws)
            p = next(n for n, t in enumerate(sayfa, 1) if re.search(r'(^|\s)' + re.escape(ws) + r'(\s|$)', '\n'.join(t.rstrip().split('\n')[-3:])))   # ad alt bilgide
            subprocess.run(['pdftoppm', '-r', '190', '-f', str(p), '-l', str(p), '-singlefile', '-png', pdf, f'{d}/{i}'], check=True)
            im = Image.open(f'{d}/{i}.png').convert('RGB'); im = kirp(im.crop((0, 0, im.width, round(im.height * .945))))   # alt bilgi dışarıda
            if pay < 1: im = im.crop((0, 0, im.width, round(im.height * pay)))
            cikti.append([ws, *yaz(im, f'{ad}-{i}', 2000 if im.width > 1.6 * im.height else 1400)])
            if i == 1: ana = yaz(im.crop((0, 0, im.width, min(im.height, round(im.width * .62)))), ad)
        return id, dil, dict(ana=ana, sayfalar=cikti)

if __name__ == '__main__':
    secim = [a for a in sys.argv[1:] if a in SEC] or list(SEC); v = json.load(open(JS, encoding='utf8')) if os.path.exists(JS) else {}
    if '--yakin' not in sys.argv:
        with ThreadPoolExecutor(3) as h:
            for id, dil, x in h.map(isle, [(a, d) for a in secim for d in ('tr', 'en')]): v.setdefault(id, {})[dil] = x; print(id, dil, x['ana'])
    for id in secim:
        for dil, ad in (('tr', id), ('en', AD_EN[id])): v[id][dil]['yakin'] = yakin(id, ad)
    json.dump({a: v[a] for a in SEC if a in v}, open(JS, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
