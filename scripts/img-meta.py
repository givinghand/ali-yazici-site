"""Görsellere gömülü açıklama ve künye (XMP) yazar: başlık, açıklama, anahtar kelimeler, hak sahibi.

Görüntü verisi yeniden sıkıştırılmaz; WebP'de XMP parçası, PNG'de iTXt parçası eklenir ya da yenilenir.
Kaynaklar:
  public/gorseller/yazilar/*.webp   → src/data/post-images.json (alt metin) + yazının başlığı ve etiketleri
  public/gorseller/projeler/*.webp  → src/data/media.json (alt metin, sahibi, kaynak)
  public/gorseller/okullar/*.webp   → src/data/schools.ts (künye)
  public/og/*.png, public/og.png, public/sozluk/**.png → derlenmiş sayfaların başlık ve açıklaması (önce `npm run build`)
  asrs, şablon önizlemesi, portre ve künyesi elle olmayan yazı görselleri → derlenmiş sayfalardaki alt metin
Kullanım: python3 scripts/img-meta.py   (yeni görsel ya da paylaşım görseli eklendikten sonra)
"""
import glob, html, json, os, re, struct, zlib
from datetime import date

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SITE = 'https://alikyazici.com'
ME = 'Ali K. Yazıcı'
YEAR = date.today().year
J = lambda *p: os.path.join(ROOT, *p)
X = lambda s: html.escape(str(s), quote=True)


def xmp(title=None, desc=None, subject=(), creator=None, rights=None, credit=None, web=None, marked=None, place=None):
    def alt(tag, v):
        if not v: return ''
        if isinstance(v, str): v = {'x-default': v}
        items = ''.join(f'<rdf:li xml:lang="{k}">{X(t)}</rdf:li>' for k, t in v.items() if t)
        return f'<{tag}><rdf:Alt>{items}</rdf:Alt></{tag}>'
    body = alt('dc:title', title) + alt('dc:description', desc) + alt('dc:rights', rights)
    if creator: body += f'<dc:creator><rdf:Seq><rdf:li>{X(creator)}</rdf:li></rdf:Seq></dc:creator>'
    if subject: body += '<dc:subject><rdf:Bag>' + ''.join(f'<rdf:li>{X(s)}</rdf:li>' for s in subject) + '</rdf:Bag></dc:subject>'
    if credit: body += f'<photoshop:Credit>{X(credit)}</photoshop:Credit>'
    if web: body += f'<xmpRights:WebStatement>{X(web)}</xmpRights:WebStatement>'
    if marked is not None: body += f'<xmpRights:Marked>{"True" if marked else "False"}</xmpRights:Marked>'
    if place: body += f'<photoshop:City>{X(place["city"])}</photoshop:City><photoshop:Country>{X(place["country"])}</photoshop:Country>'
    if creator == ME: body += f'<Iptc4xmpCore:CreatorContactInfo rdf:parseType="Resource"><Iptc4xmpCore:CiUrlWork>{SITE}/</Iptc4xmpCore:CiUrlWork></Iptc4xmpCore:CreatorContactInfo>'
    return ('<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?>'
            '<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">'
            '<rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" '
            'xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/" xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/" '
            'xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/">'
            f'{body}</rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>').encode('utf8')


def webp_set_xmp(path, packet):
    b = open(path, 'rb').read()
    assert b[:4] == b'RIFF' and b[8:12] == b'WEBP', path
    chunks, i = [], 12
    while i < len(b):
        tag, n = b[i:i + 4], struct.unpack('<I', b[i + 4:i + 8])[0]
        chunks.append([tag, b[i + 8:i + 8 + n]]); i += 8 + n + (n & 1)
    chunks = [c for c in chunks if c[0] != b'XMP ']
    if chunks[0][0] != b'VP8X':
        from PIL import Image
        im = Image.open(path); w, h = im.size
        flags = 0x10 if im.mode in ('RGBA', 'LA') or chunks[0][0] == b'VP8L' and 'A' in im.mode else 0
        chunks.insert(0, [b'VP8X', bytes([flags, 0, 0, 0]) + (w - 1).to_bytes(3, 'little') + (h - 1).to_bytes(3, 'little')])
    v = bytearray(chunks[0][1]); v[0] |= 0x04; chunks[0][1] = bytes(v)
    chunks.append([b'XMP ', packet])
    out = b''.join(t + struct.pack('<I', len(d)) + d + (b'\0' if len(d) & 1 else b'') for t, d in chunks)
    open(path, 'wb').write(b'RIFF' + struct.pack('<I', len(out) + 4) + b'WEBP' + out)


