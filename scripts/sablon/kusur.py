"""Eksik–kusur dosyası: liste, mahal ve taşeron görünümü, geçici kabul eşiği, kabul eksik tutanağı."""
from datetime import date as T
from .ortak import *

DUR = ['Açık / Open', 'Giderildi (onay bekliyor) / Fixed (awaiting sign-off)', 'Onaylandı / Signed off']
KAT = ['Seramik / Tiling', 'Doğrama / Joinery', 'Boya-sıva / Paint-plaster', 'Mekanik / Mechanical', 'Elektrik / Electrical', 'Yalıtım / Waterproofing', 'Betonarme / Concrete', 'Dış mekân / External', 'Belge-test / Documents-tests']
ONC = ['1 Kabulü engeller / 1 Blocks handover', '2 Süre verilir / 2 Within defects period', '3 Görsel / 3 Cosmetic']
TAS = ['Seramik taşeronu / Tiler', 'Doğrama taşeronu / Joinery', 'Boya taşeronu / Painter', 'Mekanik taşeronu / Mechanical', 'Elektrik taşeronu / Electrical', 'Yalıtım taşeronu / Waterproofing', 'Ana yüklenici / Main contractor']

def kur(ornek):
    k = Kitap('eksik-kusur-listesi', 'C-311', 'Eksik–kusur dosyası', 'Snag list', 'Tespitten doğrulamaya: mahal mahal eksikler, taşerona verilecek liste, geçici kabul eşiği ve kabul tutanağı eki. / From finding to verification: defects room by room, lists for subcontractors, the provisional acceptance threshold and the schedule for the certificate.', ornek)
    oz = k.sayfa('Özet', 'Eksik özeti|Snag summary', 'Duruma, sorumluya, kategoriye ve bloğa göre sayılar; geciken maddeler.|Counts by status, owner, category and block, with overdue items.', [36, 13, 15, 13, 13, 13, 16], 'P', 'C')
    ls = k.sayfa('Eksik listesi', 'Eksik–kusur listesi|Snag list', 'Giderilen madde, doğrulayan onaylayana kadar kapanmaz.|A fixed item stays open until someone verifies it.', [11, 12, 10, 9, 18, 42, 21, 26, 25, 13, 31] + [3, 11] + [13, 20, 24, 13, 13, 12, 18, 28, 10, 14, 38], yaprak=[('A', 'K'), ('M', 'X', 'Eksik–kusur listesi: onay ve bedel|Snag list: sign-off and value')])
    mh = k.sayfa('Mahal matrisi', 'Mahal matrisi|Room matrix', 'Hangi mahalde kaç açık madde var, hangisi teslime hazır?|Open items per room and which rooms are ready to hand over.', [13, 10, 22] + [12] * 9 + [12, 24], 'L', 'G')
    tf = k.sayfa('Taşeron formu', 'Taşeron eksik listesi|Subcontractor snag sheet', 'Seçilen sorumlunun açık maddeleri; imzalatıp verin.|Open items of the chosen owner, to be signed for.', [10, 25, 46, 14, 14, 14, 17], 'P', 'C')
    kb = k.sayfa('Kabul durumu', 'Geçici kabul durumu|Provisional acceptance status', 'Eksik bedelinin sözleşme bedeline oranı, engelleyen maddeler ve günlük ceza.|Value of defects against the contract price, blocking items and the daily penalty.', [40, 16, 16, 18, 34], 'P', 'C')

    # Özet üst bilgi
    oz.yaz('A5', 'Rapor tarihi|Report date', b=True, kutu=True, zemin=ACIK); oz.yaz('B5:C5', T(2026, 10, 7) if ornek else '=TODAY()', inp=True, sabit=True, fmt=TARIH, al='center', b=True); RT = oz.ref('B5')
    oz.yaz('A6', 'Proje|Project', b=True, kutu=True, zemin=ACIK); oz.yaz('B6:G6', 'Örnek konut projesi / Example housing project', inp=True); PRJ = oz.ref('B6')
    k.proje = PRJ; oz.tasi = {0: 'B6', 1: 'B5'}; oz.yok = [5, 6]
    k.antet_girdi = [('Proje|Project', 'Örnek konut projesi / Example housing project' if ornek else None, None), ('Rapor tarihi|Report date', T(2026, 10, 7) if ornek else '=TODAY()', TARIH), ('Hazırlayan|Prepared by', 'Teknik ofis / Technical office' if ornek else None, None)]
    v = [('B', '3', 'D12', 'Banyo / Bathroom', 'Duvar seramiğinde çatlak karo / Cracked wall tile', KAT[0], TAS[0], ONC[1], T(2026, 10, 2), DUR[2], T(2026, 10, 1), 'F-1182, F-1207', 'Kontrol müh. / Supervisor', None, 'MIM-305 / C', T(2026, 10, 1), None, 1200),
         ('B', '3', 'D12', 'Salon / Living room', 'Pencere denizliği silikonu eksik / Sill sealant missing', KAT[1], TAS[1], ONC[1], T(2026, 10, 5), DUR[0], None, 'F-1183', None, None, None, None, None, 900),
         ('B', '3', 'D11', 'Koridor / Corridor', 'Yangın kapısı kasası ölçüsü farklı / Fire door frame size differs', KAT[1], TAS[1], ONC[0], T(2026, 10, 6), DUR[1], None, 'F-1190', None, 'RFI-014', 'MIM-310 / B', T(2026, 10, 5), None, 18500),
         ('B', '3', 'D11', 'Mutfak / Kitchen', 'Priz çerçevesi eksik / Socket cover missing', KAT[4], TAS[4], ONC[1], T(2026, 10, 12), DUR[0], None, 'F-1191', None, None, 'ELK-204 / A', None, None, 350),
         ('B', '4', 'D15', 'Banyo / Bathroom', 'Gider eğimi yetersiz, su birikiyor / Floor drain falls inadequate', KAT[5], TAS[5], ONC[0], T(2026, 10, 14), DUR[0], None, 'F-1196', None, None, 'MIM-305 / C', None, None, 9500),
         ('B', '4', 'D15', 'Salon / Living room', 'Tavan boyasında dalga / Uneven ceiling paint', KAT[2], TAS[2], ONC[2], T(2026, 10, 16), DUR[0], None, 'F-1197', None, None, None, None, None, 1800),
         ('B', '0', 'Hol / Lobby', 'Giriş holü / Lobby', 'Yangın dolabı testi yapılmadı / Hose reel not tested', KAT[8], TAS[3], ONC[0], T(2026, 10, 9), DUR[0], None, None, None, None, None, None, None, 2500)]
    A = ls.tablo(5, [('no', 'No', 'n:EK-000', 'c'), ('bl', 'Blok|Block', 'g', 'c'), ('kt', 'Kat|Level', 'g', 'c'), ('dr', 'Daire|Unit', 'g', 'c'), ('mh', 'Mahal|Room', 'g', None), ('ta', 'Eksik ya da kusur|Defect', 'g', None), ('ka', 'Kategori|Category', ('l', KAT), None), ('so', 'Sorumlu|Owner', ('l', '=@TAS'), None), ('on', 'Öncelik|Priority', ('l', ONC), None), ('he', 'Hedef tarih|Target', 'g', TARIH), ('du', 'Durum|Status', ('l', DUR), None), ('b1', '', 'ara', None), ('no2', 'No', '=IF([ta]="","",[no])', 'c'), ('kp', 'Onay tarihi|Signed off on', 'g', TARIH), ('fo', 'Fotoğraf no|Photos', 'g', None), ('do', 'Doğrulayan|Verified by', 'g', None), ('rf', 'RFI', 'g', 'c'), ('pa', 'Proje / rev|Drawing', 'g', 'c'), ('ft', 'Kapanış fotoğrafı|Closing photo', 'g', TARIH), ('ln', 'Fotoğraf bağlantısı|Photo link', 'g', None), ('mb', 'Mahal anahtarı|Room key', '=IF([ta]="","",[bl]&" · "&[kt]&" · "&[dr]&" · "&[mh])', None),
                     ('gk', 'Gecikme (gün)|Days late', f'=IF(OR([ta]="",[he]="",[du]="Onaylandı / Signed off"),"",MAX(0,{RT}-[he]))', SAY), ('bd', 'Tahmini bedel (TL)|Est. cost', 'g', TAM),
                     ('uy', 'Kontrol|Check', '=IF(TRIM([ta])="","",IF([du]="","Durum seçilmedi / No status",IF([so]="","Sorumlu yok / No owner",IF([du]="Onaylandı / Signed off",IF(OR([kp]="",TRIM([fo])="",TRIM([do])=""),"Doğrulama eksik / Verification missing",IF(AND([ft]<>"",N([ft])<N([kp])),"Fotoğraf onaydan önce çekilmiş / Photo taken before sign-off","")),IF(N([gk])>0,"Süresi geçti / Overdue","")))))', 'u')], 500, v, suz=True)
    ls.ws.freeze_panes = 'G6'; ac = f'{A("ta")},"<>",{A("du")},"<>Onaylandı / <>Signed off"'

    # Özet tablolar
    oz.karolar(8, [(('A', 'A'), 'Toplam madde|All items', f'=COUNTIF({A("ta")},"?*")', '0'), (('B', 'C'), 'Kapanmamış|Not closed', f'=COUNTIFS({ac})', '0'), (('D', 'E'), 'Süresi geçen|Overdue', f'=COUNTIF({A("gk")},">0")', '0'), (('F', 'G'), 'Kapanma oranı|Closed', f'=IF(A9=0,"–",COUNTIFS({A("ta")},"<>",{A("du")},"Onaylandı / Signed off")/A9)', '0%')])
    kol = ['Toplam|Total', 'Açık|Open', 'Onay bekliyor|Awaiting', 'Onaylandı|Signed off', 'Geciken|Overdue', 'Açık bedel (TL)|Open value']
    def ozet(r, bas, ilk, liste, key, inp=False, n=None):
        oz.bolum(r, bas); oz.baslik(r + 1, [ilk] + kol); n = n or len(liste); a = r + 2
        for i in range(n):
            x = a + i; oz.yaz(f'A{x}', liste[i] if i < len(liste) else None, kutu=True, boy=9, inp=inp, sabit=inp and key == 'so')
            q = f'{A(key)},$A{x},{A("ta")},"<>"'
            for c, f, fm in (('B', f'COUNTIFS({q})', SAY), ('C', f'COUNTIFS({q},{A("du")},"Açık / Open")', SAY), ('D', f'COUNTIFS({q},{A("du")},"Giderildi (onay bekliyor) / Fixed (awaiting sign-off)")', SAY), ('E', f'COUNTIFS({q},{A("du")},"Onaylandı / Signed off")', SAY), ('F', f'COUNTIFS({q},{A("gk")},">0")', SAY), ('G', f'SUMIFS({A("bd")},{q},{A("du")},"<>Onaylandı / <>Signed off")', TAM)): oz.yaz(f'{c}{x}', f'=IF($A{x}="","",{f})', kutu=True, boy=9, fmt=fm, al='center' if c != 'G' else None)
        x = a + n; oz.yaz(f'A{x}', 'Toplam|Total', b=True, kutu=True, zemin=TOPLAM)
        for c in 'BCDEFG': oz.yaz(f'{c}{x}', f'=SUM({c}{a}:{c}{x-1})', b=True, kutu=True, zemin=TOPLAM, fmt=TAM if c == 'G' else '0', al='center' if c != 'G' else None)
        oz.renk(f'F{a}:F{x-1}', f'N(F{a})>0', KOTU); return a, x
    a, x = ozet(11, 'Sorumluya göre|By owner', 'Sorumlu (listeyi düzenleyin)|Owner (edit the list)', TAS, 'so', True, 10); tas = oz.ref(f'A{a}:A{x-1}')
    kontrol_say = x
    b1, x2 = ozet(x + 2, 'Kategoriye göre|By category', 'Kategori|Category', KAT, 'ka')
    b2, x3 = ozet(x2 + 2, 'Önceliğe göre|By priority', 'Öncelik|Priority', ONC, 'on')
    b3, x4 = ozet(x3 + 2, 'Bloğa göre|By block', 'Blok (siz yazın)|Block (enter yours)', ['A', 'B', 'C'], 'bl', True, 5)
    for dv in ls.ws.data_validations.dataValidation:
        if dv.formula1 == '=@TAS': dv.formula1 = tas

    # Mahal matrisi
    mh.baslik(5, ['Blok|Block', 'Kat|Level', 'Daire / mahal|Unit / room'] + [c.replace(' / ', '|') for c in KAT] + ['Kapanmamış|Not closed', 'Teslim|Handover'])
    mv = [('B', '0', 'Hol / Lobby'), ('B', '3', 'D11'), ('B', '3', 'D12'), ('B', '4', 'D14'), ('B', '4', 'D15')]
    for i in range(60):
        r = 6 + i
        for c, y in zip('ABC', mv[i] if i < len(mv) else (None,) * 3): mh.yaz(f'{c}{r}', y, inp=True, boy=9, al='center')
        q = f'{A("bl")},$A{r},{A("kt")},$B{r},{A("dr")},$C{r},{ac}'
        for j, kt in enumerate(KAT): mh.yaz(f'{L(4+j)}{r}', f'=IF($C{r}="","",COUNTIFS({q},{A("ka")},"{kt}"))', kutu=True, boy=9, fmt=SAY, al='center')
        mh.yaz(f'M{r}', f'=IF($C{r}="","",SUM(D{r}:L{r}))', kutu=True, b=True, boy=9, fmt='0', al='center'); mh.yaz(f'N{r}', f'=IF($C{r}="","",IF(M{r}=0,"Hazır / Ready",IF(COUNTIFS({q},{A("on")},"1*")>0,"Engel var / Blocked","Süreyle verilebilir / With time allowed")))', kutu=True, boy=9, sar=True)
    mh.renk('D6:L65', 'N(D6)>0', KOTU); mh.renk('N6:N65', '$N6="Hazır / Ready"', IYI); mh.renk('N6:N65', '$N6="Engel var / Blocked"', KOTU); mh.renk('N6:N65', '$N6="Süreyle verilebilir / With time allowed"', ORTA)
    mh.ws.freeze_panes = 'D6'; mh.uzun.append((6, 65, len(mv), 3))
    r = 67; mh.yaz(f'A{r}:C{r}', 'Matriste olmayan açık madde|Open items missing from the matrix', kutu=True, zemin=ACIK, boy=9, sar=True); mh.yaz(f'D{r}', f'=COUNTIFS({ac})-SUM(M6:M65)', kutu=True, b=True, fmt='0', al='center'); mh.yuk(r, 28); mdis = mh.ref(f'D{r}')

    # Taşeron formu
    tf.yaz('A5:B5', 'Sorumlu|Owner', b=True, kutu=True, zemin=ACIK); tf.yaz('C5:D5', f'={oz.ref("D7")}&""', kutu=True, b=True, al='center'); oz.yaz('A7:C7', 'Taşeron formunda basılacak sorumlu|Owner to print on the subcontractor sheet', b=True, kutu=True, zemin=ACIK, sar=True, boy=9); oz.yaz('D7:G7', TAS[1], inp=True, sabit=True, b=True, al='center'); oz.liste('D7', '=' + tas); oz.yuk(7, 24); tf.yaz('E5:F5', 'Açık madde|Open items', b=True, kutu=True, zemin=ACIK, al='center'); tf.yaz('G5', f'=COUNTIFS({A("so")},$C$5,{ac})', b=True, kutu=True, al='center', fmt='0'); tf.yuk(5, 22)
    tf.yaz('A6:B6', 'Açık bedel (TL)|Open value', b=True, kutu=True, zemin=ACIK); tf.yaz('C6:D6', f'=SUMIFS({A("bd")},{A("so")},$C$5,{ac})', kutu=True, fmt=TAM, al='center'); tf.yok = [5, 6, 7]; tf.bilgi = [('Tarih|Date', f'={RT}', TARIH), ('Sorumlu|Responsible', f'={tf.ref("C5")}', None), ('Açık madde|Open items', f'={tf.ref("G5")}', '0')]; tf.yaz('E6:F6', 'Tarih|Date', b=True, kutu=True, zemin=ACIK, al='center'); tf.yaz('G6', f'={RT}', kutu=True, fmt=TARIH, al='center'); tf.yuk(6, 22)
    tf.baslik(8, ['No', 'Yer|Location', 'Eksik ya da kusur|Defect', 'Öncelik|Priority', 'Hedef tarih|Target', 'Fotoğraf|Photo', 'Giderildi (tarih, imza)|Fixed (date, sign)'])
    def sira(t, kosul_, i): return f'_xlfn.AGGREGATE(15,6,(ROW({t("no")})-{t.r1-1})/({kosul_}),{i})'
    for i in range(30):
        r = 9 + i; ix = sira(A, f'({A("so")}=$C$5)*({A("ta")}<>"")*({A("du")}<>"Onaylandı / Signed off")', i + 1)
        for c, f, fm in (('A', f'INDEX({A("no")},{ix})', None), ('B', f'INDEX({A("mb")},{ix})', None), ('C', f'INDEX({A("ta")},{ix})', None), ('D', f'LEFT(INDEX({A("on")},{ix}),1)', None), ('E', f'INDEX({A("he")},{ix})', TARIH), ('F', f'INDEX({A("fo")},{ix})&""', None)): tf.yaz(f'{c}{r}', f'=IFERROR({f},"")', kutu=True, boy=9, fmt=fm, sar=True, al='center' if c in 'ADEF' else None)
        tf.yaz(f'G{r}', None, kutu=True); tf.yuk(r, 20)
    tf.renk('E9:E38', f'AND(E9<>"",N(E9)<$G$6)', KOTU)
    tf.imza(40, [(('A', 'C'), 'Listeyi veren|Issued by'), (('D', 'G'), 'Teslim alan taşeron|Received by subcontractor')], 40); tf.dipnot(44, 'Öncelik 1 kabulü engeller, 2 süre verilerek giderilir, 3 görseldir. Giderilen madde, doğrulama yapılana kadar açık sayılır.|Priority 1 blocks handover, 2 is fixed within the time allowed, 3 is cosmetic. A fixed item counts as open until verified.')

    # Kabul durumu
    kb.bolum(5, 'Sözleşme verileri|Contract data'); s = {}
    for i, (key, m, y, f, nt) in enumerate((('bed', 'Sözleşme bedeli (KDV hariç, TL)|Contract price', 32671000, TAM, 'Ek işler dahil güncel bedel|Including variations'), ('sin', 'Eksik bedeli sınırı|Limit on defects', .05, YUZ, 'YİGŞ 41: toplam %5’i geçemez|Turkish public works, art. 41'), ('ce', 'Günlük gecikme cezası (oran)|Daily delay damages', .0006, '0.000%', 'Sözleşmenizdeki oran|From your contract'), ('ec', 'Eksikler için uygulanan pay|Share applied to defects', .10, '0%', 'Günlük cezanın %10’u|10% of the daily damages'), ('it', 'Kabul itibar tarihi|Acceptance date', T(2026, 10, 7), TARIH, 'Tutanaktaki tarih|As on the certificate'), ('sr', 'Eksikler için verilen süre (gün)|Time allowed (days)', 30, '0', 'Tutanağa yazılır|Stated on the certificate')), 6):
        kb.yaz(f'A{i}', m, kutu=True, zemin=ACIK, sar=True, boy=9); kb.yaz(f'B{i}:C{i}', y, inp=True, sabit=key not in ('bed', 'it'), fmt=f, al='right'); kb.yaz(f'D{i}:E{i}', nt, kutu=True, boy=9, renk=GRI, sar=True); s[key] = kb.ref(f'B{i}'); kb.yuk(i, 25)
    kb.bolum(13, 'Kontrol|Checks'); eks = f'SUMIFS({A("bd")},{ac})'; en1 = f'COUNTIFS({ac},{A("on")},"1*")'; son = f'({s["it"]}+{s["sr"]})'
    kb.baslik(14, ['Konu|Item', 'Değer|Value', 'Sınır|Limit', 'Sonuç|Result', 'Açıklama|Note'])
    sat = [('Kapanmamış madde|Items not closed', f'=COUNTIFS({ac})', '0', None, None, None, 'Onaylanmamış her madde sayılır|Every item not signed off'), ('Eksiklerin bedeli (TL)|Value of defects', f'={eks}', TAM, f'={s["bed"]}*{s["sin"]}', TAM, f'=IF(N({s["bed"]})=0,"Bedel girin / Enter price",IF(B16<=C16,"Uygun / OK","Sınır aşıldı / Over limit"))', 'Tahmini bedeller listeden gelir|From the list'), ('Sözleşme bedeline oranı|Share of contract price', f'=IF(N({s["bed"]})=0,"",{eks}/{s["bed"]})', YUZ2, f'={s["sin"]}', YUZ, '=IF(B17="","",IF(B17<=C17,"Uygun / OK","Sınır aşıldı / Over limit"))', None), ('Kabulü engelleyen (öncelik 1)|Blocking (priority 1)', f'={en1}', '0', '=0', '0', '=IF(B18=0,"Uygun / OK","Önce kapatın / Close first")', 'Kullanımı, suyu ya da yangın sistemini etkiler|Prevents use, or fire and water'), ('Bedeli yazılmamış madde|Items without a value', f'=COUNTIFS({ac},{A("bd")},"")', '0', '=0', '0', '=IF(B19=0,"Uygun / OK","Bedel girin / Enter values")', None),
           ('Son tarih|Deadline', f'=IF({s["it"]}="","",{son})', TARIH, None, None, None, 'Kabul tarihi + verilen süre|Acceptance date + time allowed'), ('Geciken gün|Days past deadline', f'=IF({s["it"]}="","",MAX(0,{RT}-{son}))', '0', None, None, None, 'Rapor tarihine göre|To the report date'), ('Günlük ceza (TL)|Daily penalty', f'={s["bed"]}*{s["ce"]}*{s["ec"]}', PARA, None, None, None, 'Bedel × oran × %10|Price × rate × 10%'), ('Biriken ceza (TL)|Penalty to date', '=N(B21)*B22', PARA, None, None, None, 'Açık madde kaldığı sürece|While any item stays open')]
    for i, (m, f, fm, g, gm, h, nt) in enumerate(sat, 15):
        kb.yaz(f'A{i}', m, kutu=True, sar=True, boy=9, zemin=ACIK); kb.yaz(f'B{i}', f, kutu=True, b=True, fmt=fm); kb.yaz(f'C{i}', g, kutu=True, fmt=gm); kb.yaz(f'D{i}', h, kutu=True, b=True, al='center', sar=True, boy=9); kb.yaz(f'E{i}', nt, kutu=True, renk=GRI, boy=8.5, sar=True); kb.yuk(i, 26)
    kb.renk('D15:D23', '$D15="Uygun / OK"', IYI); kb.renk('D15:D23', 'AND($D15<>"",$D15<>"Uygun / OK")', KOTU)
    kb.yaz('A25', 'Genel sonuç|Overall', b=True, kutu=True, zemin=ACIK); kb.yaz('B25:E25', '=IF(OR(D16="",D16="Bedel girin / Enter price"),"Sözleşme bedelini girin / Enter the contract price",IF(AND(D16="Uygun / OK",D18="Uygun / OK"),"Geçici kabul istenebilir / Provisional acceptance can be requested","Henüz hazır değil / Not ready yet"))', b=True, kutu=True, al='center'); kb.yuk(25, 24); kb.renk('B25:E25', 'LEFT($B$25,3)="Geç / Pro"', IYI); kb.renk('B25:E25', 'LEFT($B$25,3)="Hen / Not"', KOTU)
    kb.bolum(27, 'Kabul öncesi belgeler|Documents before acceptance'); kb.baslik(28, ['Belge|Document', 'Hazır mı?|Ready?', 'Tarih|Date', 'Sorumlu|Owner', 'Not|Note'])
    for i, (m, y, d, o, n_) in enumerate((('Uygulandığı gibi (as-built) çizimler|As-built drawings', 'Hayır / No', None, 'Teknik ofis / Technical office', 'Mekanik projeler eksik / Mechanical missing'), ('Test ve devreye alma tutanakları|Test and commissioning records', 'Hayır / No', None, 'Mekanik, elektrik / Services', 'Yangın dolabı testi / Hose reel test'), ('Kullanım ve bakım kılavuzları|Operation and maintenance manuals', 'Evet / Yes', T(2026, 9, 28), 'Teknik ofis / Technical office', None), ('Garanti belgeleri|Warranties', 'Evet / Yes', T(2026, 9, 30), 'Satın alma / Procurement', None), ('Malzeme uygunluk belgeleri|Material certificates', 'Evet / Yes', T(2026, 9, 25), 'Kalite / Quality', None), ('Anahtar ve sayaç teslimi|Keys and meters', 'Hayır / No', None, 'Şantiye şefi / Site manager', None), ('Yüklenicinin kabul başvurusu|Contractor’s request', 'Hayır / No', None, 'Proje müdürü / Project manager', None)), 29):
        kb.yaz(f'A{i}', m, kutu=True, boy=9, sar=True, zemin=ACIK); kb.yaz(f'B{i}', y, inp=True, boy=9, al='center'); kb.yaz(f'C{i}', d, inp=True, boy=9, fmt=TARIH, al='center'); kb.yaz(f'D{i}', o, inp=True, boy=9, sar=True); kb.yaz(f'E{i}', n_, inp=True, boy=9, sar=True); kb.yuk(i, 26)
    kb.liste('B29:B35', EH); kb.renk('B29:B35', '$B29="Evet / Yes"', IYI)

    k.uyari('Liste uyarıları (gecikme, doğrulama, eksik alan)|List warnings', f'=SUMPRODUCT(--(LEN({A("uy")})>0))'); k.uyari('Mahal matrisinde görünmeyen açık madde|Open items missing from the room matrix', f'={mdis}'); k.uyari('Sorumlu listesinde olmayan ad|Owner not in the list', f'=SUMPRODUCT(({A("so")}<>"")*(COUNTIF({tas},{A("so")})=0))')
    k.adim = ['“Özet” sayfasındaki sorumlu listesini kendi taşeronlarınızla değiştirin.|Replace the owner list on the summary with your subcontractors.', 'Mahal mahal gezip her eksiği “Eksik listesi”ne yazın: yer, sorumlu, öncelik, fotoğraf, hedef tarih, tahmini bedel.|Walk room by room and log each defect with location, owner, priority, photo, target and cost.', '“Özet” sayfasında sorumluyu seçin, dolan “Taşeron formu”nu imzalı teslim edin.|Pick the owner on the summary and hand over the filled subcontractor sheet signed.', 'Taşeron bitirince durumu “Giderildi” yapın; yerinde bakıp kapanış fotoğrafıyla “Onaylandı”ya çevirin.|Set to Fixed when done; after checking on site with a closing photo, set to Signed off.', '“Mahal matrisi”nden teslime hazır daireleri izleyin.|Follow which units are ready on the room matrix.', '“Kabul durumu” uygun olunca kabul isteyin, eksik listesinin çıktısını tutanağa ekleyin.|When the status allows, request acceptance and attach the printed snag list.']
    return k
