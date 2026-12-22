"""Hakediş dosyası: kapak, dizi pusulası, özet, rapor, icmal, yapılan işler, yeşil defter, metraj, ataşman, fiyat farkı, ihzarat, kesintiler."""
from datetime import date as T
from .ortak import *

GRUP = [('01', 'Kaba yapı / Structure'), ('02', 'Duvar ve sıva / Walls and plaster'), ('03', 'Kaplama ve boya / Finishes'), ('04', 'Cephe ve doğrama / Façade and windows')]
POZ = [('01.01', '01', 'C30/37 hazır beton, pompayla / Ready-mix concrete, pumped', 'm³', 620, 4150), ('01.02', '01', 'Plywood kalıp / Plywood formwork', 'm²', 4100, 1150),
       ('01.03', '01', 'Nervürlü çelik Ø8–Ø12 / Rebar Ø8–Ø12', 't', 28, 52000), ('01.04', '01', 'Nervürlü çelik Ø14–Ø28 / Rebar Ø14–Ø28', 't', 44, 50000),
       ('02.01', '02', 'Gazbeton duvar 20 cm / AAC block wall 20 cm', 'm²', 2600, 980), ('02.02', '02', 'İç sıva / Internal plaster', 'm²', 6800, 740), ('02.03', '02', 'Tavana alçı sıva / Gypsum plaster to ceilings', 'm²', 2100, 520),
       ('03.01', '03', 'Seramik zemin / Floor tiling', 'm²', 900, 1350), ('03.02', '03', 'Seramik duvar / Wall tiling', 'm²', 1250, 1420), ('03.03', '03', 'İç cephe boyası / Internal paint', 'm²', 7800, 210),
       ('04.01', '04', 'Alüminyum doğrama / Aluminium windows', 'm²', 540, 9800), ('04.02', '04', 'Dış cephe ısı yalıtımı / External insulation', 'm²', 1900, 1650)]
D, K = '24,00 × 15,00 m döşeme / slab', 'Kolon 40/60 / Columns 40/60'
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
    (3, 'AT-008', '02.02', 'Zemin–2. kat / GF–L2', 'Duvar yüzü, iki yüz / Both wall faces', '+', 3, 284, None, 2.7), (3, 'AT-008', '02.02', 'Zemin–2. kat / GF–L2', 'Kapı ve pencere, iki yüz / Openings, both faces', '-', 3, 165.96, None, None), (3, 'AT-008', '02.03', 'Zemin–2. kat / GF–L2', 'Tavan / Ceilings', '+', 3, 318, None, None),
    (3, 'AT-009', '04.01', 'Zemin–2. kat / GF–L2', 'Pencere 1,80 × 1,50 / Windows', '+', 36, 1.8, None, 1.5), (3, 'AT-010', '01.01', 'Çatı katı / Roof level', 'Asansör kulesi döşemesi / Lift tower slab', '+', 1, 6.4, 3.2, .2),
]

# TÜİK endeksleri: TÜFE, 23, 24, motorin, 19, 16, Yİ-ÜFE genel, 28 (2003=100)
ENDEKS = {'2026-07': (4211.77, 6227.36, 7700.25, None, 12912.92, 4431.02, 5637.14, 3948.51), '2026-09': (4368.19, 6414.65, 8039.84, None, 17024.32, 4523.21, 5901.26, 4089.47), '2026-10': (4480.89, 6521.63, 8188.96, None, 17497.11, 4536.87, 5998.51, 4128.04), '2026-11': (4530.63, 6608.79, 8348.02, None, 16254.87, 4547.34, 6076.82, 4167.76)}

