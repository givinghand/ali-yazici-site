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

def vaka(ad, dosya, degis, bekle):
    """degis ve bekle: {'Sayfa!Hücre': değer}. Beklenen None → boş, metin → bu metinle başlar, sayı → 0,006 payla eşit."""
    wb = openpyxl.load_workbook(os.path.join(SAB, dosya + '.xlsx'))
    for ref, v in degis.items(): s, r = yer(ref); wb[s][r].value = v
    n = f'v{len(VAKA)}.xlsx'; wb.save(os.path.join(T, n)); VAKA.append((ad, n, bekle))

H, GR, N, B, M, D, L, E, K, R, X = (
    'hakedis-icmal-sablonu', 'gunluk-santiye-raporu-sablonu', 'nakit-akisi-s-egrisi-sablonu', 'birim-fiyat-analizi-sablonu', 'metraj-cetveli-sablonu', 'beton-dokum-onay-formu',
    'uc-haftalik-detay-plan-sablonu', 'kazanilmis-deger-evm-sablonu', 'ek-is-takip-tablosu', 'rfi-ve-dokuman-kayit-listesi', 'eksik-kusur-listesi')

HR = 'Hakediş raporu!'
vaka('Hakediş 3', H, {}, {HR + 'F6': 12057336.20, HR + 'F7': 353600, HR + 'F8': 636219.45, HR + 'F11': 4091334.84, HR + 'F12': 818266.97, HR + 'F16': 38785.85, HR + 'F20': 559713.66, HR + 'F26': 1275255.72, HR + 'F27': 3634346.09, 'Kapak!D28': 3634346.09})
vaka('Hakediş 1 seçilince', H, {'Kapak!D6': 1}, {HR + 'F6': 2953653.40, HR + 'F10': 0, HR + 'F11': 3070213.22, HR + 'F27': 2713874.52, 'Yeşil defter!G6': 0})
vaka('Hakediş metraj ölçüsü değişince', H, {'Metraj!I34': 7.4}, {HR + 'F6': 12057336.20 + 1 * 3.2 * .2 * 4150})
vaka('Hakediş tevkifatsız', H, {'Sözleşme!K8': 0}, {HR + 'F17': 0, HR + 'F27': 3634346.09 + 327306.79})
vaka('Hakediş avans bakiyesini aşmaz', H, {'Sözleşme!K13': 1300000}, {HR + 'F20': 1300000 - 1248886.77, 'Kesintiler!E24': 0})
vaka('Hakediş fiyat farkı yok', H, {'Sözleşme!K16': 'Hayır / No'}, {HR + 'F8': 0, HR + 'F18': 0, HR + 'F11': 12057336.20 + 353600 - (2953653.40 + 5372258.40 + 220800)})
vaka('Hakediş ataşman imzalanınca', H, {'Ataşman!G15': 'Evet / Yes'}, {'Metraj!N34': None})

vaka('Günlük rapor', GR, {}, {'Günlük rapor!E22': 55, 'Günlük rapor!F22': 4, 'Günlük rapor!G22': 51, 'Günlük rapor!H22': 445, 'Günlük rapor!F60': 2.25, 'Günlük rapor!H60': 22.5, 'Aylık özet!A8': 2, 'Aylık özet!E8': 859, 'Bekleme!J6': None})
vaka('Günlük rapor: ertesi gün', GR, {'Günlük rapor!C5': G(2026, 8, 11)}, {'Günlük rapor!G22': 46, 'Günlük rapor!H22': 414, 'Günlük rapor!F60': 0})
vaka('Günlük rapor: gece yarısını geçen bekleme', GR, {'Bekleme!D7': datetime.time(23, 30), 'Bekleme!E7': datetime.time(1, 0)}, {'Bekleme!F7': 1.5, 'Bekleme!H7': 27})

