"""Birim fiyat analizi: rayiç, işçilik ve makine maliyeti, analiz sayfaları, özet ve teklif karşılaştırması."""
from datetime import date as T
from .ortak import *

TUR = ['Malzeme / Material', 'İşçilik / Labour', 'Makine / Plant', 'Nakliye / Transport']
RAYIC = [('M-001', 0, 'Seramik duvar karosu 30×60 / Wall tile 30×60', 'm²', 450, 'Tedarikçi teklifi / Quote T-118'), ('M-002', 0, 'Seramik yapıştırıcısı C2TE / Tile adhesive C2TE', 'kg', 12, 'Tedarikçi teklifi / Quote T-118'), ('M-003', 0, 'Derz dolgusu / Grout', 'kg', 30, 'Tedarikçi teklifi / Quote T-118'),
         ('M-004', 0, 'Plywood 18 mm, filmli / Film-faced plywood 18 mm', 'm²', 620, 'Tedarikçi teklifi / Quote T-121'), ('M-005', 0, 'Kereste ve ahşap kiriş / Timber and H20 beams', 'm³', 14500, 'Tedarikçi teklifi / Quote T-121'), ('M-006', 0, 'Çivi, tel, kalıp yağı / Nails, wire, release oil', 'kg', 85, 'Piyasa / Market'),
         ('M-007', 0, 'Gazbeton blok 20 cm / AAC block 20 cm', 'm²', 460, 'Tedarikçi teklifi / Quote T-125'), ('M-008', 0, 'Gazbeton tutkalı / AAC adhesive', 'kg', 9.5, 'Tedarikçi teklifi / Quote T-125'), ('M-009', 0, 'C30/37 hazır beton / Ready-mix C30/37', 'm³', 3150, 'Santral teklifi / Plant quote S-07'),
         ('İ-001', 1, 'Usta / Tradesman', 'gün', '@usta', 'İşçilik maliyeti sayfası / Labour cost sheet'), ('İ-002', 1, 'Yardımcı / Helper', 'gün', '@yrd', 'İşçilik maliyeti sayfası / Labour cost sheet'),
         ('K-001', 2, 'Kule vinç / Tower crane', 'gün', '@vinc', 'Makine maliyeti sayfası / Plant cost sheet'), ('K-002', 2, 'Beton pompası (kiralık) / Concrete pump (hired)', 'gün', 24000, 'Kiralama teklifi / Hire quote K-03'), ('K-003', 2, 'Vibratör / Poker vibrator', 'gün', '@vib', 'Makine maliyeti sayfası / Plant cost sheet'), ('N-001', 3, 'Yatay ve düşey taşıma / Handling on site', 't', 180, 'Piyasa / Market')]
# poz, tanım, birim, günlük üretim, kapsam, malzeme [(kod, net, fire)], işçilik [(kod, kişi)], makine [(kod, adet)], nakliye [(kod, miktar)], el aleti payı
ANALIZ = [
    ('03.02', 'Seramik duvar kaplaması yapılması / Ceramic wall tiling', 'm²', 16, 'Yüzey hazırlığı, yapıştırma, derz ve temizlik dahil; şap ve sıva hariç / Includes preparation, fixing, grouting and cleaning; screed and plaster excluded', [('M-001', 1, .08), ('M-002', 5, 0), ('M-003', .5, 0)], [('İ-001', 1), ('İ-002', 1)], [], [], .03),
    ('01.02', 'Plywood ile düz yüzeyli kalıp / Plywood formwork, fair face', 'm²', 42, 'Kalıbın yapımı, sökümü, temizliği dahil; iskele hariç. Plywood 8, kereste 25 kullanım / Making, striking and cleaning included; scaffold excluded', [('M-004', .125, .10), ('M-005', .0016, .05), ('M-006', .35, 0)], [('İ-001', 4), ('İ-002', 3)], [('K-001', .15)], [('N-001', .02)], .03),
    ('02.01', 'Gazbeton duvar 20 cm / AAC block wall 20 cm', 'm²', 28, 'Tutkal, hatıl bağlantısı ve derz dahil; hatıl betonu hariç / Adhesive and ties included; ring beam excluded', [('M-007', 1, .05), ('M-008', 4.5, .05)], [('İ-001', 2), ('İ-002', 1)], [('K-001', .05)], [('N-001', .11)], .02),
    ('01.01', 'C30/37 beton dökülmesi, pompayla / C30/37 concrete, pumped', 'm³', 90, 'Beton, pompa, yerleştirme, mastar ve kür dahil; kalıp ve donatı hariç / Concrete, pump, placing and curing included; formwork and rebar excluded', [('M-009', 1, .02)], [('İ-001', 3), ('İ-002', 4)], [('K-002', 1), ('K-003', 2)], [], .02),
    None, None]

