# Ücretsiz Excel şablonlarını üretir: public/sablonlar/*.xlsx (TR/EN başlıklı, formüllü).
# Kullanım: python3 scripts/sablonlar.py [site-adresi]   (alan adı değişince yeniden çalıştırın)
import sys
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.chart import LineChart, Reference
from openpyxl.worksheet.datavalidation import DataValidation

SITE = (sys.argv[1] if len(sys.argv) > 1 else 'alikyazici.com').replace('https://', '').rstrip('/')
OUT = 'public/sablonlar/'
INP = PatternFill('solid', fgColor='FFE7D6')   # girdi hücresi (turuncu)
HDR = PatternFill('solid', fgColor='0E2C4A')
THIN = Side(style='thin', color='B8C2CC')
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)

def sheet(wb, title, head, note, cols, widths, first=True):
    ws = wb.active if first else wb.create_sheet()
    ws.title = title
    ws['A1'] = head; ws['A1'].font = Font(bold=True, size=14)
    ws['A2'] = note; ws['A2'].font = Font(italic=True, size=9, color='5A6570')
    ws['A3'] = f'Turuncu hücreler girdi / Orange cells are inputs. Kaynak / Source: Ali K. Yazıcı — {SITE}'
    ws['A3'].font = Font(size=9, color='5A6570')
    r = 5
    for i, (c, w) in enumerate(zip(cols, widths), 1):
        cell = ws.cell(r, i, c); cell.font = Font(bold=True, color='FFFFFF'); cell.fill = HDR
        cell.alignment = Alignment(wrap_text=True, vertical='center'); cell.border = BOX
        ws.column_dimensions[cell.column_letter].width = w
    ws.row_dimensions[r].height = 32
    ws.freeze_panes = ws.cell(r + 1, 1)
    # Yazdırma: yatay, tek sayfa genişliğinde
    ws.page_setup.orientation = 'landscape'; ws.page_setup.paperSize = ws.PAPERSIZE_A4
    ws.sheet_properties.pageSetUpPr.fitToPage = True; ws.page_setup.fitToWidth = 1; ws.page_setup.fitToHeight = 0
    ws.print_title_rows = f'{r}:{r}'
    return ws

def rows(ws, data, start=6, inputs=()):
    for j, row in enumerate(data):
        for i, v in enumerate(row, 1):
            c = ws.cell(start + j, i, v); c.border = BOX
            if i in inputs and not (isinstance(v, str) and v.startswith('=')): c.fill = INP
    return start + len(data)

def save(wb, name):
    wb.save(OUT + name); print(OUT + name)

# 1. Günlük şantiye raporu
wb = Workbook()
ws = sheet(wb, 'Günlük rapor', 'Günlük şantiye raporu / Daily site report', 'Her gün aynı gün doldurun / Fill in on the same day.',
           ['Bölüm / Section', 'Kayıt / Entry', 'Not / Note'], [28, 70, 30])
info = [('Proje / Project', ''), ('Tarih / Date', ''), ('Hava / Weather (°C, yağış / rain, rüzgâr / wind)', ''), ('Hazırlayan / Prepared by', '')]
r = rows(ws, [[a, b, ''] for a, b in info], inputs=(2,))
ws.cell(r + 1, 1, 'Ekipler / Crews').font = Font(bold=True)
for i, c in enumerate(['Taşeron / Subcontractor', 'Meslek / Trade', 'Kişi / Headcount'], 1):
    x = ws.cell(r + 2, i, c); x.font = Font(bold=True); x.border = BOX