vaka('Nakit akışı', N, {}, {'Özet!A6': 735862.38, 'Özet!E6': 99315.23, 'Özet!G6': 771459.17, 'Özet!E10': 7, 'Özet!E11': 10720000, 'Özet!E12': 9400000, 'Vade!D31': 1915000, 'Vade!F31': 3265000})
vaka('Nakit: faiz sıfırken kaba kâr korunur', N, {'Varsayımlar!C22': 0}, {'Özet!E6': 0, 'Özet!E14': 1320000})
vaka('Nakit: hakediş tutarı bilinen ay', N, {'Vade!G6': 0}, {'Vade!C7': 0, 'Vade!E8': 0})

vaka('Birim fiyat', B, {}, {'Analiz 1!H19': 561, 'Analiz 1!H26': 356.25, 'Analiz 1!H33': 10.69, 'Analiz 1!H38': 927.94, 'Analiz 1!H41': 1159.92, 'Analiz 1!G45': 1312.81, 'Analiz 1!H45': 152.89, 'Özet!L12': 10840159.80})
vaka('Birim fiyat: üretim 12', B, {'Analiz 1!H5': 12}, {'Analiz 1!H41': 1312.81})
vaka('Birim fiyat: üretim yok', B, {'Analiz 1!H5': None}, {'Analiz 1!H41': None, 'Özet!J6': None})
vaka('Birim fiyat: rayiç değişince analiz değişir', B, {'Rayiç!E8': 500}, {'Analiz 1!H19': 561 + 50 * 1.08})

vaka('Metraj', M, {}, {'Metraj!K6': 16.8, 'Metraj!N6': None, 'İcmal!I6': 55.794, 'İcmal!I7': 279.96, 'İcmal!K6': 56.91, 'Ölçüm kuralı!B17': 27.22, 'Ölçüm kuralı!D17': 30, 'Beton ve kalıp!J6': 5.472, 'Beton ve kalıp!K6': 45.6, 'Donatı!O6': 460.776})
vaka('Metraj: ikinci ölçüm farkı', M, {'Metraj!L6': 16}, {'Metraj!N6': 'Yeniden'})
vaka('Metraj: kısa çizgi de matematik eksisi de düşer', M, {'Metraj!F7': '−'}, {'Metraj!K7': -2.2})

vaka('Beton', D, {}, {'Döküm raporu!A17': 46, 'Döküm bilgisi!G46': 43.488, 'Döküm raporu!E17': 10.22, 'Kontrol listesi!C42': 'Yetkili', 'Onay ve izin!F23': 'Ön şartlar tamam', 'Numune!F33': 40.9167, 'Numune!F38': 'Uygun'})
vaka('Beton: ikinci kontrol eksik', D, {'Kontrol listesi!G15': None}, {'Kontrol listesi!H15': 'AÇIK', 'Onay ve izin!F23': 'Ön şart eksik'})
vaka('Beton: tek boşluk kayıt sayılmaz', D, {'Kontrol listesi!G15': ' '}, {'Kontrol listesi!H15': 'AÇIK'})
vaka('Beton: cevap yok', D, {'Kontrol listesi!D6': None}, {'Kontrol listesi!H6': 'Kontrol edilmedi', 'Onay ve izin!F23': 'Ön şart eksik'})

vaka('Look-ahead', L, {}, {'Plan!X8': 4, 'Ekip kapasitesi!P6': 26, 'Ekip kapasitesi!V6': 2, 'PPC!D14': .8, 'PPC!E14': 17 / 23, 'PPC!E13': None})
vaka('Look-ahead: kapasite artınca aşım kalkar', L, {'Ekip kapasitesi!B6': 26}, {'Ekip kapasitesi!V6': 0})
vaka('Look-ahead: kalkan engel', L, {'Engel listesi!I8': G(2027, 1, 11)}, {'Engel listesi!J8': 1})

