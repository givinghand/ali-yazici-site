# Excel şablonlarının kabul testleri: değerler değiştirilir, LibreOffice ile yeniden hesaplanır.
# Çalıştırma: python3 tests/sablonlar_test.py   (openpyxl ve soffice gerekir)
import glob, os, subprocess, sys, tempfile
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
vaka('Günlük rapor: altı ekip, mükerrer 4', G, 'Örnek', {}, {'C25': 55, 'E25': 51, 'E34': 2.25})
vaka('Beton: düzeltilmiş madde', D, 'Örnek', {}, {'C32': 'VERİLEBİLİR'})
vaka('Beton: ikinci kontrol eksik', D, 'Örnek', {'F15': None}, {'C32': 'VERİLEMEZ'})
vaka('Beton: boş form', D, 'Boş', {}, {'C32': 'BEKLİYOR'})
vaka('Nakit akışı', N, 'Örnek', {}, {'F19': 3265000, 'F20': 6})
vaka('Nakit: her ay fazla', N, 'Örnek', {f'C{r}': 9e6 for r in range(6, 18)}, {'F19': 0})
vaka('Nakit: 30 ve 60 gün', N, 'Vade', {}, {'D19': 1915000, 'F19': 3265000})
vaka('EVM ilk ay', E, 'EVM', {}, {'G6': 0.9375, 'H6': 0.9, 'I6': 10666666.67})
vaka('EVM BAC eksik', E, 'EVM', {'Aylık giriş!F6': None}, {'I6': None, 'J6': 'Toplam bütçe'})
vaka('EVM AC sıfır', E, 'EVM', {'Aylık giriş!D6': 0}, {'G6': None, 'J6': 'AC sıfır'})
vaka('Ek iş bekleyen', K, 'Ek işler', {}, {'H26': 102000, 'H27': 0, 'H28': 102000})
vaka('Ek iş onaylı', K, 'Ek işler', {'J6': 'Onaylandı / Approved', 'K6': 'Evet / Yes'}, {'H27': 102000, 'H28': 0, 'H30': 102000, 'H31': 0})
vaka('Ek iş onaysız ödeme', K, 'Ek işler', {'K6': 'Evet / Yes'}, {'L6': 'Onaysız'})
vaka('RFI', 'rfi-ve-dokuman-kayit-listesi.xlsx', 'RFI', {}, {'H6': 0, 'H7': 5, 'J6': '2 gün erken'})
vaka('Look-ahead', 'uc-haftalik-detay-plan-sablonu.xlsx', 'Look-ahead', {'C6': 'x'}, {'E36': 18})
vaka('Eksik-kusur boş', X, 'Eksik-kusur', {}, {'C57': 0})
vaka('Eksik-kusur tek açık', X, 'Eksik-kusur', {'C6': 'Deneme', 'F6': 'Açık / Open'}, {'C57': 1})
vaka('Eksik-kusur tek kapalı', X, 'Eksik-kusur', {'C6': 'Deneme', 'F6': 'Onaylandı / Signed off'}, {'C57': 0})

subprocess.run(['soffice', '--headless', '--convert-to', 'xlsx', '--outdir', C, *sorted(glob.glob(os.path.join(T, '*.xlsx')))], check=True, capture_output=True)
hata = 0
for ad, n, sayfa, bekle in VAKA:
    ws = openpyxl.load_workbook(os.path.join(C, n), data_only=True)[sayfa]
    for ref, b in bekle.items():
        v = ws[ref].value
        ok = v in (None, '') if b is None else (isinstance(v, str) and v.startswith(b)) if isinstance(b, str) else isinstance(v, (int, float)) and abs(v - b) < 0.006
        if not ok: hata += 1; print('HATA', ad, ref, 'beklenen', b, 'bulunan', v)
print(f'{len(VAKA)} vaka, {hata} hata'); sys.exit(bool(hata))
