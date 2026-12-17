# PDF'e başlık, yazar, konu ve anahtar kelime bilgisi yazar. Kullanım: python3 -I scripts/pdf-meta.py dosya.pdf tr|en
import json, sys
from pypdf import PdfReader, PdfWriter
path, lang = sys.argv[1], sys.argv[2]
cv = json.load(open('src/data/cv.json', encoding='utf-8'))
t = cv[lang]
kw = []
for g in t['skills']:
    kw += g['items']
for e in t['experience']:
    kw += e['tags']
kw = list(dict.fromkeys(kw))
w = PdfWriter(clone_from=PdfReader(path))
w.add_metadata({
    '/Title': f"{cv['name']} — {t['title']} — {'Özgeçmiş' if lang == 'tr' else 'Resume'}",
    '/Author': cv['name'],
    '/Subject': t['tagline'],
    '/Keywords': ', '.join(kw),
    '/Creator': cv['name'],
})
from pypdf.generic import NameObject, TextStringObject
w._root_object[NameObject('/Lang')] = TextStringObject('tr-TR' if lang == 'tr' else 'en-GB')
w.write(path)
print('meta:', path, len(kw), 'anahtar kelime')