EV = 'EVM!'
vaka('EVM', E, {}, {EV + 'H7': .9375, EV + 'I7': .9, EV + 'J7': 10666666.67, EV + 'C11': 5800000, EV + 'D11': 5100000, EV + 'E11': 5650000, EV + 'H11': .9027, EV + 'I11': .8793, EV + 'J11': 11078431.37, EV + 'P11': .9125, 'Özet!G9': 10550000, 'Özet!G10': 11823510.19, 'Özet!G11': -1078431.37})
vaka('EVM: üçüncü ay raporu', E, {'WBS ve bütçe!C6': 3}, {'Özet!A6': .902, 'Özet!C13': 2550000})

vaka('Ek iş', K, {}, {'Kayıt!J6': 81840, 'Kayıt!K6': 102300, 'Kayıt!P6': 98000, 'Özet!A14': 9200, 'Özet!C14': 503750, 'Özet!E14': 32680200, 'Özet!E26': 38000, 'Süre etkisi!G6': 3})
vaka('Ek iş: ikinci kayıt onaylanınca', K, {'Kayıt!I7': 'Onaylandı / Approved', 'Kayıt!L7': 170000}, {'Özet!A14': 179200, 'Özet!C14': 320000, 'Özet!E26': 208000})
vaka('Ek iş: sözleşme fiyatına oran eklenmez', K, {'Kayıt!H6': 'Sözleşme fiyatı / Contract rate'}, {'Kayıt!K6': 81840})

vaka('RFI', R, {}, {'Özet!A9': 2, 'Özet!B9': 1, 'Özet!D9': 8.5, 'RFI kaydı!Q6': '2 gün erken', 'RFI kaydı!J7': 5, 'RFI kaydı!J8': 4, 'Doküman listesi!K6': 'Eski', 'Doküman listesi!K8': 'Güncel', 'Güncel revizyonlar!E6': 'B', 'Dağıtım kaydı!K8': 'Alındı onayı yok'})
vaka('RFI: geç cevap', R, {'RFI kaydı!I8': G(2026, 12, 20)}, {'RFI kaydı!J8': 2, 'Özet!A9': 1})

vaka('Eksik-kusur', X, {}, {'Özet!A9': 7, 'Özet!B9': 6, 'Özet!D9': 2, 'Özet!F9': 1 / 7, 'Kabul durumu!B16': 33550, 'Kabul durumu!C16': 1633550, 'Kabul durumu!B18': 3, 'Kabul durumu!B22': 1960.26, 'Kabul durumu!B25': 'Henüz hazır değil', 'Eksik listesi!T7': 2})
vaka('Eksik-kusur: giderildi kapanmış sayılmaz', X, {'Eksik listesi!K7': 'Giderildi (onay bekliyor) / Fixed (awaiting sign-off)'}, {'Özet!B9': 6, 'Özet!F9': 1 / 7})
vaka('Eksik-kusur: doğrulaması eksik onay', X, {'Eksik listesi!K7': 'Onaylandı / Signed off'}, {'Eksik listesi!V7': 'Doğrulama eksik'})
vaka('Eksik-kusur: durum seçilmemiş', X, {'Eksik listesi!K7': None}, {'Eksik listesi!V7': 'Durum seçilmedi'})

DOSYA = [H, GR, N, B, M, D, L, E, K, R, X]
for ad in DOSYA: VAKA.append((ad + ' boş', ad + '-bos.xlsx', {}))
girdi = sorted(glob.glob(os.path.join(T, '*.xlsx'))) + [os.path.join(SAB, a + '-bos.xlsx') for a in DOSYA]
subprocess.run(['soffice', f'-env:UserInstallation=file://{T}/p', '--headless', '--convert-to', 'xlsx', '--outdir', C, *girdi], check=True, capture_output=True)
SONUC = {}
for ad, n, bekle in VAKA:
    wb = SONUC[ad] = openpyxl.load_workbook(os.path.join(C, n), data_only=True)
    for ref, b in bekle.items():
        s, r = yer(ref); v = wb[s][r].value
        ok = v in (None, '') if b is None else (isinstance(v, str) and v.startswith(b)) if isinstance(b, str) else isinstance(v, (int, float)) and abs(v - b) < .006
        if not ok: hatali(ad, ref, 'beklenen', b, 'bulunan', v)
    for ws in wb:
        for row in ws.iter_rows():
            for c in row:
                if isinstance(c.value, str) and re.match(r'#(REF|VALUE|NAME|DIV|NUM|NULL)', c.value): hatali(ad, ws.title, c.coordinate, c.value)

