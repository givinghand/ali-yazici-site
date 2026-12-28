"""Günlük şantiye kaydı: günlük girişler ayrı listelerde tutulur, seçilen günün raporu tek sayfada dolar."""
from datetime import date as T, time as S
from .ortak import *

VAR = ['Gündüz / Day', 'Akşam / Evening', 'Gece / Night']
NED = ['Yağış / Rain', 'Rüzgâr / Wind', 'Vinç / Crane', 'Malzeme / Material', 'Çizim-RFI / Drawing', 'Ön iş / Previous work', 'Arıza / Breakdown', 'İdare / Employer', 'Diğer / Other']
OLAY = ['Talimat / Instruction', 'Denetim / Inspection', 'Onay / Approval', 'Ziyaret / Visit', 'Toplantı / Meeting', 'Tutanak / Record', 'Diğer / Other']
G1, G2 = T(2026, 8, 10), T(2026, 8, 11)

def kur(ornek):
    k = Kitap('gunluk-santiye-raporu-sablonu', 'C-302', 'Günlük şantiye kaydı', 'Daily site record', 'Ekip, makine, imalat, malzeme, bekleme ve olaylar gün gün listelere işlenir. Tarihi seçince o günün imzalanacak raporu, ay seçince aylık özet dolar. / Crews, plant, work, deliveries, stoppages and events are logged by date. Pick a date for the report to sign, or a month for the summary.', ornek)
    rp = k.sayfa('Günlük rapor', 'Günlük şantiye raporu|Daily site report', 'Tarihi seçin; listelerdeki kayıtlar bu forma gelir. Yazdırıp aynı gün imzalatın.|Pick the date; the logged entries appear on this form. Print and sign the same day.', [18, 30, 28, 17, 14, 14, 18, 20], 'P', 'C')
    ay = k.sayfa('Aylık özet', 'Aylık özet|Monthly summary', 'Gün gün net kişi, adam-saat, dökülen beton ve kayıp saat; yağışlı gün sayısı.|Net people, person-hours, concrete and lost hours by day, with rain days.', [13, 13, 13, 13, 13, 13, 13, 13, 40], 'P', 'C')
    gn = k.sayfa('Günler', 'Gün kaydı ve hava|Day and weather log', 'Her gün bir satır: hava, çalışma saatleri, raporu hazırlayan.|One row per day: weather, working hours and author.', [13, 9, 10, 10, 11, 11, 16, 11, 11, 24, 24, 34])
    pr = k.sayfa('Personel', 'Ekipler ve adam-saat|Crews and person-hours', 'Taşeron, meslek ve vardiya bazında kişi. 2 vardiyada da çalışanlar bir kez sayılır.|People by subcontractor, trade and shift. Those working 2 shifts are counted once.', [13, 26, 26, 16, 10, 13, 11, 11, 13, 26, 13])
    mk = k.sayfa('Makine', 'Makine ve ekipman|Plant', 'Çalışma, bekleme ve arıza saatleri.|Working, standing and breakdown hours.', [13, 34, 10, 12, 12, 12, 13, 40, 13])
    im = k.sayfa('İmalat', 'Yapılan işler|Work done', 'Yer, poz ve miktar. Hakediş metrajının günlük dayanağı.|Location, item and quantity: the daily basis of the measurement.', [13, 30, 14, 44, 13, 9, 20, 18, 13])
    ml = k.sayfa('Malzeme', 'Gelen malzeme|Deliveries', 'İrsaliye, miktar ve kabul durumu.|Delivery note, quantity and acceptance.', [13, 38, 13, 9, 26, 16, 20, 30, 13])
    bk = k.sayfa('Bekleme', 'Bekleme ve gecikme|Stoppages', 'Neden, etkilenen ekip, saat ve kişi. Süre uzatımı talebinin tarihli dayanağı.|Cause, crew affected, hours and people: dated evidence for an extension of time.', [13, 20, 40, 11, 11, 10, 10, 12, 16, 34, 13])
    ol = k.sayfa('Olaylar', 'Talimat, denetim ve görüşmeler|Instructions, inspections and events', 'Gün içindeki talimat, onay, ziyaret ve tutanaklar.|Instructions, approvals, visits and records of the day.', [13, 22, 56, 26, 18, 18, 13])
    anah = lambda: ('key', 'Anahtar|Key', '=IF([t]="","",TEXT([t],"0")&"-"&COUNTIF([t^],[t]))', 'c')
    tar = ('t', 'Tarih|Date', 'g', TARIH)

    G = gn.tablo(5, [tar, ('gun', 'Gün|Day', '=IF([t]="","",CHOOSE(WEEKDAY([t],2),"Pzt / Mon","Sal / Tue","Çar / Wed","Per / Thu","Cum / Fri","Cmt / Sat","Paz / Sun"))', 'c'), ('en', 'En düşük °C|Min', 'g', '0'), ('ey', 'En yüksek °C|Max', 'g', '0'), ('ya', 'Yağış (mm)|Rain', 'g', '0.0'), ('ru', 'Rüzgâr (km/sa)|Wind', 'g', '0'), ('ha', 'Hava|Weather', ('l', ['Açık / Clear', 'Bulutlu / Cloudy', 'Yağmur / Rain', 'Kar / Snow', 'Fırtına / Storm']), 'c'), ('ba', 'İşbaşı|Start', 'g', SAAT), ('bi', 'Paydos|End', 'g', SAAT), ('ca', 'Çalışmaya uygun mu?|Workable?', ('l', ['Evet / Yes', 'Kısmen / Partly', 'Hayır / No']), 'c'), ('hz', 'Hazırlayan|Prepared by', 'g', None),
                     ('uy', 'Kontrol|Check', f'=IF([t]="","",IF(COUNTIF([t:],[t])>1,"Aynı gün 2 kez / Date entered twice",IF([ha]="","Hava girilmedi / No weather",IF(COUNTIF(@P,[t])=0,"Personel girilmedi / No crew entry",""))))', 'u')], 400, [(G1, 19, 31, 6.5, 22, 'Yağmur / Rain', S(8, 0), S(18, 0), 'Kısmen / Partly', 'Saha mühendisi / Site engineer'), (G2, 20, 33, 0, 14, 'Açık / Clear', S(8, 0), S(18, 0), 'Evet / Yes', 'Saha mühendisi / Site engineer')])
    P = pr.tablo(5, [tar, ('ta', 'Taşeron|Subcontractor', 'g', None), ('me', 'Meslek|Trade', 'g', None), ('va', 'Vardiya|Shift', ('l', VAR), 'c'), ('n', 'Kişi|People', 'g', '0'), ('mu', 'Öbür vardiyada sayılan|Also in another shift', 'g', '0'), ('nt', 'Net kişi|Net people', '=IF([n]="","",[n]-N([mu]))', '0'), ('sa', 'Saat|Hours', 'g', '0.0'), ('as', 'Adam-saat|Person-hours', '=IF(OR([n]="",[sa]=""),"",[n]*[sa])', '#,##0.0'), ('uy', 'Kontrol|Check', '=IF([n]="","",IF(N([mu])>[n],"Mükerrer kişiden fazla / Duplicate exceeds people",IF([sa]="","Saat yok / No hours","")))', 'u'), anah()], 1500,
                 [(G1, 'Örnek Kalıp Ltd. / Example Formwork Ltd', 'Kalıp / Formwork', VAR[0], 18, None, 9), (G1, 'Örnek Kalıp Ltd. / Example Formwork Ltd', 'Kalıp / Formwork', VAR[1], 10, 4, 4), (G1, 'Örnek Demir Ltd. / Example Rebar Ltd', 'Demir / Rebar', VAR[0], 12, None, 9), (G1, 'Örnek Beton Ltd. / Example Concrete Ltd', 'Beton / Concrete', VAR[0], 6, None, 9), (G1, 'Örnek Tesisat Ltd. / Example Services Ltd', 'Elektrik / Electrical', VAR[0], 4, None, 9), (G1, 'Örnek Tesisat Ltd. / Example Services Ltd', 'Mekanik / Mechanical', VAR[0], 5, None, 9),
                  (G2, 'Örnek Kalıp Ltd. / Example Formwork Ltd', 'Kalıp / Formwork', VAR[0], 20, None, 9), (G2, 'Örnek Demir Ltd. / Example Rebar Ltd', 'Demir / Rebar', VAR[0], 14, None, 9), (G2, 'Örnek Duvar Ltd. / Example Blockwork Ltd', 'Duvar / Blockwork', VAR[0], 8, None, 9), (G2, 'Örnek Tesisat Ltd. / Example Services Ltd', 'Elektrik / Electrical', VAR[0], 4, None, 9)], suz=True)
    for r in range(G.r1, G.r2 + 1): gn.ws[f'{G.h("uy")}{r}'].value = gn.ws[f'{G.h("uy")}{r}'].value.replace('@P', P('t'))
    Q = mk.tablo(5, [tar, ('ad', 'Makine|Plant', 'g', None), ('n', 'Adet|No.', 'g', '0'), ('ca', 'Çalışma (sa)|Working', 'g', '0.0'), ('be', 'Bekleme (sa)|Standing', 'g', '0.0'), ('ar', 'Arıza (sa)|Down', 'g', '0.0'), ('ku', 'Kullanım|Utilisation', '=IF(N([ca])+N([be])+N([ar])=0,"",N([ca])/(N([ca])+N([be])+N([ar])))', YUZ), ('nt', 'Not|Note', 'g', None), anah()], 1000, [(G1, 'Kule vinç 1 / Tower crane 1', 1, 7.5, 1.5, .75, 'Halat bakımı 14.00–14.45 / Rope check'), (G1, 'Beton pompası 36 m / Concrete pump 36 m', 1, 4.5, 0, 0, '12.30–17.00'), (G2, 'Kule vinç 1 / Tower crane 1', 1, 9, .5, 0, None)], suz=True)
    W = im.tablo(5, [tar, ('ye', 'Yer (blok, kat, aks)|Location', 'g', None), ('po', 'Poz no|Item', 'g', 'c'), ('ad', 'Yapılan iş|Work', 'g', None), ('m', 'Miktar|Quantity', 'g', MIK), ('br', 'Birim|Unit', 'g', 'c'), ('ek', 'Ekip|Crew', 'g', None), ('fo', 'Fotoğraf no|Photo no.', 'g', 'c'), anah()], 1500, [(G1, 'B blok, 4. kat / Block B, L4', '01.01', 'Döşeme betonu dökümü / Slab pour', 46, 'm³', 'Beton / Concrete', 'F-0418'), (G1, 'B blok, 5. kat / Block B, L5', '01.02', 'Kolon kalıbı / Column formwork', 62, 'm²', 'Kalıp / Formwork', 'F-0419'), (G2, 'B blok, 1. kat / Block B, L1', '02.01', 'Gazbeton duvar / AAC wall', 74, 'm²', 'Duvar / Blockwork', 'F-0425')], suz=True)
    Mz = ml.tablo(5, [tar, ('ad', 'Malzeme|Material', 'g', None), ('m', 'Miktar|Quantity', 'g', MIK), ('br', 'Birim|Unit', 'g', 'c'), ('te', 'Tedarikçi|Supplier', 'g', None), ('ir', 'İrsaliye no|Delivery note', 'g', 'c'), ('ka', 'Kabul|Acceptance', ('l', ['Kabul / Accepted', 'Şartlı / Conditional', 'Ret / Rejected']), 'c'), ('nt', 'Not (sertifika, eksik)|Note', 'g', None), anah()], 1000, [(G1, 'C30/37 beton / Concrete C30/37', 46, 'm³', 'Örnek Hazır Beton / Example Ready-mix', 'S-20418…23', 'Kabul / Accepted', '6 mikser, 9 küp numune / 6 trucks, 9 cubes'), (G2, 'Gazbeton blok 20 cm / AAC blocks', 320, 'm²', 'Örnek Yapı Malz. / Example Building Supplies', 'İRS-7716 / DN-7716', 'Şartlı / Conditional', '2 palet kırık / 2 pallets damaged')], suz=True)
    B = bk.tablo(5, [tar, ('ne', 'Neden|Cause', ('l', NED), None), ('ek', 'Etkilenen iş ve ekip|Work and crew affected', 'g', None), ('ba', 'Başlangıç|Start', 'g', SAAT), ('bi', 'Bitiş|End', 'g', SAAT), ('sa', 'Saat|Hours', '=IF(OR([ba]="",[bi]=""),"",MOD([bi]-[ba],1)*24)', '0.00'), ('n', 'Kişi|People', 'g', '0'), ('as', 'Kayıp adam-saat|Lost person-hours', '=IF(OR([sa]="",[n]=""),"",[sa]*[n])', '#,##0.0'), ('fo', 'Fotoğraf no|Photo no.', 'g', 'c'),
                     ('uy', 'Kontrol|Check', '=IF([t]="","",IF([sa]="","Saat eksik / Times missing",IF(SUMPRODUCT(([t:]=[t])*([ek:]=[ek])*([ba:]<[bi])*([bi:]>[ba]))>1,"Aynı ekipte çakışan kayıt / Overlap for the same crew","")))', 'u'), anah()], 500, [(G1, NED[0], 'B blok döşeme betonu, beton ekibi / Slab pour, concrete crew', S(10, 15), S(11, 45), 6, 'F-0412'), (G1, NED[2], 'Kalıp nakli, kalıp ekibi / Formwork lifts, formwork crew', S(14, 0), S(14, 45), 18, 'F-0416')], suz=True)
    O = ol.tablo(5, [tar, ('tu', 'Tür|Type', ('l', OLAY), None), ('ac', 'Açıklama|Description', 'g', None), ('ki', 'Kişi / kurum|Person or body', 'g', None), ('be', 'Belge no|Document no', 'g', 'c'), ('ta', 'Son tarih|Due', 'g', TARIH), anah()], 1000, [(G1, OLAY[0], 'A blok merdiven donatısında C revizyonu uygulanacak / Use revision C for block A stair rebar', 'Kontrol mühendisi / Supervisor', 'İD-097 / SI-097', T(2026, 8, 12)), (G1, OLAY[2], 'B blok 4. kat döküm onayı verildi, 12.10 / Pour approved, 12:10', 'Kontrol mühendisi / Supervisor', 'DÖ-041 / PR-041', None), (G2, OLAY[4], 'Haftalık koordinasyon toplantısı / Weekly coordination meeting', 'Tüm taşeronlar / All subcontractors', 'TT-032', None)], suz=True)
    for s in (pr, im, mk, ml, bk, ol, gn): s.ws.freeze_panes = 'B6'
    for s, c in ((pr, 'K'), (mk, 'I'), (im, 'I'), (ml, 'I'), (bk, 'K'), (ol, 'G')): s.gizle(c)   # günlük raporun arama anahtarı

    # Günlük rapor
    rp.yaz('A5:B5', 'RAPOR TARİHİ|REPORT DATE', b=True, kutu=True, zemin=ACIK); rp.yaz('C5', G1 if ornek else '=TODAY()', inp=True, sabit=True, fmt=TARIH, b=True, boy=12, al='center')
    TR = '$C$5'; g = lambda c, f=None: f'=IFERROR(IF(INDEX({G(c)},MATCH({TR},{G("t")},0))="","",INDEX({G(c)},MATCH({TR},{G("t")},0))),"")'
    rp.yaz('D5:E5', 'Rapor no|Report no', b=True, kutu=True, zemin=ACIK); rp.yaz('F5:H5', f'=IF(COUNTIF({G("t")},{TR})=0,"Bu tarihte kayıt yok / No entry on this date",COUNTIF({G("t")},"<="&{TR}))', kutu=True, al='center', sar=True, boy=9); rp.yuk(5, 24)
    rp.yaz('A6:B6', 'Proje|Project', b=True, kutu=True, zemin=ACIK); rp.yaz('C6:H6', 'Örnek konut projesi, B blok / Example housing project, block B', inp=True)
    rp.baslik(7, ['Hava|Weather', 'Sıcaklık (°C)|Temperature', 'Yağış (mm)|Rain', 'Rüzgâr|Wind', 'İşbaşı|Start', 'Paydos|End', 'Uygun mu?|Workable?', ''])
    lo, hi = g('en')[1:], g('ey')[1:]
    for c, f, fm in (('A', g('ha'), None), ('B', f'={lo}&" / "&{hi}', None), ('C', g('ya'), '0.0'), ('D', g('ru'), '0'), ('E', g('ba'), SAAT), ('F', g('bi'), SAAT)): rp.yaz(f'{c}8', f, fmt=fm, kutu=True, al='center', boy=9, sar=True)
    rp.yaz('G8:H8', g('ca'), kutu=True, al='center', boy=9); rp.ws.merge_cells('G7:H7'); rp.yuk(8, 26)
    r = 10
    def blok(bas, t, kolon, n, toplam=None):
        """kolon: (ilk, son sütun, başlık, alan, biçim)"""
        nonlocal r
        rp.bolum(r, bas); r += 1; h = [''] * 8
        for a, b, m, _, _ in kolon: h[I(a) - 1] = m
        rp.baslik(r, h); r += 1
        for a, b, *_ in kolon:
            if a != b: rp.ws.merge_cells(f'{a}{r-1}:{b}{r-1}')
        r1 = r
        for i in range(n):
            for a, b, _, c, fm in kolon:
                x = f'INDEX({t(c)},MATCH(TEXT({TR},"0")&"-{i+1}",{t("key")},0))'
                rp.yaz(f'{a}{r}:{b}{r}' if a != b else f'{a}{r}', f'=IFERROR(IF({x}="","",{x}),"")', fmt=fm, kutu=True, boy=8.5, sar=True, al='center' if fm and fm != MIK else None)
            rp.yuk(r, 24 if i < 2 else 15.5); r += 1
        rp.yaz(f'A{r}:{L(I(toplam[0][0])-1) if toplam else "H"}{r}', f'=IF(COUNTIF({t("t")},{TR})>{n},"+ "&COUNTIF({t("t")},{TR})-{n}&" kayıt daha, listeye bakın / more entries on the sheet","")', boy=8, renk='B3261E', al='right')
        for c, f, fm in toplam or (): rp.yaz(f'{c}{r}', f, b=True, fmt=fm, kutu=True, zemin=TOPLAM, al='center', boy=9)
        r += 2; return r1
    top = lambda t, c: f'=SUMIFS({t(c)},{t("t")},{TR})'
    rp_p = blok('Ekipler|Crews', P, [('A', 'B', 'Taşeron|Subcontractor', 'ta', None), ('C', 'C', 'Meslek|Trade', 'me', None), ('D', 'D', 'Vardiya|Shift', 'va', '@'), ('E', 'E', 'Kişi|People', 'n', '0'), ('F', 'F', 'Tekrar|Duplicate', 'mu', '0'), ('G', 'G', 'Net|Net', 'nt', '0'), ('H', 'H', 'Adam-saat|Hours', 'as', '0.0')], 10, [('E', top(P, 'n'), '0'), ('F', top(P, 'mu'), '0'), ('G', top(P, 'nt'), '0'), ('H', top(P, 'as'), '#,##0.0')]); tek = r - 2
    blok('Makine|Plant', Q, [('A', 'C', 'Makine|Plant', 'ad', None), ('D', 'D', 'Adet|No.', 'n', '0'), ('E', 'E', 'Çalışma|Working', 'ca', '0.0'), ('F', 'F', 'Bekleme|Standing', 'be', '0.0'), ('G', 'G', 'Arıza|Down', 'ar', '0.0'), ('H', 'H', 'Kullanım|Utilisation', 'ku', YUZ)], 5)
    blok('Yapılan işler|Work done', W, [('A', 'B', 'Yer|Location', 'ye', None), ('C', 'E', 'İş|Work', 'ad', None), ('F', 'F', 'Miktar|Quantity', 'm', MIK), ('G', 'G', 'Birim|Unit', 'br', '@'), ('H', 'H', 'Fotoğraf|Photo', 'fo', '@')], 8)
    rp.sayfa_sonu, rp.tekrar = [r - 1], 4
    blok('Gelen malzeme|Deliveries', Mz, [('A', 'B', 'Malzeme|Material', 'ad', None), ('C', 'C', 'Tedarikçi|Supplier', 'te', None), ('D', 'D', 'Miktar|Quantity', 'm', MIK), ('E', 'E', 'Birim|Unit', 'br', '@'), ('F', 'G', 'İrsaliye|Note no.', 'ir', '@'), ('H', 'H', 'Kabul|Accepted', 'ka', '@')], 5)
    blok('Bekleme ve gecikme|Stoppages', B, [('A', 'A', 'Neden|Cause', 'ne', None), ('B', 'C', 'Etkilenen iş ve ekip|Work affected', 'ek', None), ('D', 'D', 'Başlangıç|Start', 'ba', SAAT), ('E', 'E', 'Bitiş|End', 'bi', SAAT), ('F', 'F', 'Saat|Hours', 'sa', '0.00'), ('G', 'G', 'Kişi|People', 'n', '0'), ('H', 'H', 'Kayıp a-s|Lost p-h', 'as', '0.0')], 4, [('F', top(B, 'sa'), '0.00'), ('G', None, None), ('H', top(B, 'as'), '#,##0.0')]); bek = r - 2
    blok('Talimat, denetim ve görüşmeler|Instructions, inspections and events', O, [('A', 'B', 'Tür|Type', 'tu', None), ('C', 'F', 'Açıklama|Description', 'ac', None), ('G', 'H', 'Belge no|Document', 'be', '@')], 5)
    rp.imza(r, [(('A', 'B'), 'Hazırlayan|Prepared by'), (('C', 'D'), 'Şantiye şefi|Site manager'), (('E', 'H'), 'Yapı denetim / kontrol|Supervision')], 40)
    rp.dipnot(r + 3, 'İmzadan kaçınan ya da çekince koyan taraf gerekçesini yazılı bildirir. Bekleme saatleri kayıtların toplamıdır; süre uzatımı için kritik yola etkisi ayrıca gösterilir.|A party that signs with reservations states the reasons in writing. Hours are the sum of the entries; the effect on the critical path is shown separately.')
    tr_ = rp.ref('C5'); prj = f'={rp.ref("C6")}&""'
    k.bilgi = [('Proje|Project', prj, None), ('Rapor tarihi|Report date', f'={tr_}', TARIH), ('Rapor no|Report no', f'={rp.ref("F5")}', '0')]
    rp.bilgi = [('Proje|Project', None, None), ('Rapor tarihi|Report date', None, TARIH), k.bilgi[2]]; rp.tasi = {0: 'C6', 1: 'C5'}; rp.yok = [5, 6]

    # Aylık özet
    ay.yaz('A5:B5', 'Ay|Month', b=True, kutu=True, zemin=ACIK); ay.yaz('C5', T(2026, 8, 1) if ornek else '=DATE(YEAR(TODAY()),MONTH(TODAY()),1)', inp=True, sabit=True, fmt='mm.yyyy', al='center', b=True); ay.yuk(5, 20)
    ay.tasi = {1: 'C5'}; ay.yok = [5, 6]; ay.bilgi = [('Proje|Project', prj, None), ('Ay|Month', None, 'mm.yyyy'), ('Kayıtlı gün|Days logged', f'={ay.ref("A8")}', '0')]
    ay.karolar(7, [(('A', 'B'), 'Kayıtlı gün|Days logged', '=COUNTIF(B11:B41,">0")', '0'), (('C', 'D'), 'Günlük ortalama kişi|Average people a day', '=IFERROR(AVERAGEIF(B11:B41,">0"),0)', '0'), (('E', 'F'), 'Toplam adam-saat|Person-hours', '=SUM(C11:C41)', TAM), (('G', 'H'), 'Kayıp adam-saat|Lost person-hours', '=SUM(F11:F41)', '#,##0.0')])
    ay.baslik(10, ['Tarih|Date', 'Net kişi|Net people', 'Adam-saat|Person-hours', 'Makine (sa)|Plant hours', 'Bekleme (sa)|Stopped hours', 'Kayıp adam-saat|Lost p-h', 'Yağış (mm)|Rain', 'Kullanılabilir gün|Workable', 'Bekleme nedeni|Main cause'])
    for i in range(31):
        x = 11 + i; ay.yaz(f'A{x}', f'=IF(MONTH($C$5+{i})=MONTH($C$5),$C$5+{i},"")', fmt='dd.mm ddd', kutu=True, al='center', boy=9, zemin=ACIK)
        for c, t, a, fm in (('B', P, 'nt', SAY), ('C', P, 'as', '#,##0.0;;'), ('D', Q, 'ca', '#,##0.0;;'), ('E', B, 'sa', '0.00;;'), ('F', B, 'as', '#,##0.0;;'), ('G', G, 'ya', '0.0;;')): ay.yaz(f'{c}{x}', f'=IF($A{x}="","",SUMIFS({t(a)},{t("t")},$A{x}))', fmt=fm, kutu=True, boy=9, al='center')
        ay.yaz(f'H{x}', f'=IF($A{x}="","",IFERROR(INDEX({G("ca")},MATCH($A{x},{G("t")},0))&"",""))', kutu=True, boy=8.5, al='center'); ay.yaz(f'I{x}', f'=IF($A{x}="","",IFERROR(INDEX({B("ne")},MATCH($A{x},{B("t")},0)),""))', kutu=True, boy=9)
    ay.renk('A11:I41', 'AND($A11<>"",N($F11)>0)', ORTA)
    ay.bolum(43, 'Nedene göre kayıp|Losses by cause', 'A', 'I'); ay.baslik(44, ['Neden|Cause', '', '', 'Kayıt|Entries', 'Saat|Hours', 'Kayıp adam-saat|Lost p-h', 'Pay|Share']); ay.ws.merge_cells('A44:C44')
    for i, n in enumerate(NED):
        x = 45 + i; s_ = f'{B("ne")},"{n}",{B("t")},">="&$C$5,{B("t")},"<="&EOMONTH($C$5,0)'
        ay.yaz(f'A{x}:C{x}', n.replace(' / ', '|'), kutu=True, boy=9); ay.yaz(f'D{x}', f'=COUNTIFS({s_})', fmt=SAY, kutu=True, al='center', boy=9); ay.yaz(f'E{x}', f'=SUMIFS({B("sa")},{s_})', fmt='0.00;;', kutu=True, al='center', boy=9); ay.yaz(f'F{x}', f'=SUMIFS({B("as")},{s_})', fmt='#,##0.0;;', kutu=True, al='center', boy=9); ay.yaz(f'G{x}', f'=IF(SUM(F$45:F$53)=0,"",F{x}/SUM(F$45:F$53))', fmt=YUZ, kutu=True, al='center', boy=9)
    for m, t in (('Gün kaydındaki eksikler|Gaps in the day log', G), ('Personel uyarıları|Crew warnings', P), ('Bekleme uyarıları|Stoppage warnings', B)): k.uyari(m, f'=SUMPRODUCT(--(LEN({t("uy")})>0))')
    k.adim = ['Sabah “Günler” sayfasında o günün satırını açın, havayı ve işbaşını yazın.|In the morning open the day’s row and enter weather and start time.', 'Ekipleri taşeron, meslek ve vardiya bazında girin; 2 vardiyada da çalışanları ayrı sütuna yazın.|Enter crews by subcontractor, trade and shift, with people on 2 shifts in their own column.', 'Bekleme olur olmaz başlangıç, bitiş ve etkilenen kişiyi yazın, fotoğraf numarasını ekleyin.|Log stoppages as they happen with times, people and photo number.', 'Yapılan işi yer, poz ve miktarla; gelen malzemeyi irsaliyeyle işleyin.|Log work by location, item and quantity, and deliveries by note number.', 'Talimat, onay, ziyaret ve tutanakları “Olaylar” sayfasına yazın.|Record instructions, approvals and visits.', '“Günlük rapor” sayfasında tarihi seçin, yazdırıp aynı gün imzalatın.|Pick the date on the report, print it and have it signed the same day.', 'Ay sonunda “Aylık özet” sayfasını hakediş ve süre uzatımı dosyasına ekleyin.|At month end attach the summary to the payment and extension files.']
    k.hucre = dict(kisi=f'E{tek}', net=f'G{tek}', saat=f'F{bek}', kayip=f'H{bek}')
    return k
