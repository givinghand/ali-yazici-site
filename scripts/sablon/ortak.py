"""Excel şablonlarının ortak kurgusu: antet, tablo, imza alanı, A4 sayfa düzeni, Kullanım sayfası.

Metinler 'Türkçe|English' ya da 'Türkçe / English' biçiminde yazılır; dil_sec('tr'|'en') hangisinin basılacağını belirler.
Her sekme A4 oranında bir ya da yan yana birkaç sayfadır (yaprak); çerçevenin dışı gri boyanır ve yazdırılmaz.
Tablo formüllerinde [ad] aynı satırdaki hücre, [ad:] sütunun tamamı, [ad^] ilk satırdan bu satıra kadar, [#] satır numarasıdır.
"""
import math, os, re
from openpyxl import Workbook
from openpyxl.chart import BarChart, LineChart, Reference
from openpyxl.drawing.image import Image
from openpyxl.drawing.spreadsheet_drawing import TwoCellAnchor, AnchorMarker, OneCellAnchor
from openpyxl.drawing.xdr import XDRPositiveSize2D
from openpyxl.formatting.rule import DataBarRule, FormulaRule
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.utils import get_column_letter as L, column_index_from_string as I, range_boundaries
from openpyxl.utils.units import pixels_to_EMU
from openpyxl.worksheet.cell_range import MultiCellRange
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.worksheet.pagebreak import Break

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
OUT = os.path.join(KOK, 'public', 'sablonlar')
LOGO = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'logo.png')
SITE = 'alikyazici.com'

F = 'Arial'
LACI, CAM, GRI, ACIK, CIZGI = '0E2C4A', '0B7D76', '5A6570', 'F3F6F7', 'C3CDD4'
DIS, TOPLAM = '7F878E', 'DCEBEA'   # sayfa dışı, toplam satırı
dolgu = lambda c: PatternFill('solid', fgColor=c)
kosul = lambda c: PatternFill('solid', bgColor=c)
GIRDI, KOTU, IYI, ORTA = 'FFF3E8', 'F8C9C0', 'CFE8D5', 'FFF1C2'
ince, soluk = Side(style='thin', color=CIZGI), Side(style='thin', color='DFE5E9')
KUTU = Border(left=soluk, right=soluk, top=ince, bottom=ince)
ACIK_TUR = '5FE0D3'   # lacivert üstündeki açık turkuaz
TON = {None: 'F1F4F6', 'FFFFFF': 'F1F4F6', GIRDI: 'FCEADB', ACIK: 'E8EDF0'}   # sıralı satırlarda 2. satırın tonu
UST, CERCEVE = Side(style='medium', color=CAM), Side(style='medium', color=LACI)
A4 = {'P': (595.3, 841.9), 'L': (841.9, 595.3)}   # punto
KENAR = dict(left=.35, right=.35, top=.35, bottom=.45, header=.2, footer=.2)   # inç
BIRIM = 5.56   # 1 sütun genişliği birimi, punto (Excel ekranda 5,25; LibreOffice ve bazı yazıcılar 5,56)
PARA, TAM = '#,##0.00;-#,##0.00;"–"', '#,##0;-#,##0;"–"'   # sıfır tutar kısa çizgi görünür
MIK, YUZ, YUZ2, TARIH, SAAT, SAY = '#,##0.00;-#,##0.00;"–"', '0.0%', '0.00%', 'dd.mm.yyyy', 'hh:mm', '0;-0;;@'
EH = ['Evet / Yes', 'Hayır / No']

# İngilizce dosyalar sitedeki İngilizce adresin adını taşır (src/data/adresler.ts SABLON_EN)
AD_EN = dict(re.findall(r"'([\w-]+)': '([\w-]+)'", open(os.path.join(KOK, 'src', 'data', 'adresler.ts'), encoding='utf8').read().split('SABLON_EN')[1].split('}')[0]))
def dosya_adi(ad, ornek=True, d=None):
    en = (d or DIL) == 'en'
    return (AD_EN[ad] if en else ad) + ('' if ornek else '-blank' if en else '-bos')

