"""Formüllerin hesaplanmış değerini dosyaya yazar; önizleme yapan uygulamalar (telefon, e-posta) boş hücre göstermez.

LibreOffice kopya üzerinde hesaplar, yalnız değerler asıl dosyaya işlenir. Logo resmine ad ve açıklama verilir.
"""
import os, re, shutil, subprocess, tempfile, zipfile
from xml.sax.saxutils import escape
import openpyxl

def hesapla(yollar):
    d = tempfile.mkdtemp()
    subprocess.run(['soffice', '--headless', '--convert-to', 'xlsx', '--outdir', d, *yollar], check=True, capture_output=True)
    return {y: os.path.join(d, os.path.basename(y)) for y in yollar}

def isle(yol, hesap):
    dizi = {}
    def ortak(h):
        """Hücre içi metni paylaşılan metin tablosuna taşır (Excel'in kendi düzeni)."""
        return f'<c r="{h[1]}"{h[2]} t="s"><v>{dizi.setdefault(h[3], len(dizi))}</v></c>'
    wb = openpyxl.load_workbook(hesap, data_only=True); adlar = wb.sheetnames; hata, son = [], {}
    fd, tmp = tempfile.mkstemp(suffix='.xlsx'); os.close(fd)
    with zipfile.ZipFile(yol) as z, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as out:
        for i in z.infolist():
            veri = z.read(i.filename); m = re.fullmatch(r'xl/worksheets/sheet(\d+)\.xml', i.filename)
            if m:
                ws = wb[adlar[int(m[1]) - 1]]
                def koy(h):
                    ref, oz, f = h[1], h[2], h[3]; v = ws[ref].value; oz = re.sub(r'\s+t="\w+"', '', oz)
                    if hasattr(v, 'year') or hasattr(v, 'hour'): v = openpyxl.utils.datetime.to_excel(v)
                    if isinstance(v, bool): t, s = ' t="b"', str(int(v))
                    elif isinstance(v, (int, float)): t, s = '', repr(v)
                    elif v == '#N/A' and 'NA()' in f: t, s = ' t="e"', v   # grafikte boş bırakılan ay
                    else:
                        t, s = ' t="str"', escape(v or '')
                        if (v or '').startswith('#'): hata.append((ws.title, ref, v))
                    return f'<c r="{ref}"{oz}{t}><f>{f}</f><v>{s}</v></c>'
                veri = re.sub(r'<c r="([A-Z]+\d+)"([^>]*)><f>(.*?)</f><v\s*/?>(?:</v>)?</c>', koy, veri.decode('utf8'), flags=re.S)
                veri = re.sub(r'<c r="([A-Z]+\d+)"([^>]*?) t="inlineStr"><is>(.*?)</is></c>', ortak, veri, flags=re.S).encode('utf8')
            elif i.filename.startswith('xl/drawings/drawing'):
                veri = re.sub(r'<(xdr:)?cNvPr id="(\d+)" name="Image \d+"[^>]*?/>', r'<\1cNvPr id="\2" name="Logo" descr="AKY · alikyazici.com"/>', veri.decode('utf8')).encode('utf8')
            elif i.filename in ('[Content_Types].xml', 'xl/_rels/workbook.xml.rels'):
                son[i.filename] = (i, veri.decode('utf8')); continue
            if i.filename == 'xl/sharedStrings.xml': continue
            out.writestr(i, veri)
        ns = 'http://schemas.openxmlformats.org'
        out.writestr('xl/sharedStrings.xml', f'<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<sst xmlns="{ns}/spreadsheetml/2006/main" uniqueCount="{len(dizi)}">' + ''.join(f'<si>{x}</si>' for x in dizi) + '</sst>')
        for ad, (i, x) in son.items():
            if 'sharedStrings' not in x:
                x = x.replace('</Types>', '<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/></Types>').replace('</Relationships>', f'<Relationship Id="rIdMetin" Type="{ns}/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/></Relationships>')
            out.writestr(i, x)
    shutil.move(tmp, yol); os.chmod(yol, 0o644)
    return hata
