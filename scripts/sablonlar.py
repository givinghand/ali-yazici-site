# Ücretsiz Excel şablonlarını üretir: public/sablonlar/*.xlsx (TR/EN başlıklı, formüllü).
# Kullanım: python3 scripts/sablonlar.py [site-adresi]   (alan adı değişince yeniden çalıştırın)
import sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.chart import LineChart, Reference
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
from datetime import date, datetime, time

SITE = (sys.argv[1] if len(sys.argv) > 1 else 'alikyazici.com').replace('https://', '').rstrip('/')
OUT = 'public/sablonlar/'
SURUM = '2.1 · 22.12.2026'
INP = PatternFill('solid', fgColor='FFE7D6')   # girdi hücresi (turuncu)
HDR = PatternFill('solid', fgColor='0E2C4A')
THIN = Side(style='thin', color='B8C2CC')
BAD = PatternFill('solid', bgColor='F8C9C0')
OKF = PatternFill('solid', bgColor='CFE8D5')
B = Font(bold=True)
MONEY = '#,##0.00'
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)

def sheet(wb, title, head, note, cols, widths, first=True):
    ws = wb.active if first else wb.create_sheet()
    ws.title = title
    ws['A1'] = head; ws['A1'].font = Font(bold=True, size=14)
    ws['A2'] = note; ws['A2'].font = Font(italic=True, size=9, color='5A6570')
    ws['A3'] = f'Turuncu hücreler girdi / Orange cells are inputs. Kaynak / Source: Ali K. Yazıcı — {SITE} · Sürüm / Version {SURUM}'
    ws['A3'].font = Font(size=9, color='5A6570')
    r = 5
    for i, (c, w) in enumerate(zip(cols, widths), 1):
        cell = ws.cell(r, i, c); cell.font = Font(bold=True, color='FFFFFF'); cell.fill = HDR
        cell.alignment = Alignment(wrap_text=True, vertical='center'); cell.border = BOX
        ws.column_dimensions[cell.column_letter].width = w
    ws.row_dimensions[r].height = 46
    ws.freeze_panes = ws.cell(r + 1, 1)
    # Yazdırma: yatay, tek sayfa genişliğinde
    ws.page_setup.orientation = 'landscape'; ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.sheet_properties.pageSetUpPr.fitToPage = True; ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
    ws.print_title_rows = f'{r}:{r}'
    return ws

def rows(ws, data, start=6, inputs=()):
    for j, row in enumerate(data):
        for i, v in enumerate(row, 1):
            c = ws.cell(start + j, i, None if v == '' else v); c.border = BOX
            if isinstance(v, str) and len(v) > 12 and not v.startswith('='): c.alignment = Alignment(wrap_text=True, vertical='center')
            if i in inputs and not (isinstance(v, str) and v.startswith('=')): c.fill = INP
    return start + len(data)

def save(wb, name):
    wb.save(OUT + name); print(OUT + name)

def uyari(ws, ref, formula, fill=None):
    ws.conditional_formatting.add(ref, FormulaRule(formula=[formula], fill=fill or BAD))

def put(ws, ref, v, bold=False, fmt=None, inp=False):
    c = ws[ref]; c.value = v
    if bold: c.font = B
    if fmt: c.number_format = fmt
    if inp: c.fill = INP; c.border = BOX
    return c

# Araya ya da toplamın hemen üstüne satır eklenince aralık kendiliğinden büyür
def topla(col, first, bos=1): return f'=SUM({col}{first}:INDEX({col}:{col},ROW()-{bos}))'

# 1. Hakediş icmali: "Örnek" ve "Boş" sayfaları
def hakedis(wb, title, ornek, first):
    ws = sheet(wb, title, 'Hakediş icmali / Progress payment summary', 'Birim fiyat ile birikimli miktar çarpılır; önceki toplam hakediş tutarı düşülünce dönemin brüt imalat bedeli kalır. / Rate times cumulative quantity, less the previous total, leaves this month’s gross value.',
               ['Poz no / Item', 'Tanım / Description', 'Birim / Unit', 'Birim fiyat (TL) / Rate', 'Sözleşme miktarı / Contract qty', 'Kümülatif miktar / Cumulative qty', 'Kümülatif tutar / Cumulative amount',
                'Önceki toplam tutar / Previous total', 'Bu hakediş / This payment', 'İlerleme / Progress', 'Kontrol / Check'], [10, 42, 9, 16, 17, 17, 19, 20, 18, 12, 44], first=first)
    put(ws, 'A4', 'Hakediş no / Payment no:', True); put(ws, 'C4', 3 if ornek else None, inp=True); put(ws, 'E4', 'Dönem / Period:', True); put(ws, 'F4', 'Mart / March' if ornek else None, inp=True)
    veri = [('Y.01', 'Duvar örülmesi (örnek) / Blockwork (example)', 'm²', 1000, 5000, 3100, 2000000), ('Y.02', 'Sıva / Plaster', 'm²', 350, 9000, 4200, 1050000), ('Y.03', 'Boya / Paint', 'm²', 180, 9000, 1500, 0)]
    N, f = 15, 6
    data = []
    for i in range(N):
        v = veri[i] if ornek and i < len(veri) else (None,) * 7
        r = f + i
        data.append([v[0], v[1], v[2], v[3], v[4], v[5], f'=IF(OR(D{r}="",F{r}=""),"",D{r}*F{r})', v[6], f'=IF(AND(G{r}="",H{r}=""),"",N(G{r})-N(H{r}))', f'=IF(N(E{r})=0,"",N(F{r})/E{r})',
                     f'=IF(N(H{r})>N(G{r}),"Önceki tutar kümülatifi geçiyor / Previous exceeds cumulative",IF(AND(N(E{r})>0,N(F{r})>N(E{r})),"Sözleşme miktarı aşıldı / Contract qty exceeded",""))'])
    t = rows(ws, data, inputs=(1, 2, 3, 4, 5, 6, 8))
    for r in range(f, t):
        for c in 'DEFGHI': ws[f'{c}{r}'].number_format = MONEY
        ws[f'J{r}'].number_format = '0.0%'; ws[f'K{r}'].font = Font(size=9, color='B3261E')
    uyari(ws, f'A{f}:K{t-1}', f'$K{f}<>""')
    put(ws, f'B{t}', 'Toplam / Total', True)
    for c in 'GHI': put(ws, f'{c}{t}', topla(c, f), True, MONEY)
    b = t + 2
    put(ws, f'B{b}', 'Bu hakediş brüt tutarı / Gross this payment', True); put(ws, f'I{b}', f'=I{t}', True, MONEY)
    for k, (ad, oran, fmt, fr) in enumerate([
        ('Teminat kesintisi / Retention', 0.05, '0.00%', '=-D{r}*I{b}'), ('Avans mahsubu / Advance recovery', 0.10, '0.00%', '=-D{r}*I{b}'),
        ('Damga vergisi / Stamp duty', 0.00948, '0.000%', '=-D{r}*I{b}'), ('KDV / VAT', 0.20, '0.00%', '=D{r}*I{b}'),
        ('KDV tevkifatı: KDV\'nin alıcı tarafından ödenen kısmı / VAT withheld (share of VAT)', 0, '0%', '=-D{r}*I{p}')], 1):
        r = b + k
        put(ws, f'B{r}', ad); ws[f'B{r}'].alignment = Alignment(wrap_text=True); put(ws, f'C{r}', '%'); put(ws, f'D{r}', oran, fmt=fmt, inp=True); put(ws, f'I{r}', fr.format(r=r, b=b, p=r - 1), fmt=MONEY)
    ws.row_dimensions[b + 5].height = 30
    put(ws, f'B{b+6}', 'ÖDENECEK NET TUTAR / NET PAYABLE', True); put(ws, f'I{b+6}', f'=SUM(I{b}:I{b+5})', True, MONEY)
    put(ws, f'A{b+8}', 'Not / Note: Oranlar örnektir; sözleşmenizdeki oranları yazın. KDV tevkifatı işin toplam maliyetini değil, yükleniciye ödenen KDV kısmını değiştirir (ör. 4/10 için %40 yazın). / The rates are examples; enter those in your contract. VAT withholding changes who pays the VAT, not the cost of the work.').font = Font(italic=True, size=9, color='5A6570')
    put(ws, f'A{b+9}', 'Yeni poz: boş satırları kullanın ya da toplamın üstüne satır ekleyip üst satırın formüllerini aşağı kopyalayın. / New items: use the blank rows, or insert above the total and copy the formulas down.').font = Font(italic=True, size=9, color='5A6570')

