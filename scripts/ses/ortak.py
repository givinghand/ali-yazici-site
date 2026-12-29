# Üretim ayarları. Bir ayar değişirse SURUM artırılır: bütün sayfalar yeniden üretilir.
import hashlib

SURUM = 1
SES = {'tr': 1}  # dil → ses numarası (yazılmayanlar 0); 0-4 kadın sesleri


def kimlik(sayfa):
    """Sayfanın metni, sesi ya da ayarı değişti mi?"""
    ham = f"{SURUM}|{SES.get(sayfa['dil'], 0)}|" + '|'.join(b['h'] for b in sayfa['b'])
    return hashlib.sha1(ham.encode()).hexdigest()[:12]