e0 = r + 3
r = rows(ws, [['Örnek Kalıp Ltd.', 'Kalıp / Formwork', 18], ['Örnek Demir Ltd.', 'Demir / Rebar', 12], ['', '', None], ['', '', None], ['', '', None]], start=e0, inputs=(1, 2, 3))
ws.cell(r, 2, 'Toplam / Total').font = Font(bold=True); ws.cell(r, 3, f'=SUM(C{e0}:C{r-1})').font = Font(bold=True)
r += 2
for sec in ['Ekipman / Plant', 'Yapılan işler (bölge, kat, miktar) / Work done (area, floor, quantity)', 'Gelen malzeme (irsaliye no) / Deliveries (note no.)',
            'Talimatlar ve revizyonlar / Instructions and revisions', 'Denetimler ve onaylar / Inspections and approvals', 'Gecikmeler ve sorunlar (neden, süre) / Delays and issues (cause, duration)', 'Fotoğraflar (no) / Photos (no.)']:
    ws.cell(r, 1, sec).font = Font(bold=True); ws.cell(r, 1).alignment = Alignment(wrap_text=True, vertical='top')
    for k in range(2, 4): ws.cell(r, k).fill = INP; ws.cell(r, k).border = BOX
    ws.row_dimensions[r].height = 48; r += 1
r += 1
ws.cell(r, 1, 'Hazırlayan / Prepared by'); ws.cell(r, 2, 'Onaylayan / Approved by')
save(wb, 'gunluk-santiye-raporu-sablonu.xlsx')

# 2. Beton döküm onay formu
wb = Workbook()
ws = sheet(wb, 'Döküm onayı', 'Beton döküm onay formu / Concrete pour approval form', 'Döküm öncesi her maddeyi kontrol edin / Check every item before the pour.',
           ['Bölüm / Section', 'Kontrol maddesi / Check item', 'Uygun mu? / OK?', 'Not / Note'], [30, 82, 14, 30])
dv = DataValidation(type='list', formula1='"Evet / Yes,Hayır / No,Uygulanmaz / N/A"', allow_blank=True); ws.add_data_validation(dv)
items = [
 ('Kalıp / Formwork', ['Ölçü, kot ve akslar projeye uygun / Dimensions, levels and grids as drawn', 'Şakül ve terazi / Plumb and level', 'Dikme ve bağlantılar sağlam / Props and ties secure', 'Birleşimler sızdırmaz, yüzey temiz ve yağlı / Joints tight, face clean and oiled', 'Boşluklar doğru yerde / Openings in place']),
 ('Donatı / Reinforcement', ['Çap, adet ve aralık projeye uygun / Bar size, number and spacing as drawn', 'Bindirme boyu ve yeri doğru / Lap length and position correct', 'Etriye sıklaştırma bölgeleri tamam / Confinement links complete', 'Donatı temiz ve sabit / Steel clean and fixed']),
 ('Paspayı / Cover', ['Mesafe takozları doğru kalınlıkta ve yeterli sıklıkta / Spacers correct and frequent enough', 'Üst donatı sehpaları yerinde / Top bar chairs in place']),
 ('Gömülü elemanlar / Cast-in', ['Tesisat boruları ve kılıflar sabit / Conduits and sleeves fixed', 'Ankraj ve filizler doğru konumda / Anchors and starters in position', 'Tesisat disiplinleri onayı alındı / Services sign-off received']),
 ('Temizlik / Cleanliness', ['Kalıp içi temiz, su birikintisi yok / Forms clean, no standing water', 'Soğuk derz yüzeyi hazırlandı / Cold joint surface prepared']),
 ('Beton / Concrete', ['Sınıf ve kıvam doğru / Grade and slump correct', 'Miktar metrajla kontrol edildi / Quantity checked against take-off', 'Sevkiyat aralığı planlandı / Delivery interval planned']),
 ('Ekipman ve ekip / Plant and crew', ['Pompa yeri ve erişim uygun / Pump position and reach OK', 'Vibratör ve yedeği hazır / Vibrators and spare ready', 'Ekip yeterli / Crew sufficient']),
 ('Hava ve kür / Weather and curing', ['Hava uygun / Weather suitable', 'Kür planı ve sorumlusu belli / Curing plan and owner defined']),
 ('Numune / Samples', ['Numune sayısı ve kalıpları hazır / Sample count and moulds ready']),
]
data = [[sec if i == 0 else '', it, '', ''] for sec, its in items for i, it in enumerate(its)]
r = rows(ws, data, inputs=(3, 4))
dv.add(f'C6:C{r-1}')
r += 1
for a, b in [('Bölge / eleman / Area / element', ''), ('Beton sınıfı ve miktar / Grade and quantity', ''), ('Tarih ve saat / Date and time', '')]:
    ws.cell(r, 1, a).font = Font(bold=True); ws.cell(r, 2).fill = INP; r += 1