wb = Workbook()
hakedis(wb, 'Örnek', True, True); hakedis(wb, 'Boş', False, False)
save(wb, 'hakedis-icmal-sablonu.xlsx')

# 2. Birim fiyat analizi
wb = Workbook()
ws = sheet(wb, 'Analiz', 'Birim fiyat analizi / Unit rate analysis', 'İmalat / Item: Seramik duvar kaplaması (örnek) / Ceramic wall tiling (example) · Birim / Unit: m²',
           ['Grup / Group', 'Girdi / Input', 'Birim / Unit', 'Miktar / Qty per unit', 'Birim fiyat (TL) / Rate', 'Tutar (TL) / Amount', 'Kontrol / Check'], [22, 50, 10, 18, 18, 18, 46])
put(ws, 'A4', 'Rayiç tarihi ve kaynağı / Price date and source:', True); put(ws, 'D4', None, inp=True); put(ws, 'E4', None, inp=True)
ws.row_dimensions[6].height = 4
for r, g, ad, b, d, e, f in [
    (7, 'Malzeme / Material', 'Seramik karo (fire dahil) / Tiles incl. waste', 'm²', 1.08, 450, '=D7*E7'), (8, 'Malzeme / Material', 'Yapıştırıcı / Adhesive', 'kg', 5, 12, '=D8*E8'), (9, 'Malzeme / Material', 'Derz dolgu / Grout', 'kg', 0.5, 30, '=D9*E9'),
    (10, 'İşçilik / Labour', 'Usta günlüğü / Tradesman day', 'TL/gün', None, 3500, None), (11, 'İşçilik / Labour', 'Yardımcı günlüğü / Helper day', 'TL/gün', None, 2200, None),
    (12, 'İşçilik / Labour', 'Ekip günlük verimi / Crew daily output', 'm²/gün', 16, None, None), (13, 'İşçilik / Labour', 'Birim işçilik / Labour per unit', 'TL/m²', None, None, '=IF(N(D12)>0,(E10+E11)/D12,"")'),
    (14, 'Makine / Plant', 'Ekipman payı (işçiliğin %si) / Equipment (% of labour)', '%', 0.03, None, '=IF(F13="","",D14*F13)')]:
    for c, v in zip('ABCDEF', (g, ad, b, d, e, f)): put(ws, f'{c}{r}', v).border = BOX
    if d is not None: ws[f'D{r}'].fill = INP
    if e is not None: ws[f'E{r}'].fill = INP
    ws[f'E{r}'].number_format = MONEY; ws[f'F{r}'].number_format = MONEY
ws['D14'].number_format = '0%'
put(ws, 'G12', '=IF(N(D12)>0,"","Verim girilmedi: birim fiyat hesaplanmaz / No output entered: rate is not calculated")').font = Font(size=9, color='B3261E')
uyari(ws, 'A12:G12', 'N($D$12)<=0')
for r, ad, f in [(16, 'Malzeme toplamı / Material total', '=SUM(F7:F9)'), (17, 'Doğrudan maliyet / Direct cost', '=IF(F13="","",F16+F13+F14)'), (18, 'Genel gider ve kâr / Overhead and profit', '=IF(F17="","",D18*F17)'), (19, 'BİRİM FİYAT (KDV hariç) / UNIT RATE (excl. VAT)', '=IF(F17="","",F17+F18)')]:
    put(ws, f'B{r}', ad, True); put(ws, f'F{r}', f, r in (17, 19), MONEY)
put(ws, 'C18', '%'); put(ws, 'D18', 0.25, fmt='0%', inp=True); put(ws, 'G18', 'Matrah: doğrudan maliyet (F17) / Base: direct cost (F17)').font = Font(size=9, color='5A6570')
put(ws, 'A21', 'Duyarlılık / Sensitivity', True); put(ws, 'B21', 'Verimdeki düşüş / Drop in output'); put(ws, 'D21', 0.25, fmt='0%', inp=True)
put(ws, 'B22', 'Düşük verimle birim fiyat / Unit rate at the lower output'); put(ws, 'F22', '=IF(OR(N(D12)<=0,D21>=1),"",(F16+(E10+E11)/(D12*(1-D21))*(1+D14))*(1+D18))', True, MONEY)
put(ws, 'B23', 'Birim başına ek maliyet / Extra cost per unit'); put(ws, 'F23', '=IF(OR(F22="",F19=""),"",F22-F19)', fmt=MONEY)
save(wb, 'birim-fiyat-analizi-sablonu.xlsx')

# 3. Metraj cetveli: çalışma sayfası ve aynı perdenin iki ölçüm kuralıyla cetveli
def metraj(wb, title, ex, first):
    ws = sheet(wb, title, 'Metraj cetveli / Take-off sheet', 'Boşluk satırında E sütunundan eksi işaretini seçin, miktarı pozitif girin. Kısa çizgi de eksi sayılır. / On opening lines choose the minus sign in column E and enter the quantity as positive. A hyphen also counts as minus.',
               ['Poz no / Item', 'Pafta ve revizyon / Drawing and rev.', 'Yer (kat, aks, mahal) / Location', 'Açıklama / Description', '+ / −', 'Adet / No.', 'Boy / Length (m)', 'En / Width (m)', 'Yükseklik / Height (m)', 'Miktar / Quantity', 'İkinci ölçüm / Second check', 'Fark / Difference', 'Kontrol / Check'],
               [10, 20, 24, 34, 7, 8, 11, 11, 12, 14, 14, 11, 34], first=first)
    put(ws, 'A4', 'Kabul edilen fark / Tolerance:', True); put(ws, 'D4', 0.01, fmt='0.0%', inp=True)
    dv = DataValidation(type='list', formula1='"+,−"', allow_blank=True); ws.add_data_validation(dv)
    data = []
    for i in range(40):
        r = 6 + i; v = ex[i] if i < len(ex) else [None] * 10
        data.append(v[:9] + [f'=IF(OR(F{r}="",COUNT(G{r}:I{r})=0),"",IF(OR(TRIM(E{r})="−",TRIM(E{r})="-",TRIM(E{r})="–"),-1,1)*F{r}*IF(G{r}="",1,G{r})*IF(H{r}="",1,H{r})*IF(I{r}="",1,I{r}))', v[9], f'=IF(OR(J{r}="",K{r}="",J{r}=0),"",ABS(K{r}/J{r}-1))', f'=IF(L{r}="","",IF(L{r}>$D$4,"Yeniden ölç / Re-measure","Uygun / OK"))'])
    t = rows(ws, data, inputs=(1, 2, 3, 4, 5, 6, 7, 8, 9, 11)); dv.add(f'E6:E{t-1}')
    for r in range(6, t):
        for c in 'GHIJK': ws[f'{c}{r}'].number_format = '#,##0.00'
        ws[f'L{r}'].number_format = '0.0%'
    uyari(ws, f'A6:M{t-1}', 'LEFT($M6,3)="Yen"')
    put(ws, f'D{t}', 'Brüt / Gross', True); put(ws, f'J{t}', f'=SUMIF(J6:INDEX(J:J,ROW()-1),">0")', True, MONEY)
    put(ws, f'D{t+1}', 'Minha (düşülen) / Deductions', True); put(ws, f'J{t+1}', f'=SUMIF(J6:INDEX(J:J,ROW()-2),"<0")', True, MONEY)
    put(ws, f'D{t+2}', 'NET MİKTAR / NET QUANTITY', True); put(ws, f'J{t+2}', f'=J{t}+J{t+1}', True, MONEY); put(ws, f'K{t+2}', f'=IF(COUNT(K6:K{t-1})=0,"",SUM(K6:K{t-1}))', True, MONEY)
    put(ws, f'A{t+4}', 'Hazırlayan / Prepared by'); put(ws, f'D{t+4}', 'Kontrol eden (başka kişi) / Checked by (another person)')
    return ws

