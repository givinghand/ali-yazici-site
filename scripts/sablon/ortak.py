"""Excel şablonlarının ortak kurgusu: logo bandı, tablo, imza alanı, yazdırma düzeni, Kullanım sayfası.

Metinler 'Türkçe|English' biçiminde yazılır; başlıkta alt alta, etikette yan yana basılır.
Tablo formüllerinde [ad] aynı satırdaki hücre, [ad:] sütunun tamamı, [ad^] ilk satırdan bu satıra kadar, [#] satır numarasıdır.
"""
import math, os, re
from openpyxl import Workbook
from openpyxl.cell.rich_text import CellRichText, TextBlock
from openpyxl.cell.text import InlineFont
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.drawing.image import Image
from openpyxl.drawing.spreadsheet_drawing import AnchorMarker, OneCellAnchor
from openpyxl.drawing.xdr import XDRPositiveSize2D
from openpyxl.formatting.rule import DataBarRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as L, column_index_from_string as I, range_boundaries
from openpyxl.utils.units import pixels_to_EMU
from openpyxl.worksheet.datavalidation import DataValidation

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
OUT = os.path.join(KOK, 'public', 'sablonlar')
LOGO = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'logo.png')
SITE, SURUM = 'alikyazici.com', '3.0 · 22.12.2026'

F = 'Arial'
LACI, CAM, GRI, ACIK, CIZGI = '0E2C4A', '0B7D76', '5A6570', 'F2F5F7', 'B8C2CC'
dolgu = lambda c: PatternFill('solid', fgColor=c)
kosul = lambda c: PatternFill('solid', bgColor=c)
GIRDI, KOTU, IYI, ORTA = 'FFE7D6', 'F8C9C0', 'CFE8D5', 'FFF1C2'
ince = Side(style='thin', color=CIZGI)
KUTU = Border(left=ince, right=ince, top=ince, bottom=ince)
PARA, TAM = '#,##0.00;-#,##0.00;"–"', '#,##0;-#,##0;"–"'   # sıfır tutar kısa çizgi görünür
MIK, YUZ, YUZ2, TARIH, SAAT, SAY = '#,##0.00;-#,##0.00;"–"', '0.0%', '0.00%', 'dd.mm.yyyy', 'hh:mm', '0;-0;;@'
EH = ['Evet / Yes', 'Hayır / No']

z_ = lambda inp, zemin: inp or zemin
iki = lambda m: m.replace('|', ' / ') if isinstance(m, str) and not m.startswith('=') else m
def ikili(m, renk, soluk, boy=9, alt=False, kalin=True):
    """'TR|EN' metnini iki tonlu yazar."""
    if '|' not in m: return m
    tr, en = m.split('|', 1)
    return CellRichText(TextBlock(InlineFont(rFont=F, sz=boy, b=kalin, color=renk), tr + ('\n' if alt else '')), TextBlock(InlineFont(rFont=F, sz=boy - 1 if alt else boy, color=soluk), ('' if alt else ' / ') + en))

