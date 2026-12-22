"""Ek iş ve değişiklik dosyası: kayıt, fiyat dökümü, teklif formu, süre etkisi, hakediş ve tahsilat, özet."""
from datetime import date as T
from .ortak import *

DURUM = ['Bildirildi / Notified', 'Fiyat önerildi / Priced', 'Onaylandı / Approved', 'İhtilaflı / Disputed', 'Reddedildi / Rejected']
TUR = ['Ek iş / Addition', 'Eksilen iş / Omission', 'Değişiklik / Change']
KAY = ['İdare talimatı / Instruction', 'Proje revizyonu / Drawing', 'Saha koşulu / Site', 'Yüklenici önerisi / Proposal']
YON = ['Sözleşme fiyatı / Contract rate', 'Yeni birim fiyat / New rate', 'Puantaj / Daywork', 'Götürü / Lump sum']
GID = ['Malzeme / Material', 'İşçilik / Labour', 'Makine / Plant', 'Taşeron / Subcontract']

def kur(ornek):
    k = Kitap('ek-is-takip-tablosu', 'C-309', 'Ek iş ve değişiklik dosyası', 'Variation file', 'Talimattan tahsilata: her ek işin fiyat dökümü, teklif formu, süre etkisi, hakedişe girişi ve sözleşme bedeline etkisi. / From instruction to receipt: price build-up, quotation form, time impact, payment and effect on the contract price for every variation.', ornek)
    oz = k.sayfa('Özet', 'Ek iş özeti|Variation summary', 'Duruma göre tutarlar, yeni sözleşme bedeli, iş artışı sınırı ve revize bitiş tarihi.|Amounts by status, revised contract price, limit on additions and revised completion date.', [14, 20, 16, 16, 16, 16, 16, 16], 'L', 'G')
    oz.ws.page_setup.fitToHeight = 1
    ky = k.sayfa('Kayıt', 'Ek iş kayıt listesi|Variation register', 'Her değişiklik bir satır. Teklif dökümden, hakediş ve tahsilat kendi sayfasından gelir.|One row per change. The quotation comes from the build-up, payment and receipts from their own sheet.',
                 [11, 12, 12, 38, 16, 18, 16, 18, 20, 16, 16, 16, 10, 10, 13, 16, 16, 16, 13, 40])
    dk = k.sayfa('Fiyat dökümü', 'Fiyat dökümü|Price build-up', 'Ek işin malzeme, işçilik, makine ve taşeron kalemleri. Toplamı teklif tutarı olur.|Material, labour, plant and subcontract lines of each variation; their total becomes the quotation.', [11, 11, 18, 44, 9, 12, 15, 17, 34])
    fr = k.sayfa('Teklif formu', 'Değişiklik teklif formu|Variation quotation', 'Numarasını seçtiğiniz ek işi yazışmaya hazır forma döker.|Fills a form ready to send for the variation you pick.', [12, 20, 34, 9, 12, 15, 17], 'P', 'C')
    sr = k.sayfa('Süre etkisi', 'Süre etkisi|Time impact', 'Etkilenen faaliyet, bolluk ve kritik yola yansıyan gün; istenen ve verilen süre.|Affected activity, float and days reaching the critical path; time claimed and granted.', [11, 11, 34, 14, 12, 12, 13, 12, 12, 24, 32])
    hk = k.sayfa('Hakediş ve tahsilat', 'Hakediş ve tahsilat|Payment and receipts', 'Onaylanan ek işin hangi hakedişe girdiği ve parasının ne zaman geldiği.|Which payment included the variation and when the money arrived.', [11, 11, 13, 13, 17, 13, 17, 17, 34])

    DN = dk.tablo(5, [('no', 'Sıra|No', 'n:0', 'c'), ('ei', 'Ek iş no|Variation', ('l', '=@NO'), 'c'), ('t', 'Tür|Type', ('l', GID), None), ('ad', 'Kalem|Line', 'g', None), ('br', 'Birim|Unit', 'g', 'c'), ('m', 'Miktar|Quantity', 'g', MIK), ('f', 'Birim fiyat (TL)|Rate', 'g', PARA), ('tt', 'Tutar (TL)|Amount', '=IF(OR([m]="",[f]=""),"",ROUND([m]*[f],2))', PARA), ('ka', 'Fiyatın kaynağı|Source of rate', 'g', None)], 200,
                  [('EI-001', GID[0], 'Ø200 drenaj borusu ve ek parça / Drainage pipe and fittings', 'm', 126, 310, 'Tedarikçi teklifi / Quote T-131'), ('EI-001', GID[0], 'Filtre malzemesi / Filter gravel', 'm³', 36, 420, 'Tedarikçi teklifi / Quote T-131'), ('EI-001', GID[1], 'Boru döşeme ekibi / Pipe crew', 'gün', 4, 5700, 'Analiz / Analysis'), ('EI-001', GID[2], 'Mini ekskavatör / Mini excavator', 'gün', 3, 1620, 'Kiralama teklifi / Hire quote'),
                   ('EI-002', GID[3], 'Yangın kapısı EI60, montajlı / Fire door EI60, fitted', 'ad', 6, 24500, 'Taşeron teklifi / Subcontract quote'), ('EI-003', GID[3], 'Bahçe duvarı iptali / Garden wall omitted', 'm', -48, 1850, 'Sözleşme pozu 05.02 / Contract item 05.02'),
                   ('EI-004', GID[0], 'Epoksi zemin / Epoxy floor', 'm²', 320, 640, 'Tedarikçi teklifi / Quote T-140'), ('EI-004', GID[1], 'Uygulama ekibi / Application crew', 'gün', 8, 6400, 'Analiz / Analysis')], suz=True)
    k.dondur(dk, 'D6', 5)
    HT = hk.tablo(5, [('no', 'Sıra|No', 'n:0', 'c'), ('ei', 'Ek iş no|Variation', ('l', '=@NO'), 'c'), ('hn', 'Hakediş no|Payment no', 'g', 'c'), ('ht', 'Hakediş tarihi|Payment date', 'g', TARIH), ('h', 'Hakedişe giren (TL)|In payment', 'g', PARA), ('tt', 'Tahsilat tarihi|Received on', 'g', TARIH), ('t', 'Tahsil edilen (TL)|Received', 'g', PARA), ('k', 'Bekleyen (TL)|Outstanding', '=IF([ei]="","",N([h])-N([t]))', PARA),
                      ('uy', 'Kontrol|Check', '=IF([ei]="","",IF(AND(N([t])>0,[tt]=""),"Tahsilat tarihi yok / No receipt date",IF(N([t])>N([h])+0.01,"Tahsilat hakedişi aşıyor / Over-received","")))', 'u')], 100, [('EI-001', 3, T(2026, 11, 30), 60000, T(2026, 12, 18), 60000), ('EI-003', 3, T(2026, 11, 30), -88800, None, None)], toplam=('h', 't', 'k'))
    SR = sr.tablo(5, [('no', 'Sıra|No', 'n:0', 'c'), ('ei', 'Ek iş no|Variation', ('l', '=@NO'), 'c'), ('f', 'Etkilenen faaliyet|Affected activity', 'g', None), ('kod', 'Faaliyet kodu|Activity ID', 'g', 'c'), ('g', 'Eklenen süre (gün)|Added days', 'g', '0'), ('b', 'Toplam bolluk (gün)|Total float', 'g', '0'), ('kr', 'Bitişe etkisi (gün)|Effect on completion', '=IF([g]="","",MAX(0,[g]-N([b])))', '0'), ('i', 'İstenen (gün)|Claimed', 'g', '0'), ('v', 'Verilen (gün)|Granted', 'g', '0'), ('d', 'Dayanak|Evidence', 'g', None),
                      ('uy', 'Kontrol|Check', '=IF([ei]="","",IF(AND(N([kr])>0,N([i])=0),"Süre istenmemiş / Time not claimed",IF(N([i])>N([kr]),"İstenen süre etkiden fazla / Claim exceeds effect","")))', 'u')], 60, [('EI-001', 'B blok çevre drenajı / Block B drainage', 'B-1040', 4, 1, 3, 3, 'Program rev. 4, günlük raporlar'), ('EI-002', 'Yangın kapıları / Fire doors', 'B-3120', 10, 12, None, None, 'Program rev. 4'), ('EI-004', 'Otopark zemin / Car park floor', 'B-3310', 8, 3, None, None, 'Program rev. 4')])

    A = {x: oz.ref(f'E{r}') for x, r in (('bed', 6), ('sin', 7), ('bit', 8), ('bil', 9), ('rap', 10), ('ggk', 11))}
    Kt = ky.tablo(5, [('no', 'Ek iş no|Variation', 'n:EI-000', 'c'), ('ol', 'Olay / talimat|Event date', 'g', TARIH), ('bi', 'Yazılı bildirim|Notice date', 'g', TARIH), ('ad', 'Tanım|Description', 'g', None), ('tu', 'Tür|Type', ('l', TUR), None), ('ka', 'Kaynak|Source', ('l', KAY), None), ('ta', 'Talimat yazısı|Instruction ref.', 'g', 'c'), ('yo', 'Fiyat yöntemi|Pricing', ('l', YON), None), ('du', 'Durum|Status', ('l', DURUM), None),
                      ('do', 'Döküm toplamı (TL)|Direct cost', f'=IF(COUNTIF({DN("ei")},[no])=0,"",SUMIFS({DN("tt")},{DN("ei")},[no]))', PARA), ('te', 'Teklif (GGK dahil)|Quotation', f'=IF([do]="","",ROUND(IF(LEFT([yo],1)="S",[do],[do]*(1+N({A["ggk"]}))),2))', PARA), ('on', 'Onaylanan tutar|Approved amount', 'g', PARA),
                      ('gi', 'İstenen gün|Days claimed', f'=IF([ad]="","",SUMIFS({SR("i")},{SR("ei")},[no]))', SAY), ('gv', 'Verilen gün|Days granted', f'=IF([ad]="","",SUMIFS({SR("v")},{SR("ei")},[no]))', SAY), ('ot', 'Onay tarihi|Approved on', 'g', TARIH),
                      ('es', 'Esas tutar (TL)|Amount used', '=IF([ad]="","",IF(LEFT([du],1)="O",IF([on]="",N([te]),[on]),IF(LEFT([du],1)="R",0,N([te]))))', PARA), ('hg', 'Hakedişe giren|In payments', f'=IF([ad]="","",SUMIFS({HT("h")},{HT("ei")},[no]))', PARA), ('th', 'Tahsil edilen|Received', f'=IF([ad]="","",SUMIFS({HT("t")},{HT("ei")},[no]))', PARA),
                      ('bk', 'Bekleme (gün)|Days pending', f'=IF(OR([ad]="",[bi]=""),"",IF(OR(LEFT([du],1)="O",LEFT([du],1)="R"),IF([ot]="","",[ot]-[bi]),{A["rap"]}-[bi]))', '0'),
                      ('uy', 'Kontrol|Check', f'=IF([ad]="","",IF([du]="","Durum seçilmedi / No status",IF(AND(LEFT([du],1)<>"O",ABS(N([hg]))>0),"Onaysız iş hakedişe girmiş / In payment without approval",IF(AND(LEFT([du],1)="O",ABS(N([hg]))>ABS(N([es]))+0.01),"Hakedişe giren onayı aşıyor / Payment exceeds approval",IF([ta]="","Yazılı talimat yok / No written instruction",IF([bi]="","Bildirim tarihi yok / No notice date",IF([bi]-[ol]>{A["bil"]},"Bildirim süresi geçmiş / Notice given late","")))))))', 'u')], 100,
                  [(T(2026, 10, 5), T(2026, 10, 9), 'Çevre drenaj hattının uzatılması / Perimeter drain extended', TUR[0], KAY[2], 'İD-118', YON[1], DURUM[2], 98000, T(2026, 10, 30)), (T(2026, 10, 20), T(2026, 10, 26), 'Yangın kapıları EI30’dan EI60’a / Fire doors EI30 to EI60', TUR[2], KAY[1], 'İD-124', YON[2 - 1], DURUM[1]), (T(2026, 10, 22), T(2026, 10, 23), 'Bahçe duvarının iptali / Garden wall omitted', TUR[1], KAY[0], 'İD-125', YON[0], DURUM[2], -88800, T(2026, 11, 6)), (T(2026, 11, 2), T(2026, 12, 7), 'Otopark zeminine epoksi / Epoxy to car park floor', TUR[0], KAY[0], 'İD-131', YON[1], DURUM[1])], suz=True)
    k.dondur(ky, 'E6', 5)
    for s in (dk, hk, sr):
        for dv in s.ws.data_validations.dataValidation:
            if dv.formula1 == '=@NO': dv.formula1 = Kt('no')
    # Özet
    oz.bolum(5, 'Sözleşme|Contract')
    for r, m, v, f in ((6, 'Sözleşme bedeli (KDV hariç, TL)|Contract price (excl. VAT)', 32671000, PARA), (7, 'İş artışı sınırı (birim fiyat %20, götürü %10)|Limit on additions (unit price 20%, lump sum 10%)', .20, YUZ), (8, 'Sözleşmeye göre bitiş|Contract completion', T(2027, 5, 15), TARIH), (9, 'Bildirim süresi (gün)|Notice period (days)', 15, '0'), (10, 'Rapor tarihi|Report date', T(2026, 12, 22) if ornek else '=TODAY()', TARIH), (11, 'Yeni fiyatta genel gider ve kâr|Overheads and profit on new rates', .25, YUZ)):
        oz.yaz(f'A{r}:D{r}', m, kutu=True, zemin=ACIK); oz.yaz(f'E{r}', v, inp=True, sabit=r not in (6, 8), fmt=f, al='center'); oz.yuk(r, 18)
    dt = lambda c, d: f'SUMIFS({Kt(c)},{Kt("du")},"{d}*")'
    say = lambda d: f'COUNTIFS({Kt("ad")},"?*",{Kt("du")},"{d}*")'
    oz.karolar(13, [(('A', 'B'), 'Onaylanan net tutar (TL)|Approved, net', f'={dt("es","Onay")}', TAM), (('C', 'D'), 'Bekleyen (TL)|Pending', f'={dt("es","Bil")}+{dt("es","Fiyat")}+{dt("es","İhti")}', TAM), (('E', 'F'), 'Yeni sözleşme bedeli (TL)|Revised contract price', f'=N(E6)+{dt("es","Onay")}', TAM), (('G', 'H'), 'Revize bitiş|Revised completion', f'=IF(E8="","",E8+SUM({SR("v")}))', TARIH)])
    oz.bolum(16, 'Duruma göre|By status'); oz.baslik(17, ['Adet|Count', 'Durum|Status', 'Artan (TL)|Additions', 'Eksilen (TL)|Omissions', 'Net (TL)|Net', 'Hakedişe giren|In payments', 'Tahsil edilen|Received', 'İstenen gün|Days claimed'])
    for i, d in enumerate(DURUM):
        r = 18 + i; on = d.split(' ')[0]
        oz.yaz(f'A{r}', f'={say(on)}', kutu=True, al='center', fmt='0'); oz.yaz(f'B{r}', d.replace(' / ', '|'), kutu=True, boy=9)
        for c, f in (('C', f'SUMIFS({Kt("es")},{Kt("du")},"{on}*",{Kt("es")},">0")'), ('D', f'SUMIFS({Kt("es")},{Kt("du")},"{on}*",{Kt("es")},"<0")'), ('E', f'C{r}+D{r}'), ('F', dt('hg', on)), ('G', dt('th', on)), ('H', dt('gi', on))): oz.yaz(f'{c}{r}', '=' + f, fmt=SAY if c == 'H' else PARA, kutu=True, boy=9)
        oz.yuk(r, 18)
    oz.yaz('A23', '=SUM(A18:A22)', b=True, kutu=True, zemin='DCE6EE', al='center'); oz.yaz('B23', 'Toplam|Total', b=True, kutu=True, zemin='DCE6EE')
    for c in 'CDEFGH': oz.yaz(f'{c}23', f'=SUM({c}18:{c}22)', b=True, fmt=SAY if c == 'H' else PARA, kutu=True, zemin='DCE6EE', boy=9)
    oz.bolum(25, 'Karar için|For decisions')
    for r, m, f, fm in ((26, 'Onaylanmış, henüz hakedişe girmemiş (TL)|Approved, not yet in a payment', '=E20-F20', PARA), (27, 'Hakedişe girmiş, henüz tahsil edilmemiş (TL)|In payments, not yet received', '=F20-G20', PARA), (28, 'Onaylı artışın sözleşme bedeline oranı|Approved additions ÷ contract price', '=IF(N(E6)=0,"",C20/E6)', YUZ2), (29, 'Bekleyenler de onaylanırsa oran|Ratio if pending ones are approved', '=IF(N(E6)=0,"",(C18+C19+C20+C21)/E6)', YUZ2), (30, 'Sınıra kalan tutar (TL)|Room left under the limit', '=IF(N(E6)=0,"",E6*E7-C20)', PARA), (31, 'Onay bekleyen en eski ek iş (gün)|Oldest pending variation (days)', f'=IFERROR(SUMPRODUCT(MAX(({Kt("ad")}<>"")*(LEFT({Kt("du")},1)<>"O")*(LEFT({Kt("du")},1)<>"R")*({Kt("bi")}<>"")*({A["rap"]}-{Kt("bi")}))),0)', '0')):
        oz.yaz(f'A{r}:D{r}', m, kutu=True); oz.yaz(f'E{r}:F{r}', f, fmt=fm, kutu=True, b=True); oz.yuk(r, 18)
    oz.yaz('G28:H28', '=IF(E28="","",IF(E28>E7,"Sınır aşıldı / Limit exceeded",IF(E29>E7,"Bekleyenlerle aşılıyor / Exceeded with pending","Sınır içinde / Within the limit")))', boy=9, kutu=True, al='center', sar=True); oz.yuk(28, 26); oz.renk('G28', 'LEFT(G28,8)<>"Sınır iç"', KOTU); oz.renk('G28', 'LEFT(G28,8)="Sınır iç"', IYI)
    oz.grafik('A33', 'cubuk', 'Duruma göre net tutar (TL) / Net amount by status', [(oz, 'E17:E22')], (oz, 'B18:B22'), w=25, h=7, fmt=TAM)

    # Teklif formu
    fr.yaz('A5:B5', 'Ek iş no|Variation no', b=True, kutu=True, zemin=ACIK); fr.yaz('C5', 'EI-001', inp=True, sabit=True, b=True, al='center'); fr.liste('C5', '=' + Kt('no'))
    b = lambda c: f'=IFERROR(IF(INDEX({Kt(c)},MATCH($C$5,{Kt("no")},0))="","",INDEX({Kt(c)},MATCH($C$5,{Kt("no")},0))),"")'
    fr.yaz('D5:F5', 'Durum|Status', b=True, kutu=True, zemin=ACIK, al='right'); fr.yaz('G5', b('du'), kutu=True, boy=8.5, sar=True, al='center'); fr.yuk(5, 26)
    for r, m, c, f in ((6, 'Tanım|Description', 'ad', None), (7, 'Talimat yazısı|Instruction ref.', 'ta', None), (8, 'Olay tarihi|Event date', 'ol', TARIH), (9, 'Bildirim tarihi|Notice date', 'bi', TARIH), (10, 'Kaynak|Source', 'ka', None), (11, 'Fiyat yöntemi|Pricing method', 'yo', None)):
        fr.yaz(f'A{r}:B{r}', m, b=True, kutu=True, zemin=ACIK); fr.yaz(f'C{r}:G{r}', b(c), kutu=True, fmt=f, al='left', sar=True); fr.yuk(r, 19)
    fr.bolum(13, 'Fiyat dökümü|Price build-up'); fr.baslik(14, ['Sıra|No', 'Tür|Type', 'Kalem|Line', 'Birim|Unit', 'Miktar|Qty', 'Birim fiyat|Rate', 'Tutar (TL)|Amount'])
    dk.yaz('K5', 'Anahtar|Key', boy=8, renk=GRI); dk.ws.column_dimensions['K'].width = 13
    for r in range(DN.r1, DN.r2 + 1): dk.yaz(f'K{r}', f'=IF(B{r}="","",B{r}&"-"&COUNTIF(B${DN.r1}:B{r},B{r}))', boy=8, renk='A0AAB4')
    key = f"'Fiyat dökümü'!$K${DN.r1}:$K${DN.r2}"
    for i in range(15):
        r = 15 + i; fr.yaz(f'A{r}', i + 1, al='center', kutu=True, zemin=ACIK, boy=9)
        for c, a, f in zip('BCDEFG', ('t', 'ad', 'br', 'm', 'f', 'tt'), (None, None, None, MIK, PARA, PARA)): fr.yaz(f'{c}{r}', f'=IFERROR(INDEX({DN(a)},MATCH($C$5&"-"&$A{r},{key},0)),"")', fmt=f, kutu=True, boy=8.5, sar=c in 'BC', al='center' if c == 'D' else None)
        fr.yuk(r, 25 if i < 6 else 16)
    for r, m, f in ((30, 'Döküm toplamı|Direct cost', b('do')), (31, 'Genel gider ve kâr|Overheads and profit', '=IF(OR(G30="",G32=""),"",G32-G30)'), (32, 'TEKLİF TUTARI (KDV hariç)|QUOTATION (excl. VAT)', b('te')), (33, 'İstenen süre (gün)|Time claimed (days)', b('gi'))):
        z = 'CFE8E5' if r == 32 else None; fr.yaz(f'A{r}:F{r}', m, b=r == 32, al='right', kutu=True, zemin=z); fr.yaz(f'G{r}', f, b=r == 32, fmt='0' if r == 33 else PARA, kutu=True, zemin=z); fr.yuk(r, 20)
    fr.yaz('A34:G34', f'=IF(COUNTIF({DN("ei")},C5)>15,"Döküm 15 satırı aşıyor, eki yazdırın / More than 15 lines, attach the build-up","")', boy=8.5, renk='B3261E')
    fr.imza(35, [(('A', 'B'), 'Yüklenici|Contractor'), (('C', 'D'), 'Yapı denetim / kontrol|Supervision'), (('E', 'G'), 'İdare / işveren|Employer')])
    for m, t in (('Kayıt listesindeki uyarılar|Warnings in the register', Kt), ('Süre etkisi uyarıları|Time impact warnings', SR), ('Tahsilat uyarıları|Receipt warnings', HT)): k.uyari(m, f'=SUMPRODUCT(--(LEN({t("uy")})>0))')
    k.adim = ['Özet sayfasına sözleşme bedelini, iş artışı sınırını ve bildirim süresini yazın.|Enter contract price, limit and notice period on the summary.', 'Talimat ya da olay günü kayıt satırını açın; yazılı bildirimi süresi dolmadan gönderin.|Open a row on the day of the event and send written notice in time.', 'Fiyat dökümünü kalem kalem girin; genel gider ve kâr yalnız yeni fiyatlara eklenir.|Enter the build-up line by line; overheads and profit apply only to new rates.', 'Etkilenen faaliyeti ve bolluğunu “Süre etkisi” sayfasına yazın.|Enter the affected activity and its float.', 'Teklif formunda numarayı seçip yazdırın, imzalatın.|Pick the number on the quotation form, print and sign.', 'Onay gelince durumu, tutarı ve tarihi girin.|On approval enter status, amount and date.', 'Hakedişe giren ve tahsil edilen tutarları kendi sayfasına işleyin.|Record amounts in payments and received.']
    k.dayanak = ['Kamu yapım işlerinde iş artışı birim fiyatlı sözleşmede %20, götürü bedelde %10 ile sınırlıdır (4735 sayılı Kanun md. 24). Özel sözleşmede kendi sınırınızı yazın.|Turkish public works limit additions to 20% (unit price) or 10% (lump sum). Enter your own limit in private contracts.', 'Bildirim süresi sözleşmeye göre değişir; örnekte 15 gündür.|The notice period depends on the contract; the example uses 15 days.', 'Bitişe etki = eklenen süre − toplam bolluk. Bolluğu yeten iş süre uzatımı gerektirmez.|Effect on completion = added days − total float.', 'Eksilen iş eksi miktarla girilir; sınır hesabında artışlar tek başına izlenir.|Enter omissions as negative quantities; the limit is tracked on additions alone.']
    return k