wb = Workbook()
duvar = [['Y.01', 'MIM-201 / B', '1. kat, A-B aksı / L1, axis A-B', 'Duvar (örnek) / Wall (example)', '+', 1, 6, None, 2.8, 16.74], ['Y.01', 'MIM-201 / B', '1. kat, A-B aksı / L1, axis A-B', 'Kapı boşluğu / Door opening', '−', 1, 1, None, 2.2, -2.2]]
metraj(wb, 'Metraj', duvar, True)
# Kapı boşluklu perde: 5,00 × 3,00 × 0,30 m, kapı 1,00 × 2,20 m (yazı: kalip-metraji-iki-olcum-kurali). Kurallar temsilîdir.
P = ['K.01', 'BET-105 / A', '1. kat, 3 aksı / L1, axis 3']
perde = P + ['Perde yüzü, 2 yüz / Wall, 2 faces', '+', 2, 5, None, 3, None]
kapi = lambda adet, not_: P + [f'Kapı boşluğu{not_[0]} / Door opening{not_[1]}', '−', adet, 1, None, 2.2, None]
metraj(wb, 'Perde kural 1', [perde, kapi(2, ('', '')), P + ['Söve, 2 yan (dönüş yüzeyi) / Reveals, 2 sides (return face)', '+', 2, 2.2, 0.3, None, None], P + ['Söve, üst (dönüş yüzeyi) / Reveal, head (return face)', '+', 1, 1, 0.3, None, None]], False)
metraj(wb, 'Perde kural 2', [perde, kapi(0, (', düşülmedi: 2,20 m² < 4,00 m²', ', not deducted: 2.20 m² < 4.00 m²'))], False)
save(wb, 'metraj-cetveli-sablonu.xlsx')

# 4. Günlük şantiye raporu: "Örnek" ve "Boş"
def gunluk(wb, title, ornek, first):
    ws = sheet(wb, title, 'Günlük şantiye raporu / Daily site report', 'Her gün aynı gün doldurun / Fill in on the same day.',
               ['Bölüm / Section', 'Kayıt / Entry', '', '', ''], [34, 62, 16, 24, 20], first=first)
    e = lambda v: v if ornek else None
    r = rows(ws, [['Proje / Project', e('Örnek konut projesi / Example housing project')], ['Tarih / Date', e(date(2026, 8, 10))], ['Hava / Weather (°C, yağış / rain, rüzgâr / wind)', e('24 °C, 10:15–11:45 yağmur / rain')], ['Hazırlayan / Prepared by', None]], inputs=(2,))
    ws['B7'].number_format = 'dd.mm.yyyy'; ws['B7'].alignment = Alignment(horizontal='left')
    put(ws, f'A{r+1}', 'Ekipler / Crews', True)
    for c, h in zip('ABCDE', ['Taşeron / Subcontractor', 'Meslek ve vardiya / Trade and shift', 'Kişi / Headcount', 'İki vardiyada sayılan / Counted in two shifts', 'Net kişi / Net people']):
        x = put(ws, f'{c}{r+2}', h, True); x.border = BOX; x.alignment = Alignment(wrap_text=True)
    ws.row_dimensions[r + 2].height = 32
    e0 = r + 3
    ek = [('Örnek Kalıp Ltd.', 'Kalıp, gündüz / Formwork, day', 18, None), ('Örnek Kalıp Ltd.', 'Kalıp, akşam / Formwork, evening', 10, 4), ('Örnek Demir Ltd.', 'Demir / Rebar', 12, None), ('Örnek Beton Ltd.', 'Beton / Concrete', 6, None), ('Örnek Tesisat Ltd.', 'Elektrik / Electrical', 4, None), ('Örnek Tesisat Ltd.', 'Mekanik / Mechanical', 5, None)]
    data = [[*(ek[i] if ornek and i < len(ek) else (None,) * 4), f'=IF(C{e0+i}="","",C{e0+i}-N(D{e0+i}))'] for i in range(12)]
    r = rows(ws, data, start=e0, inputs=(1, 2, 3, 4))
    put(ws, f'B{r}', 'Toplam (E: bildirilen tekrarlar düşülmüş) / Total (E: reported duplicates removed)', True)
    for c in 'CDE': put(ws, f'{c}{r}', topla(c, e0), True)
    r += 2
    put(ws, f'A{r}', 'Bekleme ve gecikme / Waiting and delay', True); r += 1
    for c, h in zip('ABCDE', ['Neden / Cause', 'Etkilenen iş ve ekip / Work and crew affected', 'Başlangıç / Start', 'Bitiş / End · Fotoğraf no / Photo no.', 'Saat / Hours']):
        x = put(ws, f'{c}{r}', h, True); x.border = BOX; x.alignment = Alignment(wrap_text=True)
    ws.row_dimensions[r].height = 32; g0 = r + 1
    put(ws, f'F{r}', 'Fotoğraf no / Photo no.', True).border = BOX; put(ws, f'G{r}', 'Kontrol / Check', True).border = BOX; ws.column_dimensions['G'].width = 34; ws[f'D{r}'].value = 'Bitiş / End'; ws.column_dimensions['F'].width = 20
    gk = [('Yağış / Rain', 'B blok döşeme betonu, 6 kişi / Block B slab pour, 6 people', time(10, 15), time(11, 45), 'F-0412'), ('Vinç beklemesi / Crane waiting', 'Kalıp nakli, 18 kişi / Formwork lifts, 18 people', time(14, 0), time(14, 45), 'F-0416')]
    data = []
    for i in range(5):
        v = gk[i] if ornek and i < 2 else (None,) * 5
        data.append([*v[:4], f'=IF(OR(C{g0+i}="",D{g0+i}=""),"",MOD(D{g0+i}-C{g0+i},1)*24)', v[4],
                     # Aynı saat aralığına düşen iki kayıt varsa saat toplamı kayıp süre diye okunmasın
                     f'=IF(E{g0+i}="","",IF(SUMPRODUCT(($C${g0}:$C${g0+4}<D{g0+i})*($D${g0}:$D${g0+4}>C{g0+i}))>1,"Başka kayıtla çakışıyor / Overlaps another entry",""))'])
    r = rows(ws, data, start=g0, inputs=(1, 2, 3, 4, 6))
    for k in range(g0, r):
        ws[f'C{k}'].number_format = ws[f'D{k}'].number_format = 'hh:mm'; ws[f'E{k}'].number_format = '0.00'
    put(ws, f'B{r}', 'Beklemelerin saat toplamı / Sum of recorded hours', True); put(ws, f'E{r}', topla('E', g0), True, '0.00')
    r += 2
    for sec, ex in [('Ekipman / Plant', 'Kule vinç 1, beton pompası 1 (12:30–17:00) / Tower crane 1, concrete pump 1'), ('Yapılan işler (bölge, kat, miktar) / Work done (area, floor, quantity)', 'B blok 4. kat döşeme betonu 46 m³ / Block B L4 slab, 46 m³'), ('Gelen malzeme (irsaliye no) / Deliveries (note no.)', 'C30/37 beton 46 m³ / Concrete 46 m³'),
                    ('Talimatlar ve revizyonlar / Instructions and revisions', 'A blok merdiven donatısı revizyon C / Block A stair rebar revision C'), ('Denetimler ve onaylar / Inspections and approvals', 'Döküm onayı verildi, 6 küp numune / Pour approved, 6 cubes'), ('Fotoğraflar (no) / Photos (no.)', 'F-0412 … F-0420')]:
        put(ws, f'A{r}', sec, True).alignment = Alignment(wrap_text=True, vertical='top')
        put(ws, f'B{r}', e(ex)).alignment = Alignment(wrap_text=True, vertical='top')
        for c in 'BCDE': ws[f'{c}{r}'].fill = INP; ws[f'{c}{r}'].border = BOX
        ws.row_dimensions[r].height = 40; r += 1
    put(ws, f'A{r+1}', 'Hazırlayan / Prepared by'); put(ws, f'B{r+1}', 'Onaylayan / Approved by')
    put(ws, f'A{r+3}', 'İki vardiyada da çalışanları D sütununda belirtin; boş bırakılırsa tekrar yok sayılır. Bekleme toplamı kayıtların saat toplamıdır; çakışan kayıtlar ayıklanmadan kayıp süre ya da kişi-saat olarak kullanmayın. / Enter people who worked both shifts in column D; blank means none. The waiting total adds up the entries; do not read it as lost time or person-hours until overlaps are removed.').font = Font(italic=True, size=9, color='5A6570')

