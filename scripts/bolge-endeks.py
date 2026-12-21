# İl bazında ücret düzeyi endeksini SGK İstatistik Yıllığı'ndan üretir: src/data/bolge-endeks.js
# Kullanım: python3 scripts/bolge-endeks.py "YILLIK BÖLÜM 1 Sigortalı ve İş Yeri İstatistikleri_2025.xlsx" 2025
# Kaynak: https://www.sgk.gov.tr/Istatistik/Yillik/fcd5e59b-6af9-4d90-a451-ee7500eb1cb4 (yıllık zip, Bölüm 1)
# Tablo 1.17: 4/1-a kapsamındaki iş yerleri, zorunlu sigortalılar ile prime esas ortalama günlük kazançların
# il, sektör ve cinsiyete göre dağılımı. Sütunlar: sigortalı (daimi, geçici, kamu, özel, erkek, kadın, toplam),
# ortalama günlük kazanç TL (aynı sıra).
import json, re, sys, datetime
import openpyxl

src, yil = sys.argv[1], int(sys.argv[2])
ws = openpyxl.load_workbook(src, read_only=True, data_only=True)['TABLO-1.17 ']
iller = {}
for r in ws.iter_rows(values_only=True):
    if r and isinstance(r[1], str) and re.fullmatch(r'\d{2}', str(r[0]).strip()) and int(r[0]) not in iller:
        # [il, özel sigortalı, özel ort. günlük kazanç, geçici iş yeri sigortalısı, geçici iş yeri ort. günlük kazanç]
        iller[int(r[0])] = [r[1].strip(), int(r[10]), round(r[17], 2), int(r[8]), round(r[15], 2)]
assert len(iller) == 81, len(iller)
rows = [iller[k] for k in sorted(iller)]
out = f"""// İl bazında ücret düzeyi: SGK İstatistik Yıllığı {yil}, Tablo 1.17 (4/1-a, prime esas ortalama günlük kazanç, TL).
// Üretici: scripts/bolge-endeks.py ({datetime.date.today().isoformat()}). Elle düzenlemeyin; yeni yıllık yayımlanınca yeniden üretin.
// Satır: [il, özel sektör sigortalı, özel sektör ort. günlük kazanç, geçici iş yeri sigortalısı, geçici iş yeri ort. günlük kazanç]
export const BOLGE_KAYNAK = {{
  yil: {yil},
  kurum: 'SGK',
  tablo: 'Tablo 1.17',
  ad: 'SGK İstatistik Yıllığı {yil}, Tablo 1.17: 4/1-a zorunlu sigortalıların il ve sektöre göre prime esas ortalama günlük kazancı',
  en: 'SSI Statistical Yearbook {yil}, Table 1.17: average daily insurable earnings of compulsory insured (4/1-a) by province and sector',
  url: 'https://www.sgk.gov.tr/Istatistik/Yillik/fcd5e59b-6af9-4d90-a451-ee7500eb1cb4',
}};
export const BOLGE_IL = {json.dumps(rows, ensure_ascii=False)};
"""
open('src/data/bolge-endeks.js', 'w', encoding='utf-8').write(out)
print('81 il yazıldı')