r += 1
ws.cell(r, 1, 'Şantiye şefi / Site manager'); ws.cell(r, 2, 'Kontrol / Supervisor'); ws.cell(r, 3, 'Taşeron / Subcontractor')
save(wb, 'beton-dokum-onay-formu.xlsx')

# 3. Nakit akışı ve S-eğrisi
wb = Workbook()
ws = sheet(wb, 'Nakit akışı', 'Nakit akışı ve S-eğrisi / Cash flow and S-curve', 'Aylık planlanan harcama ve tahsilatı girin; kümülatifler ve finansman ihtiyacı hesaplanır. / Enter planned monthly spend and receipts.',
           ['Ay / Month', 'Harcama / Spend', 'Tahsilat / Receipts', 'Kümülatif harcama / Cum. spend', 'Kümülatif tahsilat / Cum. receipts', 'Fark (finansman) / Gap (financing)', 'Gerçekleşen harcama / Actual spend', 'Kümülatif gerçekleşen / Cum. actual'], [12, 16, 16, 20, 20, 20, 20, 20])
spend = [200, 450, 800, 1200, 1500, 1500, 1300, 1000, 700, 400, 200, 100]
data = []
for i, s in enumerate(spend):
    r = 6 + i
    rec = 0 if i < 2 else spend[i - 2] * 0.9
    data.append([i + 1, s * 1000, round(rec * 1000), f'=SUM($B$6:B{r})', f'=SUM($C$6:C{r})', f'=D{r}-E{r}', None, f'=IF(G{r}="","",SUM($G$6:G{r}))'])
r = rows(ws, data, inputs=(2, 3, 7))
ws.cell(r + 1, 1, 'En yüksek finansman ihtiyacı / Peak financing need').font = Font(bold=True)
ws.cell(r + 1, 6, f'=MAX(F6:F{r-1})').font = Font(bold=True)
ch = LineChart(); ch.title = 'S-eğrisi / S-curve'; ch.y_axis.title = 'Kümülatif / Cumulative'; ch.x_axis.title = 'Ay / Month'
ch.add_data(Reference(ws, min_col=4, max_col=5, min_row=5, max_row=r - 1), titles_from_data=True)
ch.add_data(Reference(ws, min_col=8, min_row=5, max_row=r - 1), titles_from_data=True)
ch.set_categories(Reference(ws, min_col=1, min_row=6, max_row=r - 1)); ch.height = 9; ch.width = 20
ws.add_chart(ch, 'J5')
save(wb, 'nakit-akisi-s-egrisi-sablonu.xlsx')

# 4. Kazanılmış değer (EVM)
wb = Workbook()
ws = sheet(wb, 'EVM', 'Kazanılmış değer analizi / Earned value analysis', 'PV, EV ve AC girin; CPI, SPI ve EAC hesaplanır. / Enter PV, EV and AC; CPI, SPI and EAC are calculated.',
           ['Ay / Month', 'PV', 'EV', 'AC', 'CV = EV − AC', 'SV = EV − PV', 'CPI = EV / AC', 'SPI = EV / PV', 'EAC = BAC / CPI'], [10, 14, 14, 14, 16, 16, 16, 16, 18])