def satir_say(metin, gen):
    gen = max(gen * 1.04, 4)
    say = 0
    for p in str(metin).split('\n'):
        k = 0; n = 1
        for w in p.split(' '):
            if k and k + 1 + len(w) > gen: n += 1; k = len(w)
            else: k += len(w) + (1 if k else 0)
            if len(w) > gen: n += int(len(w) // gen); k = len(w) % gen
        say += n
    return say


class Tablo:
    def __init__(s, sayfa, r1, r2, kol): s.s, s.r1, s.r2, s.kol = sayfa, r1, r2, kol
    def h(s, k): return s.kol[k]
    def __call__(s, k, dis=True):
        a = f'${s.kol[k]}${s.r1}:${s.kol[k]}${s.r2}'
        return f"'{s.s.ws.title}'!{a}" if dis else a
    def tum(s, dis=False):
        k = list(s.kol.values()); a = f'{k[0]}{s.r1}:{k[-1]}{s.r2}'
        return f"'{s.s.ws.title}'!{a}" if dis else a


class Sayfa:
    def __init__(s, kitap, ws, gen):
        s.k, s.ws, s.gen, s.son = kitap, ws, gen, len(gen)

    def ref(s, a):
        """Başka sayfadan mutlak başvuru."""
        return f"'{s.ws.title}'!" + ':'.join(re.sub(r'([A-Z]+)(\d+)', r'$\1$\2', p) for p in a.split(':'))

    def genislik(s, a, b=None):
        a = I(a) if isinstance(a, str) else a; b = I(b) if isinstance(b, str) else (b or a)
        return sum(s.gen[i - 1] for i in range(a, b + 1) if i <= s.son)

    def yaz(s, ref, v, b=False, fmt=None, inp=False, al=None, boy=9.5, renk='1B2733', zemin=None, kutu=None, sar=False, sabit=False, egik=False, dik='center'):
        """ref tek hücre ya da birleştirilecek aralık. inp: girdi; sabit: boş sürümde de kalan girdi."""
        ilk = ref.split(':')[0]
        if ':' in ref: s.ws.merge_cells(ref)
        c = s.ws[ilk]
        if inp and not sabit and not s.k.ornek: v = None
        if isinstance(v, str) and '|' in v and not v.startswith('='): v = iki(v) if inp else ikili(v, renk, GRI if renk == '1B2733' else renk, boy, kalin=b)
        c.value = v
        c.font = Font(name=F, size=boy, bold=b, color=renk, italic=egik)
        if fmt: c.number_format = fmt
        metin = isinstance(c.value, (str, CellRichText)) and not str(c.value).startswith('=')
        c.alignment = Alignment(horizontal=al or ('left' if metin else None), vertical=dik, wrap_text=sar, indent=1 if (al == 'left' or (metin and al is None)) and (kutu or z_(inp, zemin)) else 0)
        kutu = inp if kutu is None else kutu
        z = GIRDI if inp else zemin
        if kutu or z:
            for row in s.ws[ref] if ':' in ref else ((c,),):
                for x in row:
                    if kutu: x.border = KUTU
                    if z: x.fill = dolgu(z)
        return c

    def yuk(s, r, h): s.ws.row_dimensions[r].height = h

    def bolum(s, r, m, a='A', b=None):
        """Bölüm başlığı şeridi."""
        b = b or L(s.son)
        s.yaz(f'{a}{r}:{b}{r}', m, b=True, renk='FFFFFF', zemin=CAM, boy=10)
        s.yuk(r, 19)

    def baslik(s, r, kolonlar, bas=1):
        """Tablo başlık satırı; yükseklik en uzun başlığa göre."""
        n = 1
        for i, m in enumerate(kolonlar):
            c = s.ws.cell(r, bas + i)
            c.value = ikili(m, 'FFFFFF', 'C9D6E2', 9, alt=True); c.font = Font(name=F, size=9, bold=True, color='FFFFFF')
            c.fill = dolgu(LACI); c.border = KUTU; c.alignment = Alignment(wrap_text=True, vertical='center', horizontal='center')
            n = max(n, satir_say(m.replace('|', '\n'), s.gen[bas + i - 2 + 1] * .92))
        s.yuk(r, max(28, 12.2 * n + 6))

    def tablo(s, r, kolonlar, n, veri=(), bas=1, toplam=(), etiket='TOPLAM|TOTAL', suz=False, sabit=False):
        """kolonlar: (ad, başlık, tür, biçim). tür: 'g' girdi, 'n:ÖN-000' numara, '=…' formül, ('l', [...]) listeden girdi."""
        s.baslik(r, [k[1] for k in kolonlar], bas)
        kol = {k[0]: L(bas + i) for i, k in enumerate(kolonlar)}
        r1, r2 = r + 1, r + n
        t = Tablo(s, r1, r2, kol)
        girdi = [k[0] for k in kolonlar if k[2] == 'g' or isinstance(k[2], tuple)]
        def ac(f, row):
            f = f.replace('[#]', str(row))
            f = re.sub(r'\[(\w+):\]', lambda m: f'${kol[m[1]]}${r1}:${kol[m[1]]}${r2}', f)
            f = re.sub(r'\[(\w+)\^\]', lambda m: f'${kol[m[1]]}${r1}:{kol[m[1]]}{row}', f)
            return re.sub(r'\[(\w+)\]', lambda m: f'{kol[m[1]]}{row}', f)
        for j in range(n):
            row = r1 + j
            d = veri[j] if j < len(veri) and (s.k.ornek or sabit) else ()
            d = d if isinstance(d, dict) else dict(zip(girdi, d))
            satir = 1
            for i, (ad, _, tur, fmt) in enumerate(kolonlar):
                c = s.ws.cell(row, bas + i); c.border = KUTU
                c.font = Font(name=F, size=9, color='1B2733')
                metin = fmt in (None, 'c')
                if ad in girdi:
                    c.fill = dolgu(GIRDI); v = d.get(ad); c.value = iki(v)
                    if isinstance(v, str): satir = max(satir, satir_say(iki(v), s.gen[bas + i - 1]))
                elif tur.startswith('n:'):
                    on = tur[2:]; h = len(on) - len(on.rstrip('0')); c.value = f'{on[:-h]}{j + 1:0{h}d}' if on[:-h] else j + 1
                    c.fill = dolgu(ACIK); metin = True; fmt = 'c'
                else:
                    c.value = ac(tur, row)
                    if fmt == 'u': c.font = Font(name=F, size=8.5, color='B3261E'); metin = True
                if not metin: c.number_format = fmt
                c.alignment = Alignment(wrap_text=metin, vertical='center', horizontal='center' if fmt in ('c', TARIH, SAAT, SAY) else 'left' if metin else None, indent=1 if metin and fmt != 'c' else 0)
            if satir > 1: s.yuk(row, 12.2 * satir + 4)
        for ad, _, tur, _ in kolonlar:
            if isinstance(tur, tuple): s.liste(f'{kol[ad]}{r1}:{kol[ad]}{r2}', tur[1])
            if any(k[0] == ad and k[3] == 'u' for k in kolonlar): s.renk(f'{L(bas)}{r1}:{L(bas + len(kolonlar) - 1)}{r2}', f'LEN(${kol[ad]}{r1})>0', KOTU)
        if toplam:
            row = r2 + 1; ilk = min(I(kol[x]) for x in toplam)
            for i in range(len(kolonlar)):
                c = s.ws.cell(row, bas + i); c.fill = dolgu('DCE6EE'); c.border = KUTU
            if ilk > bas: s.yaz(f'{L(bas)}{row}:{L(ilk - 1)}{row}', etiket, b=True, al='right', zemin='DCE6EE', kutu=True)
            for ad in toplam:
                f = next(k[3] for k in kolonlar if k[0] == ad)
                s.yaz(f'{kol[ad]}{row}', f'=SUM({kol[ad]}{r1}:{kol[ad]}{r2})', b=True, fmt=f, zemin='DCE6EE', kutu=True, boy=9)
            s.yuk(row, 18)
        if n > 25 and r < 10 and not s.ws.freeze_panes: s.ws.freeze_panes = f'{L(bas + 1)}{r1}'; s.ws.print_title_rows = f'1:{r}'
        if suz: s.ws.auto_filter.ref = f'{L(bas)}{r}:{L(bas + len(kolonlar) - 1)}{r2}'
        return t

    def liste(s, rng, deger):
        f = deger if isinstance(deger, str) else '"' + ','.join(deger) + '"'
        assert not (isinstance(deger, list) and len(f) > 257), f
        dv = DataValidation(type='list', formula1=f, allow_blank=True); dv.showErrorMessage = True
        s.ws.add_data_validation(dv); dv.add(rng)

    def renk(s, rng, formul, c): s.ws.conditional_formatting.add(rng, FormulaRule(formula=[formul], fill=kosul(c)))
    def cubuk(s, rng, c=CAM): s.ws.conditional_formatting.add(rng, DataBarRule(start_type='num', start_value=0, end_type='num', end_value=1, color=c))

    def alanlar(s, r, satirlar, e='A', eb='C', d='D', db='F'):
        """Etiket–değer çiftleri. satır: (etiket, değer, seçenekler)."""
        for m, v, o in satirlar:
            s.yaz(f'{e}{r}:{eb}{r}' if e != eb else f'{e}{r}', m, kutu=True, zemin=ACIK, sar=True)
            o = dict(o); o.setdefault('kutu', True); o.setdefault('al', 'left')
            s.yaz(f'{d}{r}:{db}{r}' if d != db else f'{d}{r}', v, sar=True, **o)
            n = max(satir_say(iki(m), s.genislik(e, eb) * .9), satir_say(iki(v), s.genislik(d, db)) if isinstance(v, str) and not v.startswith('=') else 1)
            s.yuk(r, max(s.ws.row_dimensions[r].height or 0, 12.4 * n + 6)); r += 1
        return r

    def karolar(s, r, karo):
        """Gösterge karoları: (sütun aralığı, etiket, formül, biçim)."""
        for (a, b), m, f, fmt in karo:
            s.yaz(f'{a}{r}:{b}{r}', m, al='center', zemin=ACIK, boy=8.5, sar=True, kutu=True)
            s.yaz(f'{a}{r+1}:{b}{r+1}', f, b=True, fmt=fmt, al='center', boy=14, renk=CAM, zemin=ACIK, kutu=True)
        s.yuk(r, 28); s.yuk(r + 1, 28)

    def imza(s, r, kisiler, h=52):
        """İmza bloğu: unvan, ad ve tarih, imza boşluğu. kisiler: ((ilk, son sütun), unvan)."""
        for (a, b), m in kisiler:
            s.yaz(f'{a}{r}:{b}{r}', m, b=True, al='center', zemin=ACIK, kutu=True, sar=True, boy=9)
            s.yaz(f'{a}{r+1}:{b}{r+1}', 'Ad, tarih|Name, date', renk=GRI, boy=8, kutu=True, dik='top', sar=True)
            s.yaz(f'{a}{r+2}:{b}{r+2}', 'İmza|Signature', renk=GRI, boy=8, kutu=True, dik='top')
        s.yuk(r, 28); s.yuk(r + 1, 24); s.yuk(r + 2, h)

    def dipnot(s, r, m, b=None):
        b = b or L(s.son)
        s.yaz(f'A{r}:{b}{r}', iki(m), boy=8.5, renk=GRI, egik=True, sar=True, dik='top')
        s.yuk(r, 11.6 * satir_say(iki(m), s.genislik('A', b) * 1.08) + 5)

    def grafik(s, yer, tur, baslik, seriler, kat, x='', y='', w=20, h=8.5, renkler=None, yigin=False, fmt=None, kesik=(), yatay=False):
        """seriler/kat: (Sayfa, 'B6:B17'); seri başlığı aralığın ilk hücresinden okunur."""
        ch = LineChart() if tur == 'cizgi' else BarChart()
        if tur != 'cizgi':
            ch.type = 'bar' if yatay else 'col'; ch.gapWidth = 60
            if yigin: ch.grouping = 'stacked'; ch.overlap = 100
        ch.title = baslik; ch.x_axis.title = x or None; ch.y_axis.title = y or None
        for sy, rng in seriler:
            a, b, c, d = range_boundaries(rng); ch.add_data(Reference(sy.ws, min_col=a, min_row=b, max_col=c, max_row=d), titles_from_data=True)
        a, b, c, d = range_boundaries(kat[1]); ch.set_categories(Reference(kat[0].ws, min_col=a, min_row=b, max_col=c, max_row=d))
        ch.x_axis.delete = ch.y_axis.delete = False; ch.roundedCorners = False
        for t in (ch.title, ch.x_axis.title, ch.y_axis.title, ch.legend):
            if t is not None: t.overlay = False
        ch.legend.position = 'b'; ch.display_blanks = 'span'
        if yatay: ch.x_axis.scaling.orientation = 'maxMin'
        if fmt: ch.y_axis.number_format = fmt; ch.y_axis.numFmt.sourceLinked = False
        ch.y_axis.majorGridlines.spPr = None
        for i, sr in enumerate(ch.series):
            c = (renkler or [CAM, 'D9772B', LACI, '8A96A3', 'C2453A'])[i % 5]
            if tur == 'cizgi':
                sr.graphicalProperties.line.solidFill = c; sr.graphicalProperties.line.width = 26000; sr.smooth = False
                if i in kesik: sr.graphicalProperties.line.dashStyle = 'dash'
            else: sr.graphicalProperties.solidFill = c
        ch.width, ch.height = w, h
        s.ws.add_chart(ch, yer)


class Kitap:
    def __init__(s, dosya, kod, tr, en, ne, ornek):
        s.dosya, s.kod, s.tr, s.en, s.ne, s.ornek = dosya, kod, tr, en, ne, ornek
        s.wb = Workbook(); s.wb._named_styles['Normal'].font = Font(name=F, size=10)
        s.sayfalar, s.adim, s.dayanak, s.uyarilar = [], [], [], []
        s.kul = s._sayfa(s.wb.active, 'Kullanım', f'{tr}|{en}', ne, [14, 34, 13, 44, 44], 'P')

    def _sayfa(s, ws, ad, bas, not_, gen, yon):
        ws.title = ad; gen = list(gen); gen[0] = max(gen[0], 11)
        for i, g in enumerate(gen, 1): ws.column_dimensions[L(i)].width = g
        sy = Sayfa(s, ws, gen); son = L(len(gen))
        sy.yaz(f'B1:{son}1', bas, b=True, boy=14, renk=LACI); sy.yuk(1, 25)
        sy.yaz(f'B2:{son}2', iki(not_), boy=9, renk=GRI, sar=True); sy.yuk(2, max(26, 11.6 * satir_say(iki(not_), sy.genislik(2, len(gen)) * 1.05) + 5))
        c = sy.yaz(f'B3:{son}3', f'Ali K. Yazıcı · {SITE} · Sürüm / Version {SURUM}', boy=8, renk=CAM); c.hyperlink = f'https://{SITE}/sablonlar/'; c.font = Font(name=F, size=8, color=CAM); sy.yuk(3, 15)
        for i in range(1, len(gen) + 1): ws.cell(3, i).border = Border(bottom=Side(style='medium', color=CAM))
        sy.yuk(4, 7)
        # Logo A1:A3 içinde kalır; bu hücreler her sayfada boş bırakılır
        im = Image(LOGO); px = 58
        im.anchor = OneCellAnchor(_from=AnchorMarker(col=0, colOff=pixels_to_EMU(8), row=0, rowOff=pixels_to_EMU(9)), ext=XDRPositiveSize2D(pixels_to_EMU(px), pixels_to_EMU(px)))
        ws.add_image(im)
        ws.sheet_view.showGridLines = False; ws.sheet_view.zoomScale = 90
        p = ws.page_setup; p.orientation = 'landscape' if yon == 'L' else 'portrait'; p.paperSize = ws.PAPERSIZE_A3 if sum(gen) > 260 else ws.PAPERSIZE_A4; p.fitToWidth, p.fitToHeight = 1, 1 if yon == 'P' else 0
        ws.sheet_properties.pageSetUpPr.fitToPage = True; ws.print_options.horizontalCentered = True
        m = ws.page_margins; m.left = m.right = .4; m.top = .45; m.bottom = .6; m.footer = .25
        ws.oddFooter.left.text = f'{SITE} · {s.kod}'; ws.oddFooter.center.text = '&A'; ws.oddFooter.right.text = '&P / &N'
        for f in (ws.oddFooter.left, ws.oddFooter.center, ws.oddFooter.right): f.size = 8
        return sy

    def sayfa(s, ad, bas, acik, gen, yon='L', tur='G', renk=None):
        """tur: G girdi, H hesap, C çıktı/form. acik: Kullanım sayfasına ve siteye giden açıklama 'TR|EN'."""
        ws = s.wb.create_sheet(); sy = s._sayfa(ws, ad, bas, acik, gen, yon)
        ws.sheet_properties.tabColor = renk or {'G': 'E8935A', 'H': '8A96A3', 'C': CAM}[tur]
        if tur != 'G': ws.page_setup.fitToHeight = 1
        s.sayfalar.append((ad, tur, acik)); return sy

    def dondur(s, sy, hucre, baslik=None):
        sy.ws.freeze_panes = hucre
        if baslik: sy.ws.print_title_rows = f'1:{baslik}'

    def uyari(s, m, f): s.uyarilar.append((m, f))

    def bitir(s, bos_ad=None):
        k = s.kul; r = 5
        k.bolum(r, 'Sayfalar|Sheets'); k.baslik(r + 1, ['No', 'Sayfa|Sheet', 'Tür|Type', 'Ne yapar?|Türkçe', 'What it does|English']); r += 2
        for i, (ad, tur, a) in enumerate(s.sayfalar, 1):
            tr, en = a.split('|')
            k.yaz(f'A{r}', i, al='center', kutu=True); c = k.yaz(f'B{r}', ad, kutu=True); c.hyperlink = f"#'{ad}'!A1"; c.font = Font(name=F, size=9.5, bold=True, color=CAM, underline='single')
            k.yaz(f'C{r}', {'G': 'Girdi|Input', 'H': 'Hesap|Calculation', 'C': 'Çıktı|Output'}[tur], kutu=True, sar=True, boy=8.5)
            k.yaz(f'D{r}', tr, kutu=True, sar=True, boy=9); k.yaz(f'E{r}', en, kutu=True, sar=True, boy=9, renk=GRI)
            k.yuk(r, max(26, 12 * max(satir_say(tr, 44), satir_say(en, 44)) + 5)); r += 1
        r += 1; k.bolum(r, 'Doldurma sırası|How to fill it in'); r += 1
        for i, a in enumerate(s.adim, 1):
            tr, en = a.split('|')
            k.yaz(f'A{r}', i, b=True, al='center', renk=CAM, kutu=True); k.yaz(f'B{r}:D{r}', tr, kutu=True, sar=True, boy=9); k.yaz(f'E{r}', en, kutu=True, sar=True, boy=9, renk=GRI)
            k.yuk(r, max(17, 12 * max(satir_say(tr, 91), satir_say(en, 44)) + 5)); r += 1
        r += 1; k.bolum(r, 'Renkler|Colours'); r += 1
        for z, tr in [(GIRDI, 'Siz yazarsınız|You fill in'), ('FFFFFF', 'Hesaplanır, üzerine yazmayın|Calculated, do not overwrite'), (KOTU, 'Uyarı: kontrol edin|Warning: check'), (IYI, 'Uygun|OK')]:
            k.yaz(f'A{r}', None, zemin=z, kutu=True); k.yaz(f'B{r}:E{r}', tr, kutu=True, boy=9); r += 1
        if s.uyarilar:
            r += 1; k.bolum(r, 'Dosya kontrolü|File check'); r += 1; ilk = r
            for m, f in s.uyarilar:
                k.yaz(f'A{r}', f, b=True, al='center', kutu=True, fmt='0'); k.yaz(f'B{r}:E{r}', m, kutu=True, boy=9, sar=True); r += 1
            k.renk(f'A{ilk}:A{r-1}', f'N(A{ilk})>0', KOTU); k.renk(f'A{ilk}:A{r-1}', f'N(A{ilk})=0', IYI); s.kontrol = f'A{ilk}:A{r-1}'
        if s.dayanak:
            r += 1; k.bolum(r, 'Kabuller ve dayanak|Assumptions and basis'); r += 1
            for a in s.dayanak:
                tr, en = a.split('|')
                k.yaz(f'A{r}:C{r}', tr, kutu=True, sar=True, boy=9); k.yaz(f'D{r}:E{r}', en, kutu=True, sar=True, boy=9, renk=GRI)
                k.yuk(r, 12 * max(satir_say(tr, 60), satir_say(en, 87)) + 6); r += 1
        s.wb.active = 0
        s.wb.calculation.fullCalcOnLoad = True
        yol = os.path.join(OUT, s.dosya + ('' if s.ornek else '-bos') + '.xlsx'); s.wb.save(yol); return yol
