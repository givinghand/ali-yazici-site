"""Beton döküm dosyası: hacim ve sipariş, ön kontrol, döküm izni, mikser takibi, numune, kür ve tek sayfalık rapor."""
from datetime import date as T, time as S
from .ortak import *

ITEMS = [
 ('Kalıp / Formwork', ['Ölçü, kot ve akslar projeye uygun / Dimensions, levels and grids as drawn', 'Şakül ve terazi / Plumb and level', 'Dikme ve bağlantılar sağlam / Props and ties secure', 'Birleşimler sızdırmaz, yüzey temiz ve yağlı / Joints tight, face clean and oiled', 'Boşluklar doğru yerde / Openings in place']),
 ('Donatı / Reinforcement', ['Çap, adet ve aralık projeye uygun / Bar size, number and spacing as drawn', 'Bindirme boyu ve yeri doğru / Lap length and position correct', 'Etriye sıklaştırma bölgeleri tamam / Confinement links complete', 'Donatı temiz ve sabit / Steel clean and fixed']),
 ('Paspayı / Cover', ['Mesafe takozları doğru kalınlıkta ve yeterli sıklıkta / Spacers correct and frequent enough', 'Üst donatı sehpaları yerinde / Top bar chairs in place']),
 ('Gömülü elemanlar / Cast-in', ['Tesisat boruları ve kılıflar sabit / Conduits and sleeves fixed', 'Ankraj ve filizler doğru konumda / Anchors and starters in position', 'Tesisat disiplinleri onayı alındı / Services sign-off received']),
 ('Temizlik / Cleanliness', ['Kalıp içi temiz, su birikintisi yok / Forms clean, no standing water', 'İş derzi yüzeyi hazırlandı / Construction joint surface prepared']),
 ('Beton / Concrete', ['Sınıf ve kıvam doğru / Grade and slump correct', 'Miktar metrajla kontrol edildi / Quantity checked against take-off', 'Sevkiyat aralığı planlandı / Delivery interval planned']),
 ('Ekipman ve ekip / Plant and crew', ['Pompa yeri ve erişim uygun / Pump position and reach OK', 'Vibratör ve yedeği hazır / Vibrators and spare ready', 'Ekip yeterli / Crew sufficient']),
 ('Hava ve kür / Weather and curing', ['Hava uygun / Weather suitable', 'Kür planı ve sorumlusu belli / Curing plan and owner defined']),
 ('Numune / Samples', ['Numune sayısı ve kalıpları hazır / Sample count and moulds ready']),
]

SINIF = ['C16/20', 'C20/25', 'C25/30', 'C30/37', 'C35/45', 'C40/50', 'C45/55', 'C50/60']

