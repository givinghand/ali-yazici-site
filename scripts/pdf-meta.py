# PDF'e başlık, yazar, konu, anahtar kelime ve dil bilgisi yazar.
# Kullanım: make-pdf.mjs içinden; bilgiler CV sayfasındaki <meta name="x-pdf"> alanından JSON olarak stdin'e gelir.
import json, sys
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, TextStringObject
path = sys.argv[1]
m = json.load(sys.stdin)
w = PdfWriter(clone_from=PdfReader(path))
w.add_metadata({
    '/Title': m['title'],
    '/Author': 'Ali Kasım Yazıcı',
    '/Subject': m['subject'],
    '/Keywords': m['keywords'],
    '/Creator': 'Ali K. Yazıcı',
})
w._root_object[NameObject('/Lang')] = TextStringObject(m['lang'])
w.write(path)
print('meta:', path, len(m['keywords'].split(', ')), 'anahtar kelime')
