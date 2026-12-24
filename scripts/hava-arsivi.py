# 81 il için günlük hava arşivi üretir: public/data/hava/<plaka>.json
# Kullanım: python3 scripts/hava-arsivi.py [indirme klasörü]
# Kaynak: NOAA Global Surface Summary of the Day (kamu malı), https://noaa-gsod-pds.s3.amazonaws.com
#   Meteoroloji istasyonlarının uluslararası paylaşılan günlük özetleri. Seri 24.08.2025'te sona erer.
# Dönem: 1 Eylül 2022 – 31 Ağustos 2025 (her takvim ayından üçer adet).
# Yağış il merkezindeki istasyondan, rüzgâr açık arazideki havalimanı istasyonundan okunur: şantiye açık arazidedir,
# şehir içi istasyonlar binaların arkasında kalır. 90 km içinde havalimanı yoksa rüzgâr da il istasyonundan gelir.
# Dizi birimleri: y yağış 0,1 mm · r günün en yüksek ortalama rüzgârı 0,1 m/s · a en düşük, u en yüksek sıcaklık °C · null ölçüm yok
import csv, io, json, math, os, sys, datetime, urllib.request
from concurrent.futures import ThreadPoolExecutor

BAS, SON = datetime.date(2022, 9, 1), datetime.date(2025, 8, 31)
KLASOR = sys.argv[1] if len(sys.argv) > 1 else '/tmp/gsod'
KOK = 'https://noaa-gsod-pds.s3.amazonaws.com'
# plaka: (yağış ve sıcaklık istasyonu, okunur ad)
IL = {1: ('173520', 'Adana'), 2: ('172650', 'Adıyaman'), 3: ('171900', 'Afyonkarahisar'), 4: ('170990', 'Ağrı'), 5: ('170850', 'Amasya'), 6: ('171300', 'Ankara'), 7: ('173000', 'Antalya Havalimanı'),
 8: ('170450', 'Artvin'), 9: ('172340', 'Aydın'), 10: ('171500', 'Balıkesir'), 11: ('171200', 'Bilecik'), 12: ('172030', 'Bingöl'), 13: ('172040', 'Muş'), 14: ('170700', 'Bolu'), 15: ('172380', 'Burdur'),
 16: ('171160', 'Bursa'), 17: ('171120', 'Çanakkale'), 18: ('170800', 'Çankırı'), 19: ('170840', 'Çorum'), 20: ('172370', 'Denizli'), 21: ('172800', 'Diyarbakır'), 22: ('170500', 'Edirne'), 23: ('172020', 'Elazığ'),
 24: ('170920', 'Erzincan'), 25: ('170960', 'Erzurum'), 26: ('171240', 'Eskişehir'), 27: ('172600', 'Gaziantep Oğuzeli'), 28: ('170340', 'Giresun'), 29: ('170880', 'Gümüşhane'), 30: ('172850', 'Hakkâri'), 31: ('173700', 'İskenderun'),
 32: ('172400', 'Isparta'), 33: ('173400', 'Mersin'), 34: ('170630', 'Sabiha Gökçen'), 35: ('172200', 'İzmir'), 36: ('170980', 'Kars'), 37: ('170740', 'Kastamonu'), 38: ('171950', 'Kayseri Erkilet'), 39: ('170520', 'Kırklareli'),
 40: ('171600', 'Kırşehir'), 41: ('170661', 'İzmit'), 42: ('172440', 'Konya'), 43: ('171550', 'Kütahya'), 44: ('172000', 'Malatya Erhaç'), 45: ('171860', 'Manisa'), 46: ('173550', 'Osmaniye'), 47: ('172750', 'Mardin'),
 48: ('172920', 'Muğla'), 49: ('172040', 'Muş'), 50: ('171930', 'Nevşehir'), 51: ('172500', 'Niğde'), 52: ('170330', 'Ordu'), 53: ('170400', 'Rize'), 54: ('170690', 'Adapazarı'), 55: ('170300', 'Samsun'), 56: ('172100', 'Siirt'),
 57: ('170260', 'Sinop'), 58: ('170900', 'Sivas'), 59: ('170560', 'Tekirdağ'), 60: ('170860', 'Tokat'), 61: ('170380', 'Trabzon'), 62: ('171650', 'Tunceli'), 63: ('172700', 'Şanlıurfa'), 64: ('171880', 'Uşak'), 65: ('171700', 'Van'),
 66: ('171400', 'Yozgat'), 67: ('170220', 'Zonguldak'), 68: ('171920', 'Aksaray'), 69: ('170890', 'Bayburt'), 70: ('172460', 'Karaman'), 71: ('171350', 'Kırıkkale'), 72: ('172820', 'Batman'), 73: ('172100', 'Siirt'),
 74: ('170200', 'Bartın'), 75: ('170460', 'Ardahan'), 76: ('171000', 'Iğdır'), 77: ('171190', 'Yalova'), 78: ('170740', 'Kastamonu'), 79: ('172620', 'Kilis'), 80: ('173550', 'Osmaniye'), 81: ('170720', 'Düzce')}