wb = Workbook()
gunluk(wb, 'Örnek', True, True); gunluk(wb, 'Boş', False, False)
save(wb, 'gunluk-santiye-raporu-sablonu.xlsx')

# 5. Beton döküm kontrol formu: açık ya da eksik madde kalıp kalmadığını gösterir; döküm izni ayrıca kaydedilir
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
def beton(wb, title, ornek, first):
    ws = sheet(wb, title, 'Beton döküm kontrol formu / Pre-pour check form', '"Hayır" seçilen maddede düzeltme, sorumlu ve ikinci kontrol birlikte doldurulmadan madde açık kalır. Form döküm izni yerine geçmez. / A "No" item stays open until correction, owner and second check are filled in. The form is not permission to pour.',
               ['Bölüm / Section', 'Kontrol maddesi / Check item', 'Uygun mu? / OK?', 'Düzeltme / Correction', 'Sorumlu / Owner', 'İkinci kontrol (ad, saat) / Second check (name, time)', 'Durum / Status'], [26, 66, 14, 34, 20, 26, 30], first=first)
    dv = DataValidation(type='list', formula1='"Evet / Yes,Hayır / No,Uygulanmaz / N/A"', allow_blank=True); ws.add_data_validation(dv)
    data = []
    for sec, its in ITEMS:
        for i, it in enumerate(its):
            r = 6 + len(data); bad = ornek and it.startswith('Mesafe takozları')
            data.append([sec if i == 0 else None, it, ('Hayır / No' if bad else 'Evet / Yes') if ornek else None, 'Takoz aralığı 80 cm\'ye indirildi / Spacing reduced to 80 cm' if bad else None, 'Demir ekibi / Rebar crew' if bad else None, 'Saha müh., 11:20 / Site eng., 11:20' if bad else None,
                         f'=IF(TRIM(C{r})="","Kontrol edilmedi / Not checked",IF(LEFT(C{r},1)<>"H","Tamam / OK",IF(AND(LEN(TRIM(D{r}))>0,LEN(TRIM(E{r}))>0,LEN(TRIM(F{r}))>0),"Düzeltildi / Corrected","AÇIK: D, E, F doldurulmalı / OPEN: fill D, E, F")))'])
    t = rows(ws, data, inputs=(3, 4, 5, 6)); dv.add(f'C6:C{t-1}')
    for r in range(6, t):
        for c in 'BDEFG': ws[f'{c}{r}'].alignment = Alignment(wrap_text=True, vertical='center')
        ws.row_dimensions[r].height = 30
    uyari(ws, f'C6:G{t-1}', 'LEFT($G6,2)="AÇ"'); uyari(ws, f'G6:G{t-1}', 'LEFT($G6,1)="D"', OKF)
    put(ws, f'B{t+1}', 'KONTROL SONUCU / CHECK RESULT', True)
    put(ws, f'C{t+1}', f'=IF(COUNTIF(G6:G{t-1},"AÇIK*")>0,"Açık madde var / Open items",IF(COUNTIF(G6:G{t-1},"Kontrol*")>0,"Kontrol edilmemiş madde var / Items not checked","Yetkili incelemesine hazır / Ready for authorised review"))', True)
    r = t + 3
    for a, v in [('Bölge / eleman / Area / element', 'B blok 4. kat döşemesi / Block B L4 slab'), ('Beton sınıfı ve miktar / Grade and quantity', 'C30/37, 46 m³'), ('Tarih ve saat / Date and time', '10.08.2026 12:30'), ('Dayanak şartname maddesi / Specification clause', None)]:
        put(ws, f'A{r}', a, True).alignment = Alignment(wrap_text=True); put(ws, f'B{r}', v if ornek else None, inp=True); r += 1
    for a, v in [('Döküme izin veren (ad, görev) / Pour authorised by (name, role)', 'Kontrol mühendisi (örnek) / Supervisor (example)'), ('İzin tarihi ve saati / Date and time of authorisation', '10.08.2026 12:10')]:
        put(ws, f'A{r}', a, True).alignment = Alignment(wrap_text=True); put(ws, f'B{r}', v if ornek else None, inp=True); ws.row_dimensions[r].height = 44; r += 1
    put(ws, f'A{r+1}', 'Şantiye şefi / Site manager'); put(ws, f'B{r+1}', 'Kontrol / Supervisor'); put(ws, f'D{r+1}', 'Taşeron / Subcontractor')

wb = Workbook()
beton(wb, 'Boş', False, True); beton(wb, 'Örnek', True, False)
save(wb, 'beton-dokum-onay-formu.xlsx')