# Her sekmede logo; sitedeki sayfa listesi dosyayla aynı
SAYFA = json.load(open(os.path.join(KOK, 'src', 'data', 'sablon-sayfalar.json'), encoding='utf8'))
for ad in DOSYA:
    for ek in ('', '-bos'):
        wb = openpyxl.load_workbook(os.path.join(SAB, ad + ek + '.xlsx'))
        for ws in wb:
            if not ws._images: hatali(ad + ek, ws.title, 'logo yok')
        eksik = {x['ad'] for x in SAYFA[ad]} ^ (set(wb.sheetnames) - {'Kullanım'})
        if [s for s in eksik if s in wb.sheetnames and wb[s].sheet_state == 'visible' or s not in wb.sheetnames]: hatali(ad + ek, 'sayfa listesi farklı', eksik)

# Sayfa metnindeki örnek, dosyanın hesabıyla aynı olmalı: hücre → sablon-detay.ts içindeki Türkçe ve İngilizce yazımı
DETAY = open(os.path.join(KOK, 'src', 'data', 'sablon-detay.ts'), encoding='utf8').read()
bolum = lambda ad: DETAY[DETAY.index(f"'{ad}': {{"):].split("\n  '", 1)[0]
def yaz(v, h):
    en = f'{v:,.{h}f}'
    return en.translate(str.maketrans(',.', '.,')), en
METIN = [(H, 'Hakediş 3', [(HR + 'F6', 2), (HR + 'F7', 0), (HR + 'F8', 2), (HR + 'F11', 2), (HR + 'F26', 2), (HR + 'F27', 2)]), (GR, 'Günlük rapor', [('Günlük rapor!H22', 0), ('Günlük rapor!F60', 2), ('Günlük rapor!H60', 1)]),
         (N, 'Nakit akışı', [('Özet!A6', 0), ('Özet!E6', 0), ('Özet!E11', 0), ('Vade!D31', 0), ('Vade!F31', 0)]), (B, 'Birim fiyat', [('Analiz 1!H38', 2), ('Analiz 1!H41', 2), ('Analiz 1!G45', 2), ('Analiz 1!H45', 2), ('Özet!L12', 2)]),
         (M, 'Metraj', [('İcmal!I6', 3), ('İcmal!I7', 2), ('İcmal!K6', 2), ('İcmal!I10', 2), ('Ölçüm kuralı!B17', 2)]), (D, 'Beton', [('Döküm bilgisi!G46', 2), ('Döküm raporu!E17', 1), ('Numune!F33', 1)]),
         (E, 'EVM', [(EV + 'H11', 4), (EV + 'I11', 4), (EV + 'J11', 0), ('Özet!G9', 0), ('Özet!G10', 0)]), (K, 'Ek iş', [('Kayıt!J6', 0), ('Kayıt!K6', 0), ('Özet!A14', 0), ('Özet!C14', 0), ('Özet!E14', 0), ('Özet!E26', 0)]),
         (R, 'RFI', [('Özet!D9', 1)]), (X, 'Eksik-kusur', [('Kabul durumu!B16', 0), ('Kabul durumu!C16', 0)])]
for ad, v, hucre in METIN:
    parca = bolum(ad)
    for ref, h in hucre:
        s, r = yer(ref); d = SONUC[v][s][r].value
        for x in yaz(d, h) if isinstance(d, (int, float)) else ('?' + str(d),):
            if not re.search(rf'(?<![\d.,]){re.escape(x)}(?!\d)', parca): hatali('sayfa metni', ad, ref, x, 'sayfada yok')
print(f'{len(VAKA)} vaka, {sum(len(x[2]) for x in METIN)} sayfa sayısı, {hata} hata'); sys.exit(bool(hata))