def kur(ornek):
    k = Kitap('beton-dokum-onay-formu', 'C-306', 'Beton döküm dosyası', 'Concrete pour file', 'Bir dökümün baştan sona kaydı: teorik hacim ve sipariş, 25 maddelik ön kontrol, döküm izni, mikserler, numuneler ve kür. / One pour from start to finish: volume and order, 25-item pre-pour check, permission, trucks, samples and curing.', ornek)
    rp = k.sayfa('Döküm raporu', 'Beton döküm raporu|Pour report', 'Diğer sayfalardan dolan tek sayfalık rapor. Yazdırıp imzalatın.|One-page report filled from the other sheets, ready to print and sign.', [27, 14, 18, 27, 14, 18], 'P', 'C')
    bl = k.sayfa('Döküm bilgisi', 'Döküm bilgisi ve sipariş|Pour data and order', 'Eleman, beton sınıfı, kabul sınırları, teorik hacim ve sipariş miktarı.|Element, grade, acceptance limits, theoretical volume and order quantity.', [14, 46, 12, 12, 12, 12, 14, 34])
    kn = k.sayfa('Kontrol listesi', 'Döküm öncesi kontrol|Pre-pour check', '“Hayır” seçilen madde; düzeltme, sorumlu ve ikinci kontrol yazılmadan kapanmaz.|A “No” item stays open until correction, owner and second check are recorded.', [11, 28, 62, 15, 34, 22, 26, 32])
    iz = k.sayfa('Onay ve izin', 'Disiplin onayları ve döküm izni|Sign-offs and permission to pour', 'Kalıp, donatı ve tesisat onayları tamamlanmadan izin satırı “hazır” olmaz.|Permission is not shown as ready until every discipline has signed off.', [12, 42, 30, 15, 12, 18, 32], 'L', 'C')
    mx = k.sayfa('Mikser takibi', 'Mikser takibi|Truck log', 'İrsaliye, hacim, saatler, çökme ve sıcaklık. Geciken, sınır dışı kalan ya da arası açılan mikseri işaretler.|Delivery note, volume, times, slump and temperature. Flags late trucks, readings out of limits and long gaps.',
                 [11, 16, 14, 11, 13, 11, 11, 11, 11, 11, 11, 10, 14, 11, 11, 13, 42])
    nm = k.sayfa('Numune', 'Numune ve dayanım|Samples and strength', 'Kırım günleri, sonuçlar ve TS EN 206 Ek B’ye göre kabul kontrolü.|Test dates, results and the identity check of EN 206 Annex B.', [11, 13, 15, 15, 10, 13, 13, 13, 14, 14, 36])
    kr = k.sayfa('Kür takibi', 'Kür ve kalıp alma|Curing and striking', 'Günlük kür kaydı, sıcaklıklar ve kalıp alma kararı için erken dayanım.|Daily curing record, temperatures and early strength for the striking decision.', [12, 13, 12, 30, 14, 14, 14, 24, 14, 34])

    # Döküm bilgisi
    bl.bolum(5, 'Kimlik|Identification')
    r = 6
    for m, v, o in (('Proje|Project', 'Örnek konut projesi / Example housing project', {}), ('Döküm no|Pour no.', 'DÖ-041', {}), ('Blok, kat, aks|Block, level, grid', 'B blok, 4. kat, 1–5 / A–D / Block B, L4', {}), ('Eleman|Element', 'Döşeme ve kirişler / Slab and beams', {}), ('Paftalar|Drawings', 'PRJ-STR-DWG-B1-0104 / C', {}), ('Döküm tarihi|Pour date', T(2026, 8, 10), {'fmt': TARIH}), ('Planlanan başlangıç|Planned start', S(12, 30), {'fmt': SAAT}), ('Beton üreticisi ve santral|Supplier and plant', 'Örnek Hazır Beton, Kemalpaşa', {}), ('Şartname maddesi|Specification clause', 'Teknik şartname 5.4 (örnek) / Specification 5.4 (example)', {})):
        r = bl.alanlar(r, [(m, v, dict(inp=True, **o))], 'A', 'B', 'C', 'H')
    r = 16; bl.bolum(r, 'Beton ve kabul sınırları|Concrete and acceptance limits')
    alan = {}
    for i, (key, m, v, f, kay) in enumerate((('sin', 'Beton sınıfı|Strength class', 'C30/37', None, 'Projeden|From the design'), ('tip', 'Numune tipi|Specimen', 'Küp / Cube', None, '150 mm küp ya da 150×300 mm silindir|150 mm cube or 150×300 mm cylinder'), ('smin', 'Çökme alt sınır (mm)|Slump min', 160, '0', 'S4 kıvam sınıfı|Class S4'), ('smax', 'Çökme üst sınır (mm)|Slump max', 210, '0', 'S4 kıvam sınıfı|Class S4'), ('tmin', 'Beton sıcaklığı alt (°C)|Concrete temp. min', 5, '0', 'Şartnamenize göre|Your specification'), ('tmax', 'Beton sıcaklığı üst (°C)|Concrete temp. max', 32, '0', 'Şartnamenize göre|Your specification'),
                                                 ('sure', 'Santralden boşaltma sonuna süre (dk)|Batching to discharge (min)', 120, '0', 'Şartnamenize göre|Your specification'), ('ara', 'İki mikser arası en fazla (dk)|Longest gap between trucks (min)', 45, '0', 'Soğuk derz için kendi sınırınız|Your own cold joint limit'), ('fire', 'Fire ve pompa payı|Waste and pump allowance', .05, YUZ, 'Kendi kaydınızdan|From your records'), ('mik', 'Mikser kapasitesi (m³)|Truck capacity', 8, '0.0', 'Üreticiyle teyit edin|Confirm with supplier'), ('kmik', 'Numune alınacak mikser|Trucks to sample', 3, '0', '25–100 m³ için 3 (2015/04)|3 for 25–100 m³ (2015/04)'), ('knum', 'Toplam numune|Specimens', 9, '0', '3’ü 7, 6’sı 28 günlük|3 at 7 days, 6 at 28'), ('kur', 'En az kür süresi (gün)|Minimum curing (days)', 7, '0', 'Şartnamenize göre|Your specification'), ('sok', 'Erken sökümde aranan dayanım oranı|Strength needed to strike early', .70, '0%', 'Statik projeden|From the designer'))):
        x = 17 + i; bl.yaz(f'A{x}:B{x}', m, kutu=True, zemin=ACIK); bl.yaz(f'C{x}:D{x}', v, inp=True, sabit=key not in ('sin',), fmt=f, al='center'); bl.yaz(f'E{x}:H{x}', kay, kutu=True, renk=GRI, boy=9); alan[key] = bl.ref(f'C{x}')
    bl.liste('C17', SINIF); bl.liste('C18', ['Küp / Cube', 'Silindir / Cylinder'])
    FCK = f'IF(LEFT({alan["tip"]},1)="K",VALUE(MID({alan["sin"]},FIND("/",{alan["sin"]})+1,3)),VALUE(MID({alan["sin"]},2,FIND("/",{alan["sin"]})-2)))'
    r = 32; bl.bolum(r, 'Teorik hacim|Theoretical volume')
    H = bl.tablo(33, [('no', 'Sıra|No', 'n:0', 'c'), ('ad', 'Eleman|Part', 'g', None), ('n', 'Adet|No.', 'g', '0;-0'), ('b', 'Boy (m)|Length', 'g', '0.00'), ('e', 'En (m)|Width', 'g', '0.00'), ('h', 'Yükseklik (m)|Depth', 'g', '0.00'), ('v', 'Hacim (m³)|Volume', '=IF(OR([n]="",[b]=""),"",ROUND([n]*[b]*N([e])*N([h]),3))', '0.000;-0.000'), ('nt', 'Not|Note', 'g', None)], 12, [('Döşeme / Slab', 1, 17.6, 14.4, .15, 'Aks dışından dışına / Out to out'), ('Kiriş, döşeme altı / Beams below slab', 4, 14.4, .3, .35, 'Döşeme altında kalan kısım / Downstand only'), ('Merdiven boşluğu / Stair opening', -1, 2.4, 1.6, .15, 'Düşülür / Deducted')], toplam=('v',))
    vt = bl.ref(f'G{H.r2+1}'); r = H.r2 + 3
    bl.karolar(r, [(('A', 'B'), 'Teorik (m³)|Theoretical', f'={vt}', '0.00'), (('C', 'D'), 'Sipariş (m³)|Order', f'=CEILING(ROUND({vt}*(1+N({alan["fire"]})),3),1)', '0'), (('E', 'F'), 'Mikser sayısı|Trucks', f'=IF(N({alan["mik"]})=0,0,ROUNDUP(C{r+1}/{alan["mik"]},0))', '0'), (('G', 'H'), 'Aranan küp/silindir dayanımı (MPa)|Required strength', f'=IFERROR({FCK},"")', '0')])
    sip, fck = bl.ref(f'C{r+1}'), bl.ref(f'G{r+1}')
    P = {x: bl.ref(f'C{y}') for x, y in (('proje', 6), ('no', 7), ('yer', 8), ('ele', 9), ('paf', 10), ('tar', 11), ('bas', 12), ('ure', 13))}

    # Kontrol listesi
    veri = []
    for sec, its in ITEMS:
        for it in its:
            bad = it.startswith('Mesafe takozları')
            veri.append((sec, it, 'Hayır / No' if bad else 'Evet / Yes', 'Takoz aralığı 80 cm’ye indirildi / Spacing reduced to 80 cm' if bad else None, 'Demir ekibi / Rebar crew' if bad else None, 'Saha müh., 11.20 / Site eng., 11:20' if bad else None))
    K = kn.tablo(5, [('no', 'No', 'n:0', 'c'), ('bo', 'Bölüm|Section', 'g', None), ('ad', 'Kontrol maddesi|Check item', 'g', None), ('so', 'Uygun mu?|OK?', ('l', ['Evet / Yes', 'Hayır / No', 'Uygulanmaz / N/A']), 'c'), ('du', 'Düzeltme|Correction', 'g', None), ('sr', 'Sorumlu|Owner', 'g', None), ('ik', 'İkinci kontrol (ad, saat)|Second check', 'g', None),
                     ('st', 'Durum|Status', '=IF([ad]="","",IF(TRIM([so])="","Kontrol edilmedi / Not checked",IF(LEFT([so],1)<>"H","Tamam / OK",IF(AND(LEN(TRIM([du]))>0,LEN(TRIM([sr]))>0,LEN(TRIM([ik]))>0),"Düzeltildi / Corrected","AÇIK: E, F, G doldurulmalı / OPEN: fill E, F, G"))))', None)], 35, veri)
    if not ornek:
        for i, v in enumerate(veri): kn.ws.cell(K.r1 + i, 2).value = iki(v[0]); kn.ws.cell(K.r1 + i, 3).value = iki(v[1])
    kn.renk(f'A{K.r1}:H{K.r2}', f'LEFT($H{K.r1},2)="AÇ"', KOTU); kn.renk(f'H{K.r1}:H{K.r2}', f'LEFT($H{K.r1},1)="D"', ORTA); kn.renk(f'H{K.r1}:H{K.r2}', f'LEFT($H{K.r1},1)="T"', IYI)
    x = K.r2 + 2; kn.yaz(f'B{x}', 'Kontrol sonucu|Check result', b=True, kutu=True, zemin=ACIK)
    kn.yaz(f'C{x}:E{x}', f'=IF(COUNTIF({K("st")},"AÇIK*")>0,"Açık madde var / Open items",IF(COUNTIF({K("st")},"Kontrol*")>0,"Kontrol edilmemiş madde var / Items not checked","Yetkili incelemesine hazır / Ready for authorised review"))', b=True, kutu=True); kn.yuk(x, 22); sonuc = kn.ref(f'C{x}')

    # Onay ve izin
    iz.bolum(5, 'Disiplin onayları|Discipline sign-offs')
    O = iz.tablo(6, [('no', 'No', 'n:0', 'c'), ('is', 'Onay konusu|Sign-off', 'g', None), ('ki', 'Onaylayan (ad, görev)|Signed by', 'g', None), ('ta', 'Tarih|Date', 'g', TARIH), ('sa', 'Saat|Time', 'g', SAAT), ('so', 'Sonuç|Result', ('l', ['Uygun / OK', 'Şartlı / Conditional', 'Uygun değil / Not OK', 'Uygulanmaz / N/A']), 'c'), ('nt', 'Şart ya da not|Condition or note', 'g', None)], 8,
                 [('Kalıp ve iskele / Formwork and falsework', 'Saha mühendisi / Site engineer', T(2026, 8, 10), S(9, 30), 'Uygun / OK', None), ('Ölçü ve kotlar / Setting out and levels', 'Harita ekibi / Surveyor', T(2026, 8, 10), S(9, 50), 'Uygun / OK', 'Kot tutanağı HT-112 / Level record'), ('Donatı / Reinforcement', 'Yapı denetim / Building inspection', T(2026, 8, 10), S(11, 40), 'Uygun / OK', 'Takoz düzeltmesi görüldü / Spacer fix seen'), ('Elektrik boruları / Electrical conduits', 'Elektrik şefi / Electrical lead', T(2026, 8, 10), S(10, 45), 'Uygun / OK', None), ('Mekanik kılıflar / Mechanical sleeves', 'Mekanik şefi / Mechanical lead', T(2026, 8, 10), S(10, 50), 'Uygun / OK', None), ('Pompa ve döküm planı / Pump and pour plan', 'Şantiye şefi / Site manager', T(2026, 8, 10), S(11, 50), 'Uygun / OK', None)])
    if not ornek:
        for i, m in enumerate(('Kalıp ve iskele / Formwork and falsework', 'Ölçü ve kotlar / Setting out and levels', 'Donatı / Reinforcement', 'Elektrik boruları / Electrical conduits', 'Mekanik kılıflar / Mechanical sleeves', 'Pompa ve döküm planı / Pump and pour plan')): iz.ws.cell(O.r1 + i, 2).value = m
    iz.bolum(16, 'İzin için ön şartlar|Conditions for permission'); on = []
    for i, (m, f) in enumerate((('Kontrol listesinde açık ya da bakılmamış madde yok|No open or unchecked item', f'LEFT({sonuc},1)="Y"'), ('Bütün disiplin onayları tarihli ve uygun|All sign-offs dated and OK', f'SUMPRODUCT(({O("is")}<>"")*(LEFT({O("so")},10)<>"Uygulanmaz")*(({O("ta")}="")+({O("so")}="")+(LEFT({O("so")},8)="Uygun de")>0))=0'), ('Şartlı onayda şart yazılmış|Condition written for every conditional sign-off', f'SUMPRODUCT((LEFT({O("so")},1)="Ş")*({O("nt")}=""))=0'), ('Beton sınıfı ve döküm tarihi girilmiş|Grade and date entered', f'AND({alan["sin"]}<>"",{P["tar"]}<>"")')), 17):
        iz.yaz(f'A{i}:E{i}', m, kutu=True); iz.yaz(f'F{i}:G{i}', f'=IF({f},"Tamam / OK","Eksik / Missing")', kutu=True, b=True, al='center'); on.append(f'LEFT(F{i},1)="T"')
    iz.bolum(22, 'Döküm izni|Permission to pour')
    iz.yaz('A23:E23', 'İzin verilebilir mi?|Can permission be given?', b=True, kutu=True, zemin=ACIK); iz.yaz('F23:G23', f'=IF(AND({",".join(on)}),"Ön şartlar tamam / Conditions met","Ön şart eksik / Condition missing")', b=True, kutu=True, al='center')
    iz.renk('F17:G20', 'LEFT($F17,1)="T"', IYI); iz.renk('F17:G20', 'LEFT($F17,1)="E"', KOTU); iz.renk('F23:G23', 'ISNUMBER(SEARCH("tamam",$F$23))', IYI); iz.renk('F23:G23', 'ISNUMBER(SEARCH("eksik",$F$23))', KOTU)
    for x, m, v, f in ((24, 'İzni veren (ad, görev)|Given by', 'Kontrol mühendisi (örnek) / Supervisor (example)', None), (25, 'İzin tarihi|Date', T(2026, 8, 10), TARIH), (26, 'İzin saati|Time', S(12, 10), SAAT), (27, 'İzin şartları|Conditions', 'Yağmur başlarsa döküm derz yerinde durdurulur / Stop at the joint if rain starts', None)):
        iz.yaz(f'A{x}:B{x}', m, kutu=True, zemin=ACIK, b=True); iz.yaz(f'C{x}:G{x}', v, inp=True, fmt=f, al='left')
    iz.imza(29, [(('A', 'B'), 'Taşeron|Subcontractor'), (('C', 'C'), 'Şantiye şefi|Site manager'), (('D', 'F'), 'Yapı denetim|Building inspection'), (('G', 'G'), 'İdare / kontrol|Employer / supervisor')])
    iz.dipnot(33, 'Ön şartların tamam görünmesi izin yerine geçmez. Döküm, yetkili kişinin adı ve saatiyle verdiği imzalı izinle başlar.|Conditions met is not permission. The pour starts with the signed permission of the authorised person.')
    izin = iz.ref('C26'); izv = iz.ref('C24'); izd = iz.ref('F23')

    # Mikser takibi
    dk = lambda a, b: f'ROUND(MOD([{b}]-[{a}],1)*1440,0)'
    mv = []
    for i, (m, a, b, c, d, sl, sc) in enumerate(((8, (11, 55), (12, 22), (12, 30), (13, 5), 190, 27), (8, (12, 35), (13, 2), (13, 10), (13, 48), 185, 27), (8, (13, 15), (13, 44), (13, 55), (14, 32), 195, 28), (8, (14, 0), (14, 26), (14, 40), (15, 18), 180, 28), (8, (14, 45), (15, 14), (15, 28), (16, 8), 190, 28), (6, (15, 35), (16, 5), (16, 22), (17, 0), 185, 27))):
        mv.append((f'S-{20418+i}', f'35 ÖRN {101+i}', m, 'C30/37', S(*a), S(*b), S(*c), S(*d), sl, sc, 'Hayır / No', 'Kabul / Accepted'))
    M = mx.tablo(5, [('no', 'Mikser|Truck', 'n:0', 'c'), ('ir', 'İrsaliye no|Delivery note', 'g', 'c'), ('pl', 'Plaka|Plate', 'g', 'c'), ('m', 'Hacim (m³)|Volume', 'g', '0.0'), ('sn', 'Gelen sınıf|Class', ('l', SINIF), 'c'), ('s1', 'Santral çıkış|Batched', 'g', SAAT), ('s2', 'Varış|Arrived', 'g', SAAT), ('s3', 'Boşaltma başı|Start', 'g', SAAT), ('s4', 'Boşaltma sonu|End', 'g', SAAT), ('sl', 'Çökme (mm)|Slump', 'g', '0'), ('sc', 'Beton (°C)|Temp.', 'g', '0'), ('su', 'Su katıldı mı?|Water added?', ('l', EH), 'c'), ('ka', 'Karar|Decision', ('l', ['Kabul / Accepted', 'Ret / Rejected']), 'c'),
                      ('to', 'Toplam süre (dk)|Total time', f'=IF(OR([s1]="",[s4]=""),"",{dk("s1","s4")})', '0'), ('ar', 'Önceki mikserle ara|Gap', '=IF(OR([s3]="",N(@UP)=0),"",ROUND(([s3]-@UP)*1440,0))', '0'), ('ku', 'Birikimli (m³)|Running total', '=IF([m]="","",SUMIF([ka^],"Kabul*",[m^]))', '0.0'),
                      ('uy', 'Kontrol|Check', f'=IF([ir]&[m]="","",IF([ka]="","Karar yazılmadı / No decision",IF(LEFT([ka],1)="R","",IF([sn]<>{alan["sin"]},"Sınıf siparişten farklı / Wrong class",IF(OR(N([sl])<{alan["smin"]},N([sl])>{alan["smax"]}),"Çökme sınır dışı / Slump out of limits",IF(OR(N([sc])<{alan["tmin"]},N([sc])>{alan["tmax"]}),"Sıcaklık sınır dışı / Temperature out of limits",IF(LEFT([su],1)="E","Sahada su katılmış / Water added on site",IF(N([to])>{alan["sure"]},"Süre sınırı aşıldı / Over time limit",IF(N([ar])>{alan["ara"]},"Mikser arası uzun, soğuk derz riski / Long gap, cold joint risk","")))))))))', 'u')], 60, mv)
    for r in range(M.r1, M.r2 + 1):
        c = mx.ws[f'{M.h("ar")}{r}']; c.value = '=""' if r == M.r1 else c.value.replace('@UP', f'{M.h("s4")}{r-1}')
    kab = f'SUMIF({M("ka")},"Kabul*",{M("m")})'

    # Numune
    nv = []; res = [(27.1, 41.2, 40.4), (26.4, 39.6, 40.9), (28.0, 42.1, 41.3)]
    for i, mno in enumerate((1, 3, 5)):
        for j, g in enumerate((7, 28, 28)): nv.append((mno, f'41-{i+1}{"ABC"[j]}', g, T(2026, 8, 17) if g == 7 else T(2026, 9, 7), res[i][j]))
    N_ = nm.tablo(5, [('no', 'Sıra|No', 'n:0', 'c'), ('mi', 'Mikser no|Truck', 'g', '0'), ('ir', 'İrsaliye|Delivery note', f'=IF([mi]="","",IFERROR(INDEX({M("ir")},[mi])&"",""))', 'c'), ('et', 'Numune etiketi|Specimen ID', 'g', 'c'), ('ya', 'Yaş (gün)|Age', ('l', ['7', '28', '56']), '0'), ('kt', 'Kırılacağı gün|Due', f'=IF(OR([ya]="",{P["tar"]}=""),"",{P["tar"]}+[ya])', TARIH), ('gt', 'Kırıldığı gün|Tested', 'g', TARIH), ('fc', 'Sonuç (MPa)|Result', 'g', '0.0'), ('or', 'Sınıfa oranı|Share of class', f'=IF(OR([fc]="",N({fck})=0),"",[fc]/{fck})', '0%'),
                       ('ort', 'Mikser ort. 28 gün|Truck mean, 28 d', '=IF(OR([mi]="",[ya]<>28,COUNTIFS([mi^],[mi],[ya^],28)>1,COUNTIFS([mi:],[mi],[ya:],28,[fc:],">0")=0),"",AVERAGEIFS([fc:],[mi:],[mi],[ya:],28,[fc:],">0"))', '0.0'),
                       ('uy', 'Kontrol|Check', f'=IF([mi]="","",IF(AND([fc]<>"",[gt]=""),"Kırım tarihi yok / No test date",IF(AND([gt]<>"",[gt]<>[kt]),"Kırım günü farklı / Tested on another day",IF(AND([ya]=28,[fc]<>"",N([fc])<{fck}-4),"Tek sonuç sınırın altında / Single result too low",""))))', 'u')], 24, nv)
    x = N_.r2 + 2; nm.bolum(x, 'Kabul kontrolü (28 gün)|Acceptance check (28 days)'); nk = {}
    n28 = f'COUNT({N_("ort")})'
    for i, (key, m, f, fm) in enumerate((('n', 'Mikser sayısı (n)|Trucks tested (n)', f'={n28}', '0'), ('ort', 'Ortalama dayanım fcm (MPa)|Mean strength', f'=IF({n28}=0,"",AVERAGE({N_("ort")}))', '0.0'), ('mn', 'En küçük mikser ortalaması (MPa)|Lowest truck mean', f'=IF({n28}=0,"",MIN({N_("ort")}))', '0.0'), ('so', 'Ortalama için alt sınır (MPa)|Limit for the mean', f'=IF({n28}<2,"–",{fck}+IF({n28}<=4,1,2))', '0.0'), ('sm', 'Her sonuç için alt sınır (MPa)|Limit for each result', f'=IF(N({fck})=0,"",{fck}-4)', '0.0'), ('ad', 'Alınan / istenen numune|Taken / required', f'=COUNT({N_("mi")})&" / "&{alan["knum"]}', None)), x + 1):
        nm.yaz(f'A{i}:E{i}', m, kutu=True, zemin=ACIK); nm.yaz(f'F{i}:G{i}', f, kutu=True, b=True, fmt=fm, al='center'); nk[key] = nm.ref(f'F{i}')
    y = x + 7; nm.yaz(f'A{y}:E{y}', 'Sonuç|Result', b=True, kutu=True, zemin=ACIK)
    nm.yaz(f'F{y}:K{y}', f'=IF({n28}=0,"28 günlük sonuç bekleniyor / Awaiting 28-day results",IF(AND({nk["mn"]}>={nk["sm"]},OR({n28}=1,N({nk["ort"]})>=N({nk["so"]}))),"Uygun / Conforms","Uygun değil: projeciyle değerlendirin / Does not conform: refer to the designer"))', b=True, kutu=True, al='center'); nm.yuk(y, 24)
    nm.renk(f'F{y}:K{y}', f'ISNUMBER(SEARCH("Conforms",$F${y}))', IYI); nm.renk(f'F{y}:K{y}', f'LEFT($F${y},7)="Uygun d"', KOTU); nsonuc = nm.ref(f'F{y}')

    # Kür takibi
    kv = [(T(2026, 8, 10 + i), S(8, 0) if i else S(19, 30), 'Islak çuval ve naylon / Wet hessian and sheet' if i < 4 else 'Sulama, günde 3 kez / Watering, 3 times a day', 24 + i % 3, 31 + i % 3, 36 - i, 'Usta başı / Foreman', f'F-{430+i:04d}') for i in range(8)]
    C = kr.tablo(5, [('gn', 'Gün|Day', f'=IF(OR([ta]="",{P["tar"]}=""),"",[ta]-{P["tar"]})', '0'), ('ta', 'Tarih|Date', 'g', TARIH), ('sa', 'Saat|Time', 'g', SAAT), ('yo', 'Kür yöntemi|Method', 'g', None), ('h1', 'Hava en düşük (°C)|Air min', 'g', '0'), ('h2', 'Hava en yüksek (°C)|Air max', 'g', '0'), ('yu', 'Yüzey (°C)|Surface', 'g', '0'), ('ki', 'Sorumlu|Owner', 'g', None), ('fo', 'Fotoğraf|Photo', 'g', 'c'), ('uy', 'Kontrol|Check', '=IF([ta]="","",IF(N([gn])<0,"Tarih dökümden önce / Before the pour",IF([yo]="","Yöntem yazılmadı / No method",IF(AND([h1]<>"",N([h1])<5),"Hava 5 °C altında, koruma gerekir / Below 5 °C, protect",""))))', 'u')], 21, kv)
    x = C.r2 + 2; kr.bolum(x, 'Kür ve kalıp alma durumu|Curing and striking status')
    kurg = f'SUMPRODUCT(({C("ta")}<>"")*({C("gn")}<>"")*(COUNTIF({C("ta")},{C("ta")})>0)/(COUNTIF({C("ta")},{C("ta")})+({C("ta")}="")))'
    e7 = f'AVERAGEIFS({N_("fc")},{N_("ya")},7,{N_("fc")},">0")'
    for i, (m, f, fm) in enumerate((('Kayıtlı kür günü (döküm günü dahil)|Days recorded, pour day included', f'={kurg}', '0'), ('Kür süresi|Curing', f'=IF(MAX({C("gn")})>={alan["kur"]},"Tamamlandı / Complete","Sürüyor / In progress")', None), ('7 günlük ortalama (MPa)|7-day mean', f'=IFERROR({e7},"")', '0.0'), ('Erken söküm için aranan (MPa)|Needed to strike early', f'=IF(N({fck})=0,"",{fck}*{alan["sok"]})', '0.0'), ('Dayanım yeterli mi?|Strength reached?', f'=IFERROR(IF({e7}>={fck}*{alan["sok"]},"Evet, projeci onayıyla / Yes, with the designer’s approval","Hayır, bekleyin / No, wait"),"Sonuç bekleniyor / Awaiting result")', None)), x + 1):
        kr.yaz(f'A{i}:D{i}', m, kutu=True, zemin=ACIK); kr.yaz(f'E{i}:H{i}', f, kutu=True, b=True, fmt=fm, al='center')
    ksay, kdur = kr.ref(f'E{x+1}'), kr.ref(f'E{x+2}')
    for i, (m, v) in enumerate((('Yan kalıp alma tarihi|Side forms struck', T(2026, 8, 12)), ('Döşeme kalıbı alma tarihi|Soffit forms struck', T(2026, 8, 24)), ('Dikme bırakma düzeni|Back-propping', 'İki kat dikmeli bırakıldı / Two floors kept propped')), x + 6):
        kr.yaz(f'A{i}:D{i}', m, kutu=True, zemin=ACIK); kr.yaz(f'E{i}:H{i}', v, inp=True, al='center', fmt=TARIH)

    # Rapor
    def cift(r, a):
        for (c1, c2, d1, d2), m, f, fm in a:
            rp.yaz(f'{c1}{r}:{c2}{r}' if c1 != c2 else f'{c1}{r}', m, kutu=True, zemin=ACIK, boy=9, sar=True); rp.yaz(f'{d1}{r}:{d2}{r}' if d1 != d2 else f'{d1}{r}', f, kutu=True, b=True, fmt=fm, al='left', boy=9, sar=True)
        rp.yuk(r, 27)
    bos = lambda a: f'=IF({a}="","",{a})'
    SOL, SAG, TUM = ('A', 'A', 'B', 'C'), ('D', 'D', 'E', 'F'), ('A', 'A', 'B', 'F')
    rp.bolum(5, 'Döküm|Pour'); cift(6, [(SOL, 'Proje|Project', bos(P['proje']), None), (SAG, 'Döküm no|Pour no.', bos(P['no']), None)]); cift(7, [(SOL, 'Yer|Location', bos(P['yer']), None), (SAG, 'Eleman|Element', bos(P['ele']), None)]); cift(8, [(SOL, 'Tarih|Date', bos(P['tar']), TARIH), (SAG, 'Pafta|Drawing', bos(P['paf']), None)]); cift(9, [(SOL, 'Beton sınıfı|Class', bos(alan['sin']), None), (SAG, 'Üretici|Supplier', bos(P['ure']), None)])
    rp.bolum(11, 'Ön kontrol ve izin|Check and permission'); cift(12, [(SOL, 'Kontrol listesi|Checklist', f'={sonuc}', None), (SAG, 'Düzeltilen madde|Items corrected', f'=COUNTIF({K("st")},"Düzeltildi*")', '0')]); cift(13, [(SOL, 'İzni veren|Permission by', bos(izv), None), (SAG, 'İzin saati|Time', bos(izin), SAAT)])
    rp.bolum(15, 'Döküm verileri|Pour data')
    bas, bit = f'INDEX({M("s3")},1)', f'LOOKUP(9.99E+307,{M("s4")})'
    rp.karolar(16, [(('A', 'B'), 'Dökülen (m³)|Placed', f'={kab}', '0.0'), (('C', 'D'), 'Teoriğe göre fazla|Over theoretical', f'=IF(N({vt})=0,"",IF({kab}=0,"",{kab}/{vt}-1))', YUZ), (('E', 'F'), 'Döküm hızı (m³/sa)|Rate', f'=IFERROR({kab}/(MOD({bit}-{bas},1)*24),"")', '0.0')])
    cift(19, [(SOL, 'Teorik / sipariş (m³)|Theoretical / order', f'=FIXED({vt},2)&" / "&{sip}', None), (SAG, 'Mikser: kabul / ret|Trucks: accepted / rejected', f'=COUNTIF({M("ka")},"Kabul*")&" / "&COUNTIF({M("ka")},"Ret*")', None)])
    cift(20, [(SOL, 'Başlangıç|Start', f'=IF({bas}="","",{bas})', SAAT), (SAG, 'Bitiş|End', f'=IFERROR({bit},"")', SAAT)])
    cift(21, [(SOL, 'Çökme en küçük–büyük (mm)|Slump range', f'=IF(COUNT({M("sl")})=0,"",MIN({M("sl")})&" – "&MAX({M("sl")}))', None), (SAG, 'Beton sıcaklığı (°C)|Concrete temp.', f'=IF(COUNT({M("sc")})=0,"",MIN({M("sc")})&" – "&MAX({M("sc")}))', None)])
    cift(22, [(SOL, 'En uzun mikser arası (dk)|Longest gap', f'=MAX({M("ar")})', '0'), (SAG, 'İşaretli mikser|Trucks flagged', f'=SUMPRODUCT(--(LEN({M("uy")})>0))', '0')])
    rp.bolum(24, 'Dayanım ve kür|Strength and curing'); cift(25, [(SOL, 'Numune (alınan / istenen)|Samples', f'={nk["ad"]}', None), (SAG, '28 gün ortalaması (MPa)|28-day mean', f'={nk["ort"]}', '0.0')]); cift(26, [(TUM, 'Dayanım sonucu|Strength result', f'={nsonuc}', None)]); cift(27, [(SOL, 'Kür|Curing', f'={kdur}', None), (SAG, 'Kayıtlı gün|Days recorded', f'={ksay}', '0')])
    rp.bolum(29, 'Notlar|Notes'); rp.yaz('A30:F30', 'Yağış nedeniyle döküm 12.30’da başladı / Pour started at 12:30 because of rain', inp=True, sar=True, dik='top'); rp.yuk(30, 60)
    rp.imza(32, [(('A', 'B'), 'Saha mühendisi|Site engineer'), (('C', 'D'), 'Yapı denetim|Building inspection'), (('E', 'F'), 'İdare / kontrol|Employer / supervisor')])
    k.uyari('Kontrol listesinde açık madde|Open checklist items', f'=COUNTIF({K("st")},"AÇIK*")'); k.uyari('Mikser uyarıları|Truck warnings', f'=SUMPRODUCT(--(LEN({M("uy")})>0))'); k.uyari('Numune uyarıları|Sample warnings', f'=SUMPRODUCT(--(LEN({N_("uy")})>0))'); k.uyari('Kür uyarıları|Curing warnings', f'=SUMPRODUCT(--(LEN({C("uy")})>0))')
    k.adim = ['“Döküm bilgisi” sayfasında elemanı, sınıfı ve şartnamenizdeki sınırları yazın; hacim satırlarıyla siparişi çıkarın.|Enter element, class and your specification limits; build the order from the volume lines.', 'Kontrol listesini dökümden önce sahada doldurun, “Hayır” maddelerini düzelttirip ikinci kez bakın.|Fill the checklist on site before the pour; correct and recheck every “No”.', 'Disiplin onaylarını toplayın, izni ad ve saatle kaydedip imzalatın.|Collect sign-offs, record permission with name and time, and have it signed.', 'Her mikseri gelişte işleyin. Karar yazılmadan boşaltmaya başlatmayın.|Log each truck on arrival and decide before discharge.', 'Numuneleri mikser numarasıyla etiketleyin; 7 ve 28 günlük sonuçları geldikçe yazın.|Label specimens by truck and enter the 7 and 28-day results.', 'Kürü her gün işleyin, kalıp alma tarihlerini yazın.|Log curing daily and record striking dates.', '“Döküm raporu” sayfasını yazdırıp imzalatın.|Print and sign the pour report.']
    k.dayanak = ['Kabul kontrolü TS EN 206 Ek B: n=1 için sonuç ≥ fck−4; n=2–4 için ortalama ≥ fck+1; n=5–6 için ortalama ≥ fck+2; her sonuç ≥ fck−4.|Identity check to EN 206 Annex B: n=1, result ≥ fck−4; n=2–4, mean ≥ fck+1; n=5–6, mean ≥ fck+2; every result ≥ fck−4.', 'Numune sayısı 2015/04 sayılı genelgedeki düzene göre örneklendi: 25–100 m³ dökümde 3 mikserden 9 numune. Döküm büyükse sayıyı şartnamenize göre artırın.|The sample count follows circular 2015/04 in Türkiye: 9 specimens from 3 trucks for 25–100 m³. Increase it for larger pours.', 'Çökme, sıcaklık, süre ve kür sınırları örnektir; projenizin şartnamesindeki değeri yazın.|Slump, temperature, time and curing limits are examples; use your specification.', 'Dökülen miktar yalnız kabul edilen mikserlerin toplamıdır.|Placed volume counts accepted trucks only.']
    return k