# 6. Üç haftalık detay plan (look-ahead); altta ekip kapasitesi ve çakışma kontrolü
wb = Workbook()
ws = sheet(wb, 'Look-ahead', 'Üç haftalık detay plan / Three-week look-ahead', 'Başlangıç pazartesisini B4\'e yazın, gün başlıkları kendiliğinden gelir. Çalışılacak günlere "x" yazın. / Enter the first Monday in B4; day headers follow. Mark working days with "x".',
           ['Aktivite / Activity', 'Bölge / Area', 'Ekip / Crew', 'Kişi / People'] + [''] * 18 + ['Engel / Constraint', 'Engeli kaldıracak kişi / Owner'], [38, 14, 16, 9] + [6.5] * 18 + [34, 22])
put(ws, 'A4', 'Başlangıç (pazartesi) / Start (Monday)', True); put(ws, 'B4', date(2027, 1, 4), fmt='dd.mm.yyyy', inp=True)
put(ws, 'C4', '=IF(B4="","Tarih girin / Enter a date",IF(WEEKDAY(B4,2)<>1,"Pazartesi değil / Not a Monday",""))').font = Font(size=9, color='B3261E')
gun = ['Pt/Mo', 'Sa/Tu', 'Ça/We', 'Pe/Th', 'Cu/Fr', 'Ct/Sa']
for i in range(18):
    c = ws.cell(5, 5 + i); c.value = f'=IF($B$4="","",$B$4+{(i // 6) * 7 + i % 6})'; c.number_format = 'dd.mm'
    g = ws.cell(4, 5 + i, gun[i % 6]); g.font = Font(size=9, bold=True); g.alignment = Alignment(horizontal='center')
data = [['Örnek: B blok 4. kat döşeme kalıbı / Example: Block B L4 slab formwork', 'B / L4', 'Kalıp / Formwork', 18] + ['x'] * 4 + [None] * 14 + ['Kalıp malzemesi teslimi / Formwork delivery', 'Satın alma / Procurement'],
        ['Örnek: B blok 4. kat döşeme donatısı / Example: Block B L4 slab rebar', 'B / L4', 'Demir / Rebar', 12] + [None] * 4 + ['x'] * 3 + [None] * 11 + [None, None]] + [[None] * 24 for _ in range(28)]
t = rows(ws, data, inputs=tuple(range(1, 25)))
put(ws, f'A{t}', 'O gün işaretlenen faaliyetlerin personel toplamı / Planned people on the activities marked', True).alignment = Alignment(wrap_text=True); ws.merge_cells(f'A{t}:D{t}'); ws.row_dimensions[t].height = 30
from openpyxl.utils import get_column_letter as L
for i in range(18):
    c = L(5 + i); put(ws, f'{c}{t}', f'=SUMIF({c}6:INDEX({c}:{c},ROW()-1),"x",$D6:INDEX($D:$D,ROW()-1))', True)
    for r in range(6, t): ws[f'{c}{r}'].alignment = Alignment(horizontal='center')
# Ekip kapasitesi: aynı ekip aynı gün birden çok faaliyete yazılmışsa kapasiteyi aşan kişi sayısı
k0 = t + 3; K = 8
for c, h in [('A', 'Ekip kapasitesi / Crew capacity'), ('C', 'Ekip / Crew'), ('D', 'Kapasite / Capacity')]:
    x = put(ws, f'{c}{k0-1}', h, True); x.border = BOX; x.alignment = Alignment(wrap_text=True, vertical='center')
ws.row_dimensions[k0 - 1].height = 32
for i in range(18): put(ws, f'{L(5+i)}{k0-1}', f'={L(5+i)}5', True, 'dd.mm').alignment = Alignment(horizontal='center')
for i in range(K):
    r = k0 + i; ad, kap = [('Kalıp / Formwork', 18), ('Demir / Rebar', 12)][i] if i < 2 else (None, None)
    put(ws, f'A{r}', 'Kapasiteyi aşan kişi / People over capacity').font = Font(size=9, color='5A6570')
    put(ws, f'C{r}', ad, inp=True); put(ws, f'D{r}', kap, inp=True)
    for j in range(18):
        c = L(5 + j)
        put(ws, f'{c}{r}', f'=IF(OR($C{r}="",$D{r}=""),"",IF(SUMIFS($D$6:$D${t-1},$C$6:$C${t-1},$C{r},{c}$6:{c}${t-1},"x")>$D{r},SUMIFS($D$6:$D${t-1},$C$6:$C${t-1},$C{r},{c}$6:{c}${t-1},"x")-$D{r},""))').alignment = Alignment(horizontal='center')
uyari(ws, f'E{k0}:V{k0+K-1}', f'N(E{k0})>0')
put(ws, f'W{t}', f'=IF(SUM(E{k0}:V{k0+K-1})>0,"Ekip çakışması var / Crew booked twice",IF(SUMPRODUCT((C6:C{t-1}<>"")*(COUNTIF(C{k0}:C{k0+K-1},C6:C{t-1})=0))>0,"Kapasitesi girilmemiş ekip var / Crew without a capacity",""))', True).alignment = Alignment(wrap_text=True)
uyari(ws, f'W{t}', f'LEN($W${t})>0'); ws.row_dimensions[t].height = 32
put(ws, f'A{k0+K+1}', 'Ekip adını faaliyet satırındakiyle aynı yazın. Kontrol gün bazındadır; gün içindeki saat paylaşımını ekiple netleştirin. / Spell the crew name as on the activity row. The check is per day; agree any split of hours with the crew.').font = Font(italic=True, size=9, color='5A6570')
save(wb, 'uc-haftalik-detay-plan-sablonu.xlsx')

# 7. Nakit akışı ve S-eğrisi: "Örnek", "Boş" ve ödeme vadesi karşılaştırması
SPEND = [200, 450, 800, 1200, 1500, 1500, 1300, 1000, 700, 400, 200, 100]
def nakit(wb, title, ornek, first):
    ws = sheet(wb, title, 'Nakit akışı ve S-eğrisi / Cash flow and S-curve', 'Harcamayı ödeme ayına, tahsilatı paranın geldiği aya yazın; birikimli tutarlar ve nakit açığı hesaplanır. / Enter spending in the month it is paid and receipts in the month the money arrives.',
               ['Ay / Month', 'Harcama / Spend', 'Tahsilat / Receipts', 'Kümülatif harcama / Cum. spend', 'Kümülatif tahsilat / Cum. receipts', 'Fark (finansman) / Gap (financing)', 'Gerçekleşen harcama / Actual spend', 'Kümülatif gerçekleşen / Cum. actual'], [12, 16, 16, 20, 20, 20, 20, 20], first=first)
    data = []
    for i, s in enumerate(SPEND):
        r = 6 + i
        rec = 0 if i < 2 else round(SPEND[i - 2] * 900)
        data.append([i + 1, s * 1000 if ornek else None, rec if ornek else None, f'=IF(B{r}="","",SUM($B$6:B{r}))', f'=IF(B{r}="","",SUM($C$6:C{r}))', f'=IF(B{r}="","",D{r}-E{r})', None, f'=IF(G{r}="","",SUM($G$6:G{r}))'])
    t = rows(ws, data, inputs=(2, 3, 7))
    for r in range(6, t):
        for c in 'BCDEFGH': ws[f'{c}{r}'].number_format = '#,##0'
    put(ws, 'A19', 'Birikimli harcamanın tahsilatı en fazla aştığı tutar / Largest cumulative shortfall', True); put(ws, 'F19', '=MAX(0,F6:F17)', True, '#,##0')
    put(ws, 'A20', 'Açığın en yüksek olduğu ay / Month of the largest shortfall', True); put(ws, 'F20', '=IF(F19=0,"Açık yok / No gap",INDEX(A6:A17,MATCH(F19,F6:F17,0)))', True)
    ch = LineChart(); ch.title = 'S-eğrisi / S-curve'; ch.y_axis.title = 'Kümülatif / Cumulative'; ch.x_axis.title = 'Ay / Month'
    ch.y_axis.delete = False; ch.x_axis.delete = False
    ch.add_data(Reference(ws, min_col=4, max_col=5, min_row=5, max_row=t - 1), titles_from_data=True)
    ch.add_data(Reference(ws, min_col=8, min_row=5, max_row=t - 1), titles_from_data=True)
    ch.set_categories(Reference(ws, min_col=1, min_row=6, max_row=t - 1)); ch.height = 9; ch.width = 20
    ws.add_chart(ch, 'J5')
