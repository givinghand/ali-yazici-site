# Excel şablonlarının kabul testleri: girdiler değiştirilir, LibreOffice ile yeniden hesaplanır, sonuçlar elle bulunan değerlerle karşılaştırılır.
# Ayrıca her sekmede logo, boş sürümde hata hücresi ve sitedeki örnek sayılar denetlenir.
# Çalıştırma: python3 tests/sablonlar_test.py   (openpyxl ve soffice gerekir)
import datetime, glob, json, os, re, subprocess, sys, tempfile, warnings
import openpyxl

warnings.simplefilter('ignore')
KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SAB = os.path.join(KOK, 'public', 'sablonlar')
T = tempfile.mkdtemp(); C = os.path.join(T, 'c'); os.mkdir(C)
VAKA = []; hata = 0
G = datetime.date

def hatali(*x):
    global hata; hata += 1; print('HATA', *x)

def yer(x): return x.rsplit('!', 1)

sys.path.insert(0, os.path.join(KOK, 'scripts'))
from sablon.ortak import AD_EN  # noqa: E402

SAYFA = json.load(open(os.path.join(KOK, 'src', 'data', 'sablon-sayfalar.json'), encoding='utf8'))

def dilde(dosya, dil, ref, v):
    """Başvuru ve metin o dilin dosyasına çevrilir: sekme adı sayfa listesinden, 'TR / EN' metnin yarısı."""
    s, r = yer(ref)
    if dil == 'en': s = next(x['ad_en'] for x in SAYFA[dosya] if x['ad'] == s)
    return s, r, v.split(' / ')[dil == 'en'] if isinstance(v, str) and ' / ' in v else v

def vaka(ad, dosya, degis, bekle):
    """Her vaka Türkçe ve İngilizce dosyada çalışır. degis ve bekle: {'Sayfa!Hücre': değer}. Beklenen None → boş, metin → bu metinle başlar, sayı → 0,006 payla eşit."""
    for dil in ('tr', 'en'):
        wb = openpyxl.load_workbook(os.path.join(SAB, (AD_EN[dosya] if dil == 'en' else dosya) + '.xlsx'))
        for ref, v in degis.items(): s, r, v = dilde(dosya, dil, ref, v); wb[s][r].value = v
        n = f'v{len(VAKA)}.xlsx'; wb.save(os.path.join(T, n)); VAKA.append((ad if dil == 'tr' else ad + ' EN', n, [dilde(dosya, dil, a, b) for a, b in bekle.items()]))

H, GR, N, B, M, D, L, E, K, R, X = (
    'hakedis-icmal-sablonu', 'gunluk-santiye-raporu-sablonu', 'nakit-akisi-s-egrisi-sablonu', 'birim-fiyat-analizi-sablonu', 'metraj-cetveli-sablonu', 'beton-dokum-onay-formu',
    'uc-haftalik-detay-plan-sablonu', 'kazanilmis-deger-evm-sablonu', 'ek-is-takip-tablosu', 'rfi-ve-dokuman-kayit-listesi', 'eksik-kusur-listesi')

AK = 'Arka kapak!'
vaka('Hakediş 3', H, {}, {AK + 'C7': 14227336.20, AK + 'D7': 9660911.80, AK + 'E7': 4566424.40, AK + 'E8': 413400, AK + 'C9': 15216936.20, AK + 'D9': 10237111.80, AK + 'E9': 4979824.40, AK + 'E10': 995964.88, AK + 'E12': 1667640.80, AK + 'E13': 4308148.48, 'Ön kapak!D27': 4308148.48, 'İcmal!E22': 4566424.40, 'İcmal!I22': 4308148.48})
vaka('Hakediş 1 seçilince', H, {'Ön kapak!D6': 1}, {AK + 'C7': 3733653.40, AK + 'D9': 0, AK + 'E13': 3316409.01, 'Yeşil defter!G6': 0})
vaka('Hakediş 2 seçilince', H, {'Ön kapak!D6': 2}, {AK + 'D7': 3733653.40, AK + 'E7': 5927258.40, AK + 'E13': 5548260.44})
vaka('Hakediş metraj ölçüsü değişince', H, {'Metraj!I34': 7.4}, {AK + 'C7': 14227336.20 + 1 * 3.2 * .2 * 4150, AK + 'D7': 9660911.80})
vaka('Hakediş eski ölçü düzelince önceki de düzelir', H, {'Metraj!H6': 0}, {AK + 'E7': 4566424.40, AK + 'D7': 9660911.80 - 54 * 4150})
vaka('Hakediş pursantaj', H, {'Pursantaj!B12': 60}, {AK + 'E7': 4566424.40 + .10 * 2100000})
vaka('Hakediş tevkifatsız', H, {'Kesintiler!D9': 0}, {'Kesintiler!H9': 0, AK + 'E13': 4308148.48 + 398385.96})
vaka('Hakediş kesinti listesine satır eklenince yalnız toplam değişir', H, {'Kesintiler!B20': 3, 'Kesintiler!H20': 10000}, {'Kesintiler!H12': 49100, AK + 'E12': 1677640.80, AK + 'E13': 4298148.48})
vaka('Hakediş avans bakiyesini aşmaz', H, {'Ön kapak!D18': 1500000}, {'Kesintiler!F11': 1500000, AK + 'E20': 0})