# Sekme adlarının İngilizcesi; formüllerdeki 'Sekme'! başvuruları da buradan çevrilir
SEKME = {'Özet': 'Summary', 'Kayıt': 'Register', 'Kullanım': 'Guide',
         'Döküm raporu': 'Pour report', 'Döküm bilgisi': 'Pour data', 'Kontrol listesi': 'Checklist', 'Onay ve izin': 'Sign-off and permit', 'Mikser takibi': 'Truck log', 'Numune': 'Samples', 'Kür takibi': 'Curing',
         'Rayiç': 'Prices', 'İşçilik maliyeti': 'Labour cost', 'Makine maliyeti': 'Plant cost', **{f'Analiz {i}': f'Analysis {i}' for i in range(1, 7)},
         'Fiyat dökümü': 'Price build-up', 'Teklif formu': 'Quotation', 'Süre etkisi': 'Time impact', 'Hakediş ve tahsilat': 'Payment and receipts',
         'WBS ve bütçe': 'WBS and budget', 'Plan %': 'Planned %', 'İlerleme %': 'Progress %', 'Maliyet': 'Actual cost', 'EVM': 'EVM', 'WBS durumu': 'Package status',
         'Günlük rapor': 'Daily report', 'Aylık özet': 'Monthly summary', 'Günler': 'Days', 'Personel': 'Labour', 'Makine': 'Plant', 'İmalat': 'Work done', 'Malzeme': 'Deliveries', 'Bekleme': 'Stoppages', 'Olaylar': 'Events',
         'Eksik listesi': 'Snag list', 'Mahal matrisi': 'Room matrix', 'Taşeron formu': 'Subcontractor sheet', 'Kabul durumu': 'Acceptance', 'Plan': 'Plan', 'Ekip kapasitesi': 'Crew capacity', 'Engel listesi': 'Constraints', 'Haftalık taahhüt': 'Weekly plan', 'PPC': 'PPC',
         'İcmal': 'Summary', 'Metraj': 'Take-off', 'Beton ve kalıp': 'Concrete and formwork', 'Donatı': 'Rebar', 'Mahal listesi': 'Rooms', 'Kapı pencere': 'Doors and windows', 'Ölçüm kuralı': 'Measurement rule', 'Pozlar': 'Items',
         'Varsayımlar': 'Assumptions', 'Aylık plan': 'Monthly plan', 'Tahsilat': 'Receipts', 'Ödemeler': 'Payments', 'Nakit akışı': 'Cash flow', 'S-eğrisi': 'S-curve',
         'RFI kaydı': 'RFI log', 'RFI formu': 'RFI form', 'Doküman listesi': 'Documents', 'Güncel revizyonlar': 'Current revisions', 'Dağıtım kaydı': 'Transmittals', 'Dağıtım formu': 'Transmittal form', 'Onay takibi': 'Submittals'}

z_ = lambda inp, zemin: inp or zemin
DIL = 'tr'
def dil_sec(d):
    global DIL; DIL = d

def yari(m):
    """'Türkçe / English' metninin seçili dildeki yarısı; tek parçaysa olduğu gibi kalır."""
    p = m.split(' / '); n = (len(p) + 1) // 2
    return ' / '.join(p[:n] if DIL == 'tr' else p[n:] or p)

KOD_EN = {'EI': 'VO', 'EK': 'SN'}   # İngilizce dosyada kayıt numarası ön ekleri

def kod(m):
    return re.sub(r'^(EI|EK)-(?=\d{3}$)', lambda x: KOD_EN[x[1]] + '-', m) if DIL == 'en' else m