wb = Workbook()
nakit(wb, 'Örnek', True, True); nakit(wb, 'Boş', False, False)
ws = sheet(wb, 'Vade', 'Ödeme vadesinin finansman ihtiyacına etkisi / Effect of payment terms on financing', 'Aynı harcama, iki ayrı tahsilat gecikmesi. Temsilî hesap: tahsilat, önceki ayların harcamasının belirli bir oranıdır. Hakediş tutarınız belliyse G sütununa yazın. / Same spend, two payment delays. Illustrative: receipts are a share of earlier spending. If you know the payment amounts, enter them in column G.',
           ['Ay / Month', 'Harcama / Spend', 'Tahsilat A / Receipts A', 'Fark A / Gap A', 'Tahsilat B / Receipts B', 'Fark B / Gap B', 'Hakediş tutarı (varsa) / Payment amount (if known)'], [14, 16, 20, 18, 20, 18, 22], first=False)
put(ws, 'H5', 'Tahsil edilen oran / Share received', True); put(ws, 'I5', 0.9, fmt='0%', inp=True)
put(ws, 'H6', 'Gecikme A (ay) / Delay A (months)', True); put(ws, 'I6', 1, inp=True); put(ws, 'H7', 'Gecikme B (ay) / Delay B (months)', True); put(ws, 'I7', 2, inp=True); ws.column_dimensions['H'].width = 36
data = []
for i in range(12):
    r = 6 + i
    tah = lambda d: f'=IF(A{r}>${d},IF(INDEX($G$6:$G$17,A{r}-${d})<>"",INDEX($G$6:$G$17,A{r}-${d}),$I$5*INDEX($B$6:$B$17,A{r}-${d})),0)'
    data.append([i + 1, f"=N('Örnek'!B{r})", tah('I$6'), f'=SUM($B$6:B{r})-SUM($C$6:C{r})', tah('I$7'), f'=SUM($B$6:B{r})-SUM($E$6:E{r})', None])
rows(ws, data, inputs=(7,))
for r in range(6, 18):
    for c in 'BCDEFG': ws[f'{c}{r}'].number_format = '#,##0'
put(ws, 'A19', 'En yüksek ihtiyaç / Peak need', True); put(ws, 'D19', '=MAX(0,D6:D17)', True, '#,##0'); put(ws, 'F19', '=MAX(0,F6:F17)', True, '#,##0')
save(wb, 'nakit-akisi-s-egrisi-sablonu.xlsx')

# 8. Kazanılmış değer (EVM): aylık girdi ayrı sayfada, kümülatif değerler ondan türetilir
wb = Workbook()
wg = sheet(wb, 'Aylık giriş', 'Aylık girdiler / Monthly inputs', 'Yalnız o ayın PV, EV ve AC tutarını yazın; birikimli değerler EVM sayfasında hesaplanır. AC için fatura tarihine değil, maliyetin ait olduğu aya bakın. / Enter the month\'s own PV, EV and AC; cumulatives are on the EVM sheet. Date AC by the month the cost belongs to, not the invoice date.',
           ['Ay / Month', 'Bu ay PV / PV this month', 'Bu ay EV / EV this month', 'Bu ay AC / AC this month'], [12, 22, 22, 22])
put(wg, 'F5', 'BAC (toplam bütçe / total budget)', True); put(wg, 'F6', 10000000, fmt='#,##0', inp=True); wg.column_dimensions['F'].width = 34
pv = [500, 1300, 2600, 4200, 5800]; ev = [450, 1200, 2300, 3700, 5100]; ac = [480, 1320, 2550, 4100, 5650]
ay = lambda k, i: (k[i] - (k[i - 1] if i else 0)) * 1000 if i < 5 else None
rows(wg, [[i + 1, ay(pv, i), ay(ev, i), ay(ac, i)] for i in range(24)], inputs=(2, 3, 4))
for r in range(6, 30):
    for c in 'BCD': wg[f'{c}{r}'].number_format = '#,##0'
ws = sheet(wb, 'EVM', 'Kazanılmış değer analizi / Earned value analysis', 'Tüm değerler birikimlidir ve "Aylık giriş" sayfasından gelir. SPI iş değerini karşılaştırır; SPI 0,90 iken iş %10 geç bitecek denemez. / All values are cumulative and come from the monthly inputs sheet. SPI compares value; an SPI of 0.90 does not mean finishing 10% late.',
           ['Ay / Month', 'PV', 'EV', 'AC', 'CV = EV − AC', 'SV = EV − PV', 'CPI = EV / AC', 'SPI = EV / PV', 'EAC = BAC / CPI', 'Kontrol / Check'], [10, 14, 14, 14, 16, 16, 16, 16, 18, 44], first=False)
data = []
for i in range(24):
    r = 6 + i; bos = f"COUNT('Aylık giriş'!B{r}:D{r})=0"
    kum = lambda c: f"=IF({bos},\"\",SUM('Aylık giriş'!{c}$6:{c}{r}))"
    data.append([i + 1, kum('B'), kum('C'), kum('D'), f'=IF(C{r}="","",C{r}-D{r})', f'=IF(C{r}="","",C{r}-B{r})', f'=IF(N(D{r})=0,"",C{r}/D{r})', f'=IF(N(B{r})=0,"",C{r}/B{r})', f"=IF(OR(C{r}=\"\",N(D{r})=0,N('Aylık giriş'!$F$6)<=0),\"\",IF(N(C{r})=0,\"henüz hesaplanmaz / not yet calculated\",'Aylık giriş'!$F$6/G{r}))",
                 f"=IF(C{r}=\"\",\"\",IF(COUNT('Aylık giriş'!B{r}:D{r})<3,\"Bu ay PV, EV ya da AC eksik / PV, EV or AC missing\",IF(N('Aylık giriş'!$F$6)<=0,\"Toplam bütçe (BAC) girilmedi / BAC missing\",IF(D{r}=0,\"AC sıfır: CPI hesaplanmaz / AC is zero: no CPI\",\"\"))))"])
t = rows(ws, data)
for r in range(6, t):
    for c in 'BCDEF': ws[f'{c}{r}'].number_format = '#,##0'
    ws[f'G{r}'].number_format = ws[f'H{r}'].number_format = '0.0000'; ws[f'I{r}'].number_format = MONEY
uyari(ws, f'A6:J{t-1}', '$J6<>""')
wb.active = 0
save(wb, 'kazanilmis-deger-evm-sablonu.xlsx')