vaka('Günlük rapor', GR, {}, {'Günlük rapor!E22': 55, 'Günlük rapor!F22': 4, 'Günlük rapor!G22': 51, 'Günlük rapor!H22': 445, 'Günlük rapor!F60': 2.25, 'Günlük rapor!H60': 22.5, 'Aylık özet!A8': 2, 'Aylık özet!E8': 859, 'Bekleme!J6': None})
vaka('Günlük rapor: ertesi gün', GR, {'Günlük rapor!C5': G(2026, 8, 11)}, {'Günlük rapor!G22': 46, 'Günlük rapor!H22': 414, 'Günlük rapor!F60': 0})
vaka('Günlük rapor: gece yarısını geçen bekleme', GR, {'Bekleme!D7': datetime.time(23, 30), 'Bekleme!E7': datetime.time(1, 0)}, {'Bekleme!F7': 1.5, 'Bekleme!H7': 27})

vaka('Nakit akışı', N, {}, {'Özet!A6': 735862.38, 'Özet!E6': 99315.23, 'Özet!G6': 771459.17, 'Özet!E10': 7, 'Özet!E11': 10720000, 'Özet!E12': 9400000})
vaka('Nakit: faiz sıfırken kaba kâr korunur', N, {'Varsayımlar!C22': 0}, {'Özet!E6': 0, 'Özet!E14': 1320000})

vaka('Birim fiyat', B, {}, {'Analiz 1!H19': 561, 'Analiz 1!H26': 356.25, 'Analiz 1!H33': 10.69, 'Analiz 1!H38': 927.94, 'Analiz 1!H41': 1159.92, 'Analiz 1!G45': 1312.81, 'Analiz 1!H45': 152.89, 'Özet!L12': 10840159.80})
vaka('Birim fiyat: üretim 12', B, {'Analiz 1!H5': 12}, {'Analiz 1!H41': 1312.81})
vaka('Birim fiyat: üretim yok', B, {'Analiz 1!H5': None}, {'Analiz 1!H41': None, 'Özet!J6': None})
vaka('Birim fiyat: rayiç değişince analiz değişir', B, {'Rayiç!E8': 500}, {'Analiz 1!H19': 561 + 50 * 1.08})

vaka('Metraj', M, {}, {'Metraj!K6': 16.8, 'Metraj!N6': None, 'İcmal!I6': 55.794, 'İcmal!I7': 279.96, 'İcmal!K6': 56.91, 'Ölçüm kuralı!B17': 27.22, 'Ölçüm kuralı!D17': 30, 'Beton ve kalıp!J6': 5.472, 'Beton ve kalıp!K6': 45.6, 'Donatı!O6': 460.776})
vaka('Metraj: ikinci ölçüm farkı', M, {'Metraj!L6': 16}, {'Metraj!N6': 'Yeniden / Re-measure'})
vaka('Metraj: kısa çizgi de matematik eksisi de düşer', M, {'Metraj!F7': '−'}, {'Metraj!K7': -2.2})

