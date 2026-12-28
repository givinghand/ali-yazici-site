"""Excel şablonlarının belge özelliklerini (yazar, başlık, konu, anahtar kelimeler) yazar.

Dosyanın içeriğine (hücreler, formüller, grafikler) dokunmaz; yalnız docProps/core.xml ve docProps/app.xml
yeniden yazılır ve hücrelerdeki eski site adresi güncellenir.
Kullanım: python3 scripts/xlsx-meta.py   (public/sablonlar/*.xlsx)
"""
import glob, os, re, shutil, sys, tempfile, zipfile
from datetime import datetime, timezone
from xml.sax.saxutils import escape

AUTHOR = 'Ali K. Yazıcı'
SITE = 'alikyazici.com'
OLD_SITES = ['givinghand.github.io/ali-yazici-site']

# Türkçe dosya adı → (Türkçe başlık, Türkçe anahtar kelimeler, İngilizce başlık, İngilizce anahtar kelimeler)
META = {
    'hakedis-icmal-sablonu': ('Hakediş dosyası şablonu', 'hakediş, hakediş icmali, yeşil defter, arka kapak, kesintiler, kümülatif hakediş', 'Progress payment file', 'progress payment, payment certificate, interim payment, measurement book, deductions'),
    'birim-fiyat-analizi-sablonu': ('Birim fiyat analizi şablonu', 'birim fiyat analizi, poz, rayiç', 'Unit rate analysis', 'unit rate analysis, build-up, estimating'),
    'metraj-cetveli-sablonu': ('Metraj cetveli şablonu', 'metraj, metraj cetveli, minha', 'Quantity take-off sheet', 'quantity take-off, measurement sheet, bill of quantities'),
    'gunluk-santiye-raporu-sablonu': ('Günlük şantiye raporu şablonu', 'günlük şantiye raporu, şantiye defteri', 'Daily site report', 'daily site report, site diary'),
    'beton-dokum-onay-formu': ('Beton döküm dosyası', 'beton döküm kontrol listesi, döküm onayı, numune', 'Concrete pour file', 'concrete pour checklist, pre-pour inspection, permit to pour'),
    'uc-haftalik-detay-plan-sablonu': ('3 haftalık detay plan', 'iş programı, detay plan, haftalık plan', 'Three-week look-ahead', 'look-ahead schedule, short-term planning, percent plan complete'),
    'nakit-akisi-s-egrisi-sablonu': ('Nakit akışı ve S-eğrisi şablonu', 'nakit akışı, S-eğrisi, finansman ihtiyacı', 'Cash flow and S-curve', 'cash flow, S-curve, financing need'),
    'kazanilmis-deger-evm-sablonu': ('Kazanılmış değer (EVM) şablonu', 'kazanılmış değer, EVM, CPI, SPI, EAC', 'Earned value analysis', 'earned value management, EVM, CPI, SPI, EAC'),
    'ek-is-takip-tablosu': ('Ek iş ve değişiklik dosyası', 'ek iş, yeni birim fiyat, değişiklik', 'Variation file', 'variation log, change order, additional work'),
    'rfi-ve-dokuman-kayit-listesi': ('RFI ve doküman kayıt listesi', 'RFI, doküman kontrolü, revizyon', 'RFI log and document register', 'RFI log, document register, document control, revisions'),
    'eksik-kusur-listesi': ('Eksik–kusur listesi', 'eksik kusur listesi, geçici kabul', 'Snag list', 'snag list, punch list, provisional acceptance'),
}
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sablon.ortak import AD_EN  # noqa: E402

TR_AD = {v: k for k, v in AD_EN.items()}


def core_xml(title, keywords, created, en):
    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    return ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
            '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" '
            'xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" '
            'xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">'
            f'<dc:title>{escape(title)}</dc:title>'
            f'<dc:subject>{escape(title)} · {SITE}</dc:subject>'
            f'<dc:creator>{escape(AUTHOR)}</dc:creator>'
            f'<cp:keywords>{escape(keywords)}</cp:keywords>'
            f'<dc:description>{escape(f"Free Excel template. https://{SITE}/en/templates/" if en else f"Ücretsiz Excel şablonu. https://{SITE}/sablonlar/")}</dc:description>'
            f'<cp:lastModifiedBy>{escape(AUTHOR)}</cp:lastModifiedBy>'
            f'<dc:language>{"en-GB" if en else "tr-TR"}</dc:language>'
            f'<dcterms:created xsi:type="dcterms:W3CDTF">{created}</dcterms:created>'
            f'<dcterms:modified xsi:type="dcterms:W3CDTF">{now}</dcterms:modified>'
            '</cp:coreProperties>')


APP_XML = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
           '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties" '
           'xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">'
           '<Application>Microsoft Excel</Application><DocSecurity>0</DocSecurity><ScaleCrop>false</ScaleCrop>'
           f'<Company>{escape(AUTHOR)}</Company><LinksUpToDate>false</LinksUpToDate>'
           f'<HyperlinkBase>https://{SITE}/</HyperlinkBase><SharedDoc>false</SharedDoc>'
           '<HyperlinksChanged>false</HyperlinksChanged><AppVersion>16.0300</AppVersion></Properties>')


def fix(path):
    name = os.path.basename(path); kok = re.sub(r'(-bos|-blank)?\.xlsx$', '', name); bos = kok + '.xlsx' != name
    en = kok in TR_AD; bt, ka, be, ke = META[TR_AD.get(kok, kok)]
    title, keywords = (be + (', blank' if bos else ''), ke) if en else (bt + (', boş sürüm' if bos else ''), ka)
    with zipfile.ZipFile(path) as z:
        items = [(i, z.read(i.filename)) for i in z.infolist()]
    old = dict((i.filename, b) for i, b in items).get('docProps/core.xml', b'').decode('utf8')
    m = re.search(r'<dcterms:created[^>]*>([^<]+)<', old)
    created = m.group(1) if m else datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    fd, tmp = tempfile.mkstemp(suffix='.xlsx'); os.close(fd)
    with zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as out:
        for info, data in items:
            if info.filename == 'docProps/core.xml':
                data = core_xml(title, keywords, created, en).encode('utf8')
            elif info.filename == 'docProps/app.xml':
                data = APP_XML.encode('utf8')
            elif info.filename.startswith('xl/') and info.filename.endswith('.xml'):
                text = data.decode('utf8')
                for o in OLD_SITES:
                    text = text.replace(o, SITE)
                data = text.encode('utf8')
            out.writestr(info, data)
    shutil.move(tmp, path)
    print('meta:', name)


if __name__ == '__main__':
    for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), '..', 'public', 'sablonlar', '*.xlsx'))):
        fix(f)