# 9. Ek iş takip tablosu
wb = Workbook()
ws = sheet(wb, 'Ek işler', 'Ek iş ve değişiklik takip tablosu / Variation log', 'Her ek işi numarasıyla kaydedin. Onaylanan fiyat tekliften farklıysa M sütununa yazın; tutar onaylı fiyatla hesaplanır. / Log every variation with a number. If the approved rate differs from the proposal, enter it in column M and the amount follows.',
           ['No', 'Tarih / Date', 'Tanım / Description', 'Talimat (yazı no) / Instruction ref.', 'Miktar / Qty', 'Birim / Unit', 'Önerilen birim fiyat / Proposed rate', 'Tutar / Amount', 'Süre etkisi (gün) / Time impact (days)', 'Durum / Status', 'Hakedişe girdi mi? / In payment?', 'Kontrol / Check', 'Onaylanan birim fiyat (farklıysa) / Approved rate (if different)', 'Tahsilat tarihi / Collected on', 'Tahsil edilen tutar / Amount collected'],
           [8, 12, 40, 20, 10, 8, 16, 16, 14, 22, 14, 44, 18, 14, 18])
dv = DataValidation(type='list', formula1='"Bildirildi / Notified,Fiyat önerildi / Priced,Onaylandı / Approved,Reddedildi / Rejected"', allow_blank=True); ws.add_data_validation(dv)
dk = DataValidation(type='list', formula1='"Evet / Yes,Hayır / No"', allow_blank=True); ws.add_data_validation(dk)
data = [[f'EI-{i:03d}', None, 'Örnek: ek drenaj hattı / Example: extra drainage line' if i == 1 else None, None, 120 if i == 1 else None, 'm' if i == 1 else None, 850 if i == 1 else None, f'=IF(OR(E{5+i}="",AND(G{5+i}="",M{5+i}="")),"",E{5+i}*IF(AND(LEFT(J{5+i},1)="O",M{5+i}<>""),M{5+i},G{5+i}))', None, 'Fiyat önerildi / Priced' if i == 1 else None, 'Hayır / No' if i == 1 else None,
         f'=IF(AND(LEFT(K{5+i},1)="E",LEFT(J{5+i},1)<>"O"),"Onaysız iş hakedişe girmiş / In payment without approval",IF(AND(N(H{5+i})<>0,J{5+i}=""),"Durum seçilmedi / No status",IF(N(O{5+i})>N(H{5+i}),"Tahsilat tutarı aşıyor / Collected exceeds amount",IF(AND(N(O{5+i})>0,N{5+i}=""),"Tahsilat tarihi yok / No collection date",""))))', None, None, None] for i in range(1, 21)]
r = rows(ws, data, inputs=(2, 3, 4, 5, 6, 7, 9, 10, 11, 13, 14, 15)); dv.add(f'J6:J{r-1}'); dk.add(f'K6:K{r-1}')
uyari(ws, f'A6:O{r-1}', '$L6<>""')
for k in range(6, r + 8):
    ws[f'H{k}'].number_format = ws[f'G{k}'].number_format = ws[f'M{k}'].number_format = ws[f'O{k}'].number_format = MONEY
    ws[f'B{k}'].number_format = ws[f'N{k}'].number_format = 'dd.mm.yyyy'
ws.merge_cells(f'D{r}:G{r}'); put(ws, f'D{r}', 'Talep toplamı / Total claimed', True).alignment = Alignment(horizontal='right'); put(ws, f'H{r}', topla('H', 6), True)
son = lambda c, n: f'{c}6:INDEX({c}:{c},ROW()-{n})'
for k, (ad, f) in enumerate([('Onaylanan / Approved', 'SUMIF({J},"Onaylandı*",{H})'), ('Bekleyen / Pending', 'SUMIF({J},"Bildirildi*",{H})+SUMIF({J},"Fiyat*",{H})'), ('Reddedilen / Rejected', 'SUMIF({J},"Reddedildi*",{H})'),
                              ('Onaylı ve hakedişe girmiş / Approved, in payment', 'SUMIFS({H},{J},"Onaylandı*",{K},"Evet*")'), ('Onaylanmış, henüz hakedişe alınmamış / Approved, not yet in a payment', None), ('Hakedişe girmiş, henüz tahsil edilmemiş / In a payment, not yet collected', 'H{x}-SUMIFS({O},{J},"Onaylandı*",{K},"Evet*")')], 1):
    ws.merge_cells(f'C{r+k}:G{r+k}'); put(ws, f'C{r+k}', ad, True).alignment = Alignment(horizontal='right')
    put(ws, f'H{r+k}', '=' + f.format(J=son('J', k + 1), H=son('H', k + 1), K=son('K', k + 1), O=son('O', k + 1), x=r + 4) if f else f'=H{r+1}-H{r+4}', True)
ws.row_dimensions[5].height = 62
save(wb, 'ek-is-takip-tablosu.xlsx')

# 10. RFI ve doküman kayıt listesi
wb = Workbook()
ws = sheet(wb, 'RFI', 'RFI kayıt listesi / RFI log', 'Gecikme takvim günüdür: cumartesi, pazar ve tatiller sayılır. Yanıt gelmediyse istenen tarihten bugüne kadar hesaplanır. Yayımlanan revizyon, doküman listesindeki RFI numarasından bulunur. / Overdue is in calendar days, weekends included; open items are measured to today.',
           ['RFI no', 'Tarih / Date', 'Konu / Subject', 'Pafta / Drawing', 'Gönderilen / Sent to', 'İstenen cevap tarihi / Reply due', 'Cevap tarihi / Replied', 'Gecikme (takvim günü) / Overdue (calendar days)', 'Durum / Status', 'Sonuç / Result', 'Yayımlanan çizim ve revizyon / Drawing and revision issued'], [10, 12, 44, 20, 18, 16, 14, 16, 16, 34, 28])
dv = DataValidation(type='list', formula1='"Açık / Open,Cevaplandı / Replied,Kapandı / Closed"', allow_blank=True); ws.add_data_validation(dv)
orn = [[date(2026, 9, 1), 'Örnek, erken cevap: merdiven donatısı / Example, early reply: stair rebar', 'PRJ-STR-DWG-B1-0102', 'Statik proje / Structural', date(2026, 9, 8), date(2026, 9, 6), 'Kapandı / Closed'],
       [date(2026, 9, 2), 'Örnek, geç cevap: kapı kotu / Example, late reply: door level', 'PRJ-ARC-DWG-B1-0201', 'Mimar / Architect', date(2026, 9, 9), date(2026, 9, 14), 'Kapandı / Closed']]
data = []
for i in range(1, 31):
    r = 5 + i; v = orn[i - 1] if i <= 2 else [None] * 7
    data.append([f'RFI-{i:03d}', *v[:6], f'=IF(F{r}="","",IF(G{r}="",MAX(0,TODAY()-F{r}),MAX(0,G{r}-F{r})))', v[6], f'=IF(F{r}="","",IF(G{r}="",IF(H{r}>0,"Cevap gecikti / Reply overdue","Cevap bekleniyor / Awaiting reply"),IF(G{r}<F{r},(F{r}-G{r})&" gün erken / days early",IF(G{r}>F{r},H{r}&" gün geç / days late","Gününde / On time"))))', f"=IFERROR(INDEX('Doküman listesi'!$A$6:$A$45,MATCH(A{r},'Doküman listesi'!$I$6:$I$45,0))&\" / \"&INDEX('Doküman listesi'!$D$6:$D$45,MATCH(A{r},'Doküman listesi'!$I$6:$I$45,0)),\"\")"])