vaka('Beton', D, {}, {'Döküm raporu!A17': 46, 'Döküm bilgisi!G46': 43.488, 'Döküm raporu!E17': 10.22, 'Kontrol listesi!C42': 'Yetkili / Ready', 'Onay ve izin!F23': 'Ön şartlar tamam / Conditions met', 'Numune!F33': 40.9167, 'Numune!F38': 'Uygun / Conforms'})
vaka('Beton: ikinci kontrol eksik', D, {'Kontrol listesi!G15': None}, {'Kontrol listesi!H15': 'AÇIK / OPEN', 'Onay ve izin!F23': 'Ön şart eksik / Condition missing'})
vaka('Beton: tek boşluk kayıt sayılmaz', D, {'Kontrol listesi!G15': ' '}, {'Kontrol listesi!H15': 'AÇIK / OPEN'})
vaka('Beton: cevap yok', D, {'Kontrol listesi!D6': None}, {'Kontrol listesi!H6': 'Kontrol edilmedi / Not checked', 'Onay ve izin!F23': 'Ön şart eksik / Condition missing'})

vaka('Look-ahead', L, {}, {'Plan!X8': 4, 'Ekip kapasitesi!P6': 26, 'Ekip kapasitesi!V6': 2, 'PPC!D14': .8, 'PPC!E14': 17 / 23, 'PPC!E13': None})
vaka('Look-ahead: kapasite artınca aşım kalkar', L, {'Ekip kapasitesi!B6': 26}, {'Ekip kapasitesi!V6': 0})
vaka('Look-ahead: kalkan engel', L, {'Engel listesi!I8': G(2027, 1, 11)}, {'Engel listesi!J8': 1})

EV = 'EVM!'
vaka('EVM', E, {}, {EV + 'H7': .9375, EV + 'I7': .9, EV + 'J7': 10666666.67, EV + 'C11': 5800000, EV + 'D11': 5100000, EV + 'E11': 5650000, EV + 'H11': .9027, EV + 'I11': .8793, EV + 'J11': 11078431.37, EV + 'P11': .9125, 'Özet!G9': 10550000, 'Özet!G10': 11823510.19, 'Özet!G11': -1078431.37})
vaka('EVM: üçüncü ay raporu', E, {'WBS ve bütçe!C6': 3}, {'Özet!A6': .902, 'Özet!C13': 2550000})

vaka('Ek iş', K, {}, {'Kayıt!L6': 81840, 'Kayıt!M6': 102300, 'Kayıt!R6': 98000, 'Özet!A14': 9200, 'Özet!C14': 503750, 'Özet!E14': 32680200, 'Özet!E26': 38000, 'Süre etkisi!G6': 3})
vaka('Ek iş: ikinci kayıt onaylanınca', K, {'Kayıt!I7': 'Onaylandı / Approved', 'Kayıt!N7': 170000}, {'Özet!A14': 179200, 'Özet!C14': 320000, 'Özet!E26': 208000})
vaka('Ek iş: sözleşme fiyatına oran eklenmez', K, {'Kayıt!H6': 'Sözleşme fiyatı / Contract rate'}, {'Kayıt!M6': 81840})

vaka('RFI', R, {}, {'Özet!A9': 2, 'Özet!B9': 1, 'Özet!D9': 8.5, 'RFI kaydı!S6': '2 gün erken / 2 days early', 'RFI kaydı!J7': 5, 'RFI kaydı!J8': 4, 'Doküman listesi!K6': 'Eski / No', 'Doküman listesi!K8': 'Güncel / Yes', 'Güncel revizyonlar!E6': 'B', 'Dağıtım kaydı!K8': 'Alındı onayı yok / Receipt not'})
vaka('RFI: geç cevap', R, {'RFI kaydı!I8': G(2026, 12, 20)}, {'RFI kaydı!J8': 2, 'Özet!A9': 1})

vaka('Eksik-kusur', X, {}, {'Özet!A9': 7, 'Özet!B9': 6, 'Özet!D9': 2, 'Özet!F9': 1 / 7, 'Kabul durumu!B16': 33550, 'Kabul durumu!C16': 1633550, 'Kabul durumu!B18': 3, 'Kabul durumu!B22': 1960.26, 'Kabul durumu!B25': 'Henüz hazır değil / Not ready', 'Eksik listesi!V7': 2})
vaka('Eksik-kusur: giderildi kapanmış sayılmaz', X, {'Eksik listesi!K7': 'Giderildi (onay bekliyor) / Fixed (awaiting sign-off)'}, {'Özet!B9': 6, 'Özet!F9': 1 / 7})
vaka('Eksik-kusur: doğrulaması eksik onay', X, {'Eksik listesi!K7': 'Onaylandı / Signed off'}, {'Eksik listesi!X7': 'Doğrulama eksik / Verification missing'})
vaka('Eksik-kusur: durum seçilmemiş', X, {'Eksik listesi!K7': None}, {'Eksik listesi!X7': 'Durum seçilmedi / No status'})