ws['K5'] = 'BAC (toplam bütçe / total budget)'; ws['K5'].font = Font(bold=True); ws['K6'] = 10000000; ws['K6'].fill = INP
pv = [500, 1300, 2600, 4200, 5800]; ev = [450, 1200, 2300, 3700, 5100]; ac = [480, 1320, 2550, 4100, 5650]
data = [[i + 1, pv[i] * 1000, ev[i] * 1000, ac[i] * 1000, f'=C{6+i}-D{6+i}', f'=C{6+i}-B{6+i}', f'=IF(D{6+i}=0,"",C{6+i}/D{6+i})', f'=IF(B{6+i}=0,"",C{6+i}/B{6+i})', f'=IF(OR(G{6+i}="",G{6+i}=0),"",$K$6/G{6+i})'] for i in range(5)]
data += [[i + 1, None, None, None, f'=IF(C{6+i}="","",C{6+i}-D{6+i})', f'=IF(C{6+i}="","",C{6+i}-B{6+i})', f'=IF(OR(D{6+i}="",D{6+i}=0),"",C{6+i}/D{6+i})', f'=IF(OR(B{6+i}="",B{6+i}=0),"",C{6+i}/B{6+i})', f'=IF(OR(G{6+i}="",G{6+i}=0),"",$K$6/G{6+i})'] for i in range(5, 12)]
r = rows(ws, data, inputs=(2, 3, 4))
for rr in range(6, r):
    for col in 'GH': ws[f'{col}{rr}'].number_format = '0.00'
save(wb, 'kazanilmis-deger-evm-sablonu.xlsx')

# 5. Ek iş takip tablosu
wb = Workbook()
ws = sheet(wb, 'Ek işler', 'Ek iş ve değişiklik takip tablosu / Variation log', 'Her ek işi numarasıyla kaydedin / Log every variation with a number.',
           ['No', 'Tarih / Date', 'Tanım / Description', 'Talimat (yazı no) / Instruction ref.', 'Miktar / Qty', 'Birim / Unit', 'Önerilen birim fiyat / Proposed rate', 'Tutar / Amount', 'Süre etkisi (gün) / Time impact (days)', 'Durum / Status', 'Hakedişe girdi mi? / In payment?'],
           [8, 12, 40, 20, 10, 8, 16, 16, 14, 16, 14])
dv = DataValidation(type='list', formula1='"Bildirildi / Notified,Fiyat önerildi / Priced,Onaylandı / Approved,Reddedildi / Rejected"', allow_blank=True); ws.add_data_validation(dv)
data = [[f'EI-{i:03d}', '', 'Örnek: ek drenaj hattı / Example: extra drainage line' if i == 1 else '', '', 120 if i == 1 else None, 'm' if i == 1 else '', 850 if i == 1 else None, f'=IF(OR(E{5+i}="",G{5+i}=""),"",E{5+i}*G{5+i})', None, '', ''] for i in range(1, 21)]
r = rows(ws, data, inputs=(2, 3, 4, 5, 6, 7, 9, 10, 11)); dv.add(f'J6:J{r-1}')
ws.cell(r, 7, 'Toplam / Total').font = Font(bold=True); ws.cell(r, 8, f'=SUM(H6:H{r-1})').font = Font(bold=True)
save(wb, 'ek-is-takip-tablosu.xlsx')

# 6. RFI ve doküman kayıt listesi
wb = Workbook()
ws = sheet(wb, 'RFI', 'RFI kayıt listesi / RFI log', 'Her teknik soruyu numaralayın ve cevap süresini izleyin / Number every RFI and track response time.',
           ['RFI no', 'Tarih / Date', 'Konu / Subject', 'Pafta / Drawing', 'Gönderilen / Sent to', 'İstenen cevap tarihi / Reply due', 'Cevap tarihi / Replied', 'Gecikme (gün) / Overdue (days)', 'Durum / Status'], [10, 12, 40, 16, 18, 16, 14, 14, 14])
data = [[f'RFI-{i:03d}', None, '', '', '', None, None, f'=IF(F{5+i}="","",IF(G{5+i}="",MAX(0,TODAY()-F{5+i}),MAX(0,G{5+i}-F{5+i})))', ''] for i in range(1, 31)]
r = rows(ws, data, inputs=(2, 3, 4, 5, 6, 7, 9))
for rr in range(6, r):
    for col in 'BFG': ws[f'{col}{rr}'].number_format = 'dd.mm.yyyy'