def iki(m):
    """'TR|EN' ya da 'TR / EN' metninin seçili dildeki yarısı; formüldeki metinlere de uygulanır. Proje/revizyon ('BET-101 / B') olduğu gibi kalır."""
    if not isinstance(m, str): return m
    if m.startswith('='): return re.sub(r'"([^"]*)"', lambda x: '"' + (re.match(' *', x[1])[0] + yari(x[1].strip(' ')) + re.search(' *$', x[1])[0] if x[1].split(' / ')[0].strip() else x[1]) + '"', m)
    if '|' in m: return m.split('|', 1)[DIL == 'en']
    return m if re.fullmatch(r'([A-Z][A-Z0-9]*-)+\d+(, ([A-Z][A-Z0-9]*-)+\d+)* / [A-Z]', m) else yari(kod(m))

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
        s.sabit_yuk, s.gizli, s.sayfa_sonu, s.serbest = set(range(1, 5)), set(), [], None
        s.yaprak, s.logolar, s.grafikler, s.tekrar, s.imzalar = [(1, s.son)], [], [], 5, set()
        s.yanlar, s.tasi, s.yok = [], {}, []   # tablo yanındaki grafikler; antete taşınan girdiler; görünmeyen satırlar
        s.uzun, s.kapali = [], []   # uzun listeler (ilk, son satır, dolu satır, denetlenen sütun); kapalı satırı olanlar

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
        c.value = v = iki(v)
        c.font = Font(name=F, size=boy, bold=b, color=renk, italic=egik)
        if fmt: c.number_format = fmt
        metin = isinstance(c.value, str) and (not c.value.startswith('=') or bool(kutu and not fmt))   # biçimsiz formül metin verir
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
        if b is None and len(s.yaprak) > 1:   # yan yana A4'lerin her birinde kendi şeridi
            for x, y in s.yaprak: s.bolum(r, m, L(x), L(y))
            return
        b = b or L(s.son)
        s.yaz(f'{a}{r}:{b}{r}', m, b=True, renk='FFFFFF', zemin=CAM, boy=11, al='left')
        s.yuk(r, 23); s.sabit_yuk.add(r)

    def baslik(s, r, kolonlar, bas=1):
        """Tablo başlık satırı; yükseklik en uzun başlığa göre."""
        n = 1; ic = Side(style='thin', color='5F7A95')
        # Bütün satır aynı puntoda; en uzun kelime bölünmeyecek kadar büyük
        boy = max(8.5, min([10.5] + [10.5 * (s.gen[bas + i - 1] - 1) / (max(len(x) for x in (iki(m).split() or ['-'])) * 1.16) for i, m in enumerate(kolonlar) if m])); boy = round(boy * 2) / 2
        for i, m in enumerate(kolonlar):
            c = s.ws.cell(r, bas + i)
            c.value = m = iki(m)
            c.font = Font(name=F, size=boy, bold=True, color='FFFFFF')
            c.fill = dolgu(LACI); c.border = Border(left=ic, right=ic, top=CERCEVE, bottom=CERCEVE); c.alignment = Alignment(wrap_text=True, vertical='center', horizontal='center')
            n = max(n, satir_say(m, s.gen[bas + i - 1] * .92 * 9 / boy))
        s.yuk(r, max(28, 13.6 * n + 9, s.ws.row_dimensions[r].height or 0)); s.sabit_yuk.add(r)

    def tablo(s, r, kolonlar, n, veri=(), bas=1, toplam=(), etiket='TOPLAM|TOTAL', suz=False, sabit=False, gor=None, sayfa=None):
        """kolonlar: (ad, başlık, tür, biçim). tür: 'g' girdi, 'n:ÖN-000' numara, '=…' formül, ('l', [...]) listeden girdi, 'ara' iki yaprak arasındaki boşluk.
        gor: açık duran satır; kalanı soldaki + ile açılır. sayfa: bir A4'e düşen satır; sonraki sayfalar + ile tek tek açılır."""
        ara = [i for i, k in enumerate(kolonlar) if k[2] == 'ara'] + [len(kolonlar)]
        for x, y in zip([0] + [i + 1 for i in ara], ara): s.baslik(r, [k[1] for k in kolonlar[x:y]], bas + x)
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
                if tur == 'ara': continue
                c = s.ws.cell(row, bas + i); c.border = KUTU
                c.font = Font(name=F, size=9, color='1B2733')
                metin = fmt in (None, 'c')
                if ad in girdi:
                    c.fill = dolgu(GIRDI); v = d.get(ad); c.value = iki(v)
                    if isinstance(v, str): satir = max(satir, satir_say(iki(v), s.gen[bas + i - 1]))
                elif tur.startswith('n:'):
                    on = tur[2:]; h = len(on) - len(on.rstrip('0')); c.value = kod(f'{on[:-h]}{j + 1:0{h}d}') if on[:-h] else j + 1
                    c.fill = dolgu(ACIK); metin = True; fmt = 'c'
                else:
                    c.value = iki(ac(tur, row))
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
                if kolonlar[i][2] != 'ara': c = s.ws.cell(row, bas + i); c.fill = dolgu(TOPLAM); c.border = KUTU
            if ilk > bas: s.yaz(f'{L(bas)}{row}:{L(ilk - 1)}{row}', etiket, b=True, al='right', zemin=TOPLAM, kutu=True)
            for ad in toplam:
                f = next(k[3] for k in kolonlar if k[0] == ad)
                s.yaz(f'{kol[ad]}{row}', f'=SUM({kol[ad]}{r1}:{kol[ad]}{r2})', b=True, fmt=f, zemin=TOPLAM, kutu=True, boy=9)
            for i in range(len(kolonlar)):
                if kolonlar[i][2] != 'ara': c = s.ws.cell(row, bas + i); c.border = Border(left=soluk, right=soluk, top=UST, bottom=ince)
            s.yuk(row, 19)
        den = next((bas + i for i, k in enumerate(kolonlar) if k[2] == 'g' or isinstance(k[2], tuple)), bas + 1); s.uzun.append((r1, r2, len(veri), den))
        if sayfa: s.sayfala(r1, r2, sayfa, len(veri))
        elif gor and gor < n: s.grup(r1 + gor, r2)
        if suz: s.ws.auto_filter.ref = f'{L(bas)}{r}:{L(bas + len(kolonlar) - 1)}{r2}'
        return t

    def grup(s, a, b, duzey=1):
        """a–b satırlarını kapalı gruplar; + düğmesi hemen üstteki satırda durur."""
        for i in range(a, b + 1): d = s.ws.row_dimensions[i]; d.outlineLevel, d.hidden = duzey, True; s.gizli.add(i)
        s.ws.row_dimensions[a - 1].collapsed = True; s.ws.sheet_properties.outlinePr.summaryBelow = False

    def sayfala(s, r1, r2, n, dolu):
        """Listeyi n satırlık A4'lere böler; dolu olmayan sayfalar kapalı durur, + ile tek tek açılır."""
        s.tekrar = r1 - 1
        for b in range(1, math.ceil((r2 - r1 + 1) / n)):
            s.sayfa_sonu.append(r1 + b * n - 1)
            if b * n >= dolu: s.grup(r1 + b * n, r2, min(b, 7))

    def bol(s):
        """Tek A4'e sığmayan uzun listeyi sayfalara böler ya da fazla satırını kapatır."""
        if s.sayfa_sonu or s.gizli or not s.uzun: return
        ork = 'L' if s.ws.page_setup.orientation == 'landscape' else 'P'; W, H = A4[ork][0] - 72 * (KENAR['left'] + KENAR['right']), A4[ork][1] - 72 * (KENAR['top'] + KENAR['bottom'])
        hh = H * .985 / min(1.1, W * .975 / (max(sum(s.gen[a - 1:b]) for a, b in s.yaprak) * BIRIM)); son = s.sonsatir(); y = lambda i: s.ws.row_dimensions[i].height or 16
        if sum(map(y, range(1, son + 1))) <= hh * 1.12: return
        r1, r2, dolu, *_ = max(s.uzun, key=lambda u: u[1] - u[0]); kalan = hh * 1.08 - sum(y(i) for i in range(1, son + 1) if not r1 <= i <= r2); n = 0
        while r1 + n <= r2 and kalan >= y(r1 + n): kalan -= y(r1 + n); n += 1
        if son == r2: s.sayfala(r1, r2, max(n, 8), dolu)
        elif max(n, dolu, 8) < r2 - r1 + 1: s.grup(r1 + max(n, dolu, 8), r2)

    def sonsatir(s):
        son = max(c.row for row in s.ws.iter_rows() for c in row if c.has_style or c.value is not None)
        return max([son] + [m.max_row for m in s.ws.merged_cells.ranges] + [x[1] for x in s.grafikler])

    def gizle(s, j):
        """Yalnız formüllerin kullandığı son sütun: görünmez, yazdırılmaz."""
        s.ws.column_dimensions[j].hidden = True
        if I(j) <= s.son: s.yaprak[-1] = (s.yaprak[-1][0], I(j) - 1)

    def liste(s, rng, deger):
        f = deger if isinstance(deger, str) else '"' + ','.join(map(iki, deger)) + '"'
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
        s.yuk(r, 20); s.yuk(r + 1, 24); s.yuk(r + 2, h); s.sabit_yuk |= {r, r + 1, r + 2}; s.imzalar |= {r, r + 1, r + 2}; s.serbest = r - 1

    def dipnot(s, r, m, b=None):
        b = b or L(s.son)
        s.yaz(f'A{r}:{b}{r}', iki(m), boy=8.5, renk=GRI, egik=True, sar=True, dik='center').alignment = Alignment(horizontal='left', vertical='center', wrap_text=True, indent=1)
        s.yuk(r, 11.6 * satir_say(iki(m), s.genislik('A', b) * 1.0) + 8); s.sabit_yuk.add(r)

    def grafik(s, yer, tur, baslik, seriler, kat, x='', y='', w=20, h=8.5, renkler=None, yigin=False, fmt=None, kesik=(), yatay=False, yan=False):
        """seriler/kat: (Sayfa, 'B6:B17'); seri başlığı aralığın ilk hücresinden okunur."""
        ch = LineChart() if tur == 'cizgi' else BarChart()
        if tur != 'cizgi':
            ch.type = 'bar' if yatay else 'col'; ch.gapWidth = 60
            if yigin: ch.grouping = 'stacked'; ch.overlap = 100
        ch.title = iki(baslik); ch.x_axis.title = iki(x) or None; ch.y_axis.title = y or None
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
        s.ws.add_chart(ch, yer); ch.visible_cells_only = False
        i = int(re.sub(r'\D', '', yer))
        if yan: s.yanlar.append((ch, i, I(re.sub(r'\d', '', yer)), h * 28.35)); return   # tablonun yanında durur
        s.grafikler.append((ch, i, I(re.sub(r'\d', '', yer))))
        s.yuk(i, h * 28.35); s.sabit_yuk.add(i)

    def antet(s, a, b, bas, bilgi, girdi=False):
        """1–3. satırlar: logo, belge adı ile proje, sağda bilgi alanları [(etiket, formül, biçim)]. 4. satır ayraç."""
        ork = 'L' if s.ws.page_setup.orientation == 'landscape' else 'P'; topla = lambda i, j: sum(s.gen[i - 1:j])
        # Geniş sayfa baskıda küçülür; başlık aynı oranda büyütülür ki her A4'te aynı boyda çıksın
        k = max(1, min(1.7, topla(a, b) * BIRIM / (A4[ork][0] - 72 * (KENAR['left'] + KENAR['right'])))); p = lambda x: round(x * k * 2) / 2
        o, v = b + 1, b
        if bilgi:
            while topla(v, b) < 21.5 * k: v -= 1
            o = v - 1
            while topla(o, v - 1) < 10.5 * k and o - 1 > a: o -= 1
        proje = s.k.proje if bilgi and not bilgi[0][0].startswith('Proje') else None; px = round(74 * k); h = 28 * k
        im = Image(LOGO); im.anchor = OneCellAnchor(_from=AnchorMarker(col=a - 1, colOff=0, row=0, rowOff=0), ext=XDRPositiveSize2D(pixels_to_EMU(px), pixels_to_EMU(px))); s.ws.add_image(im); s.logolar.append((im, a, px, round((h * 4 - px) / 2)))
        yasla = lambda dik: Alignment(horizontal='left', vertical=dik, wrap_text=True, indent=round(px / 9) + 3)
        en = (topla(a, o - 1) * 7 - px - 40) / max(1, len(iki(bas))); boy = min(p(22), max(p(14), en * 1.28))   # ad tek satıra sığsın
        s.yaz(f'{L(a)}1:{L(o-1)}{2 if proje else 3}', bas, b=True, boy=round(boy * 2) / 2, renk='FFFFFF', zemin=LACI).alignment = yasla('center')
        if proje: s.yaz(f'{L(a)}3:{L(o-1)}3', f'={proje}&""', b=True, boy=p(12), renk=ACIK_TUR, zemin=LACI).alignment = Alignment(horizontal='left', vertical='top', shrink_to_fit=True, indent=round(px / 9) + 3)
        for i in range(3):
            if not bilgi: break
            m, f, fmt = bilgi[i] if i < len(bilgi) else (None, None, None)
            for x, y, d, z, renk, buyuk in ((o, v - 1, m, ACIK, GRI, 10), (v, b, f, GIRDI if girdi and (not str(f).startswith('=') or f == '=TODAY()') else 'FFFFFF', LACI, 12)):
                s.yaz(f'{L(x)}{i+1}' + (f':{L(y)}{i+1}' if y > x else ''), d, b=True, boy=p(buyuk), renk=renk, fmt=fmt if x == v else None, zemin=z, kutu=True, al='left', inp=z == GIRDI).alignment = Alignment(horizontal='left', vertical='center', shrink_to_fit=True, indent=1)
                for j in range(x, y + 1): s.ws.cell(i + 1, j).border = Border(left=CERCEVE if j == x else None, right=CERCEVE if j == y else None, top=CERCEVE, bottom=CERCEVE)
        s.antet_not([f'{L(v)}{i+1}' for i in range(min(3, len(bilgi or [])))] + ([f'{L(a)}3'] if proje else []))
        for c in range(a, b + 1): s.ws.cell(4, c).border = Border(top=CERCEVE, bottom=CERCEVE)
        for i, x in ((1, h), (2, h), (3, h), (4, 6)): s.yuk(i, x)
        return [s.ref(f'{L(v)}{i}') for i in (1, 2, 3)]

    def antet_not(s, hucreler):
        """Üst bilgi yalnız ilk sayfada yazılır: oradaki girdiye tıklayınca not çıkar, öteki sayfalardaki kutulara elle yazılamaz."""
        ilk = s is s.k.yapraklar[0]; ad = iki(s.k.yapraklar[0].ad)
        yer = [h for h in hucreler if not ilk or s.ws[h].fill.fgColor.rgb[-6:] == GIRDI]
        if not yer: return
        if ilk: dv = DataValidation(allow_blank=True, showInputMessage=True, prompt=iki('Buraya yazın, bütün sayfaların başlığına geçer.|Enter it here; it fills the header of every sheet.'))
        else:
            m = iki(f'“{ad}” sayfasından gelir. Değiştirmek için bilgiyi orada düzeltin.|Comes from the “{ad}” sheet. Change it there.')
            dv = DataValidation(type='custom', formula1='FALSE', allow_blank=False, showInputMessage=True, showErrorMessage=True, prompt=m, error=m, errorTitle=iki('Bu kutu kendiliğinden dolar|Filled automatically'))
        s.ws.add_data_validation(dv)
        for h in yer: dv.add(h)

    def bagla(s, ref):
        """tasi {antet satırı: gövde hücresi}: girdi antete yazılır, formüllerin okuduğu gövde hücresi ona bağlanır ve satırı görünmez."""
        for i, h in s.tasi.items():
            a = ref[i].split('!')[-1].replace('$', ''); c, g = s.ws[a], s.ws[h]
            if c.value is None:
                c.value = g.value; c.fill = dolgu(GIRDI)
                for dv in s.ws.data_validations.dataValidation:
                    if h in str(dv.sqref).split(): dv.sqref = MultiCellRange(a)
            g.value = f'=IF({a}="","",{a})'
        for i in s.yok: s.ws.row_dimensions[i].hidden = True; s.gizli.add(i)

    def ihtiyac(s, j):
        """Sütunun okunur kalacağı en küçük genişlik: başlıktaki en uzun kelime, sayı biçimi, 3 satıra bölünen metin."""
        n = 3.0; birlesik = s.birlesik
        for (c,) in s.ws.iter_rows(min_row=5, min_col=j, max_col=j):
            v = c.value
            if v is None or (c.row, j) in birlesik: continue
            f, bas = c.number_format, c.fill.fill_type and c.fill.fgColor.rgb[-6:] in (LACI, CAM); k = (c.font.sz or 10) / 10 * (1.12 if c.font.b else 1)
            if bas: g = max(map(len, str(v).split()), default=1) * .98 + 1.2
            elif f == TARIH: g = 10.5
            elif re.search('[dy]', f): g = len(f) + 2.5
            elif '%' in f or f.startswith('0.0'): g = 8
            elif '#,##0' in f: g = 13 if '.00' in f and '.000' not in f else 11
            elif isinstance(v, str) and v.startswith('='):
                t = [iki(x) for x in re.findall(r'"([^"]{6,})"', v)] if f == 'General' else []
                g = max([max(max(map(len, x.split())), len(x) / 2.6) for x in t], default=0) * k + 1.5
                if f == 'General' and c.alignment.horizontal == 'center': g = max(g, 7)
                if not t and f == 'General' and c.alignment.horizontal != 'center' and s.gen[j - 1] > 14: g = s.gen[j - 1] * .7
            elif isinstance(v, str): g = max(max(map(len, v.split()), default=1), len(v) / (1.05 if c.alignment.horizontal == 'center' else 2.7)) * k + 2
            else: g = len(str(v)) * k + 1.5
            n = max(n, g)
        return n

    def daralt(s):
        """A4'te okunmayacak kadar geniş sayfada sütunları içeriğin izin verdiği ölçüde daraltır, metni alt satıra böler."""
        s.birlesik = {(r, c) for m in s.ws.merged_cells.ranges for r in range(m.min_row, m.max_row + 1) for c in range(m.min_col, m.max_col + 1)}
        sinir = 165 if s.ws.page_setup.orientation == 'landscape' else 122
        for a, b in s.yaprak:
            en = sum(s.gen[a - 1:b])
            if en <= sinir: continue
            lazim = [min(s.gen[j - 1], s.ihtiyac(j)) for j in range(a, b + 1)]; bos = en - sum(lazim)
            k = min(1, (en - sinir) / bos) if bos > 0 else 0
            for j, n in zip(range(a, b + 1), lazim): s.gen[j - 1] -= (s.gen[j - 1] - n) * k
            s.dar = round(sum(s.gen[a - 1:b]))
            for row in s.ws.iter_rows(min_row=5, min_col=a, max_col=b):
                n = 1
                for c in row:   # formülden gelen metnin boyu bilinmez: alt satıra taşıp kesilmek yerine hücreye sığacak kadar küçülür
                    if isinstance(c.value, str) and c.value.startswith('=') and c.alignment.wrap_text and (c.row, c.column) not in s.birlesik: c.alignment = Alignment(horizontal=c.alignment.horizontal, vertical='center', shrink_to_fit=True, indent=c.alignment.indent)
                    if isinstance(c.value, str) and not c.value.startswith('=') and (c.row, c.column) not in s.birlesik and c.border.bottom and c.border.bottom.style:
                        m = satir_say(c.value, s.gen[c.column - 1] * 1.0 / ((c.font.sz or 10) / 10))
                        if m > 1: c.alignment = Alignment(horizontal=c.alignment.horizontal, vertical='center', wrap_text=True, indent=c.alignment.indent); n = max(n, m)
                i = row[0].row
                if n > 1: s.yuk(i, max(s.ws.row_dimensions[i].height or 0, 12.2 * n + 5))

    def tonla(s, a, b, son):
        """Alt alta en az 3 dolu satırda 2 satırdan birini hafif koyultur; başlık, toplam, imza satırı sırayı yeniden başlatır."""
        for j in range(a, b + 1):
            dizi = []
            for i in range(5, son + 2):
                c = s.ws.cell(i, j); z = c.fill.fgColor.rgb[-6:] if c.fill.fill_type else None
                if i <= son and i not in s.imzalar and z in TON and c.border.bottom and c.border.bottom.style: dizi.append((c, z)); continue
                if len(dizi) > 2:
                    for d, z in dizi[1::2]: d.fill = dolgu(TON[z])
                dizi = []

    def oturt(s):
        """Sayfayı A4'e oturtur: ölçek, sütun ve satır payları, çerçeve, sayfa dışı gri alan, yazdırma alanı."""
        ws, ork = s.ws, 'L' if s.ws.page_setup.orientation == 'landscape' else 'P'
        son = s.sonsatir(); sinir = [0, *s.sayfa_sonu, son]; gorunen = lambda a, b: [i for i in range(a, b + 1) if i not in s.gizli]
        ilk_sayfa = gorunen(1, sinir[1]); sayfalar = [ilk_sayfa] + [list(range(1, s.tekrar + 1)) + x for x in (gorunen(a + 1, b) for a, b in zip(sinir[1:], sinir[2:])) if x]
        yuk = lambda i: ws.row_dimensions[i].height or 16
        W, H = A4[ork][0] - 72 * (KENAR['left'] + KENAR['right']), A4[ork][1] - 72 * (KENAR['top'] + KENAR['bottom'])
        en = max(sum(s.gen[a - 1:b]) for a, b in s.yaprak); boy = max(sum(map(yuk, x)) for x in sayfalar)
        ol = math.floor(min(W * .975 / (en * BIRIM), H * .985 / boy, 1.1) * 100); hw, hh = W * .975 / (ol / 100) / BIRIM, H * .985 / (ol / 100)
        for a, b in s.yaprak:
            k = hw / sum(s.gen[a - 1:b])
            for i in range(a, b + 1): s.gen[i - 1] *= k
        for i, g in enumerate(s.gen, 1): ws.column_dimensions[L(i)].width = round(g, 2)
        # Kalan yükseklik önce veri satırlarına, sonra imzanın üstündeki boşluğa gider
        uzun = max(sayfalar, key=lambda x: sum(map(yuk, x))); esnek = [i for i in uzun if i not in s.sabit_yuk]; bos = hh - boy
        k = min(2, 1 + bos / max(1, sum(map(yuk, esnek)))); oran = {i: k for i in range(5, son + 1) if i not in s.sabit_yuk}
        for i in range(5, son + 1): s.yuk(i, round(yuk(i) * oran.get(i, 1), 2))
        bos = hh - max(sum(map(yuk, x)) for x in sayfalar)
        if bos > 1 and s.serbest: x = min(400 - yuk(s.serbest), bos); s.yuk(s.serbest, yuk(s.serbest) + x); bos -= x
        while bos > 1 and not s.sayfa_sonu: son += 1; x = min(400, bos); s.yuk(son, x); bos -= x
        # Satır tonu, çerçeve ve zemin
        for a, b in s.yaprak: s.tonla(a, b, son)
        alt = {son, *s.sayfa_sonu, *([max(ilk_sayfa)] if son in s.gizli else [])}   # son satır kapalıysa görünen son satır da çizgiyle biter
        for a, b in s.yaprak:
            for i in range(1, son + 1):
                for j in range(a, b + 1):
                    c = ws.cell(i, j)
                    if c.fill.fill_type is None: c.fill = dolgu('FFFFFF')
                    if i > 4 and c.alignment.horizontal in (None, 'general', 'right') and c.number_format != 'General' and '_' not in c.number_format:
                        c.number_format = ';'.join(x and x + '_0' for x in c.number_format.split(';'))   # sayı kenarlığa yapışmasın
                    if j in (a, b) or i in alt or i == 1:
                        e = c.border; c.border = Border(left=CERCEVE if j == a else e.left, right=CERCEVE if j == b else e.right, top=CERCEVE if i == 1 else e.top, bottom=CERCEVE if i in alt else e.bottom)
        for i in range(1, s.son + 1): ws.column_dimensions[L(i)].fill = dolgu(DIS)
        for a, b in zip(s.yaprak, s.yaprak[1:]):
            for i in range(a[1] + 1, b[0]): ws.column_dimensions[L(i)].width = 3
        d = ws.column_dimensions[L(s.son + 1)]; d.min, d.max, d.fill = s.son + 1, 16384, dolgu(DIS)
        ws.print_area = ','.join(f'{L(a)}1:{L(b)}{son}' for a, b in s.yaprak); ws.page_setup.scale = ol
        ws.print_title_rows = None
        if s.gizli - set(s.yok): ws.print_title_rows = f'1:{s.tekrar}'   # + ile açılan satırlar sonraki sayfaya aynı başlıkla geçer
        if s.sayfa_sonu:
            ws.print_title_rows = f'1:{s.tekrar}'
            ws.row_breaks.brk = []
            for i in s.sayfa_sonu: ws.row_breaks.append(Break(id=i))
        for ch, i, _ in s.grafikler:   # grafik kendi satırını çerçeveden çerçeveye doldurur
            p = pixels_to_EMU(6); a, b = s.yaprak[0]
            ch.anchor = TwoCellAnchor(_from=AnchorMarker(col=a - 1, colOff=p, row=i - 1, rowOff=p), to=AnchorMarker(col=b - 1, colOff=pixels_to_EMU(int(s.gen[b - 1] * 7) - 6), row=i - 1, rowOff=int(yuk(i) * 12700) - p))
        for ch, i, j, h in s.yanlar:   # tablonun yanındaki grafik sağ çerçevede biter
            p, x, son_ = pixels_to_EMU(6), i, s.yaprak[0][1]
            while h > yuk(x): h -= yuk(x); x += 1
            ch.anchor = TwoCellAnchor(_from=AnchorMarker(col=j - 1, colOff=p, row=i - 1, rowOff=p), to=AnchorMarker(col=son_ - 1, colOff=pixels_to_EMU(int(s.gen[son_ - 1] * 7) - 6), row=x - 1, rowOff=int(h * 12700)))
        for im, a, px, ust in s.logolar:
            x, j = 12, a
            while x > s.gen[j - 1] * 7: x -= s.gen[j - 1] * 7; j += 1
            im.anchor._from.col, im.anchor._from.colOff, im.anchor._from.rowOff = j - 1, pixels_to_EMU(round(x)), pixels_to_EMU(ust)


