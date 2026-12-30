"""Hakediş dosyası: ön kapak, arka kapak, icmal, yeşil defter; kesintiler, ödenekler, metraj ve pursantaj onları besler.

Bütün tutarlar birikimlidir: bu hakediş = bugüne kadarki toplam − bir önceki hakedişin toplamı.
"""
from datetime import date as T
from .ortak import *

GRUP = [('01', 'Kaba yapı / Structure'), ('02', 'Duvar ve sıva / Walls and plaster'), ('03', 'Kaplama ve boya / Finishes'), ('04', 'Cephe ve doğrama / Façade and windows'), ('05', 'Tesisat / Services')]
POZ = [('01.01', '01', 'C30/37 hazır beton, pompayla / Ready-mix concrete, pumped', 'm³', 620, 4150), ('01.02', '01', 'Plywood kalıp / Plywood formwork', 'm²', 4100, 1150),
       ('01.03', '01', 'Nervürlü çelik Ø8–Ø12 / Rebar Ø8–Ø12', 't', 28, 52000), ('01.04', '01', 'Nervürlü çelik Ø14–Ø28 / Rebar Ø14–Ø28', 't', 44, 50000),
       ('02.01', '02', 'Gazbeton duvar 20 cm / AAC block wall 20 cm', 'm²', 2600, 980), ('02.02', '02', 'İç sıva / Internal plaster', 'm²', 6800, 740), ('02.03', '02', 'Tavana alçı sıva / Gypsum plaster to ceilings', 'm²', 2100, 520),
       ('03.01', '03', 'Seramik zemin / Floor tiling', 'm²', 900, 1350), ('03.02', '03', 'Seramik duvar / Wall tiling', 'm²', 1250, 1420), ('03.03', '03', 'İç cephe boyası / Internal paint', 'm²', 7800, 210),
       ('04.01', '04', 'Alüminyum doğrama / Aluminium windows', 'm²', 540, 9800), ('04.02', '04', 'Dış cephe ısı yalıtımı / External insulation', 'm²', 1900, 1650),
       ('05.01', '05', 'Sıhhi tesisat / Plumbing', '%', 100, 21000), ('05.02', '05', 'Elektrik tesisatı / Electrical works', '%', 100, 24000), ('05.03', '05', 'Isıtma tesisatı / Heating', '%', 100, 16000)]
D, K = '24,00 × 15,00 m döşeme / Slab 24.00 × 15.00 m', 'Kolon 40/60 / Columns 40/60'
# hakediş, ataşman, poz, yer, açıklama, ±, adet, boy, en, yükseklik
METRAJ = [
    (1, 'AT-001', '01.01', 'Zemin kat / GF', D, '+', 1, 24, 15, .15), (1, 'AT-001', '01.01', 'Zemin kat / GF', K, '+', 22, .4, .6, 2.85), (1, 'AT-001', '01.01', 'Zemin kat / GF', 'Merdiven boşluğu / Stair opening', '-', 1, 5.2, 2.6, .15),
    (1, 'AT-001', '01.02', 'Zemin kat / GF', D, '+', 1, 24, 15, None), (1, 'AT-001', '01.02', 'Zemin kat / GF', 'Kolon yüzü, çevre 2,00 m / Column faces', '+', 22, 2, None, 2.85), (1, 'AT-001', '01.02', 'Zemin kat / GF', 'Merdiven boşluğu / Stair opening', '-', 1, 5.2, 2.6, None),
    (1, 'AT-002', '01.03', 'Zemin kat / GF', 'Donatı metrajından, ton / From bar schedule, t', '+', 1, 3.42, None, None), (1, 'AT-002', '01.04', 'Zemin kat / GF', 'Donatı metrajından, ton / From bar schedule, t', '+', 1, 5.31, None, None),
    (1, 'AT-003', '01.01', '1.–2. kat / L1–L2', D, '+', 2, 24, 15, .15), (1, 'AT-003', '01.01', '1.–2. kat / L1–L2', K, '+', 44, .4, .6, 2.85), (1, 'AT-003', '01.02', '1.–2. kat / L1–L2', D, '+', 2, 24, 15, None), (1, 'AT-003', '01.02', '1.–2. kat / L1–L2', 'Kolon yüzü / Column faces', '+', 44, 2, None, 2.85),
    (2, 'AT-004', '01.01', '3.–5. kat / L3–L5', D, '+', 3, 24, 15, .15), (2, 'AT-004', '01.01', '3.–5. kat / L3–L5', K, '+', 66, .4, .6, 2.85), (2, 'AT-004', '01.02', '3.–5. kat / L3–L5', D, '+', 3, 24, 15, None), (2, 'AT-004', '01.02', '3.–5. kat / L3–L5', 'Kolon yüzü / Column faces', '+', 66, 2, None, 2.85),
    (2, 'AT-005', '01.03', '1.–5. kat / L1–L5', 'Donatı metrajından, ton / From bar schedule, t', '+', 1, 17.1, None, None), (2, 'AT-005', '01.04', '1.–5. kat / L1–L5', 'Donatı metrajından, ton / From bar schedule, t', '+', 1, 26.55, None, None),
    (2, 'AT-006', '02.01', 'Zemin–1. kat / GF–L1', 'Dış ve bölme duvar / External and partition walls', '+', 2, 142, None, 2.7), (2, 'AT-006', '02.01', 'Zemin–1. kat / GF–L1', 'Kapı boşluğu / Door openings', '-', 36, .9, None, 2.1), (2, 'AT-006', '02.01', 'Zemin–1. kat / GF–L1', 'Pencere boşluğu / Window openings', '-', 24, 1.8, None, 1.5),
    (3, 'AT-007', '02.01', '2.–4. kat / L2–L4', 'Dış ve bölme duvar / External and partition walls', '+', 3, 142, None, 2.7), (3, 'AT-007', '02.01', '2.–4. kat / L2–L4', 'Kapı boşluğu / Door openings', '-', 54, .9, None, 2.1), (3, 'AT-007', '02.01', '2.–4. kat / L2–L4', 'Pencere boşluğu / Window openings', '-', 36, 1.8, None, 1.5),
    (3, 'AT-008', '02.02', 'Zemin–2. kat / GF–L2', 'Duvar yüzü, 2 yüz / Both wall faces', '+', 3, 284, None, 2.7), (3, 'AT-008', '02.02', 'Zemin–2. kat / GF–L2', 'Kapı ve pencere, 2 yüz / Openings, both faces', '-', 3, 165.96, None, None), (3, 'AT-008', '02.03', 'Zemin–2. kat / GF–L2', 'Tavan / Ceilings', '+', 3, 318, None, None),
    (3, 'AT-009', '04.01', 'Zemin–2. kat / GF–L2', 'Pencere 1,80 × 1,50 / Windows', '+', 36, 1.8, None, 1.5), (3, 'AT-010', '01.01', 'Çatı katı / Roof level', 'Asansör kulesi döşemesi / Lift tower slab', '+', 1, 6.4, 3.2, .2),
]