ws2 = sheet(wb, 'Doküman listesi', 'Doküman kayıt listesi / Document register', 'Her revizyonu aynı gün işleyin / Log every revision on the same day.',
            ['Doküman no / Doc no', 'Başlık / Title', 'Disiplin / Discipline', 'Revizyon / Rev', 'Durum / Status', 'Tarih / Date', 'Dağıtım / Distribution', 'Eski revizyon geri çekildi mi? / Superseded withdrawn?'], [22, 40, 14, 10, 18, 12, 24, 18], first=False)
dv = DataValidation(type='list', formula1='"Bilgi için / For information,Onay için / For approval,İmalata uygun / For construction,Geçersiz / Superseded"', allow_blank=True); ws2.add_data_validation(dv)
r = rows(ws2, [['PRJ-STR-DWG-B1-0102' if i == 0 else '', '', '', '', '', None, '', ''] for i in range(40)], inputs=(1, 2, 3, 4, 5, 6, 7, 8)); dv.add(f'E6:E{r-1}')
save(wb, 'rfi-ve-dokuman-kayit-listesi.xlsx')

# 7. Eksik–kusur listesi
wb = Workbook()
ws = sheet(wb, 'Eksik-kusur', 'Eksik–kusur listesi / Snag list', 'Her maddeye sorumlu ve hedef tarih verin, giderilince fotoğraflayın / Give each item an owner and date; photograph when fixed.',
           ['No', 'Blok / kat / mahal — Location', 'Tanım / Description', 'Sorumlu / Owner', 'Hedef tarih / Target date', 'Durum / Status', 'Kapanış tarihi / Closed on', 'Fotoğraf no / Photo no.'], [8, 26, 44, 18, 14, 14, 14, 14])
dv = DataValidation(type='list', formula1='"Açık / Open,Giderildi / Fixed,Onaylandı / Signed off"', allow_blank=True); ws.add_data_validation(dv)
r = rows(ws, [[f'EK-{i:03d}', '', '', '', None, 'Açık / Open', None, ''] for i in range(1, 51)], inputs=(2, 3, 4, 5, 6, 7, 8)); dv.add(f'F6:F{r-1}')
ws.cell(r + 1, 2, 'Açık madde sayısı / Open items').font = Font(bold=True); ws.cell(r + 1, 3, f'=COUNTIF(F6:F{r-1},"Açık / Open")').font = Font(bold=True)
save(wb, 'eksik-kusur-listesi.xlsx')

# 8. Üç haftalık detay plan (look-ahead)
wb = Workbook()
cols = ['Aktivite / Activity', 'Bölge / Area', 'Ekip / Crew', 'Kişi / Headcount'] + [f'H{w} {d}' for w in (1, 2, 3) for d in ('Pt/Mo', 'Sa/Tu', 'Ça/We', 'Pe/Th', 'Cu/Fr', 'Ct/Sa')] + ['Engel / Constraint']
ws = sheet(wb, 'Look-ahead', 'Üç haftalık detay plan / Three-week look-ahead', 'Çalışılacak günlere "x" yazın; engelleri (malzeme, onay, pafta) son sütuna not edin / Mark working days with "x"; note constraints in the last column.',
           cols, [34, 16, 16, 10] + [6] * 18 + [30])
r = rows(ws, [['Örnek: B blok 4. kat döşeme kalıbı / Example: Block B L4 slab formwork', 'B / L4', 'Kalıp / Formwork', 18] + ['x'] * 4 + [''] * 14 + ['Kalıp malzemesi teslimi / Formwork delivery']] + [[''] * len(cols) for _ in range(29)], inputs=tuple(range(1, len(cols) + 1)))
save(wb, 'uc-haftalik-detay-plan-sablonu.xlsx')

# Belge özellikleri (yazar, başlık, anahtar kelimeler)
import runpy, os
runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'xlsx-meta.py'), run_name='__main__')