class Kitap:
    def __init__(s, dosya, kod, tr, en, ne, ornek):
        s.dosya, s.kod, s.tr, s.en, s.ne, s.ornek = dosya, kod, tr, en, ne, ornek
        s.wb = Workbook(); s.wb._named_styles['Normal'].font = Font(name=F, size=10)
        s.sayfalar, s.yapraklar, s.adim, s.uyarilar = [], [], [], []
        s.antet_girdi = None   # başka yerde proje alanı yoksa ilk sayfanın antetine yazılır
        s.proje, s.bilgi = None, []   # antette görünen proje hücresi ve bilgi alanları

    def sayfa(s, ad, bas, acik, gen, yon='L', tur='G', yaprak=None, bilgi=True):
        """tur: G girdi, H hesap, C çıktı/form. acik: siteye giden açıklama 'TR|EN'. yaprak: yan yana A4 sayfalarının sütunları [('A', 'H'), …]."""
        ws = s.wb.active if not s.yapraklar else s.wb.create_sheet(); ad = ad if '|' in ad else f'{ad}|{SEKME[ad]}'; ws.title = iki(ad)
        sy = Sayfa(s, ws, list(gen)); sy.ad, sy.basliklar, sy.bilgi = ad, [bas], bilgi
        if yaprak: sy.yaprak = [(I(y[0]), I(y[1])) for y in yaprak]; sy.basliklar = [y[2] if len(y) > 2 else bas for y in yaprak]
        ws.sheet_view.showGridLines = False; ws.sheet_view.zoomScale = 100
        ws.page_setup.orientation = 'landscape' if yon == 'L' else 'portrait'; ws.page_setup.paperSize = ws.PAPERSIZE_A4
        ws.print_options.horizontalCentered = True; ws.oddFooter.right.text = '&P / &N'; ws.oddFooter.right.size = 8; ws.oddFooter.right.color = GRI
        for a, v in KENAR.items(): setattr(ws.page_margins, a, v)
        ws.sheet_properties.tabColor = {'G': 'E8935A', 'H': '8A96A3', 'C': CAM}[tur]
        s.yapraklar.append(sy)
        if acik: s.sayfalar.append((ad, tur, acik))   # ad 'TR|EN'
        return sy

    def dondur(s, sy, hucre, baslik=None): sy.ws.freeze_panes = hucre

    def uyari(s, m, f): s.uyarilar.append((m, f))

    def bitir(s):
        def hazirla(sy, ilk=False):
            sy.daralt(); bilgi = s.bilgi if sy.bilgi is True else sy.bilgi or []
            for (a, b), bas in zip(sy.yaprak, sy.basliklar):
                ref = sy.antet(a, b, bas, bilgi, ilk)
                if a == sy.yaprak[0][0]: sy.bagla(ref)
                if sy is s.yapraklar[0] and a == 1: s.tarih = ref[1]   # '@TARIH' yazan formüller ilk sayfanın başlığındaki tarihi okur
                if ilk: s.bilgi = bilgi = [(m, f'=IF({x}="","",{x})', f) for (m, _, f), x in zip(bilgi, ref)]; ilk = False
            sy.bol()
        if s.antet_girdi:
            s.bilgi = s.antet_girdi; m = iki(s.yapraklar[0].ad)
            s.adim.insert(0, iki(f'Proje adını, tarihi ve hazırlayanı yalnız “{m}” sayfasının başlığına yazın; öteki sayfaların başlığı oradan dolar.|Enter project, date and author only in the header of the “{m}” sheet; the headers of the other sheets fill from there.'))
        sekme = lambda f: f if DIL == 'tr' else re.sub(r"'([^'!]+)'!", lambda m: f"'{ad_en.get(m[1], m[1])}'!", f)
        ad_en = dict(sy.ad.split('|') for sy in s.yapraklar)
        for n, sy in enumerate(s.yapraklar): hazirla(sy, bool(s.antet_girdi) and not n)
        gizli = [(sy, u) for sy in s.yapraklar for u in sy.uzun if set(range(u[0], u[1] + 1)) & sy.gizli]
        if gizli:
            dolu = lambda x, b: f'SUMPRODUCT((LEN({x})>0)*(1-SUBTOTAL(103,OFFSET({b},ROW({x})-ROW({b}),0))))'
            s.uyari('Kapalı satırda kalan kayıt (soldaki + ile açın)|Records left in closed rows (open with + on the left)', '=' + '+'.join(dolu(sy.ref(f'{L(j)}{a}:{L(j)}{b}'), sy.ref(f'{L(g[0] if g else j)}{a}')) for sy, (a, b, _, j, *g) in gizli))
        k = s.sayfa('Kullanım|Guide', 'Kullanım|Guide', None, [6, 50, 30, 14], 'P', 'H', bilgi=[]); r = 5
        k.bolum(r, 'Doldurma sırası|How to fill it in'); r += 1
        for i, a in enumerate(s.adim, 1):
            tr = iki(a); k.yaz(f'A{r}', i, b=True, al='center', renk=CAM, kutu=True); k.yaz(f'B{r}:D{r}', tr, kutu=True, sar=True); k.yuk(r, 12.8 * satir_say(tr, 124) + 8); r += 1
        k.bolum(r, 'Renkler|Colours'); r += 1
        for z, tr in [(GIRDI, 'Siz yazarsınız|You fill in'), ('FFFFFF', 'Hesaplanır, üzerine yazmayın|Calculated, do not overwrite'), (KOTU, 'Kontrol edin|Check')]:
            k.yaz(f'A{r}', None, zemin=z, kutu=True); k.yaz(f'B{r}:D{r}', tr, kutu=True); k.yuk(r, 19); r += 1
        if s.uyarilar:
            k.bolum(r, 'Dosya kontrolü (hepsi 0 olmalı)|File check (all should be 0)'); r += 1; ilk = r
            for m, f in s.uyarilar: k.yaz(f'A{r}:C{r}', m, kutu=True, al='left'); k.yaz(f'D{r}', f, b=True, al='center', kutu=True, fmt='0'); k.yuk(r, 19); r += 1
            k.renk(f'D{ilk}:D{r-1}', f'N(D{ilk})>0', KOTU); k.renk(f'D{ilk}:D{r-1}', f'N(D{ilk})=0', IYI)
        hazirla(k)
        for sy in s.yapraklar:
            sy.oturt()
            for dv in sy.ws.data_validations.dataValidation: dv.formula1 = dv.formula1 and sekme(dv.formula1)
            for rng in sy.ws.conditional_formatting:
                for kr in rng.rules: kr.formula = [sekme(iki('=' + f)[1:]) for f in kr.formula]
            for row in sy.ws.iter_rows():
                for c in row:
                    if isinstance(c.value, str) and c.value.startswith('='): c.value = sekme(iki(c.value)).replace('@TARIH', s.tarih)
        s.wb.active = 0
        s.wb.calculation.fullCalcOnLoad = True
        yol = os.path.join(OUT, dosya_adi(s.dosya, s.ornek) + '.xlsx'); s.wb.save(yol); return yol