DOSYA = [H, GR, N, B, M, D, L, E, K, R, X]

# Üst bilgi yalnız ilk sekmede yazılır: oradaki proje, tarih ve numara değişince öteki bütün sekmelerin başlığı değişmeli
UST = []; YP, YT, YA = 'Deneme projesi', G(2030, 3, 15), 'Deneme kişisi'
rol = lambda m: YP if m in ('Proje', 'Project') else YT if m in ('Tarih', 'Date', 'Rapor tarihi', 'Report date') else YA
FORM = {'RFI formu': 'RFI-003', 'RFI form': 'RFI-003', 'Dağıtım formu': 'TR-021', 'Transmittal form': 'TR-021', 'Taşeron formu': 'Boya', 'Subcontractor sheet': 'Paint'}
girdi_mi = lambda c: c.fill.fgColor.rgb[-6:] in ('FFF3E8', 'FCEADB')
for ad in DOSYA:
    for en in (0, 1):
        dy = AD_EN[ad] if en else ad; wb = openpyxl.load_workbook(os.path.join(SAB, dy + '.xlsx')); ilk = wb.worksheets[0]; bek = [YP, YT]
        if ad == H: yeni = {'D6': 4, 'D10': YP, 'D15': 'S-99', 'B32': YT}; bek += [4, 'S-99']
        elif ad == D: yeni = {'C6': YP, 'C7': 'D-99', 'C8': 'Yer 99', 'C11': YT}; bek += ['D-99', 'Yer 99']
        else:
            yeni = {}
            for c in (c for row in ilk['A1:AD3'] for c in row if c.value is not None and girdi_mi(c)):
                yeni[c.coordinate] = rol(next(ilk.cell(c.row, j).value for j in range(c.column - 1, 0, -1) if ilk.cell(c.row, j).value))
            if ad != GR: bek.append(YA)
            yeni |= {R: {'B7': 'RFI-003', 'F7': 'TR-021'}, K: {'E12': ('EI-002', 'VO-002')[en]}, X: {'D7': ('Boya taşeronu', 'Painter')[en]}}.get(ad, {})
        if not set(map(str, bek)) <= set(map(str, yeni.values())): hatali(dy, 'ilk sekmede girdi eksik', yeni)
        for ref, v in yeni.items():
            if not girdi_mi(ilk[ref]): hatali(dy, ref, 'girdi değil')
            ilk[ref].value = v
        for ws in wb.worksheets[1:]:
            for row in ws['A1:AD3']:
                for c in row:
                    if girdi_mi(c): hatali(dy, ws.title, c.coordinate, 'başlıkta girdi var')
        n = f'u{len(UST)}.xlsx'; wb.save(os.path.join(T, n)); UST.append((dy, n, bek))
BOS = [a + '-bos' for a in DOSYA] + [AD_EN[a] + '-blank' for a in DOSYA]
for ad in BOS: VAKA.append((ad, ad + '.xlsx', []))
girdi = sorted(glob.glob(os.path.join(T, '*.xlsx'))) + [os.path.join(SAB, a + '.xlsx') for a in BOS]
subprocess.run(['soffice', f'-env:UserInstallation=file://{T}/p', '--headless', '--convert-to', 'xlsx', '--outdir', C, *girdi], check=True, capture_output=True)
SONUC = {}
for ad, n, bekle in VAKA:
    wb = SONUC[ad] = openpyxl.load_workbook(os.path.join(C, n), data_only=True)
    for s, r, b in bekle:
        ref = f'{s}!{r}'; v = wb[s][r].value
        ok = v in (None, '') if b is None else (isinstance(v, str) and v.startswith(b)) if isinstance(b, str) else isinstance(v, (int, float)) and abs(v - b) < .006
        if not ok: hatali(ad, ref, 'beklenen', b, 'bulunan', v)
    for ws in wb:
        for row in ws.iter_rows():
            for c in row:
                if isinstance(c.value, str) and re.match(r'#(REF|VALUE|NAME|DIV|NUM|NULL)', c.value): hatali(ad, ws.title, c.coordinate, c.value)

