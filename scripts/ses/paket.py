# plan:  python3 paket.py plan metin.json eski_klasör  → metin.json yalnız üretilecek sayfalara iner, sayısını yazar
# tar:   python3 paket.py tar  metin.json ses_klasörü çıktı_klasörü → dil başına ses-<dil>.tar (silinen sayfalar çıkar)
#        Sürüm dosyası sınırı 2 GB: büyüyen dil ses-<dil>-2.tar, -3.tar diye bölünür
import json, os, sys, tarfile
from ortak import kimlik

SINIR = int(1.5 * 1024 ** 3)
is_, metin, klasor = sys.argv[1:4]
sayfalar = json.load(open(metin))


def hazir(s):
    yol = os.path.join(klasor, 'ses', s['yol'])
    return os.path.exists(yol + '.mp3') and os.path.exists(yol + '.json') and json.load(open(yol + '.json'))['k'] == kimlik(s)


if is_ == 'plan':
    eksik = [s for s in sayfalar if not hazir(s)]
    # Parçalar dengeli olsun: uzun sayfalar sırayla dağıtılır
    eksik.sort(key=lambda s: -sum(len(b['t']) for b in s['b']))
    json.dump(eksik, open(metin, 'w'))
    print(len(eksik))
else:
    cikti = sys.argv[4]
    os.makedirs(cikti, exist_ok=True)
    for dil in sorted({s['dil'] for s in sayfalar}):
        no, boyut = 1, 0
        t = tarfile.open(f'{cikti}/ses-{dil}.tar', 'w')
        for s in sayfalar:
            yol = os.path.join(klasor, 'ses', s['yol'])
            if s['dil'] != dil or not os.path.exists(yol + '.json'):
                continue
            ek = os.path.getsize(yol + '.mp3') + os.path.getsize(yol + '.json')
            if boyut and boyut + ek > SINIR:
                t.close()
                no, boyut = no + 1, 0
                t = tarfile.open(f'{cikti}/ses-{dil}-{no}.tar', 'w')
            boyut += ek
            for uz in ('.json', '.mp3'):
                t.add(yol + uz, arcname=f"ses/{s['yol']}{uz}")
        t.close()
    print('tam' if all(hazir(s) for s in sayfalar) else 'eksik')