# İl merkezi: istasyonu başka ilde olanlarda en yakın havalimanı buna göre aranır
MERKEZ = {13: (38.40, 42.11), 46: (37.58, 36.93), 73: (37.52, 42.46), 78: (41.20, 32.62)}
KOMSU = set(MERKEZ)
ACIK = {'170310': 'Samsun Çarşamba', '170380': 'Trabzon', '170540': 'Çorlu', '170600': 'Atatürk', '170630': 'Sabiha Gökçen', '170740': 'Kastamonu', '170820': 'Merzifon', '170860': 'Tokat', '170900': 'Sivas', '170920': 'Erzincan', '170960': 'Erzurum',
 '170980': 'Kars', '170990': 'Ağrı', '171001': 'Iğdır', '171120': 'Çanakkale', '171150': 'Bandırma', '171180': 'Bursa Yenişehir', '171280': 'Esenboğa', '171500': 'Balıkesir', '171700': 'Van', '171865': 'Manisa', '171880': 'Uşak', '171900': 'Afyon', '171940': 'Kapadokya',
 '171950': 'Kayseri Erkilet', '172000': 'Malatya Erhaç', '172005': 'Kocaeli Cengiz Topel', '172006': 'Eskişehir', '172020': 'Elazığ', '172043': 'Muş', '172190': 'Adnan Menderes', '172375': 'Denizli Çardak', '172410': 'Isparta Süleyman Demirel', '172440': 'Konya',
 '172550': 'Kahramanmaraş', '172600': 'Gaziantep', '172650': 'Adıyaman', '172710': 'Şanlıurfa GAP', '172750': 'Mardin', '172800': 'Diyarbakır', '172820': 'Batman', '172821': 'Şırnak', '172910': 'Milas-Bodrum', '172950': 'Dalaman', '173000': 'Antalya', '173500': 'İncirlik', '173725': 'Hatay'}
tam = lambda k: '17350033308' if k == '173500' else k + '99999'

def indir(a):
    yil, k = a
    p = f'{KLASOR}/{yil}/{tam(k)}.csv'
    if not os.path.exists(p):
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with urllib.request.urlopen(f'{KOK}/{yil}/{tam(k)}.csv', timeout=60) as r: veri = r.read()
        with open(p, 'wb') as f: f.write(veri)
    return open(p, encoding='utf8').read()

kodlar = sorted({v[0] for v in IL.values()} | set(ACIK))
isler = [(y, k) for k in kodlar for y in range(BAS.year, SON.year + 1)]
with ThreadPoolExecutor(12) as ex: metin = list(ex.map(indir, isler))
D, YER = {k: {} for k in kodlar}, {}
for (y, k), t in zip(isler, metin):
    for r in csv.DictReader(io.StringIO(t)): D[k][r['DATE']] = r; YER[k] = (float(r['LATITUDE']), float(r['LONGITUDE']))

gunler = [BAS + datetime.timedelta(i) for i in range((SON - BAS).days + 1)]
def yagis(r):
    # Yağış bildirilmemişse (99.99 ya da I bayrağı) ve gözlemde yağmur/kar yoksa kuru gün; yağış görülmüş ama miktar yoksa ölçüm yok
    p, f = float(r['PRCP']), r['FRSHTT']
    if p > 99 or r['PRCP_ATTRIBUTES'].strip() == 'I': return 0 if f[1] == '0' and f[2] == '0' else None
    return round(p * 254)
def sic(v): v = float(v); return None if v > 999 else round((v - 32) / 1.8)
def ruz(v): v = float(v); return None if v > 900 else round(v * 5.14444)
def dizi(k, f): return [f(D[k][g.isoformat()]) if g.isoformat() in D[k] else None for g in gunler]
def km(a, b):
    p = math.radians; x = p(b[1] - a[1]) * math.cos(p((a[0] + b[0]) / 2)); return 6371 * math.hypot(x, p(b[0] - a[0]))

hedef = 'public/data/hava'; os.makedirs(hedef, exist_ok=True); ozet = []
for pl, (k, ad) in IL.items():
    m = MERKEZ.get(pl, YER[k])
    w = min(ACIK, key=lambda a: km(m, YER[a])); acik = km(m, YER[w]) <= 90
    if not acik: w = k
    o = {'bas': BAS.isoformat(), 'ist': ad, 'komsu': pl in KOMSU, 'rist': ACIK[w] if acik else ad, 'acik': acik, 'rkm': round(km(m, YER[w])),
         'y': dizi(k, yagis), 'r': dizi(w, lambda r: ruz(r['MXSPD'])), 'a': dizi(k, lambda r: sic(r['MIN'])), 'u': dizi(k, lambda r: sic(r['MAX']))}
    dolu = {x: sum(v is not None for v in o[x]) / len(gunler) for x in 'yrau'}
    assert min(dolu.values()) > .85, (pl, ad, dolu)
    json.dump(o, open(f'{hedef}/{pl:02d}.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    ozet.append((pl, ad, o['rist'], o['rkm'], acik, round(min(dolu.values()), 2), round(sum(v or 0 for v in o['y']) / 30)))
for s in ozet: print(*s)