for dy, n, bek in UST:
    wb = openpyxl.load_workbook(os.path.join(C, n), data_only=True)
    for ws in wb.worksheets[1:-1]:
        bas = [c.value.date() if isinstance(c.value, datetime.datetime) else c.value for row in ws['A1:AD3'] for c in row if c.value is not None]
        ozel = [YP, FORM[ws.title]] if ws.title in FORM else [YP, G(2030, 3, 1)] if ws.title in ('Aylık özet', 'Monthly summary') else bek
        for b in ozel:
            if not any(x == b or isinstance(b, str) and isinstance(x, str) and x.startswith(b) for x in bas): hatali(dy, ws.title, 'başlığa geçmedi', b, bas)
        if ws.title in ('Teklif formu', 'Quotation') and not str(ws['C5'].value).endswith('-002'): hatali(dy, 'teklif formu numarası', ws['C5'].value)

# Her sekmede logo; sitedeki sayfa listesi dosyayla aynı
for ad in DOSYA:
    for dy, sk, kl in ((ad, 'ad', 'Kullanım'), (ad + '-bos', 'ad', 'Kullanım'), (AD_EN[ad], 'ad_en', 'Guide'), (AD_EN[ad] + '-blank', 'ad_en', 'Guide')):
        wb = openpyxl.load_workbook(os.path.join(SAB, dy + '.xlsx'))
        for ws in wb:
            if not ws._images: hatali(dy, ws.title, 'logo yok')
        eksik = {x[sk] for x in SAYFA[ad]} ^ (set(wb.sheetnames) - {kl})
        if [s for s in eksik if s in wb.sheetnames and wb[s].sheet_state == 'visible' or s not in wb.sheetnames]: hatali(dy, 'sayfa listesi farklı', eksik)

# Sayfa metnindeki örnek, dosyanın hesabıyla aynı olmalı: hücre → sablon-detay.ts içindeki Türkçe ve İngilizce yazımı
DETAY = open(os.path.join(KOK, 'src', 'data', 'sablon-detay.ts'), encoding='utf8').read()
bolum = lambda ad: DETAY[DETAY.index(f"'{ad}': {{"):].split("\n  '", 1)[0]
def yaz(v, h):
    en = f'{v:,.{h}f}'
    return en.translate(str.maketrans(',.', '.,')), en
METIN = [(H, 'Hakediş 3', [(AK + x, 2) for x in ('C7', 'C9', 'D9', 'E9', 'E12', 'E13')]), (GR, 'Günlük rapor', [('Günlük rapor!H22', 0), ('Günlük rapor!F60', 2), ('Günlük rapor!H60', 1)]),
         (N, 'Nakit akışı', [('Özet!A6', 0), ('Özet!E6', 0), ('Özet!E11', 0)]), (B, 'Birim fiyat', [('Analiz 1!H38', 2), ('Analiz 1!H41', 2), ('Analiz 1!G45', 2), ('Analiz 1!H45', 2), ('Özet!L12', 2)]),
         (M, 'Metraj', [('İcmal!I6', 3), ('İcmal!I7', 2), ('İcmal!K6', 2), ('İcmal!I10', 2), ('Ölçüm kuralı!B17', 2)]), (D, 'Beton', [('Döküm bilgisi!G46', 2), ('Döküm raporu!E17', 1), ('Numune!F33', 1)]),
         (E, 'EVM', [(EV + 'H11', 4), (EV + 'I11', 4), (EV + 'J11', 0), ('Özet!G9', 0), ('Özet!G10', 0)]), (K, 'Ek iş', [('Kayıt!L6', 0), ('Kayıt!M6', 0), ('Özet!A14', 0), ('Özet!C14', 0), ('Özet!E14', 0), ('Özet!E26', 0)]),
         (R, 'RFI', [('Özet!D9', 1)]), (X, 'Eksik-kusur', [('Kabul durumu!B16', 0), ('Kabul durumu!C16', 0)])]
for ad, v, hucre in METIN:
    parca = bolum(ad)
    for ref, h in hucre:
        s, r = yer(ref); d = SONUC[v][s][r].value
        for x in yaz(d, h) if isinstance(d, (int, float)) else ('?' + str(d),):
            if not re.search(rf'(?<![\d.,]){re.escape(x)}(?!\d)', parca): hatali('sayfa metni', ad, ref, x, 'sayfada yok')
print(f'{len(VAKA)} vaka, {len(UST)} üst bilgi dosyası, {sum(len(x[2]) for x in METIN)} sayfa sayısı, {hata} hata'); sys.exit(bool(hata))