ODENEK = [(1, 'Fiyat farkı / Price adjustment', 'Eylül 2026 dönemi / September 2026', 116500), (2, 'Fiyat farkı / Price adjustment', 'Ekim 2026 dönemi / October 2026', 238900), (2, 'İhzarat / Materials on site', 'Gazbeton blok, 600 m² / AAC blocks, 600 m²', 220800),
          (3, 'Fiyat farkı / Price adjustment', 'Kasım 2026 dönemi / November 2026', 280600), (3, 'İhzarat / Materials on site', 'Gazbeton imalata girdi / AAC blocks built in', -220800), (3, 'İhzarat / Materials on site', 'Seramik karo, 850 m² / Tiles, 850 m²', 353600)]
KESINTI = [(1, 'Elektrik ve su gideri / Electricity and water', 'Eylül 2026 / September 2026', 14200), (2, 'Elektrik ve su gideri / Electricity and water', 'Ekim 2026 / October 2026', 16800), (3, 'Elektrik ve su gideri / Electricity and water', 'Kasım 2026 / November 2026', 17500), (3, 'Vinç kullanım bedeli / Crane hire', '12 saat / 12 hours', 21600)]

HTAR = [T(2026, 9, 30), T(2026, 10, 31), T(2026, 11, 30)]

def kur(ornek):
    k = Kitap('hakedis-icmal-sablonu', 'C-301', 'Hakediş dosyası', 'Interim payment file', '', ornek)
    N, NP, NG, NM, GP, NU, NL = 24, 40, 10, 300, 22, 8, 40   # hakediş, poz, grup, metraj satırı; açık duran poz; pursantaj kalemi; kesinti ve ödenek satırı
    kp = k.sayfa('Ön kapak|Cover', 'Hakediş raporu|Interim payment', 'Proje ve sözleşme bilgileri, hakediş numarası. Bütün dosya bu numaraya göre dolar.|Project and contract details and the payment number that drives the whole file.', [15, 15, 15, 17, 17, 17], 'P', bilgi=False)
    rp = k.sayfa('Arka kapak|Payment certificate', 'Hakediş arka kapağı|Payment certificate', 'O güne kadarki toplam, önceki hakedişler ve bu hakediş yan yana; ödenecek tutar.|Total to date, previous payments and this payment side by side, with the net payable.', [7, 40, 18, 18, 18], 'P', 'C')
    ic = k.sayfa('İcmal|Summary', 'Hakediş icmali|Payment summary', 'İş gruplarının tutarı yeşil defterden gelir; altında bütün hakedişler satır satır.|Work group amounts from the measurement book, with every payment listed below.', [9, 24, 18, 18, 18, 17, 17, 17, 18], 'L', 'C')
    yd = k.sayfa('Yeşil defter|Measurement book', 'Yeşil defter|Measurement book', 'Her pozun toplam, önceki ve bu hakediş miktarı ile tutarı.|Quantity and amount of every item: total to date, previous and this payment.', [7, 30, 6, 12, 12, 11, 11, 11, 15, 15, 15, 10], 'L', 'C')
    ks = k.sayfa('Kesintiler|Deductions', 'Kesintiler|Deductions', 'Oranlı kesintiler hesaplanır, öbürleri sırayla yazılır. Arka kapağa yalnız toplam gider.|Percentage deductions are calculated, the others are listed. Only the total goes to the certificate.', [6, 10, 34, 10, 17, 17, 17, 17], 'P')
    od = k.sayfa('Ödenekler|Additions', 'Ödenekler|Additions', 'Fiyat farkı, ihzarat ve sözleşme dışı ödemeler. Arka kapağa yalnız toplam gider.|Price adjustment, materials on site and other additions. Only the total goes to the certificate.', [6, 10, 26, 34, 17, 17, 17], 'P')
    mt = k.sayfa('Metraj|Take-off', 'Metraj cetveli|Take-off sheet', 'Birim fiyatlı işlerin ölçüleri. Eski satırlar silinmez, yeni hakedişin satırları altına eklenir.|Dimensions of measured work. Keep earlier rows and add the new payment’s rows below.', [6, 9, 10, 8, 18, 32, 6, 7, 9, 9, 10, 12, 18])
    pu = k.sayfa('Pursantaj|Percent complete', 'Pursantaj cetveli|Percent complete', 'Yüzdeyle ödenen işlerin her hakedişte ulaştığı toplam yüzde.|Total percentage reached at each payment for lump-sum items.', [10] + [12] * NU + [17], 'L')
    sz = k.sayfa('Sözleşme|Contract', 'Sözleşme pozları|Contract items', 'İş grupları, pozlar, miktar ve birim fiyatlar. İşin başında 1 kez girilir.|Work groups, items, quantities and rates. Entered once at the start.', [8, 8, 40, 8, 14, 15, 17, 10], 'P')

    # Sözleşme
    P = sz.tablo(5, [('poz', 'Poz no|Item', 'g', 'c'), ('grup', 'İş grubu|Group', 'g', 'c'), ('ad', 'Yapılacak iş|Description', 'g', None), ('br', 'Birim|Unit', 'g', 'c'), ('mik', 'Miktar|Quantity', 'g', MIK), ('bf', 'Birim fiyat (TL)|Unit rate (TL)', 'g', PARA),
                     ('tut', 'Tutar (TL)|Amount (TL)', '=IF([poz]="","",ROUND(N([mik])*N([bf]),2))', PARA), ('pay', 'Pay|Share', '=IF(OR([poz]="",SUM([tut:])=0),"",[tut]/SUM([tut:]))', YUZ2)], NP, POZ, toplam=('tut',), gor=GP)
    bedel = sz.ref(f"{P.h('tut')}{P.r2+1}"); r = P.r2 + 2
    sz.dipnot(r, 'Pursantajla (yüzdeyle) ödenen işte birime % yazın, miktara 100, birim fiyata işin toplam bedelinin 1/100’ünü girin.|For lump-sum items paid by percentage, enter % as the unit, 100 as the quantity and 1/100 of the lump sum as the rate.')
    sz.bolum(r + 1, 'İş grupları|Work groups'); r += 2
    for a, m in (('A', 'Kod|Code'), ('B:E', 'Grup adı|Group name'), ('F:H', 'Tutar (TL)|Amount (TL)')):
        x = [p + str(r) for p in a.split(':')]; sz.yaz(':'.join(x), m, b=True, zemin=ACIK, kutu=True, al='center', boy=9)
    g1 = r + 1
    for i in range(NG):
        g = GRUP[i] if i < len(GRUP) else (None, None); r = g1 + i
        sz.yaz(f'A{r}', g[0], inp=True, al='center', boy=9); sz.yaz(f'B{r}:E{r}', g[1], inp=True, boy=9, al='left'); sz.yaz(f'F{r}:H{r}', f'=IF(A{r}="","",SUMIFS({P("tut",0)},{P("grup",0)},A{r}))', fmt=PARA, kutu=True, boy=9)
    G = lambda c: sz.ref(f'{c}{g1}:{c}{g1+NG-1}')
    k.dondur(sz, 'A6')

    # Ön kapak
    A = {}
    def al(r, liste):
        for ad, m, v, o in liste: kp.alanlar(r, [(m, v, o)]); A[ad] = kp.ref(f'D{r}'); r += 1
        return r
    g = lambda **o: dict(inp=True, **o)
    kp.bolum(5, 'Hakediş|Payment')
    r = al(6, [('no', 'HAKEDİŞ NO|PAYMENT NO', 3 if ornek else 1, g(sabit=True, b=True, boy=14, fmt='0', al='left')), ('bas', 'Dönem başlangıcı|Period from', '=0', dict(fmt=TARIH)), ('bit', 'Hakediş tarihi (dönem sonu)|Payment date (period end)', '=0', dict(fmt=TARIH))])
    kp.bolum(r, 'Proje ve sözleşme|Project and contract'); r = al(r + 1, [('isi', 'İşin adı|Project', 'B Blok konut inşaatı / Block B housing', g()), ('yer', 'İşin yeri|Location', 'İzmir / Izmir', g()), ('ida', 'İşveren|Employer', 'Örnek Yapı Yatırım A.Ş. / Example Developments Ltd', g()), ('yuk', 'Yüklenici|Contractor', 'Örnek İnşaat Ltd. Şti. / Example Construction Ltd', g()), ('kon', 'Kontrol|Supervision', 'Örnek Kontrol Müşavirlik / Example Consultants', g()),
        ('sno', 'Sözleşme no|Contract no', 'SZL-2026-014 / CON-2026-014', g()), ('sta', 'Sözleşme tarihi|Contract date', T(2026, 7, 10), g(fmt=TARIH)), ('bed', 'Sözleşme bedeli (KDV hariç, TL)|Contract price (excl. VAT, TL)', f'={bedel}', dict(fmt=PARA, b=True)), ('ava', 'Verilen avans (TL)|Advance paid (TL)', 3000000, g(fmt=PARA)), ('kdv', 'KDV oranı|VAT rate', .20, g(fmt=YUZ, sabit=True))])
    kp.bolum(r, 'Süre|Time'); r = al(r + 1, [('ytt', 'Yer teslim tarihi|Site handover', T(2026, 7, 20), g(fmt=TARIH)), ('sur', 'İşin süresi (gün)|Duration (days)', 300, g(fmt='0')), ('uza', 'Süre uzatımı (gün)|Extension of time (days)', 0, g(fmt='0')), ('son', 'Bitmesi gereken tarih|Due completion', '=0', dict(fmt=TARIH, b=True))])
    s1 = lambda a: a.split('!')[1].replace('$', '')
    kp.ws[s1(A['son'])] = f'=IF(OR({s1(A["ytt"])}="",{s1(A["sur"])}=""),"",{s1(A["ytt"])}+{s1(A["sur"])}+N({s1(A["uza"])})-1)'
    kp.bolum(r, 'Sonuç|Result'); r = al(r + 1, [('e', 'Bu hakedişin tutarı (KDV hariç, TL)|This payment (excl. VAT, TL)', '=0', dict(fmt=PARA)), ('net', 'ÖDENECEK TUTAR (TL)|NET PAYABLE (TL)', '=0', dict(fmt=PARA, b=True, boy=14, renk=CAM))])
    kp.bolum(r, 'Hakediş tarihleri (her yeni hakedişte tarihini ekleyin)|Payment dates (add the date of each new payment)'); TR = {}
    for i in range(N):   # 3 sütun çifti, 8 satır
        x, c = r + 1 + i % 8, 'ACE'[i // 8]; d = L(I(c) + 1); kp.yaz(f'{c}{x}', i + 1, kutu=True, zemin=ACIK, al='center', boy=9); kp.yaz(f'{d}{x}', HTAR[i] if i < len(HTAR) else None, inp=True, fmt=TARIH, al='center', boy=9); TR[i] = kp.ref(f'{d}{x}'); kp.yuk(x, 14.5)
        kp.renk(f'{c}{x}:{d}{x}', f'{s1(A["no"])}={i + 1}', 'CFE5E3')
    r += 9
    IMZA = ('Yüklenici|Contractor', 'Kontrol|Supervision', 'İşveren|Employer')
    kp.imza(r + 1, list(zip((('A', 'B'), ('C', 'D'), ('E', 'F')), IMZA)))
    HNO = A['no']; k.proje = A['isi']; k.bilgi = [('Hakediş no|Payment no', f'={HNO}', '0'), ('Tarih|Date', f'={A["bit"]}', TARIH), ('Sözleşme no|Contract no', f'={A["sno"]}&""', None)]
    kp.liste(s1(HNO), [str(i) for i in range(1, N + 1)])

    # Metraj
    M = mt.tablo(5, [('no', 'Sıra|No', 'n:0', 'c'), ('h', 'Hakediş no|Payment', 'g', 'c'), ('a', 'Ataşman no|Record', 'g', 'c'), ('p', 'Poz no|Item', ('l', '=' + P('poz')), 'c'), ('yer', 'Yer (kat, aks, mahal)|Location', 'g', None), ('ac', 'Açıklama|Description', 'g', None), ('i', '+ / −|+ / −', ('l', ['+', '-']), 'c'),
                     ('ad', 'Adet|No.', 'g', '0.##'), ('boy', 'Boy|Length', 'g', '#,##0.00#'), ('en', 'En|Width', 'g', '#,##0.00#'), ('yk', 'Yükseklik|Height', 'g', '#,##0.00#'),
                     ('m', 'Miktar|Quantity', '=IF(OR([p]="",[h]="",COUNT([boy],[en],[yk])=0),"",ROUND(IF(OR(TRIM([i])="-",TRIM([i])="−",TRIM([i])="–"),-1,1)*IF([ad]="",1,[ad])*IF([boy]="",1,[boy])*IF([en]="",1,[en])*IF([yk]="",1,[yk]),3))', '#,##0.000'),
                     ('uy', 'Kontrol|Check', f'=IF(AND([p]="",[h]="",[boy]=""),"",IF([p]="","Poz yok / No item",IF([h]="","Hakediş no yok / No payment no",IF(COUNTIF({P("poz")},[p])=0,"Poz sözleşmede yok / Not in the contract",IF(IFERROR(INDEX({P("br")},MATCH([p],{P("poz")},0))="%",FALSE),"Pursantaj cetveline yazın / Use the percent sheet","")))))', 'u')], NM, METRAJ, suz=True, sayfa=30)
    k.dondur(mt, 'E6')

    # Pursantaj: her satırda o hakedişe kadarki toplam yüzde; boş hücre bir önceki yüzdeyi korur
    kol = [L(2 + i) for i in range(NU)]; son = kol[-1]; tc = L(2 + NU); mev = [p for p in POZ if p[3] == '%']
    for r, m in ((5, 'Poz no|Item'), (6, 'İş|Work'), (7, 'Bedel (TL)|Lump sum')): pu.yaz(f'A{r}', m, b=True, kutu=True, zemin=ACIK, boy=9)
    for i, c in enumerate(kol):
        pu.yaz(f'{c}5', mev[i][0] if i < len(mev) else None, inp=True, al='center', b=True)
        pu.yaz(f'{c}6', f'=IF({c}5="","",IFERROR(INDEX({P("ad")},MATCH({c}5,{P("poz")},0)),"Poz sözleşmede yok / Not in the contract"))', kutu=True, al='center', sar=True, boy=9)
        pu.yaz(f'{c}7', f'=IF({c}5="","",IFERROR(INDEX({P("tut")},MATCH({c}5,{P("poz")},0)),0))', kutu=True, fmt=TAM, boy=9)
    pu.liste(f'B5:{son}5', '=' + P('poz')); pu.yaz(f'{tc}5:{tc}6', 'Toplam|Total', b=True, kutu=True, zemin=ACIK, al='center'); pu.yaz(f'{tc}7', f'=SUM(B7:{son}7)', b=True, kutu=True, fmt=TAM, zemin=TOPLAM, boy=9)
    pu.yuk(5, 20); pu.yuk(6, 34); pu.yuk(7, 20); pu.sabit_yuk |= {5, 6, 7}
    pu.bolum(8, 'Hakediş tarihine kadar ulaşılan toplam yüzde|Total percentage reached at the payment date')
    pu.baslik(9, ['Hakediş no|Payment'] + ['%'] * NU + ['Toplam tutar (TL)|Total to date (TL)'])
    YZD = [[20, 15, None], [35, 25, None], [50, 40, 10]]
    for n in range(N):
        r = 10 + n; pu.yaz(f'A{r}', n + 1, al='center', kutu=True, zemin=ACIK, boy=9)
        for i, c in enumerate(kol): pu.yaz(f'{c}{r}', YZD[n][i] if n < 3 and i < 3 else None, inp=True, fmt='0.##', al='center', boy=9)
        pu.yaz(f'{tc}{r}', f'=IF(COUNT(B{r}:{son}${9+N})=0,"",' + '+'.join(f'ROUND(MAX({c}$10:{c}{r})*N({c}$7)/100,2)' for c in kol) + ')', fmt=PARA, kutu=True, boy=9)
    pu.uzun.append((10, 9 + N, 3, 2)); PT = pu.ref(f'{tc}10:{tc}{9+N}')
    pu.renk(f'B10:{son}{9+N}', 'AND(B10<>"",OR(B10>100,B10<MAX(B$10:B10)))', KOTU)
    yuzde = lambda n, i: f'IF({n}<1,0,MAX(INDEX({pu.ref(f"B10:{son}{9+N}")},1,{i}):INDEX({pu.ref(f"B10:{son}{9+N}")},MAX(1,{n}),{i})))'
    k.dondur(pu, 'B10')

    # Yeşil defter
    psira = f'MATCH([poz],{pu.ref(f"B5:{son}5")},0)'
    mik = lambda op, n: f'=IF([poz]="","",IF([br]="%",IFERROR({yuzde(n, psira)},0),SUMIFS({M("m")},{M("p")},[poz],{M("h")},"{op}"&{HNO})))'
    al_ = lambda c: f'INDEX({P(c)},ROW()-5)'
    Y = yd.tablo(5, [('poz', 'Poz no|Item', f'=IF({al_("poz")}="","",{al_("poz")})', 'c'), ('ad', 'Yapılan iş|Description', f'=IF([poz]="","",{al_("ad")})', None), ('br', 'Birim|Unit', f'=IF([poz]="","",{al_("br")})', 'c'), ('sm', 'Sözleşme miktarı|Contract qty', f'=IF([poz]="","",{al_("mik")})', MIK), ('bf', 'Birim fiyat (TL)|Rate (TL)', f'=IF([poz]="","",N({al_("bf")}))', PARA),
                     ('mt', 'Miktar: toplam|Qty: total', mik('<=', f'N({HNO})'), MIK), ('mo', 'Miktar: önceki|Qty: previous', mik('<', f'N({HNO})-1'), MIK), ('mb', 'Miktar: bu hakediş|Qty: this payment', '=IF([poz]="","",[mt]-[mo])', MIK),
                     ('tt', 'Tutar: toplam (TL)|Amount: total (TL)', '=IF([poz]="","",ROUND([mt]*[bf],2))', PARA), ('to', 'Tutar: önceki (TL)|Amount: previous (TL)', '=IF([poz]="","",ROUND([mo]*[bf],2))', PARA), ('tb', 'Tutar: bu hakediş (TL)|Amount: this payment (TL)', '=IF([poz]="","",[tt]-[to])', PARA),
                     ('yz', 'Yapılan|Done', '=IF(OR([poz]="",N([sm])=0),"",[mt]/[sm])', YUZ)], NP, toplam=('tt', 'to', 'tb'), gor=GP)
    yd.renk(f'L{Y.r1}:L{Y.r2}', f'N(L{Y.r1})>1.00001', KOTU)
    yd.imza(Y.r2 + 3, list(zip((('A', 'C'), ('D', 'H'), ('I', 'L')), IMZA))); k.dondur(yd, 'C6')
    YT = {c: yd.ref(f'{Y.h(c)}{Y.r2+1}') for c in ('tt', 'to')}

    # Sırayla yazılan kesinti ve ödenek listeleri
    top = lambda t, op='<=', n=HNO: f'SUMIFS({t("t")},{t("h")},"{op}"&{n})'
    k1 = 15; KL = ks.tablo(k1, [('no', 'Sıra|No', 'n:0', 'c'), ('h', 'Hakediş no|Payment', 'g', 'c'), ('ad', 'Kesinti|Deduction', 'g', None), ('b1', '', 'ara', None), ('b2', '', 'ara', None), ('b3', '', 'ara', None), ('b4', '', 'ara', None), ('t', 'Tutar (TL)|Amount (TL)', 'g', PARA)], NL, [(h, a, t) for h, a, _, t in KESINTI], gor=16)
    ks.ws.merge_cells(f'D{k1}:G{k1}'); ks.baslik(k1, ['Açıklama|Note'], 4)
    for i in range(NL):
        r = KL.r1 + i; ks.yaz(f'D{r}:G{r}', KESINTI[i][2] if i < len(KESINTI) else None, inp=True, boy=9, al='left')
    OL = od.tablo(12, [('no', 'Sıra|No', 'n:0', 'c'), ('h', 'Hakediş no|Payment', 'g', 'c'), ('ad', 'Ödenek|Addition', ('l', ['Fiyat farkı / Price adjustment', 'İhzarat / Materials on site', 'Diğer / Other']), None), ('ac', 'Açıklama|Note', 'g', None), ('b1', '', 'ara', None), ('b2', '', 'ara', None), ('t', 'Tutar (TL)|Amount (TL)', 'g', PARA)], NL, ODENEK, gor=22)
    for i in range(NL + 1):
        r = 12 + i; od.ws.merge_cells(f'D{r}:F{r}')
        if i:
            for c in 'EF': od.ws[f'{c}{r}'].fill = dolgu(GIRDI); od.ws[f'{c}{r}'].border = KUTU
    od.baslik(12, ['Açıklama|Note'], 4)

    # Ödenekler
    od.bolum(5, 'Birikimli tutarlar (TL)|Amounts to date (TL)')
    UC = ['Toplam|Total to date', 'Önceki|Previous', 'Bu hakediş|This payment']
    od.baslik(6, ['', '', '', 'Ödenek|Addition'] + UC); od.ws.merge_cells('A6:D6'); od.ws['A6'].value = iki('Ödenek|Addition'); od.ws['A6'].font = Font(name=F, size=10.5, bold=True, color='FFFFFF')
    for i, m in enumerate(('Fiyat farkı / Price adjustment', 'İhzarat / Materials on site', 'Diğer / Other')):
        r = 7 + i; od.yaz(f'A{r}:D{r}', m, kutu=True, zemin='FFFFFF')
        for c, op in (('E', '<='), ('F', '<')): od.yaz(f'{c}{r}', f'=SUMIFS({OL("t",0)},{OL("h",0)},"{op}"&{HNO},{OL("ad",0)},"{iki(m)}")', fmt=PARA, kutu=True, boy=9)
        od.yaz(f'G{r}', f'=E{r}-F{r}', fmt=PARA, kutu=True, boy=9)
    od.yaz('A10:D10', 'ÖDENEKLER TOPLAMI|TOTAL ADDITIONS', b=True, al='right', kutu=True, zemin=TOPLAM)
    for c in 'EFG': od.yaz(f'{c}10', f'=SUM({c}7:{c}9)', b=True, fmt=PARA, kutu=True, zemin=TOPLAM, boy=9)
    od.bolum(11, 'Kayıtlar (düşülecek ihzaratı eksi yazın)|Entries (enter recovered materials as minus)')

    # Arka kapak
    rp.bolum(5, 'Tutarlar (TL)|Amounts (TL)'); rp.baslik(6, ['', 'Açıklama|Description'] + UC); r = 6
    KT = {c: ks.ref(f'{c}13') for c in 'FG'}
    SAT = {}
    def st(h, m, t, o, kalin=False, z=None):
        nonlocal r; r += 1; SAT[h] = r
        rp.yaz(f'A{r}', h, b=True, al='center', kutu=True, zemin=z or ACIK); rp.yaz(f'B{r}', m, b=kalin, kutu=True, zemin=z, sar=True)
        for c, f in (('C', t), ('D', o), ('E', f'=C{r}-D{r}')): rp.yaz(f'{c}{r}', f, b=kalin or c == 'E', fmt=PARA, kutu=True, zemin=z, boy=10.5 if kalin else 10)
        rp.yuk(r, 32 if kalin else 28)
    st('A', 'Yapılan işler|Work done', f'={YT["tt"]}', f'={YT["to"]}'); st('B', 'Ödenekler|Additions', f'={od.ref("E10")}', f'={od.ref("F10")}')
    st('C', 'Toplam (A + B)|Total (A + B)', '=C7+C8', '=D7+D8', True, TOPLAM); st('D', 'KDV|VAT', f'=ROUND(C9*N({A["kdv"]}),2)', f'=ROUND(D9*N({A["kdv"]}),2)')
    st('E', 'KDV’li toplam (C + D)|Total with VAT (C + D)', '=C9+C10', '=D9+D10', True); st('F', 'Kesintiler toplamı|Total deductions', f'={KT["F"]}', f'={KT["G"]}'); st('G', 'ÖDENECEK TUTAR (E − F)|NET PAYABLE (E − F)', '=C11-C12', '=D11-D12', True, 'CFE5E3')
    for c in 'CDE': rp.ws[f'{c}13'].font = Font(name=F, size=13 if c == 'E' else 11, bold=True, color=CAM)
    rp.yuk(13, 38)
    rp.bolum(15, 'İşin durumu|Position of the works')
    for i, (m, f, fm) in enumerate((('Sözleşme bedeli (TL)|Contract price (TL)', f'={bedel}', PARA), ('Bugüne kadar yapılan iş (TL)|Work done to date (TL)', '=C7', PARA), ('Kalan iş (TL)|Work remaining (TL)', '=E16-E17', PARA), ('Yapılan işin oranı|Share of work done', '=IF(E16=0,"",E17/E16)', YUZ), ('Kalan avans borcu (TL)|Advance still to recover (TL)', f'=N({A["ava"]})-{ks.ref("F11")}', PARA))):
        rp.yaz(f'A{16+i}:D{16+i}', m, kutu=True, zemin='FFFFFF'); rp.yaz(f'E{16+i}', f, fmt=fm, kutu=True, b=True); rp.yuk(16 + i, 24)
    rp.imza(22, list(zip((('A', 'B'), ('C', 'D'), ('E', 'E')), IMZA)))
    kp.ws[s1(A['e'])] = f'=IF(N({HNO})=0,"",{rp.ref("E9")})'; kp.ws[s1(A['net'])] = f'=IF(N({HNO})=0,"",{rp.ref("E13")})'

    # Kesintiler: oranlı olanlar birikimli tutardan, öbürleri aşağıdaki listeden
    ks.bolum(5, 'Birikimli tutarlar (TL)|Amounts to date (TL)'); ks.baslik(6, ['Sıra|No', '', '', 'Oran|Rate', 'Hesaplandığı toplam|Calculated on'] + UC); ks.ws.merge_cells('B6:C6'); ks.ws['B6'].value = iki('Kesinti|Deduction')
    ORAN = [('Gelir/kurumlar vergisi stopajı|Income tax withheld', .05, 'C9', 'D9'), ('Damga vergisi|Stamp duty', .00948, 'C9', 'D9'), ('KDV tevkifatı|VAT withheld', .40, 'C10', 'D10'), ('Teminat kesintisi|Retention', .05, 'C9', 'D9'), ('Avans mahsubu|Advance recovery', .15, 'C7', 'D7')]
    for i, (m, o, t, n) in enumerate(ORAN):
        r = 7 + i; av = i == 4; f = lambda b: f'=MIN(N({A["ava"]}),ROUND({b}*N(D{r}),2))' if av else f'=ROUND({b}*N(D{r}),2)'
        ks.yaz(f'A{r}', i + 1, al='center', kutu=True, zemin=ACIK); ks.yaz(f'B{r}:C{r}', m, kutu=True, zemin='FFFFFF'); ks.yaz(f'D{r}', o, inp=True, sabit=True, al='center', fmt='0.000%' if i == 1 else YUZ, boy=9)
        ks.yaz(f'E{r}', f'={rp.ref(t)}', fmt=PARA, kutu=True, boy=9); ks.yaz(f'F{r}', f(f'E{r}'), fmt=PARA, kutu=True, boy=9); ks.yaz(f'G{r}', f(rp.ref(n)), fmt=PARA, kutu=True, boy=9); ks.yaz(f'H{r}', f'=F{r}-G{r}', fmt=PARA, kutu=True, boy=9)
    ks.yaz('A12', 6, al='center', kutu=True, zemin=ACIK); ks.yaz('B12:E12', 'Aşağıda yazılan kesintiler|Deductions listed below', kutu=True, zemin='FFFFFF')
    ks.yaz('F12', f'={top(KL)}', fmt=PARA, kutu=True, boy=9); ks.yaz('G12', f'={top(KL, "<")}', fmt=PARA, kutu=True, boy=9); ks.yaz('H12', '=F12-G12', fmt=PARA, kutu=True, boy=9)
    ks.yaz('A13:E13', 'KESİNTİLER TOPLAMI|TOTAL DEDUCTIONS', b=True, al='right', kutu=True, zemin=TOPLAM)
    for c in 'FGH': ks.yaz(f'{c}13', f'=SUM({c}7:{c}12)', b=True, fmt=PARA, kutu=True, zemin=TOPLAM, boy=9)
    ks.bolum(14, 'Öbür kesintiler, sırayla|Other deductions, in order')

    # İcmal
    sg = lambda c: f'INDEX({G(c)},ROW()-6)'; yt = lambda c: f'SUMIFS({Y(c)},{P("grup")},[kod])'
    ic.bolum(5, 'İş gruplarına göre (TL)|By work group (TL)')
    C = ic.tablo(6, [('kod', 'Grup|Group', f'=IF({sg("A")}="","",{sg("A")})', 'c'), ('ad', 'İş grubu|Work group', f'=IF([kod]="","",{sg("B")})', None), ('st', 'Sözleşme tutarı|Contract amount', f'=IF([kod]="","",SUMIFS({P("tut")},{P("grup")},[kod]))', PARA)] +
                 [(a, m, f'=IF([kod]="","",{yt(z)})', PARA) for a, m, z in (('t', UC[0], 'tt'), ('o', UC[1], 'to'), ('b', UC[2], 'tb'))] + [('kal', 'Kalan iş|Remaining', '=IF([kod]="","",[st]-[t])', PARA), ('pay', 'Sözleşme payı|Share of contract', f'=IF(OR([kod]="",{bedel}=0),"",[st]/{bedel})', YUZ), ('yz', 'Yapılan|Done', '=IF(N([st])=0,"",[t]/[st])', YUZ)], NG, toplam=('st', 't', 'o', 'b', 'kal'))
    ic.yaz(f'H{C.r2+1}', f'=IF(C{C.r2+1}=0,"",SUM(H{C.r1}:H{C.r2}))', fmt=YUZ, b=True, zemin=TOPLAM, kutu=True, boy=9); ic.yaz(f'I{C.r2+1}', f'=IF(C{C.r2+1}=0,"",D{C.r2+1}/C{C.r2+1})', fmt=YUZ, b=True, zemin=TOPLAM, kutu=True, boy=9)
    ic.uzun.clear(); ic.cubuk(f'I{C.r1}:I{C.r2}')
    r = C.r2 + 2; ic.bolum(r, 'Hakedişlere göre (TL)|By payment (TL)')
    H_ = r + 2; od_ = lambda op: f'SUMIFS({OL("t")},{OL("h")},"{op}"&[no])'; o = lambda i: ks.ref(f'D{7+i}'); c9 = lambda t, op: f'({t}+{od_(op)})'; kv = f'N({A["kdv"]})'
    kes = lambda t, op: f'ROUND({c9(t, op)}*{o(0)},2)+ROUND({c9(t, op)}*{o(1)},2)+ROUND(ROUND({c9(t, op)}*{kv},2)*{o(2)},2)+ROUND({c9(t, op)}*{o(3)},2)+MIN(N({A["ava"]}),ROUND({t}*{o(4)},2))+SUMIFS({KL("t")},{KL("h")},"{op}"&[no])'
    var = lambda f: f'=IF([tar]="","",{f})'
    R = ic.tablo(r + 1, [('no', 'Hakediş|Payment', 'n:0', 'c'), ('tar', 'Hakediş tarihi|Payment date', '=@TAR', TARIH), ('t', 'Yapılan iş: toplam|Work: total', var(f'SUMPRODUCT(ROUND(SUMIFS({M("m")},{M("p")},{P("poz")},{M("h")},"<="&[no])*{P("bf")},2))+IFERROR(LOOKUP(9E+307,INDEX({PT},1):INDEX({PT},[no])),0)'), PARA), ('o', 'Yapılan iş: önceki|Work: previous', var('N(@T)'), PARA), ('b', 'Yapılan iş: bu hakediş|Work: this payment', var('[t]-[o]'), PARA),
                         ('od', 'Ödenekler|Additions', var(f'SUMIFS({OL("t")},{OL("h")},[no])'), PARA), ('kdv', 'KDV|VAT', var(f'ROUND({c9("[t]", "<=")}*{kv},2)-ROUND({c9("[o]", "<")}*{kv},2)'), PARA), ('kes', 'Kesintiler|Deductions', var(f'({kes("[t]", "<=")})-({kes("[o]", "<")})'), PARA), ('net', 'Ödenecek|Net payable', var('[b]+[od]+[kdv]-[kes]'), PARA)], N, toplam=('b', 'od', 'kdv', 'kes', 'net'), gor=8)
    for i in range(N): x = ic.ws[f'D{R.r1+i}']; x.value = x.value.replace('@T', f'C{R.r1+i-1}') if i else '=IF(B%d="","",0)' % R.r1
    for i in range(N): ic.ws[f'B{R.r1+i}'].value = f'=IF({TR[i]}="","",{TR[i]})'
    ic.renk(f'A{R.r1}:I{R.r2}', f'$A{R.r1}={HNO}', 'CFE5E3')
    ta = lambda n: f'INDEX({R("tar")},{n})'
    kp.ws[s1(A['bit'])] = f'=IF(N({HNO})=0,"",IF({ta(HNO)}="","",{ta(HNO)}))'
    kp.ws[s1(A['bas'])] = f'=IF(N({HNO})<=1,IF({s1(A["ytt"])}="","",{s1(A["ytt"])}),IF({ta(HNO+"-1")}="","",{ta(HNO+"-1")}+1))'

    k.uyari('Metraj satırlarındaki uyarılar|Warnings on take-off rows', f'=SUMPRODUCT(--(LEN({M("uy")})>0))'); k.uyari('Sözleşme miktarını aşan pozlar|Items over the contract quantity', f'=COUNTIF({Y("yz")},">1.00001")')
    k.uyari('Pursantaj cetvelinde olmayan % birimli pozlar|% items missing from the percent sheet', f'=SUMPRODUCT(({P("br")}="%")*(COUNTIF({pu.ref(f"B5:{son}5")},{P("poz")})=0))')
    k.uyari('Tarihi girilmemiş hakediş|Payment without a date', f'=IF(AND({HNO}>1,{A["bit"]}=""),1,0)')
    k.uyari('Arka kapak ile icmal farkı (TL)|Certificate against summary (TL)', f'=IF({A["bit"]}="",0,ROUND(ABS({rp.ref("E13")}-N(INDEX({R("net")},N({HNO})))),2))')
    k.adim = ['“Sözleşme” sayfasına iş gruplarını, pozları, miktar ve birim fiyatları 1 kez girin; ön kapaktaki bilgileri yazın.|Enter the groups, items, quantities and rates once on the Contract sheet and fill in the cover.',
              '“Kesintiler” sayfasındaki oranları sözleşmenize göre düzeltin; uygulanmayanı 0 yapın.|Set the rates on the Deductions sheet to your contract; enter 0 for any that do not apply.',
              'Her hakedişte yalnız ön kapakta hakediş numarasını seçin ve tarihini ekleyin; bütün sayfaların başlığı oradan dolar.|For each payment choose the number and add its date on the cover only; the headers of all sheets fill from there.',
              'Birim fiyatlı işin yeni ölçülerini “Metraj” sayfasında eski satırların altına ekleyin; eski satırları silmeyin.|Add the new dimensions of measured work below the earlier rows of the Take-off sheet; do not delete old rows.',
              'Yüzdeyle ödenen işte “Pursantaj” sayfasına o güne kadar ulaşılan toplam yüzdeyi yazın.|For lump-sum items enter the total percentage reached to date on the Percent complete sheet.',
              'Oranlı olmayan kesintileri ve ödenekleri kendi sayfasına, hakediş numarasıyla sırayla yazın.|List other deductions and additions in order on their own sheets with the payment number.',
              'Bu hakediş her sayfada aynı yolla bulunur: bugüne kadarki toplamdan bir önceki hakedişin toplamı çıkarılır.|This payment is found the same way on every sheet: total to date less the total of the previous payment.']
    return k