def kur(ornek):
    k = Kitap('birim-fiyat-analizi-sablonu', 'C-304', 'Birim fiyat analizi', 'Unit rate analysis', 'Rayiçten birim fiyata: işçilik ve makine maliyeti hesaplanır, analizler rayiç listesinden beslenir, verim değişince fiyatın nereye gittiği görünür. / From basic prices to the unit rate: labour and plant costs are built up, analyses draw on one price list, and the effect of output on the rate is shown.', ornek)
    oz = k.sayfa('Özet', 'Birim fiyat özeti|Summary of rates', 'Bütün analizlerin birim fiyatı, maliyet dağılımı ve teklif tutarı.|Unit rate, cost breakdown and tender amount of every analysis.', [12, 40, 9, 14, 14, 14, 14, 15, 15, 16, 14, 18, 15], 'L', 'C')
    sy = [k.sayfa(f'Analiz {i+1}', f'Birim fiyat analizi {i+1}|Unit rate analysis {i+1}', ['Seramik duvar kaplaması örneği.|Example: ceramic wall tiling.', 'Plywood kalıp örneği.|Example: plywood formwork.', 'Gazbeton duvar örneği.|Example: AAC block wall.', 'Pompayla beton dökümü örneği.|Example: pumped concrete.', 'Kendi pozunuz için boş analiz.|Blank analysis for your own item.', 'Kendi pozunuz için boş analiz.|Blank analysis for your own item.'][i], [12, 44, 10, 13, 10, 14, 15, 17], 'P', 'G') for i in range(6)]
    ry = k.sayfa('Rayiç', 'Rayiç listesi|Basic price list', 'Malzeme, işçilik, makine ve nakliye fiyatları; kaynağı ve tarihiyle. Bütün analizler buradan okur.|Material, labour, plant and transport prices with source and date. Every analysis reads from here.', [11, 20, 46, 10, 15, 44, 13, 13, 34])
    ic = k.sayfa('İşçilik maliyeti', 'İşçilik maliyeti|Labour cost', 'Brüt ücretten işverene günlük maliyete: SGK, işsizlik, kıdem, yol, yemek ve fiilen çalışılan gün.|From gross wage to the employer’s cost per day worked.', [30, 14, 14, 14, 14, 14, 14, 14, 15, 16])
    mk = k.sayfa('Makine maliyeti', 'Makine maliyeti|Plant cost', 'Amortisman, faiz, bakım, yakıt ve operatörden günlük makine bedeli.|Daily plant cost from depreciation, interest, maintenance, fuel and operator.', [30, 15, 13, 13, 12, 12, 12, 13, 13, 13, 14, 14, 14, 15])
    tk = k.sayfa('Teklif karşılaştırma', 'Tedarikçi teklifi karşılaştırma|Comparing supplier quotes', 'Vade, nakliye ve iskontoyu peşin ve şantiye teslim fiyata indirger.|Brings payment terms, delivery and discount to a cash price delivered to site.', [34, 14, 11, 14, 12, 12, 16, 16, 12, 30])

    # Rayiç
    ry.yaz('A5:C5', 'Fiyatların geçerli olduğu tarih|Prices valid at', b=True, kutu=True, zemin=ACIK); ry.yaz('D5', T(2026, 12, 1) if ornek else '=TODAY()', inp=True, sabit=True, fmt=TARIH, al='center'); ry.yaz('E5:F5', 'Kaç günden eski fiyat işaretlensin?|Flag prices older than (days)', b=True, kutu=True, zemin=ACIK); ry.yaz('G5', 90, inp=True, sabit=True, al='center'); ry.yuk(5, 20)
    IS, MS = "'İşçilik maliyeti'!", "'Makine maliyeti'!"
    bag = {'@usta': f'={IS}$J$14', '@yrd': f'={IS}$J$15', '@vinc': f'={MS}$N$7', '@vib': f'={MS}$N$8'}
    RY = ry.tablo(7, [('kod', 'Kod|Code', 'g', 'c'), ('tur', 'Tür|Type', ('l', TUR), None), ('ad', 'Tanım|Description', 'g', None), ('br', 'Birim|Unit', 'g', 'c'), ('fi', 'Fiyat (TL, KDV hariç)|Price excl. VAT', 'g', PARA), ('kay', 'Kaynak|Source', 'g', None), ('tar', 'Fiyat tarihi|Dated', 'g', TARIH), ('yas', 'Yaşı (gün)|Age (days)', '=IF([tar]="","",$D$5-[tar])', '0'),
                      ('uy', 'Kontrol|Check', '=IF([kod]="","",IF(COUNTIF([kod:],[kod])>1,"Kod iki kez yazılmış / Duplicate code",IF(N([fi])<=0,"Fiyat yok / No price",IF([tar]="","Tarih yok / No date",IF([yas]>$G$5,"Fiyat eski, güncelleyin / Out of date","")))))', 'u')], 120,
                  [(a, TUR[b], c, d, bag.get(e, e), f, T(2026, 11, 20 + i % 8) if i != 5 else T(2026, 8, 14)) for i, (a, b, c, d, e, f) in enumerate(RAYIC)], suz=True)
    k.dondur(ry, 'D8', 7)

    # İşçilik
    ic.bolum(5, 'Ortak kabuller|Common settings', 'A', 'D')
    for i, (m, v, f) in enumerate([('İşveren SGK payı|Employer social security', .2175, YUZ2), ('İşveren işsizlik payı|Employer unemployment', .02, YUZ2), ('Kıdem ve izin karşılığı|Severance and leave accrual', .0833, YUZ2), ('Aylık fiilî çalışma günü|Days actually worked a month', 24, '0'), ('Yuvarlama (TL)|Round to', 50, '0')]):
        ic.yaz(f'A{6+i}:C{6+i}', m, kutu=True, zemin=ACIK); ic.yaz(f'D{6+i}', v, inp=True, sabit=True, fmt=f, al='center')
    ic.yaz('E6:J10', iki('Oranlar 2026 yılı içindir: %12 malullük ve yaşlılık, %7,5 genel sağlık, %2,25 kısa vadeli sigorta, %2 işsizlik. Teşvikten yararlanıyorsanız SGK payını düşürün. Fiilî gün, hafta tatili ve yağışlı günler çıktıktan sonra kalan gündür.|Rates are for 2026. Reduce the social security share if you receive an incentive. Days worked exclude weekly rest and rain days.'), boy=8.5, renk=GRI, sar=True, dik='top')
    ic.tablo(13, [('ad', 'Meslek|Trade', 'g', None), ('br', 'Brüt aylık ücret (TL)|Gross monthly wage', 'g', PARA), ('sgk', 'SGK ve işsizlik|Social security', '=IF([br]="","",[br]*($D$6+$D$7))', PARA), ('kid', 'Kıdem, izin|Severance, leave', '=IF([br]="","",[br]*$D$8)', PARA), ('yem', 'Yemek, yol (aylık)|Meals, travel', 'g', PARA), ('bar', 'Barınma ve diğer|Lodging, other', 'g', PARA),
                  ('top', 'Aylık maliyet|Monthly cost', '=IF([br]="","",SUM([br]:[bar]))', PARA), ('gun', 'Günlük maliyet|Cost per day', '=IF(OR([br]="",$D$9=0),"",[top]/$D$9)', PARA), ('kat', 'Maliyet ÷ brüt|Cost ÷ gross', '=IF([br]="","",[top]/[br])', '0.00'), ('ray', 'Rayice giden günlük (TL)|Day rate used', '=IF([gun]="","",ROUND([gun]/$D$10,0)*$D$10)', PARA)], 10,
             [('Usta / Tradesman', 56000, 7000, 3000), ('Yardımcı / Helper', 33030, 6200, 3000), ('Kalfa / Foreman', 72000, 7000, 3000), ('Operatör / Operator', 68000, 7000, 3000)])
    # Makine
    mk.tablo(6, [('ad', 'Makine|Plant', 'g', None), ('al', 'Satın alma bedeli (TL)|Purchase price', 'g', TAM), ('hur', 'Hurda değeri|Salvage', 'g', YUZ), ('omr', 'Ömrü (yıl)|Life (years)', 'g', '0'), ('gun', 'Yılda çalışma günü|Days a year', 'g', '0'), ('fa', 'Yıllık faiz|Interest', 'g', YUZ), ('bak', 'Yıllık bakım|Maintenance', 'g', YUZ), ('yak', 'Günlük yakıt/enerji (TL)|Fuel per day', 'g', PARA), ('ope', 'Operatör (TL/gün)|Operator', 'g', PARA),
                 ('am', 'Amortisman/gün|Depreciation', '=IF(OR(N([al])=0,N([omr])*N([gun])=0),"",[al]*(1-N([hur]))/([omr]*[gun]))', PARA), ('fg', 'Faiz/gün|Interest per day', '=IF([am]="","",[al]*(1+N([hur]))/2*N([fa])/[gun])', PARA), ('bg', 'Bakım/gün|Maintenance per day', '=IF([am]="","",[al]*N([bak])/[gun])', PARA), ('tp', 'Günlük maliyet|Cost per day', '=IF([am]="","",[am]+[fg]+[bg]+N([yak])+N([ope]))', PARA), ('ray', 'Rayice giden (TL)|Rate used', '=IF([tp]="","",ROUND([tp],-1))', PARA)], 10,
             [('Kule vinç, 6 t / Tower crane, 6 t', 7500000, .25, 12, 260, .30, .05, 900, '=' + IS + '$J$17'), ('Vibratör / Poker vibrator', 28000, .05, 3, 180, .30, .15, 60, None)])
    mk.dipnot(18, 'Faiz, ortalama bağlı sermaye üzerinden hesaplanır: bedel × (1 + hurda) ÷ 2. Kiralık makinede bu tabloyu atlayıp kira bedelini doğrudan rayiç listesine yazın.|Interest is on average capital: price × (1 + salvage) ÷ 2. For hired plant skip this table and enter the hire rate in the price list.')
    # Teklifler
    tk.yaz('A5:C5', 'Karşılaştırılan malzeme ve miktar|Material and quantity', b=True, kutu=True, zemin=ACIK); tk.yaz('D5:G5', 'Seramik duvar karosu 30×60 / Wall tile 30×60', inp=True); tk.yaz('H5', 1350, inp=True, fmt=TAM, al='center'); tk.yaz('A6:C6', 'Aylık vade farkı|Monthly cost of credit', b=True, kutu=True, zemin=ACIK); tk.yaz('D6', .03, inp=True, sabit=True, fmt=YUZ, al='center')
    TT = tk.tablo(8, [('ad', 'Tedarikçi|Supplier', 'g', None), ('fi', 'Liste fiyatı|List price', 'g', PARA), ('is', 'İskonto|Discount', 'g', YUZ), ('nk', 'Nakliye (toplam TL)|Delivery, total', 'g', PARA), ('va', 'Vade (gün)|Terms (days)', 'g', '0'), ('te', 'Teslim (gün)|Lead time', 'g', '0'), ('net', 'Şantiye teslim fiyat|Delivered price', '=IF([fi]="","",[fi]*(1-N([is]))+IF(N($H$5)=0,0,N([nk])/$H$5))', PARA), ('pes', 'Peşin eşdeğeri|Cash equivalent', '=IF([net]="","",[net]/(1+$D$6)^(N([va])/30))', PARA), ('sir', 'Sıra|Rank', '=IF([pes]="","",RANK([pes],[pes:],1))', 'c'), ('n', 'Not|Note', 'g', None)], 8,
                  [('Tedarikçi A / Supplier A', 520, .10, 13500, 30, 7, 'Ton farkı garantisi var / Shade guarantee'), ('Tedarikçi B / Supplier B', 485, .02, 0, 0, 14, 'Şantiye teslim / Delivered'), ('Tedarikçi C / Supplier C', 560, .12, 20000, 90, 3, None)])
    tk.renk(f'A{TT.r1}:J{TT.r2}', f'$I{TT.r1}=1', IYI)

    # Analizler
    bul = lambda c, r: f'=IF($A{r}="","",IFERROR(INDEX({RY(c)},MATCH($A{r},{RY("kod")},0)),"?"))'
    for s, d in zip(sy, ANALIZ):
        d = d or (None,) * 5 + ([], [], [], [], .03)
        for r, m, v, o in ((5, 'Poz no|Item no', d[0], {}), (6, 'Yapılacak iş|Work', d[1], {}), (7, 'Kapsam|Scope', d[4], {})):
            s.yaz(f'A{r}', m, b=True, kutu=True, zemin=ACIK, sar=True, boy=8.5); s.yaz(f'B{r}:{"B" if r == 5 else "H"}{r}', v, inp=True, sar=True)
        s.yaz('C5:D5', 'Ölçü birimi|Unit', b=True, kutu=True, zemin=ACIK, boy=8.5); s.yaz('E5', d[2], inp=True, al='center'); s.yaz('F5:G5', 'Ekibin günlük üretimi|Crew output a day', b=True, kutu=True, zemin=ACIK, boy=8.5, sar=True); s.yaz('H5', d[3], inp=True, fmt='#,##0.##', al='center', b=True)
        s.yuk(5, 24); s.yuk(6, 24); s.yuk(7, 34)
        s.baslik(9, ['Rayiç kodu|Code', 'Tanım|Description', 'Birim|Unit', 'Net miktar / kişi|Net qty / people', 'Fire|Waste', 'Birim başına|Per unit', 'Rayiç (TL)|Basic price', 'Tutar (TL)|Amount'])
        r = 10; top = {}
        for ad, bas, n, veri in (('mal', 'Malzeme|Material', 8, d[5]), ('isc', 'İşçilik (kişi ÷ günlük üretim)|Labour (people ÷ output)', 5, d[6]), ('mak', 'Makine (adet ÷ günlük üretim)|Plant (number ÷ output)', 4, d[7]), ('nak', 'Nakliye ve taşıma|Transport and handling', 2, d[8])):
            s.yaz(f'A{r}:H{r}', bas, b=True, zemin='DCE6EE', kutu=True, boy=9); r += 1; r1 = r
            for i in range(n):
                v = veri[i] if i < len(veri) else (None, None, None); gun = ad in ('isc', 'mak')
                s.yaz(f'A{r}', v[0], inp=True, al='center', boy=9); s.yaz(f'B{r}', bul('ad', r), kutu=True, boy=9, sar=True); s.yaz(f'C{r}', bul('br', r), kutu=True, boy=9, al='center'); s.yaz(f'D{r}', v[1], inp=True, fmt='#,##0.####', boy=9)
                s.yaz(f'E{r}', v[2] if len(v) > 2 else None, inp=not gun and ad == 'mal', fmt=YUZ, kutu=True, boy=9)
                s.yaz(f'F{r}', f'=IF(OR(A{r}="",D{r}=""),"",' + (f'IF(N($H$5)>0,D{r}/$H$5,""))' if gun else f'D{r}*(1+N(E{r})))'), fmt='#,##0.0000', kutu=True, boy=9)
                s.yaz(f'G{r}', bul('fi', r), fmt=PARA, kutu=True, boy=9); s.yaz(f'H{r}', f'=IF(OR(F{r}="",NOT(ISNUMBER(G{r}))),"",F{r}*G{r})', fmt=PARA, kutu=True, boy=9); r += 1
            if ad == 'mak':
                s.yaz(f'A{r}:C{r}', 'El aletleri ve küçük makine (işçiliğin yüzdesi)|Hand tools (share of labour)', kutu=True, boy=9); s.yaz(f'D{r}', d[9], inp=True, sabit=True, fmt=YUZ, boy=9); s.yaz(f'E{r}:G{r}', None, kutu=True); s.yaz(f'H{r}', f'=IF({top["isc"]}="","",N(D{r})*{top["isc"]})', fmt=PARA, kutu=True, boy=9); r += 1
            s.yaz(f'A{r}:G{r}', 'Ara toplam|Subtotal', al='right', kutu=True, boy=9, b=True); s.yaz(f'H{r}', f'=IF(N($H$5)>0,SUM(H{r1}:H{r-1}),"")' if ad == 'isc' else f'=SUM(H{r1}:H{r-1})', fmt=PARA, kutu=True, b=True, boy=9); top[ad] = f'H{r}'; r += 1
        r0 = r; h = lambda f: f'=IF({top["isc"]}="","",{f})'
        for m, orn, f, kal in (('Doğrudan maliyet|Direct cost', None, h('+'.join(top.values())), True), ('Genel gider|Overheads', .15, h(f'D{r+1}*H{r}'), False), ('Yüklenici kârı|Profit', .10, h(f'D{r+2}*H{r}'), False), ('BİRİM FİYAT (KDV hariç, TL)|UNIT RATE (excl. VAT)', None, h(f'H{r}+H{r+1}+H{r+2}'), True)):
            z = 'CFE8E5' if m.startswith('BİR') else None
            s.yaz(f'A{r}:C{r}', m, b=kal, kutu=True, zemin=z); s.yaz(f'D{r}', orn, inp=orn is not None, sabit=True, fmt=YUZ, kutu=True, zemin=z if orn is None else None); s.yaz(f'E{r}:G{r}', None, kutu=True, zemin=z); s.yaz(f'H{r}', f, b=kal, fmt=PARA, kutu=True, zemin=z, boy=12 if z else 9.5, renk=CAM if z else '1B2733'); s.yuk(r, 24 if z else 17); r += 1
        s.yaz(f'A{r}:H{r}', '=IF($A$10&$A$11="","",IF(N($H$5)>0,IF(COUNTIF(G10:G%d,"?")>0,"Rayiç listesinde olmayan kod var / Code not in the price list",""),"Günlük üretim girilmedi: birim fiyat hesaplanmaz / No output entered: rate is not calculated"))' % (r0 - 1), renk='B3261E', boy=9)
        r += 1; s.bolum(r, 'Duyarlılık: ne değişirse birim fiyat ne olur?|Sensitivity: what moves the rate'); r += 1
        s.baslik(r, ['Durum|Case', 'Değişen kabul|Changed assumption', 'Birim|Unit', 'Değişim|Change', '', '', 'Birim fiyat (TL)|Unit rate', 'Fark (TL)|Difference']); s.ws.merge_cells(f'D{r}:F{r}')
        gk = f'(1+$D${r0+1}+$D${r0+2})'
        for i, (m, v, ne) in enumerate([('Günlük üretim düşerse|Lower daily output', -.25, 'v'), ('Günlük üretim artarsa|Higher daily output', .10, 'v'), ('Malzeme fiyatı artarsa|Material prices rise', .10, 'm'), ('İşçilik ücreti artarsa|Wages rise', .20, 'i')]):
            r += 1; s.yaz(f'A{r}', i + 1, al='center', kutu=True, zemin=ACIK); s.yaz(f'B{r}', m, kutu=True, boy=9); s.yaz(f'C{r}', '%', kutu=True, al='center'); s.yaz(f'D{r}:F{r}', v, inp=True, sabit=True, fmt='+0%;-0%', al='center')
            mal, isc, mak, nak = top['mal'], top['isc'], top['mak'], top['nak']
            f = {'v': f'({mal}+{nak}+({isc}+{mak})/(1+D{r}))', 'm': f'({mal}*(1+D{r})+{isc}+{mak}+{nak})', 'i': f'({mal}+{nak}+{isc}*(1+D{r})*(1+N(D{int(mak[1:])-1}))+{mak}-H{int(mak[1:])-1})'}[ne]
            s.yaz(f'G{r}', f'=IF(OR(H{r0+3}="",D{r}<=-1),"",{f}*{gk})', fmt=PARA, kutu=True, b=True); s.yaz(f'H{r}', f'=IF(G{r}="","",G{r}-H{r0+3})', fmt='+#,##0.00;-#,##0.00', kutu=True)
        s.imza(r + 2, [(('A', 'B'), 'Hazırlayan|Prepared by'), (('C', 'F'), 'Kontrol eden|Checked by'), (('G', 'H'), 'Onaylayan|Approved by')], 34)
        s.ws.page_setup.fitToHeight = 1; s.liste(f'A11:A{r0-1}', '=' + RY('kod'))
        k.hucre = dict(BF=f'H{r0+3}', DM=f'H{r0}', DUSUK=f'G{r-3}', FARK=f'H{r-3}', **{a.upper(): b for a, b in top.items()})
    H = k.hucre
    # Özet
    oz.baslik(5, ['Poz no|Item', 'İmalat|Work', 'Birim|Unit', 'Malzeme|Material', 'İşçilik|Labour', 'Makine|Plant', 'Nakliye|Transport', 'Doğrudan maliyet|Direct cost', 'Genel gider + kâr|Overheads + profit', 'BİRİM FİYAT|UNIT RATE', 'Miktar|Quantity', 'Teklif tutarı|Amount', 'İşçilik payı|Labour share'])
    MIKT = [1250, 4100, 2600, 620]
    for i in range(6):
        r, a = 6 + i, f"'Analiz {i+1}'!"; bos = f'{a}$H$5=""'
        for c, ref in (('A', '$B$5'), ('B', '$B$6'), ('C', '$E$5')): oz.yaz(f'{c}{r}', f'={a}{ref}&""', kutu=True, boy=9, al='center' if c != 'B' else None, sar=c == 'B')
        for c, h in zip('DEFGH', ('MAL', 'ISC', 'MAK', 'NAK', 'DM')): oz.yaz(f'{c}{r}', f'=IF({bos},"",{a}{H[h]})', fmt=PARA, kutu=True, boy=9)
        oz.yaz(f'I{r}', f'=IF({bos},"",J{r}-H{r})', fmt=PARA, kutu=True, boy=9); oz.yaz(f'J{r}', f'=IF({bos},"",ROUND({a}{H["BF"]},2))', fmt=PARA, kutu=True, b=True, renk=CAM); oz.yaz(f'K{r}', MIKT[i] if i < 4 else None, inp=True, fmt=MIK, boy=9)
        oz.yaz(f'L{r}', f'=IF(OR(J{r}="",K{r}=""),"",J{r}*K{r})', fmt=PARA, kutu=True, boy=9); oz.yaz(f'M{r}', f'=IF(N(H{r})=0,"",E{r}/H{r})', fmt=YUZ, kutu=True, boy=9); oz.yuk(r, 26)
    oz.yaz('A12:K12', 'TEKLİF TOPLAMI (KDV hariç)|TOTAL (excl. VAT)', b=True, al='right', kutu=True, zemin='DCE6EE'); oz.yaz('L12', '=SUM(L6:L11)', b=True, fmt=PARA, kutu=True, zemin='DCE6EE')
    oz.grafik('A14', 'cubuk', 'Doğrudan maliyetin dağılımı (TL/birim) / Direct cost breakdown', [(oz, f'{c}5:{c}9') for c in 'DEFG'], (oz, 'A6:A9'), 'Poz no / Item', '', w=26, h=9, yigin=True, fmt=TAM)
    k.uyari('Rayiç listesindeki uyarılar|Warnings in the price list', f'=SUMPRODUCT(--(LEN({RY("uy")})>0))')
    k.uyari('Listede olmayan kod kullanan analiz satırları|Analysis rows with an unknown code', '=' + '+'.join(f"COUNTIF('Analiz {i+1}'!G10:G40,\"?\")" for i in range(6)))
    k.adim = ['“İşçilik maliyeti” ve “Makine maliyeti” sayfalarında günlük maliyetleri çıkarın.|Work out day rates on the labour and plant sheets.', 'Rayiç listesine malzeme, işçilik, makine ve nakliye fiyatlarını kaynağı ve tarihiyle girin.|Enter all basic prices with source and date.', 'Analiz sayfasında pozu, birimi, kapsamı ve ekibin gerçek günlük üretimini yazın.|On an analysis sheet enter the item, unit, scope and real daily output.', 'Rayiç kodlarını listeden seçin; malzemede net miktarı ve fireyi, işçilikte kişi sayısını girin.|Pick codes from the list; enter net quantity and waste for material, people for labour.', 'Genel gider ve kâr oranını belirleyin, duyarlılık bölümünde riskli durumu okuyun.|Set overheads and profit, then read the risk cases in the sensitivity section.', 'Yeni poz için boş analiz sayfasını kullanın; daha fazlası gerekirse sayfayı kopyalayın.|Use a blank analysis for a new item, or copy a sheet for more.']
    k.dayanak = ['Genel gider ve kâr doğrudan maliyet üzerinden hesaplanır. Kamu birim fiyatlarında ikisinin toplamı %25 alınır; örnekte %15 + %10.|Overheads and profit are taken on direct cost. Turkish public rates use 25% in total; the example splits it 15% + 10%.', 'Rayiçler temsilîdir ve KDV hariçtir. İşçilik oranları 2026 yılı içindir.|Prices are illustrative and exclude VAT. Labour percentages are for 2026.', 'Fire malzeme miktarına eklenir, fiyata değil.|Waste is added to the quantity, not to the price.']
    return k
