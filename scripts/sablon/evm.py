"""Kazanılmış değer dosyası: WBS ve bütçe, aylık plan, ilerleme, maliyet; göstergeler, iş sonu tahmini, kazanılmış süre."""
from datetime import date as T
from openpyxl.formatting.rule import Rule
from openpyxl.styles.differential import DifferentialStyle
from .ortak import *

AY, SAT = 24, 30
WBS = [('1.1', 'Şantiye kurulumu / Site set-up', 400, 'Şantiye şefi / Site manager', [.75, 1], [.60, .90, 1], [260, 130, 30]),
       ('1.2', 'Kazı ve iksa / Excavation and shoring', 600, 'Altyapı şefi / Groundworks', [1 / 3, 1], [.35, .90, 1], [220, 370, 60]),
       ('2.1', 'Temel / Foundations', 1200, 'Kaba yapı şefi / Structures', [None, .25, 1], [None, .25, .95, 1], [None, 340, 930]),
       ('2.2', 'Kaba yapı / Frame', 3200, 'Kaba yapı şefi / Structures', [None, None, .125, .60, .85, 1], [None, None, .05, .40, .72], [None, None, 210, 1270, 1130]),
       ('3.1', 'Duvar ve sıva / Walls and plaster', 1300, 'İnce işler şefi / Finishes', [None, None, None, None, .30, .60, .90, 1], [None, None, None, .12, .20], [None, None, None, 190, 120]),
       ('4.1', 'Tesisat / Building services', 1600, 'Tesisat şefi / Services', [None, None, None, .05, .25, .45, .65, .85, 1], [None, None, None, .04, .21], [None, None, None, 90, 300]),
       ('3.2', 'Cephe / Facade', 900, 'İnce işler şefi / Finishes', [None, None, None, None, .10, .30, .60, .90, 1], [], []),
       ('3.3', 'Kaplama ve boya / Floor, tiling, paint', 800, 'İnce işler şefi / Finishes', [None, None, None, None, None, None, .20, .60, 1], [], [])]
YON = ['Miktar ölçümü / Measured', '0/100 / 0/100', '50/50 / 50/50', 'Ağırlıklı adım / Milestones']

