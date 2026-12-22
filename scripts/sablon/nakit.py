"""Nakit akışı ve S-eğrisi: varsayımlar, aylık plan, tahsilat, ödeme, KDV ve finansman, vade karşılaştırması."""
from datetime import date as T
from .ortak import *

HARC = [200, 450, 800, 1200, 1500, 1500, 1300, 1000, 700, 400, 200, 100]
KAT = [('Malzeme|Materials', .40, 2, .20), ('Taşeron|Subcontract', .30, 1, .20), ('İşçilik|Labour', .15, 0, 0), ('Makine|Plant', .05, 1, .20), ('Genel gider|Overheads', .10, 0, .20)]
AY = 24

def kur(ornek):
    k = Kitap('nakit-akisi-s-egrisi-sablonu', 'C-303', 'Nakit akışı ve S-eğrisi', 'Cash flow and S-curve', 'Harcama ve hakediş planından tahsilat, ödeme, KDV ve finansman hesabına: paranın hangi ay, ne kadar yetmeyeceğini gösterir. / From the spending and billing plan to receipts, payments, VAT and financing: shows in which month cash runs short and by how much.', ornek)
    oz = k.sayfa('Özet', 'Nakit özeti|Cash summary', 'En yüksek nakit açığı, ayı, finansman gideri ve grafikler.|Peak cash need, its month, financing cost and charts.', [16] * 8, 'P', 'C')
    vs = k.sayfa('Varsayımlar', 'Varsayımlar|Assumptions', 'Sözleşme, avans, kesinti, vade, KDV ve kredi koşulları. Hesabın tamamı buradan beslenir.|Contract, advance, deductions, payment terms, VAT and credit. Everything is driven from here.', [14, 40, 16, 16, 16, 40])
    pl = k.sayfa('Aylık plan', 'Aylık harcama ve hakediş|Monthly spend and billing', 'Planlanan maliyet ve hakediş; gerçekleşen girilince hesap onu kullanır.|Planned cost and billing; once actuals are entered the model uses them.', [11, 13, 18, 18, 18, 18, 18, 18, 14, 14])
    th = k.sayfa('Tahsilat', 'Hakedişten tahsilata|From billing to receipt', 'Avans mahsubu, teminat, vergi kesintileri ve KDV tevkifatından sonra paranın geldiği ay.|The month the money arrives, after advance recovery, retention, taxes and VAT withholding.', [11, 13] + [16] * 12, 'L', 'H')
    gd = k.sayfa('Ödemeler', 'Gider ödemeleri|Payments', 'Maliyet, gider türüne göre bölünür ve kendi vadesinde KDV’siyle ödenir.|Cost is split by type and paid with VAT on its own terms.', [11, 13] + [16] * 8, 'L', 'H')
    na = k.sayfa('Nakit akışı', 'Aylık nakit akışı|Monthly cash flow', 'Açılıştan kapanışa: giriş, çıkış, KDV, faiz ve kredi limiti.|Opening to closing: cash in, cash out, VAT, interest and credit limit.', [11, 13] + [15] * 11 + [30], 'L', 'H')
    se = k.sayfa('S-eğrisi', 'S-eğrisi|S-curve', 'Birikimli plan, gerçekleşen, tahsilat ve ödeme.|Cumulative plan, actual, receipts and payments.', [11, 13] + [17] * 6, 'P', 'H')
    vd = k.sayfa('Vade', 'Ödeme vadesinin etkisi|Effect of payment terms', 'Aynı harcama, iki tahsilat gecikmesi: vadenin finansman ihtiyacına etkisi.|Same spend, two payment delays: what the terms do to the financing need.', [11, 18, 18, 18, 18, 18, 22, 32, 14])

    # Varsayımlar
    vs.bolum(5, 'Sözleşme ve tahsilat|Contract and receipts'); a = {}
    def satirlar(r, l):
        for key, m, v, f, nt in l:
            vs.yaz(f'A{r}:B{r}', m, kutu=True, zemin=ACIK, sar=True); vs.yaz(f'C{r}', v, inp=True, sabit=key not in ('bed', 'kasa', 'lim', 'ad'), fmt=f, al='right' if key != 'ad' else 'left'); vs.yaz(f'D{r}:F{r}', nt, kutu=True, renk=GRI, boy=9, sar=True); vs.yuk(r, 17); a[key] = f"N({vs.ref(f'C{r}')})"; r += 1
        return r
    r = satirlar(6, [('bas', 'İlk ay|First month', T(2027, 1, 1), 'mm.yyyy', 'Ayın ilk günü|First day of the month'), ('bed', 'Sözleşme bedeli (KDV hariç, TL)|Contract price (excl. VAT)', 10752500, TAM, 'Avans bu tutardan hesaplanır|The advance is a share of this'), ('av', 'Avans oranı|Advance', .10, YUZ, 'Avans yoksa 0|0 if none'), ('avay', 'Avansın geldiği ay|Advance received in month', 1, '0', 'Sıra no|Month number'), ('mah', 'Avans mahsup oranı|Advance recovery rate', .15, YUZ, 'Her hakedişten kesilen pay; avans bitince durur|Share of each payment until fully recovered'),
                     ('tem', 'Teminat kesintisi|Retention', .05, YUZ, 'Sözleşmenize göre|Your contract'), ('temay', 'Teminatın iade ayı|Retention released in month', 14, '0', 'Geçici kabul sonrası|After provisional acceptance'), ('sto', 'Stopaj|Income tax withholding', .05, YUZ, 'Yıllara yaygın işlerde; değilse 0|Multi-year works only, otherwise 0'), ('dam', 'Damga vergisi|Stamp duty', .00948, '0.000%', 'KDV hariç tutar üzerinden|On the amount excluding VAT'), ('kdv', 'KDV oranı|VAT', .20, YUZ, 'Hakediş KDV’si|VAT on billing'), ('tev', 'KDV tevkifatı|VAT withheld by employer', .40, '0%', '4/10 ise %40, yoksa 0|40% for 4/10, 0 if none'),
                     ('vad', 'Hakedişten tahsilata gecikme (ay)|Billing to receipt (months)', 2, '0', 'Onay ve ödeme süresi toplamı|Approval plus payment time')])
    r += 1; vs.bolum(r, 'Kasa ve kredi|Cash and credit'); r = satirlar(r + 1, [('kasa', 'Başlangıç nakdi (TL)|Opening cash', 500000, TAM, 'İşe ayrılan para|Money set aside for the job'), ('lim', 'Kredi limiti (TL)|Credit limit', 2000000, TAM, 'Aşıldığı ay işaretlenir|Months above it are flagged'), ('fai', 'Aylık kredi faizi|Monthly interest', .035, YUZ, 'Eksi bakiyeye, bir sonraki ay işler|Charged on a negative balance the next month')])
    r += 1; vs.bolum(r, 'Zorlama|Stress test'); r = satirlar(r + 1, [('gec', 'Tahsilat ek gecikmesi (ay)|Extra receipt delay (months)', 0, '0', '1 yazın, açığın nasıl büyüdüğüne bakın|Enter 1 and see how the gap grows'), ('art', 'Kalan maliyet artışı|Increase in remaining cost', 0, YUZ, 'Gerçekleşmemiş aylara uygulanır|Applied to months without actuals')])
    r += 1; vs.bolum(r, 'Gider türleri|Cost types'); vs.baslik(r + 1, ['Kod|Code', 'Gider türü|Cost type', 'Pay|Share', 'Ödeme vadesi (ay)|Payment delay', 'KDV|VAT', 'Not|Note']); g1 = r + 2
    for i, (m, p, v, kd) in enumerate(KAT):
        x = g1 + i; vs.yaz(f'A{x}', f'G{i+1}', kutu=True, al='center', zemin=ACIK); vs.yaz(f'B{x}', m, inp=True, sabit=True)
        for c, y, f in (('C', p, YUZ), ('D', v, '0'), ('E', kd, YUZ)): vs.yaz(f'{c}{x}', y, inp=True, sabit=True, fmt=f)
        vs.yaz(f'F{x}', ('Çekle ya da vadeli alım|On credit', 'Taşeron hakedişinden sonra|After subcontract payment', 'Aynı ay ödenir|Paid in the month', 'Fatura vadesi|Invoice terms', 'Kira, enerji, yönetim|Rent, energy, management')[i], inp=True, sabit=True, boy=9)
    x = g1 + 5; vs.yaz(f'A{x}:B{x}', 'Toplam|Total', b=True, al='right', kutu=True, zemin='DCE6EE'); vs.yaz(f'C{x}', f'=SUM(C{g1}:C{x-1})', b=True, fmt=YUZ, kutu=True, zemin='DCE6EE'); vs.yaz(f'D{x}:F{x}', f'=IF(ABS(C{x}-1)>0.0001,"Paylar %100 etmiyor / Shares do not add to 100%","Tamam / OK")', kutu=True, b=True); vs.renk(f'D{x}:F{x}', f'LEFT($D${x},1)="P"', KOTU); paytop = vs.ref(f'C{x}')
    PAY = lambda i, c: vs.ref(f'{c}{g1+i}')
    ayt = ('ay', 'Ay|Month', f'=EDATE({a["bas"]},[n]-1)', 'mm.yyyy'); no = ('n', 'Sıra|No', 'n:0', 'c')

    vs.ws.page_setup.fitToHeight = 1

    # Aylık plan
    ger = [(195000, 230000), (470000, 505000), (835000, 900000)]
    P = pl.tablo(5, [no, ayt, ('pm', 'Planlanan maliyet|Planned cost', 'g', TAM), ('ph', 'Planlanan hakediş|Planned billing', 'g', TAM), ('gm', 'Gerçekleşen maliyet|Actual cost', 'g', TAM), ('gh', 'Gerçekleşen hakediş|Actual billing', 'g', TAM), ('m', 'Hesaba giren maliyet|Cost used', f'=IF([gm]<>"",[gm],N([pm])*(1+{a["art"]}))', TAM), ('h', 'Hesaba giren hakediş|Billing used', '=IF([gh]<>"",[gh],N([ph]))', TAM), ('mp', 'Birikimli maliyet|Cum. cost', '=IF(SUM([m:])=0,"",SUM([m^])/SUM([m:]))', '0%'), ('hp', 'Birikimli hakediş|Cum. billing', '=IF(SUM([h:])=0,"",SUM([h^])/SUM([h:]))', '0%')], AY,
                 [(h * 1000, h * 1150, *(ger[i] if i < 3 else ())) for i, h in enumerate(HARC)], toplam=('pm', 'ph', 'gm', 'gh', 'm', 'h'))
    pl.ws.freeze_panes = 'C6'
    x = P.r2 + 3; pl.yaz(f'A{x}:D{x}', 'Hakediş planı ile sözleşme bedeli farkı|Billing plan less contract price', kutu=True, zemin=ACIK); pl.yaz(f'E{x}:F{x}', f'=SUM({P("ph",False)})-{a["bed"]}', fmt=TAM, kutu=True, b=True); pl.renk(f'E{x}:F{x}', f'ABS($E${x})>1', KOTU); fark = pl.ref(f'E{x}')

    # Tahsilat
    al = lambda t, c, lag: f'SUMIFS({t(c)},{t("n")},[n]-{lag})'
    H = th.tablo(5, [no, ayt, ('b', 'Hakediş|Billing', f'=INDEX({P("h")},[n])', TAM), ('ma', 'Avans mahsubu|Advance recovery', f'=-MAX(0,MIN([b]*{a["mah"]},{a["bed"]}*{a["av"]}+@UM))', TAM), ('te', 'Teminat|Retention', f'=-[b]*{a["tem"]}', TAM), ('st', 'Stopaj|Income tax', f'=-[b]*{a["sto"]}', TAM), ('da', 'Damga|Stamp duty', f'=-[b]*{a["dam"]}', TAM), ('kd', 'KDV|VAT', f'=[b]*{a["kdv"]}', TAM), ('tv', 'Tevkifat|VAT withheld', f'=-[kd]*{a["tev"]}', TAM), ('ne', 'Net alacak|Net receivable', '=SUM([b]:[tv])', TAM),
                     ('ta', 'Bu ay tahsilat|Received this month', f'=SUMIFS([ne:],[n:],[n]-{a["vad"]}-{a["gec"]})', TAM), ('av', 'Avans|Advance', f'=IF([n]={a["avay"]},{a["bed"]}*{a["av"]},0)', TAM), ('ti', 'Teminat iadesi|Retention released', f'=IF([n]={a["temay"]},-SUM([te:]),0)', TAM), ('to', 'Toplam giriş|Total in', '=[ta]+[av]+[ti]', TAM)], AY, toplam=('b', 'ma', 'te', 'st', 'da', 'kd', 'tv', 'ne', 'ta', 'av', 'ti', 'to'))
    for r in range(H.r1, H.r2 + 1):
        c = th.ws[f'{H.h("ma")}{r}']; c.value = c.value.replace('@UM', '0' if r == H.r1 else f'SUM({H.h("ma")}${H.r1}:{H.h("ma")}{r-1})')
    x = H.r2 + 3; th.yaz(f'A{x}:D{x}', 'Kalan avans (mahsup edilmemiş)|Advance not yet recovered', kutu=True, zemin=ACIK); th.yaz(f'E{x}', f'={a["bed"]}*{a["av"]}+SUM({H("ma",False)})', fmt=TAM, kutu=True, b=True); kalav = th.ref(f'E{x}')
    th.yaz(f'A{x+1}:D{x+1}', 'Tablodan sonraya kalan tahsilat|Receipts beyond the table', kutu=True, zemin=ACIK); th.yaz(f'E{x+1}', f'=SUM({H("ne",False)})-SUM({H("ta",False)})', fmt=TAM, kutu=True, b=True); disari = th.ref(f'E{x+1}')

    # Ödemeler
    kol = [no, ayt, ('m', 'Maliyet|Cost', f'=INDEX({P("m")},[n])', TAM)]
    for i, (m, *_) in enumerate(KAT): kol.append((f'k{i}', m, f'=SUMIFS([m:],[n:],[n]-N({PAY(i,"D")}))*N({PAY(i,"C")})*(1+N({PAY(i,"E")}))', TAM))
    kol += [('to', 'Toplam ödeme|Total paid', '=SUM([k0]:[k4])', TAM), ('ki', 'İndirilecek KDV|Input VAT', '=[m]*(' + '+'.join(f'N({PAY(i,"C")})*N({PAY(i,"E")})' for i in range(5)) + ')', TAM)]
    O = gd.tablo(5, kol, AY, toplam=('m', 'k0', 'k1', 'k2', 'k3', 'k4', 'to', 'ki'))
    for i in range(5): c = gd.ws.cell(5, 4 + i); c.value = f'=SUBSTITUTE({PAY(i,"B")}," / ",CHAR(10))'
    gd.dipnot(O.r2 + 3, 'Tutarlar KDV dahildir. İndirilecek KDV, faturanın geldiği ayda hesaba girer; ödeme vadesi ayrıca işler.|Amounts include VAT. Input VAT counts in the invoice month, whatever the payment terms.')

    # Nakit akışı
    C = na.tablo(5, [no, ayt, ('ac', 'Açılış|Opening', f'=@AC', TAM), ('gi', 'Tahsilat ve avans|Cash in', f'=INDEX({H("to")},[n])', TAM), ('ci', 'Gider ödemesi|Cash out', f'=-INDEX({O("to")},[n])', TAM), ('kb', 'KDV farkı|VAT balance', f'=INDEX({H("kd")},[n])+INDEX({H("tv")},[n])-INDEX({O("ki")},[n])', TAM), ('kv', 'Devreden KDV|VAT carried', '=MAX(0,@KV-[kb])', TAM), ('ko', 'KDV ödemesi|VAT paid', '=-@KO', TAM), ('fa', 'Faiz|Interest', f'=-MAX(0,-[ac])*{a["fai"]}', TAM), ('nt', 'Ayın neti|Net for month', '=[gi]+[ci]+[ko]+[fa]', TAM), ('ka', 'Kapanış|Closing', '=[ac]+[nt]', TAM), ('ih', 'Finansman ihtiyacı|Financing need', '=MAX(0,-[ka])', TAM), ('kl', 'Kalan limit|Credit left', f'={a["lim"]}-[ih]', TAM),
                     ('uy', 'Kontrol|Check', f'=IF([ih]=0,"",IF([ih]>{a["lim"]},"Kredi limiti aşılıyor / Over the credit limit",""))', 'u')], AY, toplam=('gi', 'ci', 'ko', 'fa', 'nt'))
    h = C.h
    for r in range(C.r1, C.r2 + 1):
        ilk = r == C.r1; ws = na.ws; u = r - 1
        ws[f'{h("ac")}{r}'].value = f'={a["kasa"]}' if ilk else f'={h("ka")}{u}'
        for key, y in (('@KV', '0' if ilk else f'{h("kv")}{u}'),): ws[f'{h("kv")}{r}'].value = ws[f'{h("kv")}{r}'].value.replace(key, y)
        # Ödenecek KDV bir sonraki ay ödenir: fark − önceki devreden
        ws[f'{h("ko")}{r}'].value = '=0' if ilk else f'=-MAX(0,{h("kb")}{u}-{0 if u == C.r1 else h("kv") + str(u-1)})'
    na.renk(f'{h("ka")}{C.r1}:{h("ka")}{C.r2}', f'N({h("ka")}{C.r1})<0', ORTA); na.ws.freeze_panes = 'C6'
    na.dipnot(C.r2 + 3, 'KDV farkı = tahsil edilecek KDV − indirilecek KDV. Artıysa bir sonraki ay ödenir, eksiyse devreder. Faiz, bir önceki ayın eksi bakiyesine işler.|VAT balance = output VAT due − input VAT. A positive balance is paid the next month, a negative one is carried forward. Interest is charged on the previous month’s negative balance.')

    # S-eğrisi
    son = f'MAX(INDEX(({P("gm")}<>"")*ROW({P("gm")}),0))-{P.r1-1}'
    S_ = se.tablo(5, [no, ayt, ('pm', 'Plan maliyet|Planned cost', f'=IF([n]>@SN,NA(),SUM(INDEX({P("pm")},1):INDEX({P("pm")},[n])))', TAM), ('ph', 'Plan hakediş|Planned billing', f'=IF([n]>@SN,NA(),SUM(INDEX({P("ph")},1):INDEX({P("ph")},[n])))', TAM), ('gm', 'Gerçekleşen maliyet|Actual cost', f'=IF([n]>MAX(1,{son}),NA(),SUM(INDEX({P("gm")},1):INDEX({P("gm")},[n])))', TAM), ('ta', 'Birikimli tahsilat|Cum. receipts', f'=SUM(INDEX({H("to")},1):INDEX({H("to")},[n]))', TAM), ('od', 'Birikimli ödeme|Cum. payments', f'=SUM(INDEX({O("to")},1):INDEX({O("to")},[n]))', TAM), ('fr', 'Tahsilat − ödeme|Receipts less payments', '=[ta]-[od]', TAM)], AY)
    psn = f'MAX(1,MAX(INDEX(({P("pm")}<>"")*ROW({P("pm")}),0))-{P.r1-1})'
    for r in range(S_.r1, S_.r2 + 1):
        for key in ('pm', 'ph'): c = se.ws[f'{S_.h(key)}{r}']; c.value = c.value.replace('@SN', psn)
    from openpyxl.styles.differential import DifferentialStyle
    from openpyxl.formatting.rule import Rule
    for sy, rng in ((se, f'C{S_.r1}:E{S_.r2}'),): sy.ws.conditional_formatting.add(rng, Rule(type='expression', formula=[f'ISNA(C{S_.r1})'], dxf=DifferentialStyle(font=Font(color='FFFFFF'))))
    se.ws.freeze_panes = None
    se.grafik('A31', 'cizgi', 'S-eğrisi / S-curve (TL)', [(se, f'{c}5:{c}{S_.r2}') for c in 'CDEFG'], (se, f'A{S_.r1}:A{S_.r2}'), 'Ay / Month', '', 23.5, 11, fmt='#,##0', kesik=(0, 1), renkler=['8A96A3', LACI, 'C2453A', CAM, 'D9772B'])

    # Vade
    vd.yaz('H5', 'Tahsil edilen oran|Share received', b=True, kutu=True, zemin=ACIK); vd.yaz('I5', .9, inp=True, sabit=True, fmt='0%'); vd.yaz('H6', 'Gecikme A (ay)|Delay A (months)', b=True, kutu=True, zemin=ACIK); vd.yaz('I6', 1, inp=True, sabit=True); vd.yaz('H7', 'Gecikme B (ay)|Delay B (months)', b=True, kutu=True, zemin=ACIK); vd.yaz('I7', 2, inp=True, sabit=True)
    tah = lambda d: f'=IF([n]>{d},IF(INDEX([hk:],[n]-{d})<>"",INDEX([hk:],[n]-{d}),$I$5*INDEX([m:],[n]-{d})),0)'
    V = vd.tablo(5, [no, ('m', 'Planlanan maliyet|Planned cost', f'=N(INDEX({P("pm")},[n]))', TAM), ('ta', 'Tahsilat A|Receipts A', tah('$I$6'), TAM), ('fa', 'Açık A|Gap A', '=SUM([m^])-SUM([ta^])', TAM), ('tb', 'Tahsilat B|Receipts B', tah('$I$7'), TAM), ('fb', 'Açık B|Gap B', '=SUM([m^])-SUM([tb^])', TAM), ('hk', 'Hakediş tutarı (biliniyorsa)|Payment amount (if known)', 'g', TAM)], AY)
    x = V.r2 + 2
    for i, (m, f) in enumerate((('En yüksek açık|Peak gap', lambda c: f'=MAX(0,{c}{V.r1}:{c}{V.r2})'), ('Ayı|Month', lambda c: f'=IF({c}{x}=0,"–",MATCH({c}{x},{c}{V.r1}:{c}{V.r2},0))'))): vd.yaz(f'A{x+i}:C{x+i}', m, b=True, kutu=True, zemin=ACIK); vd.yaz(f'D{x+i}', f('D'), b=True, fmt=TAM, kutu=True); vd.yaz(f'E{x+i}', None, kutu=True); vd.yaz(f'F{x+i}', f('F'), b=True, fmt=TAM, kutu=True)
    vd.yaz(f'G{x}', f'=F{x}-D{x}', b=True, fmt=TAM, kutu=True); vd.yaz(f'H{x}', 'Vadenin ek yükü|Extra need from the longer term', kutu=True, sar=True, boy=9); vd.yuk(x, 26)
    vd.dipnot(x + 3, 'Bu sayfa yalnız vadeyi karşılaştırır; avans, kesinti, KDV ve faiz “Nakit akışı” sayfasındadır.|This sheet compares payment terms only; advance, deductions, VAT and interest are on the cash flow sheet.')
    vd.grafik(f'H9', 'cizgi', 'Açık / Gap (TL)', [(vd, f'D5:D{V.r1+13}'), (vd, f'F5:F{V.r1+13}')], (vd, f'A{V.r1}:A{V.r1+13}'), 'Ay / Month', '', 13, 9, fmt='#,##0')

    # Özet
    ih, ka = C('ih'), C('ka')
    oz.karolar(5, [(('A', 'B'), 'En yüksek nakit açığı (TL)|Peak cash need', f'=MAX({ih})', TAM), (('C', 'D'), 'Açığın en yüksek olduğu ay|Month of the peak', f'=IF(MAX({ih})=0,"Açık yok / No gap",INDEX({C("ay")},MATCH(MAX({ih}),{ih},0)))', 'mm.yyyy'), (('E', 'F'), 'Toplam faiz (TL)|Total interest', f'=-SUM({C("fa")})', TAM), (('G', 'H'), 'İş sonu nakdi (TL)|Closing cash', f'=INDEX({ka},{AY})', TAM)])
    r = 8; oz.bolum(r, 'Karar için|For decisions')
    for i, (m, f, fm) in enumerate((('Kredi limiti aşılan ay sayısı|Months over the credit limit', f'=SUMPRODUCT(--({ih}>{a["lim"]}))', '0'), ('Eksi bakiyede geçen ay|Months with a negative balance', f'=COUNTIF({ih},">0")', '0'), ('Hakediş toplamı (TL)|Total billing', f'=SUM({P("h")})', TAM), ('Maliyet toplamı (TL)|Total cost', f'=SUM({P("m")})', TAM), ('Kaba kâr (faiz öncesi, TL)|Margin before interest', f'=SUM({P("h")})-SUM({P("m")})', TAM), ('Faiz sonrası (TL)|Margin after interest', f'=E13+SUM({C("fa")})', TAM), ('Vadenin ek yükü (Vade sayfası, TL)|Extra need from longer terms', f"={vd.ref(f'G{x}')}", TAM)), 9):
        oz.yaz(f'A{i}:D{i}', m, kutu=True, zemin=ACIK); oz.yaz(f'E{i}:F{i}', f, b=True, fmt=fm, kutu=True)
    oz.renk('E9:F9', 'N($E$9)>0', KOTU)
    oz.grafik('A17', 'cizgi', 'Ay sonu nakdi / Month-end cash (TL)', [(na, f'{h("ka")}5:{h("ka")}{C.r2}')], (na, f'A{C.r1}:A{C.r2}'), 'Ay / Month', '', 23, 9, fmt='#,##0')
    oz.grafik('A37', 'sutun', 'Aylık giriş ve çıkış / Monthly cash in and out (TL)', [(na, f'{h("gi")}5:{h("ci")}{C.r2}')], (na, f'A{C.r1}:A{C.r2}'), 'Ay / Month', '', 23, 9, fmt='#,##0')
    k.uyari('Hakediş planı sözleşme bedelinden farklı (TL)|Billing plan differs from the contract price', f'=IF({a["bed"]}=0,0,ROUND(ABS({fark}),0))'); k.uyari('Gider payları %100 etmiyor|Cost shares do not add to 100%', f'=IF(ABS({paytop}-1)>0.0001,1,0)'); k.uyari('Kredi limiti aşılan ay|Months over the credit limit', f'=SUMPRODUCT(--(LEN({C("uy")})>0))'); k.uyari('Tablonun dışında kalan tahsilat (TL)|Receipts falling beyond the table', f'=ROUND({disari},0)')
    k.adim = ['“Varsayımlar” sayfasına sözleşme, avans, kesinti, vade ve kredi koşullarını yazın.|Enter contract, advance, deductions, terms and credit.', 'Giderin türlere dağılımını ve ödeme vadelerini kendi işinize göre düzeltin.|Adjust the cost split and payment delays to your job.', '“Aylık plan” sayfasına iş programından gelen maliyet ve hakediş tutarlarını girin.|Enter monthly cost and billing from the programme.', 'Ay kapandıkça gerçekleşen tutarları yazın; hesap planı bırakıp gerçeği kullanır.|As months close enter actuals; the model switches to them.', '“Özet” ve “Nakit akışı” sayfalarında açığın ayını ve limit aşımını kontrol edin.|Check the month of the gap and any limit breach.', '“Zorlama” satırlarıyla gecikme ve maliyet artışını deneyin.|Use the stress rows to test delay and cost increases.']
    k.dayanak = ['Finansman ihtiyacı, ay sonu bakiyesinin eksiye düştüğü tutardır. Ay içindeki dalgalanma görünmez.|The need is the negative month-end balance; swings within the month are not shown.', 'Tevkifat, damga ve stopaj oranları örnektir; güncel oranı mali müşavirinizle doğrulayın. Stopaj, vergi beyanında mahsup edilebilir; burada nakit çıkışı sayılır.|Withholding, stamp duty and income tax rates are examples; confirm current rates with your accountant. Income tax withheld may be credited later; here it counts as cash out.', 'Teminat bu dosyada nakit kesinti kabul edilir. Teminat mektubu verilecekse oranı 0 yapın.|Retention is assumed to be cash. Set it to 0 if a bond is provided.', 'Taşeron faturasındaki tevkifat ayrıca hesaplanmaz.|VAT withheld on subcontract invoices is not modelled separately.']
    return k