t = rows(ws, data, inputs=(2, 3, 4, 5, 6, 7, 9)); dv.add(f'I6:I{t-1}')
for rr in range(6, t):
    for col in 'BFG': ws[f'{col}{rr}'].number_format = 'dd.mm.yyyy'
    ws[f'H{rr}'].number_format = '0'
uyari(ws, f'H6:H{t-1}', 'N(H6)>0')
ws2 = sheet(wb, 'Doküman listesi', 'Doküman kayıt listesi / Document register', 'Her revizyonu aynı gün işleyin / Log every revision on the same day.',
            ['Doküman no / Doc no', 'Başlık / Title', 'Disiplin / Discipline', 'Revizyon / Rev', 'Durum / Status', 'Tarih / Date', 'Dağıtım / Distribution', 'Eski revizyon geri çekildi mi? / Superseded withdrawn?', 'İlgili RFI / Related RFI'], [24, 40, 16, 10, 28, 12, 28, 26, 14], first=False)
dv = DataValidation(type='list', formula1='"Bilgi için / For information,Onay için / For approval,İmalata uygun / For construction,Geçersiz / Superseded"', allow_blank=True); ws2.add_data_validation(dv)
dc = [['PRJ-STR-DWG-B1-0102', 'Örnek: merdiven donatısı / Example: stair rebar', 'Statik / Structural', 'A', 'Geçersiz / Superseded', date(2026, 8, 20), 'Saha, demir taşeronu / Site, rebar crew', '3 kopya geri alındı / 3 copies withdrawn', None],
      ['PRJ-STR-DWG-B1-0102', 'Örnek: merdiven donatısı / Example: stair rebar', 'Statik / Structural', 'B', 'İmalata uygun / For construction', date(2026, 9, 6), 'Saha, demir taşeronu / Site, rebar crew', None, 'RFI-001']]
r = rows(ws2, dc + [[None] * 9 for _ in range(38)], inputs=tuple(range(1, 10))); dv.add(f'E6:E{r-1}')
for k in range(6, r): ws2[f'F{k}'].number_format = 'dd.mm.yyyy'
save(wb, 'rfi-ve-dokuman-kayit-listesi.xlsx')

# 11. Eksik–kusur listesi: açık → giderildi, onay bekliyor → onaylandı
KUSUR = ['No', 'Blok / kat / mahal — Location', 'Tanım / Description', 'Sorumlu / Owner', 'Hedef tarih / Target date', 'Durum / Status', 'Kapanış tarihi / Closed on', 'Fotoğraf no / Photo no.', 'Doğrulayan / Verified by',
         'İlgili RFI / Related RFI', 'Geçerli çizim ve revizyon / Current drawing and rev.', 'Fotoğraf tarihi / Photo date', 'Kanıt adresi (dosya ya da bağlantı) / Evidence path or link', 'Aç / Open', 'Kontrol / Check']
def kusur(wb, title, veri, n, first):
    ws = sheet(wb, title, 'Eksik–kusur listesi / Snag list', 'Giderilen madde, doğrulayan kişi onaylayana kadar kapanmaz. Durum sütunundaki süzgeçle açık, onay bekleyen ve onaylanan maddeleri ayırın. / A fixed item stays open until it is verified. Filter the status column to separate open, awaiting sign-off and signed off.', KUSUR, [8, 26, 46, 18, 14, 24, 14, 14, 18, 12, 22, 14, 26, 9, 40], first=first)
    dv = DataValidation(type='list', formula1='"Açık / Open,Giderildi (onay bekliyor) / Fixed (awaiting sign-off),Onaylandı / Signed off"', allow_blank=True); ws.add_data_validation(dv)
    data = []
    for i in range(1, n + 1):
        k = 5 + i
        data.append([f'EK-{i:03d}', *(veri[i - 1] if i <= len(veri) else [None] * 12), f'=IF(TRIM(M{k})="","",HYPERLINK(M{k},"Aç / Open"))',
                     f'=IF(TRIM(C{k})="","",IF(F{k}="","Durum seçilmedi / No status",IF(LEFT(F{k},1)="A","",IF(OR(G{k}="",TRIM(H{k})="",TRIM(I{k})=""),"Doğrulama eksik / Verification missing",IF(AND(L{k}<>"",N(L{k})<N(G{k})),"Fotoğraf kapanıştan önce çekilmiş / Photo taken before closing","")))))'])
    r = rows(ws, data, inputs=tuple(range(2, 14))); dv.add(f'F6:F{r-1}')
    for k in range(6, r): ws[f'E{k}'].number_format = ws[f'G{k}'].number_format = ws[f'L{k}'].number_format = 'dd.mm.yyyy'; ws[f'N{k}'].font = Font(color='1D4ED8', underline='single')
    ws.auto_filter.ref = f'A5:O{r-1}'
    uyari(ws, f'A6:O{r-1}', '$O6<>""')
    # Sayaçlar yalnız açıklaması dolu kayıtları sayar; boş liste 0 verir
    say = lambda j, d: f'=COUNTIFS(C6:INDEX(C:C,ROW()-{j+1}),"<>",F6:INDEX(F:F,ROW()-{j+1}),"{d}")'
    for j, (ad, d) in enumerate([('Açık madde / Open items', 'Açık*'), ('Durumu seçilmemiş / No status', ''), ('Giderildi, onay bekliyor / Fixed, awaiting sign-off', 'Giderildi*'), ('Onaylandı / Signed off', 'Onaylandı*')], 1):
        put(ws, f'B{r+j}', ad, True).alignment = Alignment(wrap_text=True); put(ws, f'C{r+j}', say(j, d), True); ws[f'C{r+j}'].alignment = Alignment(horizontal='left')
    put(ws, f'B{r+5}', 'Ayrıca incelenecek / To be reviewed', True).alignment = Alignment(wrap_text=True); ws.row_dimensions[r + 5].height = 30; put(ws, f'C{r+5}', f'=SUMPRODUCT(--(LEN(O6:INDEX(O:O,ROW()-6))>0))', True).alignment = Alignment(horizontal='left')
    ws.row_dimensions[r + 3].height = 30
wb = Workbook()
kusur(wb, 'Eksik-kusur', [], 50, True)
kusur(wb, 'Örnek', [['B blok / 3 / D12 banyo — bathroom', 'Duvar seramiğinde çatlak karo / Cracked wall tile', 'Seramik taşeronu / Tiler', date(2026, 10, 2), 'Onaylandı / Signed off', date(2026, 10, 1), 'F-1182, F-1207', 'Kontrol müh. / Supervisor', None, 'MIM-305 / C', date(2026, 10, 1), None],
                    ['B blok / 3 / D12 salon — living room', 'Pencere denizliği silikonu eksik / Sill sealant missing', 'Doğrama taşeronu / Joinery', date(2026, 10, 5), 'Açık / Open', None, 'F-1183', None, None, None, None, None],
                    ['B blok / 3 / D11 koridor — corridor', 'Yangın kapısı kasası ölçüsü farklı / Fire door frame size differs', 'Doğrama taşeronu / Joinery', date(2026, 10, 6), 'Giderildi (onay bekliyor) / Fixed (awaiting sign-off)', None, 'F-1190', None, 'RFI-014', 'MIM-310 / B', date(2026, 10, 5), None]], 10, False)
save(wb, 'eksik-kusur-listesi.xlsx')

# Belge özellikleri (yazar, başlık, anahtar kelimeler)
import runpy, os
runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'xlsx-meta.py'), run_name='__main__')
