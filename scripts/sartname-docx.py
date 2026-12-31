# Örnek şartnamelerin Word dosyaları: src/data/sartname.json → public/sartnameler/*.docx (Türkçe ve İngilizce).
import json, datetime, docx
from docx.shared import Pt, Cm
T = [("Teknik şartname örneği", "Sample technical specification"), ("Köşeli parantezli alanları kendi işinize göre doldurun. Metin örnektir; imzalamadan önce projenize ve sözleşmenize göre kontrol ettirin.", "Fill in the fields in square brackets. This is a sample; have it checked against your design and contract before signing."), ("İşveren", "Employer"), ("Yüklenici", "Contractor")]
for s in json.load(open('src/data/sartname.json', encoding='utf-8')):
    for i, dil in enumerate(('tr', 'en')):
        d = docx.Document()
        st = d.styles['Normal']; st.font.name = 'Calibri'; st.font.size = Pt(11)
        for b in d.sections: b.page_height, b.page_width, b.left_margin, b.right_margin = Cm(29.7), Cm(21), Cm(2.2), Cm(2.2)
        d.add_heading(s['ad'][i], 0)
        d.add_paragraph(T[1][i]).italic = True
        for n, b in enumerate(s['bolum'], 1):
            d.add_heading(f"{n}. {b['ad'][i]}", 1)
            for k, m in enumerate(b['m'], 1): d.add_paragraph(f"{n}.{k}  {m[i]}")
        d.add_paragraph()
        t = d.add_table(rows=2, cols=2); t.style = 'Table Grid'
        t.cell(0, 0).text, t.cell(0, 1).text = T[2][i], T[3][i]
        t.cell(1, 0).text = t.cell(1, 1).text = '\n\n\n'
        c = d.core_properties
        c.author = c.last_modified_by = 'Ali K. Yazıcı'; c.title = s['ad'][i]; c.comments = 'alikyazici.com'; c.language = dil
        c.created = c.modified = datetime.datetime(2026, 12, 31); c.revision = 1
        d.save(f"public/sartnameler/{s['dosya'][i]}.docx")