def png_set_xmp(path, packet):
    b = open(path, 'rb').read()
    assert b[:8] == b'\x89PNG\r\n\x1a\n', path
    out, i = [b[:8]], 8
    while i < len(b):
        n = struct.unpack('>I', b[i:i + 4])[0]; tag = b[i + 4:i + 8]; data = b[i + 8:i + 8 + n]
        whole = b[i:i + 12 + n]; i += 12 + n
        if tag == b'iTXt' and data.startswith(b'XML:com.adobe.xmp\0'): continue
        if tag == b'IEND':
            d = b'XML:com.adobe.xmp\0\0\0\0\0' + packet
            out.append(struct.pack('>I', len(d)) + b'iTXt' + d + struct.pack('>I', zlib.crc32(b'iTXt' + d) & 0xffffffff))
        out.append(whole)
    open(path, 'wb').write(b''.join(out))


def jpg_set_xmp(path, packet):
    b = open(path, 'rb').read()
    assert b[:2] == b'\xff\xd8', path
    ns = b'http://ns.adobe.com/xap/1.0/\0'
    out, i = [b[:2]], 2
    while b[i] == 0xff and 0xe0 <= b[i + 1] <= 0xef:  # APPn parçaları; eski XMP atlanır
        n = struct.unpack('>H', b[i + 2:i + 4])[0]
        if not (b[i + 1] == 0xe1 and b[i + 4:i + 4 + len(ns)] == ns): out.append(b[i:i + 2 + n])
        i += 2 + n
    out.append(b'\xff\xe1' + struct.pack('>H', len(ns) + len(packet) + 2) + ns + packet)
    open(path, 'wb').write(b''.join(out) + b[i:])


SET = {'.webp': webp_set_xmp, '.png': png_set_xmp, '.jpg': jpg_set_xmp}
DILLER = ('tr', 'en', 'de', 'fr', 'es', 'ar', 'ru')
SITE_KLASOR = ('gorseller/asrs/', 'gorseller/yazilar/', 'gorseller/kisi/', 'sablonlar/onizleme/')  # sitenin kendi görselleri


def sayfalardan(yazilmis):
    """Elle künyesi olmayan görseller: derlenmiş sayfalardaki alt metinler ve sayfa adresi."""
    alts, urls = {}, {}
    for h in sorted(glob.glob(J('dist', '**', 'index.html'), recursive=True)):
        t = open(h, encoding='utf8').read()
        if re.search(r'http-equiv="refresh"|name="robots" content="[^"]*noindex', t): continue
        lang = re.search(r'<html lang="([a-z]{2})"', t)
        can = re.search(r'<link rel="canonical" href="([^"]+)"', t)
        if not lang or not can: continue
        for tag in re.findall(r'<img\b[^>]*>', t):
            src = re.search(r'\ssrc="/([^"?]+)"', tag)
            alt = re.search(r'\salt="([^"]+)"', tag)
            if not src or not alt or not src.group(1).startswith(SITE_KLASOR): continue
            alts.setdefault(src.group(1), {}).setdefault(lang.group(1), html.unescape(alt.group(1)))
            urls.setdefault(src.group(1), {}).setdefault(lang.group(1), html.unescape(can.group(1)))
    # Paylaşım için ayrı duran JPG portre (yapısal veride kişi görseli)
    ad = {d: 'Ali Kasım Yazıcı' for d in ('tr', 'en')}
    alts['gorseller/kisi/ali-kasim-yazici.jpg'] = ad
    urls['gorseller/kisi/ali-kasim-yazici.jpg'] = {'tr': SITE + '/hakkimda/', 'en': SITE + '/en/about/'}
    n = 0
    for rel, a in alts.items():
        u = urls[rel]
        sira = [d for d in DILLER if d in a]
        ana = 'tr' if 'tr' in a else sira[0]
        nm = {'x-default': a[ana], **{d: a[d] for d in sira}}
        p = xmp(title=nm, desc=nm, creator=ME, rights=f'© {YEAR} {ME}' if '/kisi/' in rel else None, web=u.get(ana),
                subject=['inşaat', 'construction'])
        govde, ext = os.path.splitext(rel)
        govde = re.sub(r'-(800|900)$', '', govde)
        # Şablonun genel önizlemesi (…-yakin yanındaki eksiz dosya) aynı açıklamayı alır
        adlar = [govde + suf + ext for suf in ('', '-800', '-900')] + ([govde[:-6] + ext] if govde.endswith('-yakin') else [])
        for yol in adlar:
            f = J('public', yol)
            if os.path.exists(f) and f not in yazilmis and ext in SET:
                SET[ext](f, p); yazilmis.add(f); n += 1
    return n


