# Excel şablonlarının kabul testleri: değerler değiştirilir, LibreOffice ile yeniden hesaplanır.
# Çalıştırma: python3 tests/sablonlar_test.py   (openpyxl ve soffice gerekir)
import datetime, glob, os, re, subprocess, sys, tempfile
import openpyxl

KOK = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'sablonlar')
T = tempfile.mkdtemp(); C = os.path.join(T, 'c'); os.mkdir(C)
VAKA = []

def vaka(ad, dosya, sayfa, degis, bekle):
    wb = openpyxl.load_workbook(os.path.join(KOK, dosya))
    for ref, v in degis.items():
        s, r = ref.split('!') if '!' in ref else (sayfa, ref)
        wb[s][r].value = v
    n = f'v{len(VAKA)}.xlsx'; wb.save(os.path.join(T, n)); VAKA.append((ad, n, sayfa, bekle))

H, B, G, D = 'hakedis-icmal-sablonu.xlsx', 'birim-fiyat-analizi-sablonu.xlsx', 'gunluk-santiye-raporu-sablonu.xlsx', 'beton-dokum-onay-formu.xlsx'
N, E, K, X = 'nakit-akisi-s-egrisi-sablonu.xlsx', 'kazanilmis-deger-evm-sablonu.xlsx', 'ek-is-takip-tablosu.xlsx', 'eksik-kusur-listesi.xlsx'
vaka('Hakediş örneği', H, 'Örnek', {}, {'I21': 1790000, 'I29': 1862530.80})
vaka('Hakediş dördüncü poz', H, 'Örnek', {'D9': 100, 'F9': 1000, 'H9': 0}, {'I21': 1890000})
vaka('Hakediş önceki > kümülatif', H, 'Örnek', {'H6': 4000000}, {'K6': 'Önceki tutar'})
vaka('Hakediş tevkifat 4/10', H, 'Örnek', {'D28': 0.4}, {'I28': -143200, 'I29': 1719330.80})
vaka('Birim fiyat', B, 'Analiz', {}, {'F19': 1159.92, 'F22': 1312.81})
vaka('Birim fiyat verim 12', B, 'Analiz', {'D12': 12}, {'F19': 1312.81})
for v in (0, None): vaka(f'Birim fiyat verim {v}', B, 'Analiz', {'D12': v}, {'F19': None, 'F22': None, 'G12': 'Verim girilmedi'})
vaka('Metraj', 'metraj-cetveli-sablonu.xlsx', 'Metraj', {}, {'J46': 16.8, 'J47': -2.2, 'J48': 14.6, 'M6': 'Uygun'})
vaka('Metraj ikinci ölçüm farkı', 'metraj-cetveli-sablonu.xlsx', 'Metraj', {'K6': 16}, {'M6': 'Yeniden'})
vaka('Metraj: kısa çizgi de eksi sayılır', 'metraj-cetveli-sablonu.xlsx', 'Metraj', {'E7': '-'}, {'J47': -2.2, 'J48': 14.6})
vaka('Metraj: perde, boşluk düşülür söve eklenir', 'metraj-cetveli-sablonu.xlsx', 'Perde kural 1', {}, {'J46': 31.62, 'J47': -4.4, 'J48': 27.22})
vaka('Metraj: perde, küçük boşluk düşülmez', 'metraj-cetveli-sablonu.xlsx', 'Perde kural 2', {}, {'J46': 30, 'J48': 30})
vaka('Günlük rapor: altı ekip, mükerrer 4', G, 'Örnek', {}, {'C25': 55, 'E25': 51, 'E34': 2.25, 'G29': None})
vaka('Günlük rapor: çakışan bekleme', G, 'Örnek', {'C30': datetime.time(11, 0), 'D30': datetime.time(12, 0)}, {'G29': 'Başka kayıtla', 'G30': 'Başka kayıtla'})
vaka('Beton: düzeltilmiş madde', D, 'Örnek', {}, {'C32': 'Yetkili incelemesine hazır'})
vaka('Beton: ikinci kontrol eksik', D, 'Örnek', {'F15': None}, {'C32': 'Açık madde var'})
vaka('Beton: tek boşluk kayıt sayılmaz', D, 'Örnek', {'F15': ' '}, {'C32': 'Açık madde var'})
vaka('Beton: cevap yerine boşluk', D, 'Örnek', {'C6': ' '}, {'C32': 'Kontrol edilmemiş'})
vaka('Beton: boş form', D, 'Boş', {}, {'C32': 'Kontrol edilmemiş'})
vaka('Nakit akışı', N, 'Örnek', {}, {'F19': 3265000, 'F20': 6})
vaka('Nakit: her ay fazla', N, 'Örnek', {f'C{r}': 9e6 for r in range(6, 18)}, {'F19': 0})
vaka('Nakit: 30 ve 60 gün', N, 'Vade', {}, {'D19': 1915000, 'F19': 3265000})
vaka('Nakit: hakediş tutarı girilmiş ay', N, 'Vade', {'G6': 0}, {'C7': 0, 'E8': 0})
vaka('EVM ilk ay', E, 'EVM', {}, {'G6': 0.9375, 'H6': 0.9, 'I6': 10666666.67})
vaka('EVM BAC eksik', E, 'EVM', {'Aylık giriş!F6': None}, {'I6': None, 'J6': 'Toplam bütçe'})
vaka('EVM AC sıfır', E, 'EVM', {'Aylık giriş!D6': 0}, {'G6': None, 'J6': 'AC sıfır'})
vaka('EVM iş başlamadı', E, 'EVM', {'Aylık giriş!C6': 0}, {'G6': 0, 'I6': 'henüz hesaplanmaz'})
vaka('EVM beşinci ay', E, 'EVM', {}, {'G10': 0.9027, 'H10': 0.8793, 'I10': 11078431.37})
vaka('Ek iş bekleyen', K, 'Ek işler', {}, {'H26': 102000, 'H27': 0, 'H28': 102000})
vaka('Ek iş onaylı', K, 'Ek işler', {'J6': 'Onaylandı / Approved', 'K6': 'Evet / Yes'}, {'H27': 102000, 'H28': 0, 'H30': 102000, 'H31': 0, 'H32': 102000})
vaka('Ek iş onaylı, hakedişte değil', K, 'Ek işler', {'J6': 'Onaylandı / Approved'}, {'H31': 102000, 'H32': 0})
vaka('Ek iş onaylanan fiyat farklı', K, 'Ek işler', {'J6': 'Onaylandı / Approved', 'M6': 800}, {'H6': 96000, 'H27': 96000})
vaka('Ek iş tahsilat', K, 'Ek işler', {'J6': 'Onaylandı / Approved', 'K6': 'Evet / Yes', 'O6': 40000, 'N6': datetime.date(2026, 10, 1)}, {'H32': 62000, 'L6': None})
vaka('Ek iş onaysız ödeme', K, 'Ek işler', {'K6': 'Evet / Yes'}, {'L6': 'Onaysız'})
vaka('RFI', 'rfi-ve-dokuman-kayit-listesi.xlsx', 'RFI', {}, {'H6': 0, 'H7': 5, 'J6': '2 gün erken', 'K6': 'PRJ-STR-DWG-B1-0102 / B'})
vaka('RFI cumadan pazartesiye', 'rfi-ve-dokuman-kayit-listesi.xlsx', 'RFI', {'F7': datetime.date(2026, 9, 11), 'G7': datetime.date(2026, 9, 14)}, {'H7': 3})
LA = 'uc-haftalik-detay-plan-sablonu.xlsx'
vaka('Look-ahead', LA, 'Look-ahead', {}, {'E36': 18, 'I36': 12, 'W36': None})
vaka('Look-ahead: 18 kişilik ekip 12 + 10', LA, 'Look-ahead', {'D6': 12, 'A8': 'İkinci iş', 'C8': 'Kalıp / Formwork', 'D8': 10, 'E8': 'x'}, {'E36': 22, 'E39': 4, 'F39': None, 'W36': 'Ekip çakışması'})
vaka('Look-ahead: kapasitesi girilmemiş ekip', LA, 'Look-ahead', {'C39': None}, {'W36': 'Kapasitesi girilmemiş'})
vaka('Eksik-kusur boş', X, 'Eksik-kusur', {}, {'C57': 0})
vaka('Eksik-kusur tek açık', X, 'Eksik-kusur', {'C6': 'Deneme', 'F6': 'Açık / Open'}, {'C57': 1, 'O6': None})
FX = 'Giderildi (onay bekliyor) / Fixed (awaiting sign-off)'
vaka('Eksik-kusur giderildi, onayı boş', X, 'Eksik-kusur', {'C6': 'Deneme', 'F6': FX}, {'C57': 0, 'C59': 1, 'C60': 0, 'C61': 1, 'O6': 'Doğrulama eksik'})
vaka('Eksik-kusur örnek', X, 'Örnek', {}, {'C17': 1, 'C18': 0, 'C19': 1, 'C20': 1, 'C21': 1, 'O6': None})
vaka('Eksik-kusur fotoğraf kapanıştan önce', X, 'Örnek', {'L6': datetime.date(2026, 9, 20)}, {'O6': 'Fotoğraf kapanıştan önce', 'C21': 2})
vaka('Eksik-kusur durumsuz', X, 'Eksik-kusur', {'C6': 'Deneme'}, {'C58': 1, 'O6': 'Durum seçilmedi'})
vaka('Eksik-kusur tek kapalı', X, 'Eksik-kusur', {'C6': 'Deneme', 'F6': 'Onaylandı / Signed off'}, {'C57': 0})