def kur(ornek):
    endeks = ENDEKS
    k = Kitap('hakedis-icmal-sablonu', 'C-301', 'Hakediş dosyası', 'Interim payment file', 'Metrajdan ödenecek tutara tek dosya: hakediş numarasını değiştirince bütün sayfalar o döneme göre yeniden hesaplanır. / One file from measurement to net payable: change the payment number and every sheet recalculates for that period.', ornek)
    N, NP, NG, NM = 24, 40, 10, 300
    kp = k.sayfa('Kapak', 'YAPIM İŞLERİ HAKEDİŞ RAPORU|INTERIM PAYMENT REPORT', 'Sözleşme bilgileri ve hakediş numarası. Bütün dosyayı bu numara yönetir.|Contract details and the payment number that drives the whole file.', [13, 15, 15, 17, 17, 17], 'P')
    dz = k.sayfa('Dizi pusulası', 'Dizi pusulası|Index of documents', 'Dosyaya giren belgelerin sırası ve sayfa sayısı.|Order and page count of the documents in the file.', [11, 50, 12, 12, 16, 34], 'P', 'C')
    oz = k.sayfa('Özet', 'Hakediş özeti|Payment summary', 'İlerleme, kalan iş, kesilen ve ödenen tutarlar tek sayfada.|Progress, work remaining, deductions and payments on one page.', [15, 15, 15, 15, 15, 15, 15, 15], 'L', 'C')
    rp = k.sayfa('Hakediş raporu', 'Hakediş raporu (arka kapak)|Payment certificate', 'A’dan I’ya resmî sıra: yapılan iş, fiyat farkı, önceki hakediş, KDV, kesintiler ve ödenecek tutar.|The official order A to I: work done, price adjustment, previous payments, VAT, deductions and net payable.', [11, 14, 34, 14, 14, 22], 'P', 'C')
    ic = k.sayfa('İcmal', 'Hakediş icmali|Summary by work group', 'İş grubu bazında sözleşme, toplam, önceki ve bu hakediş tutarı.|Contract, cumulative, previous and current amounts by work group.', [11, 38, 18, 12, 18, 18, 18, 13], 'L', 'C')
    yp = k.sayfa('Yapılan işler', 'Yapılan işler listesi|Priced list of work done', 'Yeşil defterdeki miktarı sözleşme fiyatıyla çarpar; miktar aşımını işaretler.|Multiplies the measured quantity by the contract rate and flags overruns.', [11, 38, 8, 13, 13, 16, 13, 13, 13, 17, 17, 17, 11, 34], 'L', 'C')
    yd = k.sayfa('Yeşil defter', 'Yeşil defter (metraj icmali)|Cumulative quantity ledger', 'Her pozun toplam, önceki ve bu hakediş miktarı; dayandığı ataşman yanında.|Cumulative, previous and current quantity of every item with its supporting record.', [11, 11, 40, 9, 15, 15, 15, 15, 13, 13, 16], 'L', 'H')
    mt = k.sayfa('Metraj', 'Metraj cetveli|Measurement sheet', 'Ölçüler buraya girilir. Eski satırlar silinmez, yeni hakedişin satırları altına eklenir.|Enter dimensions here. Keep earlier rows and add the new payment’s rows below them.', [11, 10, 11, 10, 22, 40, 7, 9, 10, 10, 11, 14, 17, 32, 13])
    at = k.sayfa('Ataşman', 'Ataşman kayıt listesi|Register of measurement records', 'Kapanacak imalatların yerinde ölçülen kayıtları; imzasız ataşmana dayanan metraj uyarı verir.|Site records of work that will be covered; measurement based on an unsigned record is flagged.', [12, 13, 11, 40, 26, 14, 14, 13, 38])
    af = k.sayfa('Ataşman formu', 'Ataşman|Measurement record', 'Numarasını seçtiğiniz ataşmanı krokisi ve ölçüleriyle yazdırılacak forma döker.|Prints the selected record with its sketch area and dimensions.', [11, 11, 24, 36, 7, 9, 10, 10, 10, 14], 'P', 'C')
    ff = k.sayfa('Fiyat farkı', 'Fiyat farkı hesap tablosu|Price adjustment', 'F = An × B × (Pn − 1). Katsayılar ve temel endeksler üstte, her hakedişin endeksleri kendi satırında.|F = An × B × (Pn − 1). Weightings and base indices on top, each payment’s indices on its own row.', [22, 12, 12, 12, 12, 12, 12, 12, 12, 11, 17, 17, 17, 30])
    ih = k.sayfa('İhzarat', 'İhzarat|Materials on site', 'Sahaya gelmiş, henüz imalata girmemiş malzeme. Her hakedişte o günkü stok yazılır.|Material delivered but not yet built in. Enter the stock on the day of each payment.', [11, 11, 40, 9, 14, 15, 13, 18, 36])
    ks = k.sayfa('Kesintiler', 'Kesinti ve mahsuplar|Deductions and recoveries', 'Her kesintinin matrahı, oranı, bu hakediş, önceki ve toplam tutarı; avans ve teminat bakiyesi.|Base, rate, current, previous and cumulative amount of every deduction, with advance and retention balances.', [11, 46, 18, 12, 18, 18, 18, 42], 'L', 'C')
    tk = k.sayfa('Hakediş takip', 'Hakediş takip cetveli|Payment ledger', 'Bütün hakedişler tek tabloda. Dönem, ceza ve ödeme bilgileri burada girilir; vergiler ve mahsuplar hesaplanır.|All payments in one table. Enter periods, penalties and receipts here; taxes and recoveries are calculated.',
                 [11, 12, 12, 12, 16, 15, 16, 15, 16, 15, 17, 14, 14, 15, 14, 15, 15, 14, 14, 14, 14, 14, 16, 17, 12, 12, 16, 16, 34])
    sz = k.sayfa('Sözleşme', 'Sözleşme pozları ve oranlar|Contract items and rates', 'İş grupları, pozlar, miktar ve birim fiyatlar ile kesinti oranları. İşin başında bir kez girilir.|Work groups, items, quantities, rates and deduction percentages. Entered once at the start.', [11, 11, 46, 9, 15, 15, 19, 12, 4, 44, 14, 46])

    # Sözleşme
    sz.bolum(5, 'Pozlar|Items', 'A', 'H'); sz.bolum(5, 'Oranlar ve kabuller|Rates and settings', 'J', 'L')
    P = sz.tablo(6, [('poz', 'Poz no|Item', 'g', 'c'), ('grup', 'İş grubu|Group', 'g', 'c'), ('ad', 'Tanım|Description', 'g', None), ('br', 'Birim|Unit', 'g', 'c'), ('mik', 'Sözleşme miktarı|Contract qty', 'g', MIK), ('bf', 'Birim fiyat (TL)|Unit rate', 'g', PARA),
                     ('tut', 'Tutar (TL)|Amount', '=IF([poz]="","",ROUND(N([mik])*N([bf]),2))', PARA), ('pay', 'Pursantaj|Share', '=IF(OR([poz]="",SUM([tut:])=0),"",[tut]/SUM([tut:]))', YUZ2)], NP, POZ, toplam=('tut',))
    bedel = sz.ref(f"{P.h('tut')}{P.r2+1}")
    sz.baslik(6, ['Ad|Name', 'Değer|Value', 'Matrah ve dayanak|Base and source'], 10)
    O = {}
    for i, (ad, m, v, f, a) in enumerate([
        ('kdv', 'KDV oranı|VAT rate', .20, YUZ, 'Bu hakedişin tutarı (E)|This payment (E)'), ('tev', 'KDV tevkifatı (KDV’nin payı)|VAT withheld (share of VAT)', .40, YUZ, 'Yapım işlerinde 4/10; alıcı belirlenmiş alıcı değilse 0 yazın|4/10 for works; enter 0 if it does not apply'),
        ('dam', 'Damga vergisi|Stamp duty', .00948, '0.000%', 'KDV hariç tutar; binde 9,48|Amount excl. VAT'), ('sto', 'Gelir/kurumlar vergisi stopajı|Income tax withheld', .05, YUZ, 'Yalnız yıllara sari işte %5; aynı yıl bitiyorsa 0 yazın|5% only for work spanning calendar years; otherwise 0'),
        ('kab', 'Kesin hesap / geçici kabul kesintisi|Retention', .03, YUZ, 'İş tutarı + fiyat farkı; oranı sözleşmeden alın|Work plus adjustment; take the rate from the contract'), ('fft', 'Fiyat farkı ek kesin teminatı|Security on price adjustment', .06, YUZ, 'Bu hakedişin fiyat farkı; mektup verildiyse 0 yazın|Adjustment in this payment; 0 if covered by a bond'),
        ('ava', 'Verilen avans (TL)|Advance paid', 3000000, PARA, 'Avans yoksa boş bırakın|Leave blank if none'), ('avm', 'Avans mahsup oranı|Advance recovery rate', .15, YUZ, 'İş tutarı üzerinden; kamu işlerinde avans oranı × 1,5|On work done; advance rate × 1.5 in public works'),
        ('b', 'Fiyat farkı sabit katsayısı B|Coefficient B', .90, '0.00', 'Fiyat farkı esasları, md. 5|Price adjustment rules, art. 5'), ('ffv', 'Fiyat farkı var mı?|Price adjustment?', 'Evet / Yes', None, 'İhale dokümanı|Tender documents'),
        ('asm', 'Miktar artışı uyarı sınırı|Quantity overrun limit', .20, YUZ, 'Poz bazında; %20 artışta revize birim fiyat sorgulanır|Per item; above 20% the rate may need revision')]):
        r = 7 + i; sz.yaz(f'J{r}', m, kutu=True, boy=9, sar=True); sz.yaz(f'K{r}', v, inp=True, fmt=f, al='center', sabit=ad not in ('ava',), boy=9); sz.yaz(f'L{r}', a, kutu=True, boy=8.5, renk=GRI, sar=True); sz.yuk(r, 27); O[ad] = sz.ref(f'K{r}')
    sz.liste('K16', EH)
    sz.bolum(19, 'İş grupları|Work groups', 'J', 'L'); sz.baslik(20, ['Grup adı|Group name', 'Kod|Code', 'Tutar (TL)|Amount'], 10)
    for i in range(NG):
        g = GRUP[i] if i < len(GRUP) else (None, None); r = 21 + i
        sz.yaz(f'J{r}', g[1], inp=True, boy=9); sz.yaz(f'K{r}', g[0], inp=True, al='center', boy=9); sz.yaz(f'L{r}', f'=IF(K{r}="","",SUMIFS({P("tut",0)},{P("grup",0)},K{r}))', fmt=PARA, kutu=True, boy=9)
    G = lambda c: sz.ref(f'{c}21:{c}{20+NG}')
    k.dondur(sz, 'A7', 6)

    # Kapak
    A = {}
    def al(r, liste):
        for ad, m, v, o in liste:
            kp.alanlar(r, [(m, v, o)]); A[ad] = kp.ref(f'D{r}'); r += 1
        return r
    g = lambda **o: dict(inp=True, **o)
    r = 5; kp.bolum(r, 'Hakediş|Payment')
    r = al(6, [('no', 'HAKEDİŞ NO|PAYMENT NO', 3 if ornek else 1, g(sabit=True, b=True, boy=14, fmt='0', al='center')), ('bas', 'Dönem başlangıcı|Period from', '=0', dict(fmt=TARIH)), ('bit', 'Dönem bitişi|Period to', '=0', dict(fmt=TARIH)), ('duz', 'Düzenleme tarihi|Date of issue', '=0', dict(fmt=TARIH))])
    kp.bolum(r, 'Sözleşme|Contract'); r = al(r + 1, [('ida', 'İdare / işveren|Employer', 'Örnek Yapı Yatırım A.Ş.', g()), ('yuk', 'Yüklenici|Contractor', 'Örnek İnşaat Ltd. Şti.', g()), ('kon', 'Yapı denetim / kontrol|Supervision', 'Örnek Kontrol Müşavirlik', g()),
        ('isi', 'İşin adı|Project', 'B Blok konut inşaatı / Block B housing', g()), ('yer', 'İşin yeri|Location', 'İzmir', g()), ('sno', 'Sözleşme / ihale kayıt no|Contract no', 'ÖRN-2026-014', g()), ('stu', 'Sözleşme türü|Type of contract', 'Birim fiyat / Unit price', g()), ('sta', 'Sözleşme tarihi|Contract date', T(2026, 7, 10), g(fmt=TARIH)),
        ('bed', 'Sözleşme bedeli (KDV hariç, TL)|Contract price (excl. VAT)', f'={bedel}', dict(fmt=PARA, b=True))])
    kp.liste(A['stu'].split('!')[1], ['Birim fiyat / Unit price', 'Götürü bedel / Lump sum', 'Karma / Mixed'])
    kp.bolum(r, 'Süre|Time'); r = al(r + 1, [('ytt', 'Yer teslim tarihi|Site handover', T(2026, 7, 20), g(fmt=TARIH)), ('sur', 'İşin süresi (gün)|Duration (days)', 300, g(fmt='0')), ('uza', 'Verilen süre uzatımı (gün)|Extension granted (days)', 0, g(fmt='0')), ('son', 'Bitmesi gereken tarih|Due completion', '=0', dict(fmt=TARIH, b=True)), ('gec', 'Geçen süre oranı|Time elapsed', '=0', dict(fmt=YUZ))])
    s1 = lambda a: a.split('!')[1].replace('$', '')
    kp.ws[s1(A['son'])] = f'=IF(OR({s1(A["ytt"])}="",{s1(A["sur"])}=""),"",{s1(A["ytt"])}+{s1(A["sur"])}+N({s1(A["uza"])})-1)'
    kp.ws[s1(A['gec'])] = f'=IF(OR({s1(A["son"])}="",N({s1(A["bit"])})=0),"",MIN(1,({s1(A["bit"])}-{s1(A["ytt"])}+1)/({s1(A["son"])}-{s1(A["ytt"])}+1)))'
    kp.bolum(r, 'Sonuç|Result'); r = al(r + 1, [('e', 'Bu hakedişin tutarı (KDV hariç, TL)|This payment (excl. VAT)', '=0', dict(fmt=PARA)), ('net', 'YÜKLENİCİYE ÖDENECEK TUTAR (TL)|NET PAYABLE', '=0', dict(fmt=PARA, b=True, boy=13, renk=CAM)), ('yaz', 'Yazıyla|In words', None, g())])
    kp.imza(r + 1, [(('A', 'B'), 'Yüklenici|Contractor'), (('C', 'D'), 'Yapı denetim / kontrol|Supervision'), (('E', 'F'), 'Onaylayan|Approved by')])
    HNO = A['no']; kp.liste(s1(HNO), [str(i) for i in range(1, N + 1)])

    # Ataşman
    TA = at.tablo(5, [('no', 'Ataşman no|Record no', 'n:AT-000', 'c'), ('tar', 'Ölçüm tarihi|Measured on', 'g', TARIH), ('hno', 'Hakediş no|Payment no', '=IF([sat]=0,"",IFERROR(INDEX(@H,MATCH([no],@A,0)),""))', 'c'), ('konu', 'Konu ve yer|Subject and location', 'g', None), ('paf', 'Pafta / kroki no|Drawing or sketch', 'g', None),
                      ('yi', 'Yüklenici imzası|Contractor signed', ('l', EH), 'c'), ('ki', 'Kontrol imzası|Supervisor signed', ('l', EH), 'c'), ('sat', 'Metraj satırı|Rows using it', '=COUNTIF(@A,[no])', SAY), ('uy', 'Kontrol|Check', '=IF([sat]=0,"",IF(OR(LEFT([yi],1)<>"E",LEFT([ki],1)<>"E"),"İmza eksik / Signature missing",IF([tar]="","Ölçüm tarihi yok / No date","")))', 'u')], 60,
                 [(T(2026, 9, 8), 'Zemin kat döşeme ve kolon betonu, kalıbı / GF slab and columns', 'BET-101 / B', *EH[:1] * 2), (T(2026, 9, 7), 'Zemin kat donatısı / GF reinforcement', 'BET-111 / B', *EH[:1] * 2), (T(2026, 9, 28), '1.–2. kat betonarme / L1–L2 structure', 'BET-102 / A', *EH[:1] * 2),
                  (T(2026, 10, 27), '3.–5. kat betonarme / L3–L5 structure', 'BET-103 / A', *EH[:1] * 2), (T(2026, 10, 26), '1.–5. kat donatısı / L1–L5 reinforcement', 'BET-112 / A', *EH[:1] * 2), (T(2026, 10, 29), 'Zemin–1. kat duvarları / GF–L1 walls', 'MIM-201 / C', *EH[:1] * 2),
                  (T(2026, 11, 18), '2.–4. kat duvarları / L2–L4 walls', 'MIM-202 / C', *EH[:1] * 2), (T(2026, 11, 26), 'Zemin–2. kat sıvaları / GF–L2 plaster', 'MIM-201 / C', *EH[:1] * 2), (T(2026, 11, 27), 'Zemin–2. kat doğramaları / GF–L2 windows', 'MIM-401 / A', *EH[:1] * 2), (T(2026, 11, 28), 'Asansör kulesi döşemesi / Lift tower slab', 'BET-104 / A', EH[0], EH[1])])
    # Metraj
    M = mt.tablo(5, [('no', 'Sıra|No', 'n:0', 'c'), ('h', 'Hakediş no|Payment', 'g', 'c'), ('a', 'Ataşman no|Record', ('l', '=' + TA('no')), 'c'), ('p', 'Poz no|Item', ('l', '=' + P('poz')), 'c'), ('yer', 'Yer (kat, aks, mahal)|Location', 'g', None), ('ac', 'Açıklama|Description', 'g', None), ('i', '+ / −|+ / −', ('l', ['+', '-']), 'c'),
                     ('ad', 'Adet|No.', 'g', '0.##'), ('boy', 'Boy|Length', 'g', '#,##0.00#'), ('en', 'En|Width', 'g', '#,##0.00#'), ('yk', 'Yükseklik|Height', 'g', '#,##0.00#'),
                     ('m', 'Miktar|Quantity', '=IF(OR([p]="",[h]="",COUNT([boy],[en],[yk])=0),"",ROUND(IF(OR(TRIM([i])="-",TRIM([i])="−",TRIM([i])="–"),-1,1)*IF([ad]="",1,[ad])*IF([boy]="",1,[boy])*IF([en]="",1,[en])*IF([yk]="",1,[yk]),3))', '#,##0.000'),
                     ('t', 'Tutar (TL)|Amount', f'=IF([m]="","",[m]*IFERROR(INDEX({P("bf")},MATCH([p],{P("poz")},0)),0))', PARA),
                     ('uy', 'Kontrol|Check', f'=IF(AND([p]="",[h]="",[boy]=""),"",IF([p]="","Poz yok / No item",IF([h]="","Hakediş no yok / No payment no",IF(COUNTIF({P("poz")},[p])=0,"Poz sözleşmede yok / Not a contract item",IF([a]="","Ataşman yok / No record",IF(IFERROR(LEN(INDEX({TA("uy")},MATCH([a],{TA("no")},0)))>0,TRUE),"Ataşman imzasız / Record not signed",""))))))', 'u'),
                     ('key', 'Anahtar|Key', '=IF([a]="","",[a]&"-"&COUNTIF([a^],[a]))', 'c')], NM, METRAJ, suz=True)
    k.dondur(mt, 'E6', 5)
    for row in range(TA.r1, TA.r2 + 1):
        for c in ('hno', 'sat'):
            x = at.ws[f'{TA.h(c)}{row}']; x.value = x.value.replace('@H', M('h')).replace('@A', M('a'))
    k.dondur(at, 'B6', 5)

    # Fiyat farkı
    KAT = [('a', 'İşçilik|Labour', .25), ('b1', 'Çimento, beton, tuğla|Mineral products', .20), ('b2', 'Demir ve çelik|Iron and steel', .22), ('b3', 'Motorin|Diesel', 0), ('b4', 'Diğer yakıtlar|Other fuels', .05), ('b5', 'Ağaç ürünleri|Wood products', .06), ('b6', 'Diğer malzeme|Other materials', .14), ('c', 'Makine|Plant', .08)]
    ff.bolum(5, 'Katsayılar ve temel endeksler|Weightings and base indices')
    ff.baslik(6, ['Satır|Row'] + [f'{a} · {m}' for a, m, _ in KAT] + ['Toplam|Total'])
    ff.yaz('A7', 'Katsayı|Weighting', kutu=True, b=True, boy=9); ff.yaz('A8', 'Temel endeks (o)|Base index (o)', kutu=True, b=True, boy=9)
    for i, (_, _, w) in enumerate(KAT):
        c = L(2 + i); ff.yaz(f'{c}7', w, inp=True, fmt='0.00', al='center', boy=9); ff.yaz(f'{c}8', endeks['2026-07'][i], inp=True, fmt='#,##0.00', al='center', boy=9)
    ff.yaz('J7', '=SUM(B7:I7)', kutu=True, fmt='0.00', al='center', b=True); ff.yaz('K7:N7', f'=IF(COUNT(B7:I7)=0,"",IF(ABS(J7-1)>0.0001,"Katsayılar toplamı 1,00 olmalı / Weightings must total 1.00",""))', renk='B3261E', boy=9); ff.renk('J7', 'AND(COUNT(B7:I7)>0,ABS(J7-1)>0.0001)', KOTU)
    ff.yaz('K8:N8', 'Temel ay: ihale tarihinin ayı. Kullanılmayan kalemde katsayıyı 0 yazın.|Base month: month of the tender date. Enter 0 for unused items.', boy=8, renk=GRI, sar=True); ff.yuk(8, 25)
    ff.bolum(10, 'Hakediş bazında fiyat farkı|Adjustment by payment')
    pn = '+'.join(f'IF(N({c}$7)=0,0,{c}$7*N({c}[#])/{c}$8)' for c in 'BCDEFGHI'); eks = '+'.join(f'(N({c}$7)<>0)*(N({c}[#])<=0)' for c in 'BCDEFGHI')
    X = ff.tablo(11, [('no', 'Hakediş no|Payment no', 'n:0', 'c')] + [(f'k{i}', f'{a} endeksi (n)|{a} index (n)', 'g', '#,##0.00') for i, (a, _, _) in enumerate(KAT)] +
                 [('pn', 'Pn', f'=IF(OR(COUNT(B[#]:I[#])=0,ABS($J$7-1)>0.0001),"",IF({eks}>0,"",{pn}))', '0.000000'), ('an', 'An: iş tutarı (TL)|Work done', '=@AN', PARA), ('av', 'Mahsup edilen avans (TL)|Advance recovered', '=@AV', PARA),
                  ('f', 'F: fiyat farkı (TL)|Adjustment', f'=IF([pn]="",0,IF(LEFT({O["ffv"]},1)<>"E",0,ROUND(IF([pn]<1,N([an]),N([an])-N([av]))*{O["b"]}*([pn]-1),2)))', PARA),
                  ('uy', 'Kontrol|Check', f'=IF(OR(N([an])=0,LEFT({O["ffv"]},1)<>"E"),"",IF([pn]="","Endeks eksik / Index missing",""))', 'u')], N, [endeks[m] for m in ('2026-09', '2026-10', '2026-11')], toplam=('f',))
    k.dondur(ff, 'B12', None)
    ff.dipnot(X.r2 + 3, 'Pn 1’in altına düşerse avans düşülmeden hesaplanır. İş programına göre geciken imalatta, programdaki ay ile yapıldığı ayın Pn’inden küçüğü kullanılır; o ayın endekslerini yazın.|When Pn is below 1 the advance is not deducted. For work behind programme use the lower Pn of the planned and actual month.')

    # İhzarat
    H = ih.tablo(5, [('no', 'Sıra|No', 'n:0', 'c'), ('h', 'Hakediş no|Payment', 'g', 'c'), ('ad', 'Malzeme|Material', 'g', None), ('br', 'Birim|Unit', 'g', 'c'), ('m', 'Stok miktarı|Stock qty', 'g', MIK), ('bf', 'İhzarat fiyatı (TL)|Rate', 'g', PARA), ('or', 'Ödenen oran|Share paid', 'g', YUZ), ('t', 'Tutar (TL)|Amount', '=IF(OR([m]="",[bf]=""),"",ROUND([m]*[bf]*IF([or]="",1,[or]),2))', PARA), ('n', 'İrsaliye ve depo yeri|Delivery note and store', 'g', None)], 60,
                 [(2, 'Gazbeton blok 20 cm / AAC blocks', 'm²', 600, 460, .8, 'İRS-2211, B blok önü / Block B'), (3, 'Seramik karo / Tiles', 'm²', 850, 520, .8, 'İRS-2304, kapalı depo / Store')], toplam=())
    k.dondur(ih, 'A6', 5)
    ih.dipnot(H.r2 + 2, 'Her hakedişte o günkü stoku yeni satır olarak yazın. İmalata giren malzeme sonraki hakedişte stoktan düştüğü için ihzarat tutarı kendiliğinden geri alınır.|Enter the stock of the day as new rows for each payment. Material built in drops out of the next stock, so the amount reverses by itself.')

    # Hakediş takip
    akt = '[bit]=""'
    mak = lambda f: f'=IF({akt},"",{f})'
    ust = lambda c: f'SUM({c}$5:{c}[#-1])'
    kol = [('no', 'Hakediş no|Payment no', 'n:0', 'c'), ('bas', 'Dönem başı|From', 'g', TARIH), ('bit', 'Dönem sonu|To', 'g', TARIH), ('duz', 'Düzenleme|Issued', 'g', TARIH),
           ('an', 'İş tutarı|Work done', mak(f'ROUND(SUMIFS({M("t")},{M("h")},[no]),2)'), PARA), ('ff', 'Fiyat farkı|Adjustment', mak(f'INDEX({X("f")},[no])'), PARA), ('ihs', 'İhzarat bakiyesi|Materials balance', mak(f'SUMIFS({H("t")},{H("h")},[no])'), PARA), ('ihd', 'İhzarat değişimi|Movement', mak('[ihs]-N(G[#-1])'), PARA),
           ('e', 'BU HAKEDİŞ (E)|THIS PAYMENT', mak('[an]+[ff]+[ihd]'), PARA), ('kdv', 'KDV|VAT', mak(f'ROUND([e]*{O["kdv"]},2)'), PARA), ('tah', 'Tahakkuk (G)|Accrual', mak('[e]+[kdv]'), PARA),
           ('sto', 'Stopaj|Income tax', mak(f'ROUND([e]*N({O["sto"]}),2)'), PARA), ('dam', 'Damga vergisi|Stamp duty', mak(f'ROUND([e]*N({O["dam"]}),2)'), PARA), ('tev', 'KDV tevkifatı|VAT withheld', mak(f'ROUND([kdv]*N({O["tev"]}),2)'), PARA),
           ('fft', 'F.f. ek teminatı|Adj. security', mak(f'ROUND(MAX(0,[ff])*N({O["fft"]}),2)'), PARA), ('kab', 'Kesin hesap kesintisi|Retention', mak(f'ROUND(([an]+[ff])*N({O["kab"]}),2)'), PARA), ('avm', 'Avans mahsubu|Advance recovery', mak(f'MAX(0,MIN(ROUND([an]*N({O["avm"]}),2),N({O["ava"]})-SUM(Q$5:Q[#-1])))'), PARA),
           ('sgk', 'SGK / vergi borcu|Social security, tax', 'g', PARA), ('cez', 'Gecikme cezası|Delay penalty', 'g', PARA), ('nef', 'Nefaset|Defect allowance', 'g', PARA), ('mak', 'Makine, malzeme|Plant, materials', 'g', PARA), ('dig', 'Diğer|Other', 'g', PARA),
           ('kt', 'Kesinti toplamı (H)|Total deductions', mak('SUM(L[#]:V[#])'), PARA), ('net', 'ÖDENECEK (I)|NET PAYABLE', mak('[tah]-[kt]'), PARA), ('ona', 'Onay|Approved', 'g', TARIH), ('ode', 'Ödeme|Paid on', 'g', TARIH), ('od', 'Ödenen tutar|Amount paid', 'g', PARA), ('kal', 'Kalan alacak|Outstanding', mak('[net]-N([od])'), PARA),
           ('uy', 'Kontrol|Check', f'=IF({akt},IF(COUNTIF({M("h")},[no])>0,"Metraj var, dönem yok / Rows without a period",""),IF(COUNTIF({M("h")},[no])=0,"Bu hakedişin metrajı yok / No measurement",IF([net]<0,"Ödenecek tutar eksi / Negative payable",IF([od]>[net]+0.01,"Fazla ödeme / Overpaid",""))))', 'u')]
    R = tk.tablo(5, kol, N, [dict(bas=T(2026, 9, 1), bit=T(2026, 9, 30), duz=T(2026, 10, 5), ona=T(2026, 10, 14), ode=T(2026, 10, 30), od=2713874.52), dict(bas=T(2026, 10, 1), bit=T(2026, 10, 31), duz=T(2026, 11, 4), ona=T(2026, 11, 13)), dict(bas=T(2026, 11, 1), bit=T(2026, 11, 30), duz=T(2026, 12, 4), nef=12500)],
                 toplam=('an', 'ff', 'ihd', 'e', 'kdv', 'tah', 'sto', 'dam', 'tev', 'fft', 'kab', 'avm', 'sgk', 'cez', 'nef', 'mak', 'dig', 'kt', 'net', 'od', 'kal'))
    for row in tk.ws.iter_rows(min_row=R.r1, max_row=R.r2):
        for c in row:
            if isinstance(c.value, str): c.value = re.sub(r'\[#-1\]', str(c.row - 1), c.value)
    assert (R.h('avm'), R.h('ihs'), R.h('sto'), R.h('dig')) == ('Q', 'G', 'L', 'V')
    k.dondur(tk, 'D6', 5)
    for row in range(X.r1, X.r2 + 1):
        ff.ws[f'{X.h("an")}{row}'] = f'=N(INDEX({R("an")},A{row}))'; ff.ws[f'{X.h("av")}{row}'] = f'=N(INDEX({R("avm")},A{row}))'
    bu = lambda c: f'N(INDEX({R(c)},MAX(1,N({HNO}))))'
    onc = lambda c: f'SUMIFS({R(c)},{R("no")},"<"&{HNO})'
    top = lambda c: f'SUMIFS({R(c)},{R("no")},"<="&{HNO})'
    var = f'N({HNO})=0'
    for a, c in (('bas', 'bas'), ('bit', 'bit'), ('duz', 'duz')): kp.ws[s1(A[a])] = f'=IF({var},"",IF({bu(c)}=0,"",{bu(c)}))'
    kp.ws[s1(A['e'])] = f'=IF({var},"",{bu("e")})'; kp.ws[s1(A['net'])] = f'=IF({var},"",{bu("net")})'

    # Yeşil defter
    Y = yd.tablo(5, [('no', 'Sıra|No', 'n:0', 'c'), ('poz', 'Poz no|Item', f'=IF(INDEX({P("poz")},[no])="","",INDEX({P("poz")},[no]))', 'c'), ('ad', 'Yapılan işin cinsi|Description', f'=IF([poz]="","",INDEX({P("ad")},[no]))', None), ('br', 'Birim|Unit', f'=IF([poz]="","",INDEX({P("br")},[no]))', 'c'), ('sm', 'Sözleşme miktarı|Contract qty', f'=IF([poz]="","",INDEX({P("mik")},[no]))', MIK),
                     ('top', 'Toplam miktar|Cumulative qty', f'=IF([poz]="","",SUMIFS({M("m")},{M("p")},[poz],{M("h")},"<="&{HNO}))', '#,##0.000'), ('onc', 'Önceki hakediş|Previous', f'=IF([poz]="","",SUMIFS({M("m")},{M("p")},[poz],{M("h")},"<"&{HNO}))', '#,##0.000'), ('bu', 'Bu hakediş|This payment', '=IF([poz]="","",[top]-[onc])', '#,##0.000'),
                     ('yz', 'Gerçekleşme|Progress', '=IF(OR([poz]="",N([sm])=0),"",[top]/[sm])', YUZ), ('sat', 'Metraj satırı|Rows', f'=IF([poz]="","",COUNTIFS({M("p")},[poz],{M("h")},"<="&{HNO}))', SAY),
                     ('at', 'Son ataşman|Last record', f'=IF(OR([poz]="",N([sat])=0),"",IFERROR(LOOKUP(2,1/(({M("p")}=[poz])*({M("h")}<={HNO})),{M("a")}),""))', 'c')], NP)
    yd.imza(Y.r2 + 2, [(('A', 'C'), 'Yüklenici|Contractor'), (('E', 'G'), 'Ölçüyü yapan|Measured by'), (('H', 'K'), 'Yapı denetim / kontrol|Supervision')])
    k.dondur(yd, 'D6', 5)
    # Yapılan işler
    Z = yp.tablo(5, [('poz', 'Poz no|Item', '=@B', 'c'), ('ad', 'Tanım|Description', '=@C', None), ('br', 'Birim|Unit', '=@D', 'c'), ('bf', 'Birim fiyat|Unit rate', f'=IF([poz]="","",INDEX({P("bf")},ROW()-5))', PARA), ('sm', 'Sözleşme miktarı|Contract qty', '=@E', MIK), ('st', 'Sözleşme tutarı|Contract amount', f'=IF([poz]="","",INDEX({P("tut")},ROW()-5))', PARA),
                     ('mt', 'Toplam miktar|Cumulative qty', '=@F', '#,##0.000'), ('mo', 'Önceki miktar|Previous qty', '=@G', '#,##0.000'), ('mb', 'Bu miktar|Current qty', '=@H', '#,##0.000'), ('tt', 'Toplam tutar|Cumulative', '=IF([poz]="","",[mt]*N([bf]))', PARA), ('to', 'Önceki tutar|Previous', '=IF([poz]="","",[mo]*N([bf]))', PARA), ('tb', 'Bu hakediş|This payment', '=IF([poz]="","",[tt]-[to])', PARA),
                     ('yz', 'İlerleme|Progress', '=IF(OR([poz]="",N([sm])=0),"",[mt]/[sm])', YUZ),
                     ('uy', 'Kontrol|Check', f'=IF([poz]="","",IF([mt]<-0.0005,"Toplam miktar eksi / Negative quantity",IF(N([yz])>1+{O["asm"]},"Artış sınırı aşıldı, birim fiyatı sorgulayın / Limit passed, review rate",IF(N([yz])>1.00001,"Sözleşme miktarı aşıldı / Contract qty exceeded",""))))', 'u')], NP, toplam=('st', 'tt', 'to', 'tb'))
    for i in range(NP):
        for c in yp.ws[6 + i]:
            if isinstance(c.value, str) and c.value.startswith('=@'): c.value = f"='Yeşil defter'!{c.value[2]}{6+i}"
    k.dondur(yp, 'C6', 5)
    # İcmal
    C = ic.tablo(5, [('kod', 'Grup|Group', f'=IF(INDEX({G("K")},ROW()-5)="","",INDEX({G("K")},ROW()-5))', 'c'), ('ad', 'İş grubu|Work group', f'=IF([kod]="","",INDEX({G("J")},ROW()-5))', None), ('st', 'Sözleşme tutarı|Contract amount', f'=IF([kod]="","",SUMIFS({P("tut")},{P("grup")},[kod]))', PARA), ('pay', 'Pursantaj|Share', f'=IF(OR([kod]="",{bedel}=0),"",[st]/{bedel})', YUZ2)] +
                 [(a, m, f'=IF([kod]="","",SUMIFS({Z(z)},{P("grup")},[kod]))', PARA) for a, m, z in (('t', 'Toplam tutar|Cumulative', 'tt'), ('o', 'Önceki hakedişler|Previous', 'to'), ('b', 'Bu hakediş|This payment', 'tb'))] + [('yz', 'Gerçekleşme|Progress', '=IF(N([st])=0,"",[t]/[st])', YUZ)], NG, toplam=('st', 'pay', 't', 'o', 'b'), etiket='Sözleşme fiyatlarıyla yapılan iş|Work at contract rates')
    r = C.r2 + 2; ic.yaz(f'H{C.r2+1}', f'=IF(C{C.r2+1}=0,"",E{C.r2+1}/C{C.r2+1})', fmt=YUZ, b=True, zemin='DCE6EE', kutu=True, boy=9)
    for m, c in (('Fiyat farkı|Price adjustment', 'ff'), ('İhzarat|Materials on site', 'ihd')):
        ic.yaz(f'A{r}:D{r}', m, kutu=True, al='right'); ic.yaz(f'E{r}', f'={top(c)}', fmt=PARA, kutu=True, boy=9); ic.yaz(f'F{r}', f'={onc(c)}', fmt=PARA, kutu=True, boy=9); ic.yaz(f'G{r}', f'=E{r}-F{r}', fmt=PARA, kutu=True, boy=9); r += 1
    ic.yaz(f'A{r}:D{r}', 'GENEL TOPLAM (KDV hariç)|GRAND TOTAL (excl. VAT)', b=True, kutu=True, al='right', zemin='DCE6EE')
    for c in 'EFG': ic.yaz(f'{c}{r}', f'=SUM({c}{r-3}:{c}{r-1})', b=True, fmt=PARA, kutu=True, zemin='DCE6EE', boy=9)
    ic_top = r; ic.cubuk(f'H{C.r1}:H{C.r2}')
    ic.yaz(f'A{r+1}:G{r+1}', f'=IF(ABS(G{r}-{bu("e")})>0.05,"İcmal ile takip cetveli arasında fark var / Summary and ledger differ","İcmal takip cetveliyle uyumlu / Summary agrees with the ledger")', boy=8.5, renk=GRI, al='right')
    ic.imza(r + 3, [(('A', 'B'), 'Yüklenici|Contractor'), (('C', 'E'), 'Yapı denetim / kontrol|Supervision'), (('F', 'H'), 'Onaylayan|Approved by')])

    # Kesintiler
    ks.bolum(5, 'Vergi, teminat ve mahsuplar|Taxes, retention and recoveries'); ks.baslik(6, ['Sıra|No', 'Kesinti|Deduction', 'Matrah (TL)|Base', 'Oran|Rate', 'Bu hakediş (TL)|This payment', 'Önceki (TL)|Previous', 'Toplam (TL)|Cumulative', 'Dayanak|Basis'])
    KES = [('a', 'Gelir / kurumlar vergisi stopajı|Income tax withheld', 'sto', 'e', 'sto', 'GVK md. 94, yıllara sari iş|Income Tax Law art. 94'), ('b', 'Damga vergisi|Stamp duty', 'dam', 'e', 'dam', '488 sayılı Kanun|Stamp Duty Law'), ('c', 'KDV tevkifatı|VAT withheld', 'tev', 'kdv', 'tev', 'KDV Genel Uygulama Tebliği|VAT Communiqué'),
           ('d', 'Fiyat farkı ek kesin teminatı|Security on price adjustment', 'fft', 'ff', 'fft', 'Sözleşme|Contract'), ('e', 'Kesin hesap / geçici kabul kesintisi|Retention', 'kab', None, 'kab', 'Sözleşme; kabulden sonra iade edilir|Contract; released after acceptance'), ('f', 'Avans mahsubu|Advance recovery', 'avm', 'an', 'avm', 'Avans bitene kadar|Until the advance is recovered'),
           ('g', 'SGK ve vergi borcu|Social security and tax debt', 'sgk', None, None, 'Borç yazısı no|Letter no'), ('h', 'Gecikme cezası|Delay penalty', 'cez', None, None, 'Ceza tutanağı no|Record no'), ('i', 'Nefaset kesintisi|Defect allowance', 'nef', None, None, 'Nefaset tutanağı no|Record no'), ('j', 'İdare makinesi ve malzemesi|Employer’s plant and materials', 'mak', None, None, 'Teslim tutanağı no|Handover record'), ('k', 'Diğer kesintiler|Other deductions', 'dig', None, None, 'Açıklama yazın|Describe')]
    for i, (h, m, c, mat, orn, day) in enumerate(KES):
        r = 7 + i; ks.yaz(f'A{r}', h, al='center', kutu=True, zemin=ACIK); ks.yaz(f'B{r}', m, kutu=True, boy=9, sar=True)
        ks.yaz(f'C{r}', f'={bu(mat)}' if mat else (f'={bu("an")}+{bu("ff")}' if c == 'kab' else None), fmt=PARA, kutu=True, boy=9); ks.yaz(f'D{r}', f'=N({O[orn]})' if orn else None, fmt='0.000%' if c == 'dam' else YUZ, kutu=True, boy=9, al='center')
        ks.yaz(f'E{r}', f'={bu(c)}', fmt=PARA, kutu=True, boy=9, b=True); ks.yaz(f'F{r}', f'={onc(c)}', fmt=PARA, kutu=True, boy=9); ks.yaz(f'G{r}', f'=E{r}+F{r}', fmt=PARA, kutu=True, boy=9)
        ks.yaz(f'H{r}', ('NT-01, 27.11.2026: kolon yüzeyi / column face' if c == 'nef' else None) if orn is None else day, inp=orn is None, kutu=True, boy=8.5, sar=True, renk=GRI if orn else '1B2733'); ks.yuk(r, 19)
        if orn is None and c != 'nef': ks.ws[f'H{r}'].value = None
    r = 7 + len(KES); ks.yaz(f'A{r}:D{r}', 'KESİNTİLER TOPLAMI (H)|TOTAL DEDUCTIONS', b=True, al='right', kutu=True, zemin='DCE6EE')
    for c in 'EFG': ks.yaz(f'{c}{r}', f'=SUM({c}7:{c}{r-1})', b=True, fmt=PARA, kutu=True, zemin='DCE6EE', boy=9)
    ks.yaz(f'H{r}', None, kutu=True, zemin='DCE6EE'); ks_t = r
    ks.dipnot(r + 1, 'g–k satırlarının tutarı “Hakediş takip” sayfasında ilgili hakedişin satırına yazılır; belge numarasını burada belirtin.|Enter the amounts of rows g–k on the ledger sheet in the row of the payment; give the document number here.')
    r += 3; ks.bolum(r, 'Avans ve teminat bakiyesi|Advance and retention balances', 'A', 'E')
    for m, f in (('Verilen avans|Advance paid', f'N({O["ava"]})'), ('Mahsup edilen avans|Advance recovered', top('avm')), ('Kalan avans borcu|Advance still to recover', 'E{0}-E{1}'), ('İade edilecek teminat kesintileri (d + e)|Retention to be released (d + e)', f'{top("fft")}+{top("kab")}')):
        r += 1; ks.yaz(f'A{r}:D{r}', m, kutu=True); ks.yaz(f'E{r}', '=' + f.format(r - 2, r - 1), fmt=PARA, kutu=True, b=True, boy=9)
    ks_av = r - 1

    # Hakediş raporu
    r = 5; rp.bolum(r, 'Hakediş hesabı|Calculation')
    def st(h, m, f, kalin=False, z=None):
        nonlocal r; r += 1
        rp.yaz(f'A{r}', h, b=True, al='center', kutu=True, zemin=z or ACIK); rp.yaz(f'B{r}:E{r}', m, b=kalin, kutu=True, zemin=z, sar=True); rp.yaz(f'F{r}', f, b=kalin, fmt=PARA, kutu=True, zemin=z, boy=11 if kalin else 9.5); rp.yuk(r, 23 if kalin else 20); return f'F{r}'
    a1 = st('A1', 'Sözleşme fiyatlarıyla yapılan işin tutarı|Work done at contract rates', f'={top("an")}'); a2 = st('A2', 'İhzarat tutarı|Materials on site', f'={top("ihd")}'); b_ = st('B', 'Fiyat farkı tutarı|Price adjustment', f'={top("ff")}')
    c_ = st('C', 'Toplam tutar (A1 + A2 + B)|Total', f'={a1}+{a2}+{b_}', True); d_ = st('D', 'Bir önceki hakedişin toplam tutarı|Total of previous payment', f'={onc("e")}'); e_ = st('E', 'Bu hakedişin tutarı (C − D)|This payment', f'={c_}-{d_}', True, 'DCE6EE')
    f_ = st('F', 'KDV (E × oran)|VAT', f'={bu("kdv")}'); g_ = st('G', 'Tahakkuk tutarı (E + F)|Accrued amount', f'={e_}+{f_}', True)
    r += 1; rp.bolum(r, 'H · Kesinti ve mahsuplar|H · Deductions and recoveries'); ilk = r + 1
    for i, (h, m, *_) in enumerate(KES): st(h, m, f"='Kesintiler'!E{7+i}")
    h_ = st('H', 'Kesinti ve mahsuplar toplamı|Total deductions', f'=SUM(F{ilk}:F{r})', True); i_ = st('I', 'YÜKLENİCİYE ÖDENECEK TUTAR (G − H)|NET PAYABLE TO CONTRACTOR', f'={g_}-{h_}', True, 'CFE8E5')
    rp.ws[i_].font = Font(name=F, size=13, bold=True, color=CAM); rp.yuk(r, 28)
    r += 1; rp.yaz(f'A{r}:F{r}', f'="Hakediş no / Payment no: "&{HNO}&" · "&{A["isi"]}', boy=9, renk=GRI)
    rp.imza(r + 2, [(('A', 'B'), 'Yüklenici|Contractor'), (('C', 'D'), 'Yapı denetim / kontrol|Supervision'), (('E', 'F'), 'Onaylayan|Approved by')])
    rapor = {'E': rp.ref(e_), 'I': rp.ref(i_), 'C': rp.ref(c_)}

    # Özet
    oz.karolar(5, [(('A', 'B'), 'Ödenecek tutar (TL)|Net payable', f'={bu("net")}', TAM), (('C', 'D'), 'Bu hakediş (TL, KDV hariç)|This payment', f'={bu("e")}', TAM), (('E', 'F'), 'Parasal ilerleme|Financial progress', f'=IF({bedel}=0,"",{top("an")}/{bedel})', YUZ), (('G', 'H'), 'Geçen süre|Time elapsed', f'={A["gec"]}', YUZ)])
    oz.yaz('A7:H7', f'=IF(OR({bedel}=0,G6="",N({HNO})=0),"",IF(E6<G6-0.05,"Parasal ilerleme geçen sürenin gerisinde / Financial progress is behind time elapsed","Parasal ilerleme geçen süreyle uyumlu / Financial progress keeps pace with time"))', al='center', boy=9, renk=GRI)
    oz.bolum(9, 'Mali durum (TL)|Financial position'); oz.yuk(9, 19)
    oz.ws.unmerge_cells('A9:H9')
    for c in 'ABCDEFGH': oz.ws[f'{c}9'].fill = dolgu(CAM)
    sol = [('Sözleşme bedeli|Contract price', f'={bedel}'), ('Yapılan iş|Work done', f'={top("an")}'), ('Kalan iş|Work remaining', '=D10-D11'), ('Fiyat farkı|Price adjustment', f'={top("ff")}'), ('İhzarat|Materials on site', f'={top("ihd")}')]
    sag = [('Kesintiler toplamı|Total deductions', f'={top("kt")}'), ('Ödenecekler toplamı|Total net payable', f'={top("net")}'), ('Tahsil edilen|Received', f'={top("od")}'), ('Bekleyen alacak|Outstanding', f'={top("kal")}'), ('Kalan avans borcu|Advance to recover', f"='Kesintiler'!E{ks_av}")]
    for i in range(5):
        r = 10 + i
        oz.yaz(f'A{r}:C{r}', sol[i][0], kutu=True); oz.yaz(f'D{r}', sol[i][1], fmt=TAM, kutu=True, b=True); oz.yaz(f'E{r}:G{r}', sag[i][0], kutu=True); oz.yaz(f'H{r}', sag[i][1], fmt=TAM, kutu=True, b=True); oz.yuk(r, 18)
    oz.bolum(16, 'Hakedişlere göre tutarlar (TL)|Amounts by payment')
    oz.baslik(17, ['Hakediş|Payment', 'Bu hakediş|This payment', 'Kesinti|Deductions', 'Ödenecek|Net payable', 'Birikimli iş|Cumulative work', 'Birikimli %|Cumulative %', 'Onay süresi (gün)|Days to approve', 'Ödeme süresi (gün)|Days to pay'])
    for i in range(12):
        r = 18 + i; a = f'INDEX({R("bit")},A{r})=""'
        oz.yaz(f'A{r}', i + 1, al='center', kutu=True, zemin=ACIK, boy=9)
        for c, f, fm in (('B', f'INDEX({R("e")},A{r})', TAM), ('C', f'INDEX({R("kt")},A{r})', TAM), ('D', f'INDEX({R("net")},A{r})', TAM), ('E', f'SUMIFS({R("an")},{R("no")},"<="&A{r})', TAM), ('F', f'IF({bedel}=0,"",E{r}/{bedel})', YUZ), ('G', f'IF(OR(INDEX({R("ona")},A{r})="",INDEX({R("duz")},A{r})=""),"",INDEX({R("ona")},A{r})-INDEX({R("duz")},A{r}))', '0'), ('H', f'IF(OR(INDEX({R("ode")},A{r})="",INDEX({R("ona")},A{r})=""),"",INDEX({R("ode")},A{r})-INDEX({R("ona")},A{r}))', '0')):
            oz.yaz(f'{c}{r}', f'=IF({a},"",{f})', fmt=fm, kutu=True, boy=9)
    oz.grafik('A31', 'cubuk', 'Hakediş tutarları (TL) / Payments', [(oz, 'B17:B29'), (oz, 'D17:D29')], (oz, 'A18:A29'), 'Hakediş no / Payment', '', w=25, h=8, fmt=TAM)

    # Dizi pusulası
    BEL = ['Hakediş raporu ön kapağı|Cover', 'Dizi pusulası|Index', 'Hakediş özeti|Summary', 'Hakediş raporu (arka kapak)|Payment certificate', 'Hakediş icmali|Summary by group', 'Yapılan işler listesi|Priced list', 'Yeşil defter|Quantity ledger', 'Metraj cetvelleri|Measurement sheets', 'Ataşmanlar ve krokiler|Records and sketches', 'Fiyat farkı hesap tablosu|Price adjustment', 'İhzarat listesi ve irsaliyeler|Materials and delivery notes', 'Kesinti ve mahsuplar|Deductions', 'Deney raporları|Test reports', 'Fotoğraflar|Photographs', 'SGK ve vergi borcu yazıları|Social security and tax letters', 'Fatura|Invoice']
    DZ = dz.tablo(5, [('no', 'Sıra|No', 'n:0', 'c'), ('ad', 'Belge|Document', 'g', None), ('sy', 'Sayfa|Pages', 'g', '0'), ('nu', 'Nüsha|Copies', 'g', '0'), ('v', 'Dosyada mı?|Included?', ('l', ['Evet / Yes', 'Hayır / No', 'Gerekmez / N/A']), 'c'), ('n', 'Not|Note', 'g', None)], 22,
                  [(b, 1 if i not in (7, 8, 13) else [6, 10, 8][(7, 8, 13).index(i)], 3, 'Evet / Yes' if i not in (10, 14, 15) else ['Evet / Yes', 'Evet / Yes', 'Hayır / No'][(10, 14, 15).index(i)], 'Onaydan sonra / After approval' if i == 15 else None) if ornek else (b,) for i, b in enumerate(BEL)], sabit=True, toplam=('sy',))
    dz.renk(f'A{DZ.r1}:F{DZ.r2}', f'AND($B{DZ.r1}<>"",LEFT($E{DZ.r1},1)="H")', ORTA)
    dz.imza(DZ.r2 + 3, [(('A', 'B'), 'Düzenleyen|Prepared by'), (('C', 'F'), 'Teslim alan|Received by')])

    # Ataşman formu
    af.yaz('A5:B5', 'Ataşman no|Record no', b=True, kutu=True, zemin=ACIK); af.yaz('C5', 'AT-001', inp=True, b=True, al='center'); af.liste('C5', '=' + TA('no'))
    bl = lambda c: f'=IF($C$5="","",IFERROR(IF(INDEX({TA(c)},MATCH($C$5,{TA("no")},0))="","",INDEX({TA(c)},MATCH($C$5,{TA("no")},0))),""))'
    af.yaz('D5', 'Ölçüm tarihi|Measured on', b=True, kutu=True, zemin=ACIK, al='right'); af.yaz('E5:G5', bl('tar'), fmt=TARIH, kutu=True, al='center'); af.yaz('H5:I5', 'Hakediş no|Payment', b=True, kutu=True, zemin=ACIK, boy=8.5); af.yaz('J5', bl('hno'), kutu=True, al='center')
    af.yaz('A6:B6', 'İşin adı|Project', b=True, kutu=True, zemin=ACIK); af.yaz('C6:J6', f'={A["isi"]}&""', kutu=True); af.yaz('A7:B7', 'Konu ve yer|Subject', b=True, kutu=True, zemin=ACIK); af.yaz('C7:J7', bl('konu'), kutu=True); af.yaz('A8:B8', 'Pafta / kroki|Drawing', b=True, kutu=True, zemin=ACIK); af.yaz('C8:J8', bl('paf'), kutu=True)
    for r in (5, 6, 7, 8): af.yuk(r, 20)
    af.bolum(9, 'Kroki (ölçekli ya da ölçülü)|Sketch (to scale or dimensioned)'); af.yaz('A10:J10', None, kutu=True); af.yuk(10, 210)
    af.bolum(11, 'Ölçüler|Dimensions'); af.baslik(12, ['Sıra|No', 'Poz no|Item', 'Yer|Location', 'Açıklama|Description', '+ / −', 'Adet|No.', 'Boy|Length', 'En|Width', 'Yükseklik|Height', 'Miktar|Quantity'])
    for i in range(20):
        r = 13 + i; af.yaz(f'A{r}', i + 1, al='center', kutu=True, zemin=ACIK, boy=9)
        for c, a, fm in zip('BCDEFGHIJ', ('p', 'yer', 'ac', 'i', 'ad', 'boy', 'en', 'yk', 'm'), (None, None, None, None, '0.##', '0.00#', '0.00#', '0.00#', '#,##0.000')):
            x = f'INDEX({M(a)},MATCH($C$5&"-"&$A{r},{M("key")},0))'; af.yaz(f'{c}{r}', f'=IFERROR(IF({x}="","",{x}),"")', fmt=fm, kutu=True, boy=8.5, sar=c in 'CD', al='center' if c in 'BE' else None)
        af.yuk(r, 24 if i < 8 else 16)
    af.yaz('A33:J33', f'=IF(COUNTIF({M("a")},$C$5)>20,"Bu ataşmanda 20’den fazla satır var; kalanını ikinci ataşmana alın / More than 20 rows; move the rest to a second record","")', boy=8.5, renk='B3261E')
    af.imza(34, [(('A', 'C'), 'Yüklenici|Contractor'), (('D', 'D'), 'Ölçüyü yapan|Measured by'), (('E', 'J'), 'Yapı denetim / kontrol|Supervision')], 40)

    k.uyari('Metraj satırlarındaki uyarılar|Warnings on measurement rows', f'=SUMPRODUCT(--(LEN({M("uy")})>0))'); k.uyari('İmzası eksik ataşmanlar|Records without signature', f'=SUMPRODUCT(--(LEN({TA("uy")})>0))'); k.uyari('Miktar aşımı olan pozlar|Items over quantity', f'=SUMPRODUCT(--(LEN({Z("uy")})>0))'); k.uyari('Fiyat farkı endeksi eksik hakedişler|Payments without indices', f'=SUMPRODUCT(--(LEN({X("uy")})>0))'); k.uyari('Hakediş takip uyarıları|Ledger warnings', f'=SUMPRODUCT(--(LEN({R("uy")})>0))')
    k.uyari('Rapor ile takip cetveli farkı (TL)|Certificate against ledger', f'=ROUND(ABS({rapor["I"]}-{bu("net")}),1)')
    k.adim = ['“Sözleşme” sayfasına iş gruplarını, pozları, miktar ve birim fiyatları bir kez girin; oranları sözleşmenize göre düzeltin.|On the contract sheet enter groups, items, quantities and rates once and set the percentages to your contract.', 'Kapaktaki sözleşme ve süre bilgilerini yazın.|Fill in the contract and time details on the cover.', 'Her ay “Hakediş takip” sayfasında o hakedişin dönem tarihlerini girin.|Each month enter the period dates of the payment on the ledger.', 'Yerinde ölçülen işi “Ataşman” sayfasına kaydedin, iki tarafa imzalatın.|Register site measurements and have both parties sign them.', 'Metraj satırlarını hakediş ve ataşman numarasıyla ekleyin; önceki satırlara dokunmayın.|Add measurement rows with payment and record numbers; leave earlier rows alone.', 'Fiyat farkı varsa o ayın endekslerini, ihzarat varsa sahadaki stoku yazın.|Enter the month’s indices and any materials on site.', 'Kapakta hakediş numarasını seçin. Rapor, icmal, yeşil defter ve kesintiler o numaraya göre dolar.|Pick the payment number on the cover; certificate, summary, ledger and deductions follow it.', 'Aşağıdaki dosya kontrolünde sıfır olmayan satırları giderip çıktıyı alın.|Clear any non-zero line in the file check below, then print.']
    k.dayanak = ['Belge sırası Merkezî Yönetim Harcama Belgeleri Yönetmeliği’ndeki yapım işleri hakediş dosyasını izler.|The order of documents follows the Turkish public works payment file.', 'Geçici hakediş kesin ödeme değildir. Önceki tutar düşülür, KDV eklenir, kesintiler en son çıkarılır (Yapım İşleri Genel Şartnamesi md. 39).|Interim payments are not final. Previous payments come off, VAT is added, deductions come last (General Specification art. 39).', 'Oranlar Aralık 2026 itibarıyla yaygın uygulamadır; sözleşmenizdeki oran farklıysa onu yazın.|Percentages reflect common practice in December 2026; use those in your contract.', 'Özel sektör işinde kullanmadığınız kesintinin oranını 0 yapın, satır sıfır görünür.|In private contracts set unused deductions to 0.', 'Götürü bedelde miktar yerine ilerleme yüzdesi kullanın: sözleşme miktarı 100, birim fiyat kalem tutarının yüzde biri.|For lump sum items use progress: contract quantity 100, rate one hundredth of the item value.']
    k.hucre = dict(E=e_, I=i_, C=c_, D=d_, G=g_, H=h_)
    return k