def front(md):
    s = open(md, encoding='utf8').read()
    t = re.search(r'^title:\s*["\']?(.+?)["\']?\s*$', s, re.M)
    g = re.search(r'^tags:\s*\[(.*?)\]', s, re.M)
    tags = [x.strip().strip('"\'') for x in g.group(1).split(',')] if g else []
    return (t.group(1) if t else ''), [x for x in tags if x]


def main():
    n = 0
    yazilmis = set()
    # Yazı fotoğrafları
    posts = json.load(open(J('src/data/post-images.json'), encoding='utf8'))
    for slug, imgs in posts.items():
        ttr, tags = front(J('src/content/yazilar', slug + '.md'))
        en_md = J('src/content/yazilar/en', slug + '.md')
        ten = front(en_md)[0] if os.path.exists(en_md) else ''
        for im in imgs:
            p = xmp(title={'x-default': im['tr'], 'tr-TR': im['tr'], 'en-GB': im['en']},
                    desc={'x-default': f"{im['tr']} · {ttr}", 'tr-TR': f"{im['tr']} · {ttr}", 'en-GB': f"{im['en']} · {ten or ttr}"},
                    subject=tags, web=f'{SITE}/yazilar/{slug}/')
            for suf in ('', '-800'):
                f = J('public/gorseller/yazilar', im['f'] + suf + '.webp')
                if os.path.exists(f): webp_set_xmp(f, p); yazilmis.add(f); n += 1
    # Proje görselleri
    media = json.load(open(J('src/data/media.json'), encoding='utf8'))
    for key, m in media.items():
        a = m.get('alt', {}); author = m.get('author') or ''
        rights = f"{m['license']} · {author}" if m.get('license') else f'© {author}'
        p = xmp(title={'x-default': a.get('tr', ''), 'tr-TR': a.get('tr', ''), 'en-GB': a.get('en', '')},
                desc={'x-default': (m.get('caption') or a).get('tr', ''), 'tr-TR': (m.get('caption') or a).get('tr', ''), 'en-GB': (m.get('caption') or a).get('en', '')},
                creator=author or None, rights=rights, credit=author or None, web=m.get('source') or None, marked=not m.get('license'), place=m.get('place'))
        for f in glob.glob(J('public/gorseller/projeler', key + '-*.webp')): webp_set_xmp(f, p); yazilmis.add(f); n += 1
    # Okul fotoğrafları
    s = open(J('src/data/schools.ts'), encoding='utf8').read()
    for ntr, nen, photo, credit in re.findall(r"names: \['([^']+)'(?:, '([^']+)')?\].*?photo: '([^']+)'.*?credit: \{ tr: '[^']*', en: '([^']+)'", s, re.S):
        nm = {'x-default': ntr, 'tr-TR': ntr, 'en-GB': nen or ntr}
        p = xmp(title=nm, desc=nm, rights=credit, credit=credit, marked=False)
        for f in glob.glob(J('public/gorseller/okullar', photo + '-*.webp')): webp_set_xmp(f, p); yazilmis.add(f); n += 1
    # Paylaşım görselleri: derlenmiş sayfadaki og:image → sayfa başlığı ve açıklaması
    pages = {}
    # Malzeme grubu sayfaları sona: aynı çizimi terimin kendi sayfası adlandırır
    for h in sorted(glob.glob(J('dist', '**', 'index.html'), recursive=True), key=lambda x: ('yapi-malzemeleri' in x or 'building-materials' in x, x)):
        t = open(h, encoding='utf8').read(60000)
        img = re.search(r'<meta property="og:image" content="(?:https://alikyazici\.com)?(/(?:og|sozluk)[^"]*\.png)"', t)
        if not img or img.group(1) in pages: continue
        tit = re.search(r'<meta property="og:title" content="([^"]*)"', t)
        des = re.search(r'<meta property="og:description" content="([^"]*)"', t)
        url = re.search(r'<meta property="og:url" content="([^"]*)"', t)
        pages[img.group(1)] = (html.unescape(tit.group(1)) if tit else ME, html.unescape(des.group(1)) if des else '', url.group(1) if url else SITE + '/')
    for rel, (tit, des, url) in pages.items():
        f = J('public', rel.lstrip('/'))
        if not os.path.exists(f): continue
        png_set_xmp(f, xmp(title=tit, desc=des, creator=ME, rights=f'© {YEAR} {ME}', credit=ME, web=url, marked=True,
                           subject=['Ali K. Yazıcı', 'inşaat mühendisi', 'civil engineer']))
        n += 1
    n += sayfalardan(yazilmis)
    print('img-meta:', n, 'dosya')


if __name__ == '__main__':
    main()
