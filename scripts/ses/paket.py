# plan:  python3 paket.py plan metin.json eski_klasör  → metin.json yalnız üretilecek sayfalara iner, sayısını yazar
# tar:   python3 paket.py tar  metin.json ses_klasörü çıktı_klasörü → dil başına ses-<dil>.tar (silinen sayfalar çıkar)
import json, os, sys, tarfile
from ortak import kimlik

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
        with tarfile.open(f'{cikti}/ses-{dil}.tar', 'w') as t:
            for s in sayfalar:
                yol = os.path.join(klasor, 'ses', s['yol'])
                if s['dil'] == dil and os.path.exists(yol + '.json'):
                    for uz in ('.json', '.mp3'):
                        t.add(yol + uz, arcname=f"ses/{s['yol']}{uz}")
    print('tam' if all(hazir(s) for s in sayfalar) else 'eksik')
