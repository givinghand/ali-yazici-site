# Ses modelinin dosyalarını npm paketlerinden (sürümü sabit) çıkarır. Kullanım: python3 model.py hedef_klasör
# Model: Supertonic 3 (Supertone, OpenRAIL-M), sherpa-onnx biçimi.
import base64, json, os, re, subprocess, sys, tarfile, tempfile

hedef = sys.argv[1]
is_ = tempfile.mkdtemp()
paketler = ['donki-lle-voice-multi', 'donki-lle-voice-multi-2', 'donki-lle-voice-multi-3']
for p in paketler:
    subprocess.check_call(['npm', 'pack', f'@3sln/{p}@0.1.1', '--silent'], cwd=is_)
    with tarfile.open(f'{is_}/3sln-{p}-0.1.1.tgz') as t:
        t.extractall(f'{is_}/{p}', filter='data')
kaynak = open(f'{is_}/{paketler[0]}/package/voice.js').read()
tanim = json.loads(kaynak[kaynak.index('{'):kaynak.rindex('}') + 1])
os.makedirs(hedef, exist_ok=True)
for ad, dosya in tanim['files'].items():
    veri = b''
    for parca in dosya['parts']:
        m = re.match(r'@3sln/(donki-lle-voice-multi(?:-\d)?)@[\d.]+/(c/\d+\.js)$', parca)
        metin = open(f'{is_}/{m[1]}/package/{m[2]}').read()
        veri += base64.b64decode(metin[metin.index('"') + 1:metin.rindex('"')])
    assert len(veri) == dosya['size'], ad
    open(os.path.join(hedef, os.path.basename(ad)), 'wb').write(veri)
print('model hazır')