subprocess.run(['soffice', '--headless', '--convert-to', 'xlsx', '--outdir', C, *sorted(glob.glob(os.path.join(T, '*.xlsx')))], check=True, capture_output=True)
hata = 0
for ad, n, sayfa, bekle in VAKA:
    ws = openpyxl.load_workbook(os.path.join(C, n), data_only=True)[sayfa]
    for ref, b in bekle.items():
        v = ws[ref].value
        ok = v in (None, '') if b is None else (isinstance(v, str) and v.startswith(b)) if isinstance(b, str) else isinstance(v, (int, float)) and abs(v - b) < 0.006
        if not ok: hata += 1; print('HATA', ad, ref, 'beklenen', b, 'bulunan', v)
# Sayfadaki örnek, dosyanın hesabıyla aynı olmalı: hücre → sablon-detay.ts içindeki Türkçe ve İngilizce yazımı
SAYFA = open(os.path.join(KOK, '..', '..', 'src', 'data', 'sablon-detay.ts'), encoding='utf8').read()
bolum = lambda ad: SAYFA[SAYFA.index(f"'{ad}': {{"):].split('\n  \'', 1)[0]
def yaz(v, h):
    en = f'{v:,.{h}f}'
    return en.translate(str.maketrans(',.', '.,')), en