def kur(ornek):
    k = Kitap('kazanilmis-deger-evm-sablonu', 'C-308', 'Kazanılmış değer dosyası', 'Earned value workbook', 'İş kırılımı, bütçe, aylık plan, fiziksel ilerleme ve maliyetten; maliyet ve süre göstergelerine, iş sonu tahminine. / From work breakdown, budget, monthly plan, physical progress and cost to cost and schedule indices and the forecast at completion.', ornek)
    k.antet_girdi = [('Proje|Project', 'Örnek konut projesi / Example housing project', None), ('Tarih|Date', T(2026, 7, 31), TARIH), ('Hazırlayan|Prepared by', 'Teknik ofis / Technical office', None)]
    oz = k.sayfa('Özet', 'Kazanılmış değer özeti|Earned value summary', 'Rapor ayının göstergeleri, iş sonu tahmini ve grafikler.|Indices for the report month, forecast at completion and charts.', [16] * 8, 'P', 'C')
    wb = k.sayfa('WBS ve bütçe', 'İş kırılımı ve bütçe|Work breakdown and budget', 'Her iş paketinin bütçesi, sorumlusu ve ilerlemenin nasıl ölçüleceği.|Budget, owner and progress method for each work package.', [11, 54, 18, 16, 30, 30, 38])
    gen = [11, 38, 13] + [9.4] * AY + [11, 38]
    yap = lambda ad, en: [('A', 'O', f'{ad}: 1–12. ay|{en}: months 1–12'), ('P', 'AC', f'{ad}: 13–24. ay|{en}: months 13–24')]
    pl = k.sayfa('Plan %', 'Planlanan ilerleme|Planned progress', 'Ay sonu birikimli yüzde. Boş ay, önceki aydaki değeri korur.|Cumulative percent at month end. A blank month keeps the previous value.', gen, yaprak=yap('Planlanan ilerleme', 'Planned progress'))
    il = k.sayfa('İlerleme %', 'Fiziksel ilerleme|Physical progress', 'Sahada ölçülen birikimli yüzde. Harcanan paraya göre değil, yapılan işe göre yazılır.|Cumulative percent measured on site: work done, not money spent.', gen, yaprak=yap('Fiziksel ilerleme', 'Physical progress'))
    ml = k.sayfa('Maliyet', 'Gerçekleşen maliyet|Actual cost', 'O ayın maliyeti, iş paketine göre. Fatura tarihine değil, işin yapıldığı aya yazın.|Cost of the month by package, dated by when the work was done, not by invoice.', gen, yaprak=yap('Gerçekleşen maliyet', 'Actual cost'))
    ev = k.sayfa('EVM', 'Aylık kazanılmış değer|Monthly earned value', 'Birikimli PV, EV, AC; sapmalar, göstergeler, tahminler ve kazanılmış süre.|Cumulative PV, EV and AC; variances, indices, forecasts and earned schedule.', [11, 12] + [14] * 5 + [9, 9, 14, 14, 14, 14, 9, 10, 9, 9, 30], 'L', 'H')
    wd = k.sayfa('WBS durumu', 'İş paketi durumu|Package status', 'Rapor ayında hangi iş paketi bütçeyi ya da programı zorluyor?|Which package is straining budget or programme in the report month?', [11, 38] + [15] * 5 + [15, 9, 9, 15, 15, 32], 'L', 'H')

    wb.yaz('A5:B5', 'Projenin ilk ayı|First month', b=True, kutu=True, zemin=ACIK); wb.yaz('C5', T(2026, 3, 1) if ornek else '=DATE(YEAR(TODAY()),MONTH(TODAY()),1)', inp=True, sabit=True, fmt='mm.yyyy', al='center')
    wb.yaz('A6:B6', 'Rapor ayı (sıra no, boşsa son girilen ay)|Report month (number; blank = latest entry)', b=True, kutu=True, zemin=ACIK, boy=9); wb.yaz('C6', None, inp=True, fmt='0', al='center')
    wb.yaz('D5:F5', 'Uyarı sınırı, CPI ve SPI|Alert limit, CPI and SPI', b=True, kutu=True, zemin=ACIK, al='right'); wb.yaz('G5', .95, inp=True, sabit=True, fmt='0.00', al='left')
    wb.yaz('D6:F6', 'Beklenmedik giderler payı (BAC dışında, TL)|Contingency, outside BAC', b=True, kutu=True, zemin=ACIK, al='right'); wb.yaz('G6', 500000, inp=True, fmt=TAM, al='left')
    W = wb.tablo(8, [('ko', 'WBS kodu|Code', 'g', 'c'), ('ad', 'İş paketi|Work package', 'g', None), ('b', 'Bütçe (TL)|Budget', 'g', TAM), ('p', 'Pay|Weight', '=IF(OR([b]="",SUM([b:])=0),"",[b]/SUM([b:]))', YUZ), ('so', 'Sorumlu|Owner', 'g', None), ('yo', 'İlerleme ölçüsü|Progress method', ('l', YON), None), ('uy', 'Kontrol|Check', '=IF([ko]&[ad]="","",IF(COUNTIF([ko:],[ko])>1,"Kod 2 kez / Duplicate code",IF(N([b])<=0,"Bütçe yok / No budget",IF([yo]="","Ölçü seçilmedi / No method",""))))', 'u')], SAT, [(c, a, b * 1000, s, YON[0] if i > 0 else YON[3]) for i, (c, a, b, s, *_) in enumerate(WBS)], toplam=('b',))
    BAC = wb.ref(f'C{W.r2+1}'); bas, ESIK = wb.ref('C5'), wb.ref('G5')

    m1 = 4; ML = [L(m1 + i) for i in range(AY)]
    def matris(sy, veri, fmt, alt=None, kur_=1, uclu=None):
        """Üstte girdi, istenirse altta birikimli TL tablosu. Döner: (girdi satırları, TL satırları)."""
        def bas_(r, ucuncu):
            sy.baslik(r, ['Kod|Code', 'İş paketi|Work package', ucuncu] + ['|'] * AY)
            for i, c in enumerate(ML):
                x = sy.ws[f'{c}{r}']; x.value = f'=EDATE({bas},{i})'; x.number_format = 'mm.yy'; x.font = Font(name=F, size=8, bold=True, color='FFFFFF'); sy.yaz(f'{c}{r-1}', i + 1, al='center', boy=8, renk=GRI)
            sy.baslik(r, ['Kod|Code', 'İş paketi|Work package'], 28); sy.yuk(r, 28); sy.sabit_yuk.add(r - 1)
        def etiket(r):   # 13–24. ayların sayfasında kod ve ad sağda durur
            sy.yaz(f'AB{r}', f'=A{r}', kutu=True, al='center', boy=9); sy.yaz(f'AC{r}', f'=B{r}', kutu=True, boy=9)
        bas_(6, 'Pay|Weight' if alt else 'Toplam|Total'); g1, g2 = 7, 6 + SAT
        for j in range(SAT):
            r = g1 + j; w = W.r1 + j
            sy.yaz(f'A{r}', f'=IF({wb.ref(f"A{w}")}="","",{wb.ref(f"A{w}")})', kutu=True, al='center', boy=9); sy.yaz(f'B{r}', f'=IF({wb.ref(f"B{w}")}="","",{wb.ref(f"B{w}")})', kutu=True, boy=9)
            sy.yaz(f'C{r}', f'={wb.ref(f"D{w}")}' if alt else f'=IF($A{r}="","",SUM({ML[0]}{r}:{ML[-1]}{r}))', fmt=YUZ if alt else TAM, kutu=True, boy=9)
            etiket(r); d = veri[j] if j < len(veri) else []
            for i, c in enumerate(ML): sy.yaz(f'{c}{r}', d[i] * kur_ if i < len(d) and d[i] is not None else None, inp=True, fmt=fmt, boy=8.5)
        sy.ws.freeze_panes = 'D7'
        if not alt: return (g1, g2), None
        t0 = g2 + 3; sy.bolum(t0 - 1, alt); sy.sayfa_sonu, sy.tekrar = [t0 - 2], 4
        bas_(t0 + 1, 'Bütçe|Budget'); t1, t2 = t0 + 2, t0 + 1 + SAT
        for j in range(SAT):
            r, g, w = t1 + j, g1 + j, W.r1 + j; etiket(r)
            sy.yaz(f'A{r}', f'=A{g}', kutu=True, al='center', boy=9); sy.yaz(f'B{r}', f'=B{g}', kutu=True, boy=9); sy.yaz(f'C{r}', f'=N({wb.ref(f"C{w}")})', fmt=TAM, kutu=True, boy=8.5)
            for i, c in enumerate(ML): sy.yaz(f'{c}{r}', f'=$C{r}*IFERROR(LOOKUP(9.99E+307,${ML[0]}{g}:{c}{g}),0)', fmt=TAM, kutu=True, boy=7.5)
        r = t2 + 1; sy.yaz(f'A{r}:B{r}', 'TOPLAM|TOTAL', b=True, al='right', kutu=True, zemin=TOPLAM)
        for c in ['C'] + ML: sy.yaz(f'{c}{r}', f'=SUM({c}{t1}:{c}{t2})', b=True, fmt=TAM, kutu=True, zemin=TOPLAM, boy=7.5)
        # Azalan ya da %100'ü aşan giriş
        sy.renk(f'{ML[0]}{g1}:{ML[-1]}{g2}', f'N({ML[0]}{g1})>1', KOTU)
        sy.renk(f'{ML[1]}{g1}:{ML[-1]}{g2}', f'AND({ML[1]}{g1}<>"",{ML[1]}{g1}<MAX(${ML[0]}{g1}:{ML[0]}{g1}))', KOTU)
        return (g1, g2), (t1, t2)
    (pg, pt) = matris(pl, [w[4] for w in WBS], '0%', 'Planlanan değer, birikimli (TL)|Planned value, cumulative')
    (ig, it) = matris(il, [w[5] for w in WBS], '0%', 'Kazanılan değer, birikimli (TL)|Earned value, cumulative')
    (mg, _) = matris(ml, [w[6] for w in WBS], TAM, None, 1000)
    r = mg[1] + 1; ml.yaz(f'A{r}:B{r}', 'TOPLAM|TOTAL', b=True, al='right', kutu=True, zemin=TOPLAM)
    for c in ['C'] + ML: ml.yaz(f'{c}{r}', f'=SUM({c}{mg[0]}:{c}{mg[1]})', b=True, fmt=TAM, kutu=True, zemin=TOPLAM, boy=8.5)
    acsat = r
    q = lambda sy, r1, r2: f"'{sy.ws.title}'!${ML[0]}${r1}:${ML[-1]}${r2}"
    girdi = q(il, *ig); aylar = f"'{il.ws.title}'!${ML[0]}$5:${ML[-1]}$5"
    songir = f'SUMPRODUCT(MAX(({girdi}<>"")*{aylar}))'

    # EVM
    sat = lambda sy, r: f"'{sy.ws.title}'!${ML[0]}${r}:${ML[-1]}${r}"
    var = lambda f: f'=IF([n]>$C$5,"",{f})'
    E = ev.tablo(6, [('n', 'Sıra|No', 'n:0', 'c'), ('ay', 'Ay|Month', f'=EDATE({bas},[n]-1)', 'mm.yyyy'), ('pv', 'Planlanan (PV)|Planned value', f'=INDEX({sat(pl, pt[1]+1)},[n])', TAM), ('ev', 'Kazanılan (EV)|Earned value', f'=IF([n]>@RA,"",INDEX({sat(il, it[1]+1)},[n]))', TAM), ('ac', 'Maliyet (AC)|Actual cost', f'=IF([n]>@RA,"",SUM(INDEX({sat(ml, acsat)},1):INDEX({sat(ml, acsat)},[n])))', TAM),
                     ('cv', 'CV = EV − AC|Cost variance', '=IF([ev]="","",[ev]-[ac])', TAM), ('sv', 'SV = EV − PV|Schedule variance', '=IF([ev]="","",[ev]-[pv])', TAM), ('cpi', 'CPI', '=IF(OR([ev]="",N([ac])=0),"",[ev]/[ac])', '0.00'), ('spi', 'SPI', '=IF(OR([ev]="",N([pv])=0),"",[ev]/[pv])', '0.00'),
                     ('e1', 'EAC = BAC/CPI|Trend', f'=IF(N([cpi])=0,"",{BAC}/[cpi])', TAM), ('e2', 'EAC, kalan iş bütçeden|Remaining at budget', f'=IF([ev]="","",[ac]+{BAC}-[ev])', TAM), ('e3', 'EAC, CPI × SPI|With schedule pressure', f'=IF(OR(N([cpi])=0,N([spi])=0),"",[ac]+({BAC}-[ev])/([cpi]*[spi]))', TAM), ('va', 'VAC = BAC − EAC|Variance at completion', f'=IF([e1]="","",{BAC}-[e1])', TAM),
                     ('tc', 'TCPI', f'=IF([ev]="","",IF({BAC}-[ac]<=0,"–",({BAC}-[ev])/({BAC}-[ac])))', '0.00'), ('es', 'Kazanılmış süre (ay)|Earned schedule', '=IF([ev]="","",IF([ev]>=MAX([pv:]),MATCH(MAX([pv:]),[pv:],0),IF([ev]<INDEX([pv:],1),[ev]/INDEX([pv:],1),MATCH([ev],[pv:],1)+([ev]-INDEX([pv:],MATCH([ev],[pv:],1)))/(INDEX([pv:],MATCH([ev],[pv:],1)+1)-INDEX([pv:],MATCH([ev],[pv:],1))))))', '0.00'), ('st', 'SPI(t)', '=IF(N([es])=0,"",[es]/[n])', '0.00'), ('c3', 'CPI, son 3 ay|Last 3 months', '=IF(OR([ev]="",[n]<4),"",IFERROR(([ev]-INDEX([ev:],[n]-3))/([ac]-INDEX([ac:],[n]-3)),""))', '0.00'),
                     ('uy', 'Kontrol|Check', f'=IF([ev]="","",IF([ac]=0,"Maliyet girilmedi / No cost entered",IF(AND([n]>1,[ac]=N(@AU)),"Bu ay maliyet yok / No cost this month",IF([ev]>{BAC}+1,"EV bütçeyi aşıyor / EV exceeds budget",""))))', 'u')], AY)
    RA = f"IF(N({wb.ref('C6')})>0,{wb.ref('C6')},{songir})"
    ev.yaz('A5:B5', 'Rapor ayı|Report month', b=True, kutu=True, zemin=ACIK); ev.yaz('C5', f'={RA}', b=True, fmt='0', kutu=True, al='center'); ev.yuk(5, 18); ra = ev.ref('C5')
    for r in range(E.r1, E.r2 + 1):
        for key in ('ev', 'ac'): c = ev.ws[f'{E.h(key)}{r}']; c.value = c.value.replace('@RA', '$C$5')
        c = ev.ws[f'{E.h("uy")}{r}']; c.value = c.value.replace('@AU', '0' if r == E.r1 else f'{E.h("ac")}{r-1}')
    ev.renk(f'A{E.r1}:R{E.r2}', f'AND($A{E.r1}=$C$5,$A{E.r1}<>"")', ORTA)
    for key in ('cpi', 'spi', 'st', 'c3'): x = E.h(key); ev.renk(f'{x}{E.r1}:{x}{E.r2}', f'AND({x}{E.r1}<>"",N({x}{E.r1})<{ESIK})', KOTU)
    ev.ws.freeze_panes = 'C7'
    # Grafik verisi: gelecekteki aylar çizgide boş kalır
    g0 = E.r2 + 3; ev.bolum(g0, 'Grafik verisi|Chart data', 'A', 'F'); ev.baslik(g0 + 1, ['Ay|Month', 'PV', 'EV', 'AC', 'CPI', 'SPI'])
    for i in range(AY):
        r, x = g0 + 2 + i, E.r1 + i
        ev.yaz(f'A{r}', f'=A{x}', kutu=True, boy=8, al='center'); ev.yaz(f'B{r}', f'=IF(AND(A{x}>1,C{x}=MAX({E("pv",False)}),N(C{max(x-1,E.r1)})=C{x}),NA(),C{x})', fmt=TAM, kutu=True, boy=8)
        for c, s_ in (('C', 'ev'), ('D', 'ac'), ('E', 'cpi'), ('F', 'spi')): h = E.h(s_); ev.yaz(f'{c}{r}', f'=IF({h}{x}="",NA(),{h}{x})', fmt=TAM if c in 'CD' else '0.00', kutu=True, boy=8)
    gr = (g0 + 1, g0 + 1 + AY); ev.ws.conditional_formatting.add(f'B{gr[0]+1}:F{gr[1]}', Rule(type='expression', formula=[f'ISNA(B{gr[0]+1})'], dxf=DifferentialStyle(font=Font(color='F8FAFB'))))
    ev.grup(g0, g0 + 1 + AY)   # yalnız grafikleri besler

    # WBS durumu
    wd.yaz('A5:B5', 'Rapor ayı|Report month', b=True, kutu=True, zemin=ACIK); wd.yaz('C5', f'={ra}', b=True, fmt='0', kutu=True, al='center')
    ix = lambda sy, r1, r2: f'IF(N({ra})=0,0,INDEX({q(sy, r1, r2)},[n_],{ra}))'
    kol = [('ko', 'Kod|Code', f'=IF(INDEX({W("ko")},ROW()-6)="","",INDEX({W("ko")},ROW()-6))', 'c'), ('ad', 'İş paketi|Work package', f'=IF([ko]="","",INDEX({W("ad")},ROW()-6)&"")', None), ('b', 'Bütçe|Budget', f'=IF([ko]="","",N(INDEX({W("b")},ROW()-6)))', TAM), ('pv', 'PV', f'=IF([ko]="","",{ix(pl, *pt)})', TAM), ('ev', 'EV', f'=IF([ko]="","",{ix(il, *it)})', TAM), ('ac', 'AC', f'=IF(OR([ko]="",N({ra})=0),"",SUM(INDEX({q(ml, *mg)},[n_],1):INDEX({q(ml, *mg)},[n_],{ra})))', TAM), ('cv', 'CV', '=IF([ko]="","",[ev]-N([ac]))', TAM), ('sv', 'SV', '=IF([ko]="","",[ev]-[pv])', TAM), ('cpi', 'CPI', '=IF(OR(N([ac])=0,N([ev])=0),"",[ev]/[ac])', '0.00'), ('spi', 'SPI', '=IF(N([pv])=0,"",[ev]/[pv])', '0.00'), ('ea', 'EAC', '=IF([ko]="","",IF(N([cpi])=0,[b]+N([ac]),[b]/[cpi]))', TAM), ('va', 'VAC', '=IF([ko]="","",[b]-[ea])', TAM),
           ('uy', 'Durum|Status', f'=IF([ko]="","",IF(AND(N([ac])>0,N([ev])=0),"Maliyet var, ilerleme yok / Cost without progress",IF(AND([cpi]<>"",N([cpi])<{ESIK},[spi]<>"",N([spi])<{ESIK}),"Bütçe ve program / Cost and schedule",IF(AND([cpi]<>"",N([cpi])<{ESIK}),"Bütçe / Cost",IF(AND([spi]<>"",N([spi])<{ESIK}),"Program / Schedule","")))))', 'u')]
    kol = [(a, b, c.replace('[n_]', '(ROW()-6)') if isinstance(c, str) else c, d) for a, b, c, d in kol]
    D_ = wd.tablo(6, kol, SAT, toplam=('b', 'pv', 'ev', 'ac', 'cv', 'sv'))
    x = D_.r2 + 1; ed = {}
    for c, f in (('I', f'=IF(N(F{x})=0,"",E{x}/F{x})'), ('J', f'=IF(N(D{x})=0,"",E{x}/D{x})')): wd.yaz(f'{c}{x}', f, b=True, fmt='0.00', kutu=True, zemin=TOPLAM, boy=9)
    wd.yaz(f'K{x}', f'=SUM(K{D_.r1}:K{D_.r2})', b=True, fmt=TAM, kutu=True, zemin=TOPLAM, boy=9); wd.yaz(f'L{x}', f'=C{x}-K{x}', b=True, fmt=TAM, kutu=True, zemin=TOPLAM, boy=9)
    wd.dipnot(x + 2, 'Paket bazında toplanan EAC, toplam CPI’den bulunan EAC’den farklı çıkar; ikisinin farkı, sorunun hangi pakette toplandığını gösterir.|EAC summed by package differs from the one based on overall CPI; the gap shows where the problem sits.')

    # Özet
    v = lambda c: f'IFERROR(INDEX({E(c)},{ra}),"")'
    oz.karolar(5, [(('A', 'B'), 'CPI', f'={v("cpi")}', '0.00'), (('C', 'D'), 'SPI', f'={v("spi")}', '0.00'), (('E', 'F'), 'İş sonu tahmini EAC (TL)|Estimate at completion', f'={v("e1")}', TAM), (('G', 'H'), 'Fiziksel ilerleme|Physical progress', f'=IF(N({BAC})=0,"",N({v("ev")})/{BAC})', YUZ)])
    for a in ('A6:B6', 'C6:D6'): c = a[0]; oz.renk(a, f'AND(${c}$6<>"",N(${c}$6)<{ESIK})', KOTU); oz.renk(a, f'AND(${c}$6<>"",N(${c}$6)>={ESIK})', IYI)
    oz.bolum(8, 'Rapor ayı|Report month')
    sol = [('Rapor ayı|Report month', f'=IF(N({ra})=0,"",INDEX({E("ay")},{ra}))', 'mm.yyyy'), ('Bütçe BAC (TL)|Budget', f'={BAC}', TAM), ('Planlanan PV (TL)|Planned value', f'={v("pv")}', TAM), ('Kazanılan EV (TL)|Earned value', f'={v("ev")}', TAM), ('Maliyet AC (TL)|Actual cost', f'={v("ac")}', TAM), ('Maliyet sapması CV (TL)|Cost variance', f'={v("cv")}', TAM), ('Program sapması SV (TL)|Schedule variance', f'={v("sv")}', TAM)]
    pvson = f'MATCH(MAX({E("pv")}),{E("pv")},0)'
    sag = [('EAC, kalan iş bütçeden (TL)|EAC, remaining at budget', f'={v("e2")}', TAM), ('EAC, CPI × SPI (TL)|EAC, CPI × SPI', f'={v("e3")}', TAM), ('Bütçe farkı VAC (TL)|Variance at completion', f'={v("va")}', TAM), ('Gereken verim TCPI|To-complete index', f'={v("tc")}', '0.00'), ('Kazanılmış süre SPI(t)|Earned schedule index', f'={v("st")}', '0.00'), ('Planlanan süre (ay)|Planned duration (months)', f'=IF(MAX({E("pv")})=0,"",{pvson})', '0'), ('Tahminî süre (ay)|Forecast duration (months)', f'=IFERROR({pvson}/{v("st")},"")', '0.0')]
    for i, ((m, f, fm), (m2, f2, fm2)) in enumerate(zip(sol, sag)):
        r = 9 + i; oz.yaz(f'A{r}:B{r}', m, kutu=True, zemin=ACIK, boy=9, sar=True); oz.yaz(f'C{r}:D{r}', f, b=True, fmt=fm, kutu=True, al='right'); oz.yaz(f'E{r}:F{r}', m2, kutu=True, zemin=ACIK, boy=9, sar=True); oz.yaz(f'G{r}:H{r}', f2, b=True, fmt=fm2, kutu=True, al='right'); oz.yuk(r, 25)
    oz.bolum(17, 'Okuma|Reading')
    for i, f in enumerate((f'=IF({v("cpi")}="","",IF({v("cpi")}<1,"Yapılan her 1 TL’lik iş / Each 1 TL of work costs "&FIXED(1/{v("cpi")},2)&" TL’ye mal oluyor. / TL.","Maliyet bütçenin içinde. / Cost is within budget."))', f'=IF({v("spi")}="","",IF({v("sv")}<0,"Yapılan iş, planın / Work done is "&FIXED(-{v("sv")},0)&" TL gerisinde. / TL behind plan.","Yapılan iş plana uygun ya da ileride. / Work done is on or ahead of plan."))', f'=IF({v("tc")}="","",IF(N({v("tc")})>1.1,"Bütçeyi tutturmak için kalan işte verimin / To meet the budget, the remaining work needs an index of "&FIXED({v("tc")},2)&" olması gerekir; gerçekçi değilse tahmini güncelleyin. / or better; if that is not realistic, update the forecast.","Kalan işte gereken verim: / Index needed on the remaining work: "&IFERROR(FIXED({v("tc")},2),"–")))', f"=\"Uyarı veren iş paketi: / Packages with warnings: \"&SUMPRODUCT(--(LEN({D_('uy')})>0))")):
        oz.yaz(f'A{18+i}:H{18+i}', f, kutu=True, sar=True, al='left', boy=9.5); oz.yuk(18 + i, 28 if i < 3 else 18)
    oz.grafik('A23', 'cizgi', 'S-eğrisi / S-curve (TL)', [(ev, f'{c}{gr[0]}:{c}{gr[1]}') for c in 'BCD'], (ev, f'A{gr[0]+1}:A{gr[1]}'), 'Ay / Month', '', 23, 9, fmt='#,##0', kesik=(0,), renkler=['8A96A3', CAM, 'C2453A'])
    oz.grafik('A24', 'cizgi', 'CPI ve SPI / CPI and SPI', [(ev, f'{c}{gr[0]}:{c}{gr[1]}') for c in 'EF'], (ev, f'A{gr[0]+1}:A{gr[1]}'), 'Ay / Month', '', 23, 7.5, fmt='0.00')
    k.uyari('WBS uyarıları|WBS warnings', f'=SUMPRODUCT(--(LEN({W("uy")})>0))'); k.uyari('Azalan ya da %100’ü aşan ilerleme|Progress that falls or exceeds 100%', f"=SUMPRODUCT(--({girdi}>1),--ISNUMBER({girdi}))+SUMPRODUCT(--('{il.ws.title}'!${ML[1]}${it[0]}:${ML[-1]}${it[1]}<'{il.ws.title}'!${ML[0]}${it[0]}:${ML[-2]}${it[1]}))"); k.uyari('Planı %100’e ulaşmayan iş paketi|Packages whose plan does not reach 100%', f"=SUMPRODUCT(({W('b')}<>\"\")*(ABS('{pl.ws.title}'!${ML[-1]}${pt[0]}:${ML[-1]}${pt[1]}-'{pl.ws.title}'!$C${pt[0]}:$C${pt[1]})>1))"); k.uyari('Aylık tablo uyarıları|Monthly table warnings', f'=SUMPRODUCT(--(LEN({E("uy")})>0))')
    k.adim = ['“WBS ve bütçe” sayfasına iş paketlerini, bütçelerini ve ilerleme ölçüsünü yazın.|List packages with budget and progress method.', '“Plan %” sayfasına onaylı programdan ay sonu birikimli yüzdeleri girin ve sonra değiştirmeyin.|Enter cumulative planned percentages from the approved programme and then freeze them.', 'Her ay sonunda ölçülen ilerlemeyi “İlerleme %” sayfasına işleyin.|Each month end enter measured progress.', '“Maliyet” sayfasına o ayda yapılan işin maliyetini yazın; faturası gelmeyen işi tahakkukla ekleyin.|Enter the cost of the month’s work, accruing work not yet invoiced.', '“WBS durumu” sayfasında uyarı veren paketleri sorumlusuyla görüşün.|Discuss flagged packages with their owners.', '“Özet” sayfasını aylık rapora ekleyin.|Attach the summary to the monthly report.']
    return k
