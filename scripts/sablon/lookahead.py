"""Üç haftalık detay plan: 18 iş günlük plan, ekip kapasitesi, engel listesi, haftalık taahhüt ve PPC."""
from datetime import date as T, timedelta as D
from .ortak import *

EKIP = [('Kalıp / Formwork', 18), ('Demir / Rebar', 12), ('Beton / Concrete', 8), ('Duvar / Blockwork', 10), ('Mekanik / Mechanical', 6), ('Elektrik / Electrical', 6)]
ENG = ['Sözleşme-ek iş / Contract', 'Proje / Design', 'Onay / Submittal', 'RFI / RFI', 'Malzeme / Material', 'Ekip / Labour', 'Makine / Plant', 'Ön iş / Previous work', 'Alan / Space']
NED = ['Ön iş bitmedi / Previous work', 'Malzeme gelmedi / Material', 'Proje-RFI / Design-RFI', 'Ekip eksik / Labour', 'Makine / Plant', 'Hava / Weather', 'Onay-denetim / Inspection', 'Kötü tahmin / Bad estimate', 'Öncelik değişti / Reprioritised']
GUN = ['Pt|Mo', 'Sa|Tu', 'Ça|We', 'Pe|Th', 'Cu|Fr', 'Ct|Sa']

def kur(ornek):
    k = Kitap('uc-haftalik-detay-plan-sablonu', 'C-307', 'Üç haftalık detay plan', 'Three-week look-ahead plan', 'Önümüzdeki 18 iş gününü ekip ekip planlayın, engelleri önceden kaldırın, haftalık sözleri ve tutulma oranını (PPC) izleyin. / Plan the next 18 working days crew by crew, clear constraints ahead of time and track weekly promises and PPC.', ornek)
    pl = k.sayfa('Plan', 'Üç haftalık plan|Look-ahead', 'Çalışılacak günlere x yazın. Açık engeli olan iş “hazır değil” görünür.|Mark working days with x. An activity with an open constraint shows as not ready.', [11, 44, 16, 22, 8] + [5.6] * 18 + [8, 12, 12, 10, 26])
    ek = k.sayfa('Ekip kapasitesi', 'Ekip kapasitesi ve çakışma|Crew capacity and clashes', 'Ekip başına günlük yük. Kapasiteyi aşan gün kırmızı görünür.|Daily load per crew. Days over capacity turn red.', [26, 11] + [6.2] * 18 + [12, 12], 'L', 'H')
    en = k.sayfa('Engel listesi', 'Engel listesi|Constraint log', 'İşin başlaması için eksik olan her şey: proje, onay, malzeme, ekip, alan.|Everything the work still needs: design, approval, material, crew, space.', [11, 11, 36, 22, 40, 24, 13, 13, 13, 12, 34])
    hf = k.sayfa('Haftalık taahhüt', 'Haftalık taahhüt listesi|Weekly work plan', 'O hafta bitirme sözü verilen işler. Hafta sonunda bitti mi, bitmediyse neden, yazılır.|Work promised for the week. At week end record whether it was finished, and if not why.', [11, 13, 11, 40, 22, 12, 9, 12, 12, 26, 36, 32])
    pp = k.sayfa('PPC', 'Tutulan söz oranı|Percent plan complete', 'Haftalık PPC, dört haftalık ortalama ve bitmeyen işlerin nedenleri.|Weekly PPC, four-week average and reasons for missed work.', [14, 16, 16, 14, 16, 16, 16], 'P', 'C')
    fr = k.sayfa('Haftalık form', 'Haftalık iş listesi|Weekly work sheet', 'Seçilen haftanın sözleri; toplantıda imzalanıp ekiplere verilir.|Promises for the chosen week, signed at the meeting and handed to crews.', [8, 11, 42, 22, 12, 9, 14, 26], 'P', 'C')

    pl.yaz('A5:B5', 'Başlangıç (pazartesi)|Start (Monday)', b=True, kutu=True, zemin=ACIK); pl.yaz('C5:D5', T(2027, 1, 4) if ornek else '=TODAY()-WEEKDAY(TODAY(),2)+1', inp=True, sabit=True, fmt=TARIH, al='center', b=True)
    pl.yaz('F5:W5', '=IF($C$5="","Tarih girin / Enter a date",IF(WEEKDAY($C$5,2)<>1,"Başlangıç pazartesi değil / Start is not a Monday",""))', renk='B3261E', b=True); pl.yuk(5, 20)
    for i in range(3): a, b = L(6 + i * 6), L(11 + i * 6); pl.yaz(f'{a}6:{b}6', f'="Hafta / Week "&TEXT(DAY($C$5+{7*i}),"00")&"."&TEXT(MONTH($C$5+{7*i}),"00")&" – "&TEXT(DAY($C$5+{7*i+5}),"00")&"."&TEXT(MONTH($C$5+{7*i+5}),"00")', b=True, al='center', zemin='DCE6EE', kutu=True, boy=8.5)
    pl.ws.freeze_panes = 'C8'; pl.ws.print_title_rows = '1:7'
    v = [('Döşeme kalıbı / Slab formwork', 'B / L4', EKIP[0][0], 18, range(4)), ('Döşeme donatısı / Slab rebar', 'B / L4', EKIP[1][0], 12, range(4, 7)), ('Tesisat boruları / Services in slab', 'B / L4', EKIP[5][0], 4, range(5, 7)), ('Döşeme betonu / Slab pour', 'B / L4', EKIP[2][0], 8, (7,)),
         ('Kolon ve perde donatısı / Column and wall rebar', 'B / L5', EKIP[1][0], 10, range(9, 12)), ('Kolon ve perde kalıbı / Column and wall forms', 'B / L5', EKIP[0][0], 14, range(11, 15)), ('Kolon ve perde betonu / Column and wall pour', 'B / L5', EKIP[2][0], 6, (15,)), ('Döşeme kalıbı / Slab formwork', 'A / L6', EKIP[0][0], 12, range(13, 18)), ('Gazbeton duvar / AAC walls', 'B / L1', EKIP[3][0], 8, range(0, 9)), ('Mekanik ana hatlar / Mechanical risers', 'B / L1', EKIP[4][0], 6, range(9, 16))]
    gk = [f'g{i}' for i in range(18)]
    veri = [dict(ad=a, bo=b, ek=c, n=d, **{f'g{i}': 'x' for i in e}) for a, b, c, d, e in v]
    A = pl.tablo(7, [('no', 'İş no|ID', 'n:LA-00', 'c'), ('ad', 'Faaliyet|Activity', 'g', None), ('bo', 'Bölge|Area', 'g', 'c'), ('ek', 'Ekip|Crew', 'g', None), ('n', 'Kişi|People', 'g', '0')] + [(g, GUN[i % 6], 'g', 'c') for i, g in enumerate(gk)] +
                 [('gs', 'İş günü|Days', '=IF([ad]="","",COUNTIF([g0]:[g17],"x"))', SAY), ('ba', 'Başlangıç|Start', '=IF(N([gs])=0,"",INDEX(@TAR,MATCH("x",[g0]:[g17],0)))', TARIH), ('bi', 'Bitiş|Finish', '=IF(N([gs])=0,"",LOOKUP(2,1/([g0]:[g17]="x"),@TAR))', TARIH), ('ae', 'Açık engel|Open constraints', '=IF([ad]="","",@ENG)', SAY), ('uy', 'Durum|Status', '=IF([ad]="","",IF(N([gs])=0,"Gün işaretlenmedi / No days marked",IF([ek]="","Ekip yok / No crew",IF(N([ae])>0,"Hazır değil / Not ready",""))))', 'u')], 40, veri)
    r = A.r2 + 1   # başlıkta gün adı ve tarih
    for i, g in enumerate(gk):
        h = A.h(g); c = pl.ws[f'{h}7']; c.value = f'=CHOOSE({i%6+1},"Pt","Sa","Ça","Pe","Cu","Ct")&CHAR(10)&TEXT(DAY($C$5+{i//6*7+i%6}),"00")&"."&TEXT(MONTH($C$5+{i//6*7+i%6}),"00")'; c.font = Font(name=F, size=8, bold=True, color='FFFFFF')
    pl.yuk(7, 40)
    pl.renk(f'F{A.r1}:W{A.r2}', f'AND(F{A.r1}="x",N($AA{A.r1})>0)', ORTA); pl.renk(f'F{A.r1}:W{A.r2}', f'F{A.r1}="x"', '9FD3CC'); pl.liste(f'F{A.r1}:W{A.r2}', ['x']); pl.renk(f'AB{A.r1}:AB{A.r2}', f'$AB{A.r1}=""', 'FFFFFF')
    pl.yaz(f'A{r}:E{r}', 'Günlük toplam kişi|People per day', b=True, al='right', kutu=True, zemin='DCE6EE')
    for g in gk: h = A.h(g); pl.yaz(f'{h}{r}', f'=SUMIF({h}{A.r1}:{h}{A.r2},"x",$E{A.r1}:$E{A.r2})', b=True, fmt=SAY, al='center', kutu=True, zemin='DCE6EE', boy=8.5)
    pt = pl.ref('C5'); TAR = '(' + pt + '+{' + ','.join(str(i // 6 * 7 + i % 6) for i in range(18)) + '})'

    # Engel listesi
    E = en.tablo(5, [('no', 'Engel no|ID', 'n:E-00', 'c'), ('is', 'İş no|Activity', ('l', '=' + A('no')), 'c'), ('ad', 'Faaliyet|Activity name', f'=IF([is]="","",IFERROR(INDEX({A("ad")},MATCH([is],{A("no")},0))&" · "&INDEX({A("bo")},MATCH([is],{A("no")},0)),""))', None), ('tu', 'Tür|Type', ('l', ENG), None), ('ac', 'Eksik olan|What is missing', 'g', None), ('ki', 'Kaldıracak kişi|Owner', 'g', None),
                     ('ge', 'Gereken tarih|Needed by', f'=IF([is]="","",IFERROR(INDEX({A("ba")},MATCH([is],{A("no")},0)),""))', TARIH), ('so', 'Söz verilen|Promised', 'g', TARIH), ('ka', 'Kalktı|Cleared on', 'g', TARIH), ('gf', 'Pay (gün)|Margin (days)', '=IF(OR([ge]="",AND([ka]="",[so]="")),"",[ge]-IF([ka]<>"",[ka],[so]))', '0;[Red]-0;0'),
                     ('uy', 'Kontrol|Check', '=IF([is]="","",IF([ka]<>"",IF([ka]>[ge],"İş başladıktan sonra kalktı / Cleared after start",""),IF([so]="","Tarih sözü yok / No promise date",IF([so]>[ge],"Söz, gereken tarihten geç / Promise is too late",""))))', 'u')], 80,
                 [('LA-01', ENG[4], 'Kalıp plywood ve kiriş teslimi / Plywood and beams delivery', 'Satın alma / Procurement', T(2026, 12, 30), T(2026, 12, 29)), ('LA-02', ENG[3], 'RFI-021 konsol donatısı cevabı / RFI-021 cantilever rebar reply', 'Statik proje / Structural', T(2027, 1, 6), T(2027, 1, 5)), ('LA-04', ENG[6], 'Pompa ayrılması / Pump booking', 'Şantiye şefi / Site manager', T(2027, 1, 11), None), ('LA-05', ENG[2], 'B5 donatı çizimi onayı / B5 rebar drawing approval', 'Teknik ofis / Technical office', T(2027, 1, 18), None), ('LA-10', ENG[4], 'Boru ve kelepçe siparişi / Pipe and clamp order', 'Satın alma / Procurement', T(2027, 1, 12), None), ('LA-08', ENG[7], 'A blok 5. kat dikmeleri sökülmedi / Props still in A L5', 'Kalıp ekibi / Formwork crew', None, None)], suz=True)
    for r in range(A.r1, A.r2 + 1):
        for key in ('ba', 'bi', 'ae'):
            c = pl.ws[f'{A.h(key)}{r}']; c.value = c.value.replace('@TAR', TAR).replace('@ENG', f'COUNTIFS({E("is")},$A{r},{E("ka")},"")')

    # Ekip kapasitesi
    ek.baslik(5, ['Ekip|Crew', 'Kapasite|Capacity'] + ['|'] * 18 + ['Doluluk|Load', 'Aşan gün|Days over'])
    for i in range(18): c = ek.ws.cell(5, 3 + i); c.value = f"='Plan'!{L(6+i)}7"; c.font = Font(name=F, size=8, bold=True, color='FFFFFF')
    ek.yuk(5, 40); n = 12; e1, e2 = 6, 5 + n
    for j in range(n):
        r = e1 + j; ad, kp = EKIP[j] if j < len(EKIP) else (None, None)
        ek.yaz(f'A{r}', ad, inp=True, boy=9); ek.yaz(f'B{r}', kp, inp=True, fmt='0', boy=9, al='center')
        for i in range(18): ek.yaz(f'{L(3+i)}{r}', f"=IF($A{r}=\"\",\"\",SUMIFS({A('n')},{A('ek')},$A{r},{A(gk[i])},\"x\"))", fmt=SAY, kutu=True, al='center', boy=9)
        ek.yaz(f'U{r}', f'=IF(N($B{r})=0,"",SUM(C{r}:T{r})/($B{r}*18))', fmt='0%', kutu=True, al='center', boy=9); ek.yaz(f'V{r}', f'=IF(N($B{r})=0,"",COUNTIF(C{r}:T{r},">"&$B{r}))', fmt=SAY, kutu=True, al='center', boy=9)
    ek.renk(f'C{e1}:T{e2}', f'AND($B{e1}<>"",N(C{e1})>$B{e1})', KOTU); ek.renk(f'C{e1}:T{e2}', f'N(C{e1})>0', IYI); ek.cubuk(f'U{e1}:U{e2}')
    pl.liste(f'D{A.r1}:D{A.r2}', '=' + ek.ref(f'A{e1}:A{e2}'))
    r = e2 + 2; ek.yaz(f'A{r}:B{r}', 'Kontrol|Check', b=True, kutu=True, zemin=ACIK)
    cak = f'SUM(V{e1}:V{e2})'; tan = f'SUMPRODUCT(({A("ek")}<>"")*(COUNTIF($A${e1}:$A${e2},{A("ek")})=0))'
    ek.yaz(f'C{r}:V{r}', f'=IF({tan}>0,{tan}&" işin ekibi bu listede yok / activities use a crew not listed",IF({cak}>0,{cak}&" ekip-gün kapasite üstünde / crew-days over capacity","Çakışma yok / No clash"))', b=True, kutu=True, al='left'); ek.yuk(r, 20); ek.renk(f'C{r}:V{r}', f'LEFT($C${r},1)<>"Ç"', KOTU); ek.renk(f'C{r}:V{r}', f'LEFT($C${r},1)="Ç"', IYI)
    ek.dipnot(r + 2, 'Kontrol gün bazındadır; gün içindeki saat paylaşımını ekiple netleştirin. Kapasitenin %90’ına kadar yük verin, kalanını aksaklığa bırakın.|The check is per day; agree any split of hours with the crew. Load up to about 90% of capacity and keep the rest for disruption.')

    # Haftalık taahhüt
    hv = []; gec = [(T(2026, 12, 7), [1, 1, 0, 1, 0, 1], (0, 1)), (T(2026, 12, 14), [1, 0, 1, 1, 1, 0], (0, 3)), (T(2026, 12, 21), [1, 1, 1, 0, 1, 1], (1,)), (T(2026, 12, 28), [1, 1, 1, 1, 0], (5,))]
    isl = ['Kolon donatısı / Column rebar', 'Kolon kalıbı / Column formwork', 'Döşeme kalıbı / Slab formwork', 'Döşeme betonu / Slab pour', 'Gazbeton duvar / AAC walls', 'Elektrik boruları / Conduits']; ekp = [1, 0, 0, 2, 3, 5]; mik = [(6.2, 't'), (120, 'm²'), (240, 'm²'), (46, 'm³'), (85, 'm²'), (180, 'm')]
    for h, s_, nd in gec:
        nd = iter(nd)
        for i, ok in enumerate(s_): m, b = mik[i]; hv.append((h, None, isl[i], EKIP[ekp[i]][0], m, b, m if ok else round(m * .6, 1), 'Evet / Yes' if ok else 'Hayır / No', None if ok else NED[next(nd)], None if ok else 'Ertesi haftaya alındı / Moved to next week'))
    for a, m, b in (('LA-01', 240, 'm²'), ('LA-02', 3.1, 't'), ('LA-03', 160, 'm'), ('LA-09', 90, 'm²')): i = int(a[3:]) - 1; hv.append((T(2027, 1, 4), a, v[i][0], v[i][2], m, b, None, None, None, None))
    Hk = hf.tablo(5, [('no', 'Sıra|No', 'n:0', 'c'), ('hf', 'Hafta (pazartesi)|Week (Monday)', 'g', TARIH), ('is', 'İş no|Activity', 'g', 'c'), ('ad', 'Söz verilen iş|Promised work', 'g', None), ('ek', 'Ekip|Crew', 'g', None), ('m', 'Miktar|Quantity', 'g', '#,##0.0'), ('br', 'Birim|Unit', 'g', 'c'), ('mg', 'Yapılan|Done', 'g', '#,##0.0'), ('bt', 'Bitti mi?|Finished?', ('l', EH), 'c'), ('ne', 'Bitmeme nedeni|Reason missed', ('l', NED), None), ('on', 'Alınan önlem|Action', 'g', None),
                      ('uy', 'Kontrol|Check', f'=IF([ad]="","",IF([hf]="","Hafta yok / No week",IF(WEEKDAY([hf],2)<>1,"Pazartesi değil / Not a Monday",IF(AND([bt]="",[hf]+6<{pt}),"Sonuç girilmedi / No result",IF(AND(LEFT([bt],1)="H",[ne]=""),"Neden yazılmadı / No reason",IF(AND(LEFT([bt],1)="E",[mg]<>"",N([mg])<N([m])),"Miktar tamamlanmamış / Quantity short",IF(AND([is]<>"",[bt]="",COUNTIFS({E("is")},[is],{E("ka")},"")>0),"Engeli açık işe söz verilmiş / Promised with an open constraint","")))))))', 'u')], 300, hv, suz=True)

    # PPC
    pp.yaz('A5:B5', 'İlk hafta (pazartesi)|First week (Monday)', b=True, kutu=True, zemin=ACIK, boy=8.5, sar=True); pp.yaz('C5', T(2026, 12, 7) if ornek else '=TODAY()-WEEKDAY(TODAY(),2)+1', inp=True, sabit=True, fmt=TARIH, al='center', b=True); pp.yuk(5, 26)
    w1, w2 = 11, 22
    pp.karolar(7, [(('A', 'B'), 'Son hafta PPC|Latest PPC', f'=IFERROR(LOOKUP(9.99E+307,D{w1}:D{w2}),"")', '0%'), (('C', 'D'), 'Tüm haftalar|All weeks', f'=IF(SUM(B{w1}:B{w2})=0,"",SUM(C{w1}:C{w2})/SUM(B{w1}:B{w2}))', '0%'), (('E', 'G'), 'En sık neden|Most common reason', '=IF(MAX(E25:E33)=0,"–",INDEX(A25:A33,MATCH(MAX(E25:E33),E25:E33,0)))', None)])
    pp.ws['E8'].font = Font(name=F, size=11, bold=True, color=CAM)
    pp.baslik(10, ['Hafta|Week', 'Söz verilen|Promised', 'Biten|Finished', 'PPC', '4 haftalık ort.|4-week average', 'Sonuç bekleyen|No result yet', 'Hedef|Target'])
    for i in range(12):
        r = w1 + i; f = lambda t: f'COUNTIFS({Hk("hf")},$A{r},{Hk("bt")},"{t}")'
        for c, x, fm in (('A', f'=$C$5+{7*i}', 'dd.mm'), ('B', f'={f("Evet*")}+{f("Hayır*")}', SAY), ('C', f'={f("Evet*")}', SAY), ('D', f'=IF(B{r}=0,"",C{r}/B{r})', '0%'), ('E', f'=IF(B{r}=0,"",IF(COUNT(D{r-3}:D{r})<4,"",SUM(C{r-3}:C{r})/SUM(B{r-3}:B{r})))' if i > 2 else None, '0%'), ('F', f'=COUNTIFS({Hk("hf")},$A{r},{Hk("ad")},"<>",{Hk("bt")},"")', SAY)): pp.yaz(f'{c}{r}', x, fmt=fm, kutu=True, al='center', boy=9)
        pp.yaz(f'G{r}', .8 if i == 0 else f'=G{r-1}', fmt='0%', al='center', boy=9, kutu=True, inp=i == 0, sabit=True)
    pp.renk(f'D{w1}:D{w2}', f'AND(D{w1}<>"",N(D{w1})<$G{w1})', ORTA); pp.renk(f'D{w1}:D{w2}', f'AND(D{w1}<>"",N(D{w1})>=$G{w1})', IYI)
    pp.baslik(24, ['Bitmeme nedeni|Reason missed', '', '', '', 'Adet|Count', 'Pay|Share', '']); pp.ws.merge_cells('A24:D24')
    for i, m in enumerate(NED):
        r = 25 + i; pp.yaz(f'A{r}:D{r}', m, kutu=True, boy=9); pp.yaz(f'E{r}', f'=COUNTIF({Hk("ne")},A{r})', fmt=SAY, al='center', kutu=True, boy=9); pp.yaz(f'F{r}', f'=IF(SUM(E$25:E$33)=0,"",E{r}/SUM(E$25:E$33))', fmt='0%;;', al='center', kutu=True, boy=9)
    pp.cubuk('F25:F33')
    pp.grafik('A35', 'sutun', 'PPC', [(pp, 'D10:D22'), (pp, 'G10:G22')], (pp, 'A11:A22'), 'Hafta / Week', '', 19.5, 7.5, fmt='0%')
    pp.grafik('A51', 'sutun', 'Bitmeme nedenleri / Reasons missed', [(pp, 'E24:E33')], (pp, 'A25:A33'), '', '', 19.5, 7.5, yatay=True)

    # Haftalık form
    fr.yaz('A5:B5', 'Hafta|Week', b=True, kutu=True, zemin=ACIK); fr.yaz('C5', f'={pt}', inp=True, sabit=True, fmt=TARIH, al='center', b=True); fr.yaz('D5:H5', f'="Söz verilen iş / Promised: "&COUNTIFS({Hk("hf")},$C$5,{Hk("ad")},"<>")', kutu=True, b=True, al='center'); fr.yuk(5, 20)
    fr.baslik(7, ['No', 'İş no|Activity', 'Söz verilen iş|Promised work', 'Ekip|Crew', 'Miktar|Quantity', 'Birim|Unit', 'Bitti mi?|Finished?', 'Not|Note'])
    for i in range(20):
        r = 8 + i; ix = f'_xlfn.AGGREGATE(15,6,(ROW({Hk("hf")})-{Hk.r1-1})/({Hk("hf")}=$C$5),{i+1})'
        fr.yaz(f'A{r}', i + 1, kutu=True, al='center', boy=9, zemin=ACIK)
        for c, key, fm in (('B', 'is', None), ('C', 'ad', None), ('D', 'ek', None), ('E', 'm', '#,##0.0'), ('F', 'br', None)): x = f'INDEX({Hk(key)},{ix})'; fr.yaz(f'{c}{r}', f'=IFERROR(IF({x}="","",{x}),"")', kutu=True, fmt=fm, boy=9, sar=True, al='center' if c in 'BF' else None)
        for c in 'GH': fr.yaz(f'{c}{r}', None, kutu=True)
        fr.yuk(r, 25)
    fr.imza(29, [(('A', 'C'), 'Şantiye şefi|Site manager'), (('D', 'F'), 'Ekip sorumlusu|Crew lead'), (('G', 'H'), 'Planlama|Planning')])
    k.uyari('Engeli açık ya da günü işaretlenmemiş faaliyet|Activities not ready', f'=SUMPRODUCT(--(LEN({A("uy")})>0))'); k.uyari('Kapasite üstü ekip-gün|Crew-days over capacity', f"=SUM('Ekip kapasitesi'!V{e1}:V{e2})"); k.uyari('Engel uyarıları|Constraint warnings', f'=SUMPRODUCT(--(LEN({E("uy")})>0))'); k.uyari('Haftalık taahhüt uyarıları|Weekly plan warnings', f'=SUMPRODUCT(--(LEN({Hk("uy")})>0))')
    k.adim = ['“Ekip kapasitesi” sayfasına ekipleri ve kişi sayılarını yazın.|List crews and their numbers.', '“Plan” sayfasında başlangıç pazartesisini, faaliyetleri ve ekipleri girin; çalışılacak günlere x koyun.|Enter the start Monday, activities and crews; mark days with x.', 'Her faaliyet için eksik olanı “Engel listesi”ne yazın; sorumlu ve tarih sözü alın.|For each activity log what is missing, with an owner and a promised date.', 'Yalnız engeli kalkmış işleri “Haftalık taahhüt” sayfasına alın.|Promise only work whose constraints are cleared.', 'Formu toplantıda imzalatıp ekiplere verin.|Sign the sheet at the meeting and hand it out.', 'Hafta bitince sonucu ve bitmeme nedenini yazın; PPC kendiliğinden hesaplanır.|At week end enter results and reasons; PPC follows.', 'Yeni haftada başlangıç tarihini bir hafta ileri alıp x işaretlerini kaydırın.|Each week move the start date on by one week and shift the x marks.']
    k.dayanak = ['Yöntem Son Planlayıcı (Last Planner) düzenidir: önce engel kaldırılır, sonra söz verilir. PPC = biten söz ÷ verilen söz; yarım kalan iş bitmiş sayılmaz.|The method follows the Last Planner System: clear constraints, then promise. PPC = promises kept ÷ promises made; partly done counts as not done.', 'Plan altı günlük haftaya göredir (pazartesi–cumartesi).|The plan uses a six-day week, Monday to Saturday.', '%80 PPC hedefi örnektir, kendi hedefinizi yazın.|The 80% PPC target is an example; set your own.']
    return k