METIN = [('Hakediş örneği', H, 'I21', 0), ('Hakediş örneği', H, 'I29', 2), ('Birim fiyat', B, 'F19', 2), ('Birim fiyat', B, 'F22', 2), ('Birim fiyat', B, 'F23', 2), ('Nakit akışı', N, 'F19', 0),
         ('EVM beşinci ay', E, 'G10', 4), ('EVM beşinci ay', E, 'H10', 4), ('EVM beşinci ay', E, 'I10', 0), ('Ek iş bekleyen', K, 'H28', 0), ('Metraj', 'metraj-cetveli-sablonu.xlsx', 'J48', 2), ('Günlük rapor: altı ekip, mükerrer 4', G, 'E25', 0)]
for ad, dosya, ref, h in METIN:
    _, n, sayfa, _ = next(x for x in VAKA if x[0] == ad)
    tr, en = yaz(openpyxl.load_workbook(os.path.join(C, n), data_only=True)[sayfa][ref].value, h)
    parca = bolum(dosya[:-5])
    for x in (tr, en):
        if not re.search(rf'(?<![\d.,]){re.escape(x)}(?!\d)', parca): hata += 1; print('HATA sayfa metni', dosya, ref, x, 'sayfada yok')
print(f'{len(VAKA)} vaka, {len(METIN)} sayfa metni, {hata} hata'); sys.exit(bool(hata))
