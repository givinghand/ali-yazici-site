# Sayfa başına tek mp3 ve blokların yerini tutan json üretir.
# Kullanım: python3 uret.py metin.json model_klasörü çıktı_klasörü [parça parça_sayısı]
import json, os, re, subprocess, sys
import numpy as np
import sherpa_onnx
from ortak import kimlik, SES

metin, m, cikti = sys.argv[1], sys.argv[2] + '/', sys.argv[3]
parca, sayi = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (0, 1)
cfg = sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(supertonic=sherpa_onnx.OfflineTtsSupertonicModelConfig(
    duration_predictor=m + 'duration_predictor.onnx', text_encoder=m + 'text_encoder.onnx', vector_estimator=m + 'vector_estimator.onnx',
    vocoder=m + 'vocoder.onnx', tts_json=m + 'tts.json', unicode_indexer=m + 'unicode_indexer.bin', voice_style=m + 'voice.bin'), num_threads=os.cpu_count() or 4))
tts = sherpa_onnx.OfflineTts(cfg)


def uret(t, dil, adim):
    g = sherpa_onnx.GenerationConfig()
    g.sid, g.num_steps, g.extra = SES.get(dil, 0), adim, {'lang': dil}
    a = tts.generate(t, g)
    return np.array(a.samples, dtype=np.float32), a.sample_rate


def cumle(t, dil):
    # Süre, metne göre olağandışı kısa ya da uzunsa (atlama, yineleme belirtisi) yeniden denenir
    secenek = []
    for adim in (12, 16, 20):
        x, sr = uret(t, dil, adim)
        oran = len(x) / sr / max(len(t), 1)
        if len(t) < 40 or 0.04 <= oran <= 0.14:
            return x, sr
        secenek.append((abs(oran - 0.075), adim, x, sr))
    print('süre kuşkulu:', dil, t[:80], flush=True)
    return min(secenek)[2:]


def cumleler(t):
    out = []
    for c in re.split(r'(?<=[.!?؟…])\s+', t):
        while len(c) > 250:
            k = max(c.rfind(x, 60, 250) for x in (';', ':', ',', '،', ' '))
            k = k if k > 0 else 250
            out.append(c[:k + 1].strip())
            c = c[k + 1:].strip()
        if re.search(r'\w', c):
            out.append(c)
    return out


sayfalar = json.load(open(metin))[parca::sayi]
for n, s in enumerate(sayfalar):
    dalga, yer, t, sr = [], [], 0.0, 44100
    for b in s['b']:
        bas = t
        for k, c in enumerate(cumleler(b['t'])):
            if k:
                dalga.append(np.zeros(int(sr * .2), np.float32)); t += int(sr * .2) / sr
            x, sr = cumle(c, s['dil'])
            dalga.append(x); t += len(x) / sr
        yer.append([b['h'], round(bas, 2), round(t, 2)])
        dalga.append(np.zeros(int(sr * .45), np.float32)); t += int(sr * .45) / sr
    yol = os.path.join(cikti, 'ses', s['yol'])
    os.makedirs(os.path.dirname(yol), exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'loudnorm=I=-18:TP=-2', '-ar', '22050', '-b:a', '24k', yol + '.mp3'],
                   input=np.concatenate(dalga).tobytes(), check=True)
    json.dump({'k': kimlik(s), 'b': yer}, open(yol + '.json', 'w'), separators=(',', ':'))
    print(f'{n + 1}/{len(sayfalar)} {s["yol"]} {t / 60:.1f} dk', flush=True)
