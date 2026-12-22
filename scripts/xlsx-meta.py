"""Excel şablonlarının belge özelliklerini (yazar, başlık, konu, anahtar kelimeler) yazar.

Dosyanın içeriğine (hücreler, formüller, grafikler) dokunmaz; yalnız docProps/core.xml ve docProps/app.xml
yeniden yazılır ve hücrelerdeki eski site adresi güncellenir.
Kullanım: python3 scripts/xlsx-meta.py   (public/sablonlar/*.xlsx)
"""
import glob, os, re, shutil, tempfile, zipfile
from datetime import datetime, timezone
from xml.sax.saxutils import escape

AUTHOR = 'Ali K. Yazıcı'
SITE = 'alikyazici.com'
OLD_SITES = ['givinghand.github.io/ali-yazici-site']

# sablonlar.ts ile aynı sıra ve adlar
META = {
    'hakedis-icmal-sablonu.xlsx': ('Hakediş dosyası şablonu / Progress payment file', 'hakediş, hakediş icmali, yeşil defter, ataşman, arka kapak, kümülatif hakediş, progress payment, interim payment'),
    'birim-fiyat-analizi-sablonu.xlsx': ('Birim fiyat analizi şablonu / Unit rate analysis', 'birim fiyat analizi, poz, rayiç, unit rate analysis, estimating'),
    'metraj-cetveli-sablonu.xlsx': ('Metraj cetveli şablonu / Quantity take-off sheet', 'metraj, metraj cetveli, minha, quantity take-off, measurement sheet'),
    'gunluk-santiye-raporu-sablonu.xlsx': ('Günlük şantiye raporu şablonu / Daily site report', 'günlük şantiye raporu, şantiye defteri, daily site report, site diary'),
    'beton-dokum-onay-formu.xlsx': ('Beton döküm dosyası / Concrete pour file', 'beton döküm kontrol listesi, döküm onayı, concrete pour checklist, pre-pour inspection'),
    'uc-haftalik-detay-plan-sablonu.xlsx': ('Üç haftalık detay plan / Three-week look-ahead', 'iş programı, detay plan, look-ahead schedule, short-term planning'),
    'nakit-akisi-s-egrisi-sablonu.xlsx': ('Nakit akışı ve S-eğrisi şablonu / Cash flow and S-curve', 'nakit akışı, S-eğrisi, finansman ihtiyacı, cash flow, S-curve'),
    'kazanilmis-deger-evm-sablonu.xlsx': ('Kazanılmış değer (EVM) şablonu / Earned value analysis', 'kazanılmış değer, EVM, CPI, SPI, EAC, earned value management'),
    'ek-is-takip-tablosu.xlsx': ('Ek iş ve değişiklik dosyası / Variation file', 'ek iş, yeni birim fiyat, değişiklik, variation log, change order'),
    'rfi-ve-dokuman-kayit-listesi.xlsx': ('RFI ve doküman kayıt listesi / RFI log and document register', 'RFI, doküman kontrolü, revizyon, document register, document control'),
    'eksik-kusur-listesi.xlsx': ('Eksik–kusur listesi / Snag list', 'eksik kusur listesi, geçici kabul, snag list, punch list'),
}


def core_xml(title, keywords, created):
    now = datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    return ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n'
            '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" '
            'xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" '
            'xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">'
            f'<dc:title>{escape(title)}</dc:title>'
            f'<dc:subject>{escape(title.split(" / ")[0])} · {SITE}</dc:subject>'
            f'<dc:creator>{escape(AUTHOR)}</dc:creator>'
            f'<cp:keywords>{escape(keywords)}</cp:keywords>'
            f'<dc:description>{escape(f"Ücretsiz Excel şablonu. Free Excel template. https://{SITE}/sablonlar/")}</dc:description>'
            f'<cp:lastModifiedBy>{escape(AUTHOR)}</cp:lastModifiedBy>'
            '<dc:language>tr-TR</dc:language>'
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
    name = os.path.basename(path)
    bos = name.endswith('-bos.xlsx')
    title, keywords = META.get(name.replace('-bos', ''), (name.rsplit('.', 1)[0].replace('-', ' ').capitalize(), 'inşaat, şablon'))
    if bos: tr, en = title.split(' / '); title = f'{tr}, boş sürüm / {en}, blank'
    with zipfile.ZipFile(path) as z:
        items = [(i, z.read(i.filename)) for i in z.infolist()]
    old = dict((i.filename, b) for i, b in items).get('docProps/core.xml', b'').decode('utf8')
    m = re.search(r'<dcterms:created[^>]*>([^<]+)<', old)
    created = m.group(1) if m else datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')
    fd, tmp = tempfile.mkstemp(suffix='.xlsx'); os.close(fd)
    with zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as out:
        for info, data in items:
            if info.filename == 'docProps/core.xml':
                data = core_xml(title, keywords, created).encode('utf8')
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
