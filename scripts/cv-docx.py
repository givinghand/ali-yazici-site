# ATS portalları için CV'nin DOCX ve düz metin (TXT) sürümleri. PDF ile aynı veri (src/data/cv.json).
# Kullanım: python3 -I scripts/cv-docx.py   (make-pdf.mjs içinden çağrılır)
import json, re, os
from docx import Document
from docx.shared import Pt, RGBColor, Mm

cv = json.load(open('src/data/cv.json', encoding='utf-8'))
SITE = 'givinghand.github.io/ali-yazici-site'
EMAIL = re.search(r"EMAIL = '([^']+)'", open('src/data/site.ts', encoding='utf-8').read()).group(1)
TEAL = RGBColor(0x0B, 0x5F, 0x5A)
L = {
    'tr': dict(sum='PROFESYONEL ÖZET', key='ÖNE ÇIKAN BAŞARILAR', exp='İŞ DENEYİMİ', edu='EĞİTİM', cert='SERTİFİKALAR', skills='YETKİNLİKLER',
               dig='DİJİTAL ARAÇLAR VE YAZILAR', langs='DİLLER', more='ÜYELİKLER VE GÖNÜLLÜLÜK', refs='REFERANSLAR', now='Halen', kw='Anahtar kelimeler',
               hon='Ödül', reloc='yer değişikliğine açık', prog=' (devam ediyor)',
               digt='Tarayıcıda çalışan, TCMB ve TÜİK verisini otomatik çeken hesap araçları ve teknik ofis yazıları: ' + SITE),
    'en': dict(sum='PROFESSIONAL SUMMARY', key='KEY ACHIEVEMENTS', exp='WORK EXPERIENCE', edu='EDUCATION', cert='CERTIFICATIONS', skills='SKILLS',
               dig='DIGITAL TOOLS AND WRITING', langs='LANGUAGES', more='MEMBERSHIPS AND VOLUNTEERING', refs='REFERENCES', now='Present', kw='Keywords',
               hon='Honor', reloc='open to relocation', prog=' (in progress)',
               digt='Browser-based calculation tools that pull CBRT and TurkStat data automatically, and technical office posts: ' + SITE + '/en'),
}

def md(s, l):
    return f'{s[5:7]}/{s[:4]}' if s else l['now']

def bullets(s):
    return [re.sub(r'[.;]$', '', x) for x in re.split(r'(?<=[.;])\s+(?=[A-ZÇĞİÖŞÜ0-9])', s) if x]

def sections(lang):
    t, l = cv[lang], L[lang]
    loc = f"{cv['location']['city']}, {cv['location']['country']} ({l['reloc']})"
    contact = ' | '.join(x for x in [loc, EMAIL, (cv['links'].get('linkedin') or '').replace('https://www.', '').replace('https://', ''), SITE] if x)
    out = [('h1', cv['name']), ('title', f"{t['title']} | {' | '.join(t['roles'][:3])}"), ('p', contact)]
    out += [('h2', l['sum']), ('p', t['summary']), ('h2', l['key'])]
    out += [('li', f"{h['title']}: {h['text']}") for h in t['highlights']]
    out.append(('h2', l['exp']))
    for e in t['experience']:
        out += [('h3', f"{e['role']} — {md(e['start'], l)} – {md(e['end'], l)}"), ('sub', f"{e['org']} | {e['place']}")]
        out += [('li', b) for b in bullets(e['text'])]
        out.append(('kw', f"{l['kw']}: {', '.join(e['tags'])}"))
    out.append(('h2', l['edu']))
    for e in t['education']:
        out.append(('p', f"{e['degree']} | {e['school']} | {md(e['start'], l)} – {md(e['end'], l)}{l['prog'] if (e['end'] or '') > '2026-12' else ''}"))
    out += [('h2', l['cert']), ('p', '; '.join(c['name'] + (f" ({c['score']}/{c['max']})" if c.get('score') else '') + (f" – {c['issuer']}" if c.get('issuer') else '') for c in t['certifications']))]
    out.append(('h2', l['skills']))
    out += [('p', f"{g['group']}: {', '.join(g['items'])}") for g in t['skills']]
    out += [('h2', l['dig']), ('p', l['digt'])]
    out += [('h2', l['langs']), ('p', ', '.join(f"{x['name']} ({x['level']})" for x in t['languages']))]
    out += [('h2', l['more']), ('p', '; '.join(t['memberships'] + t['volunteering'] + [f"{l['hon']}: {h}" for h in t['honors']]))]
    out += [('h2', l['refs'])] + [('li', f"{r['name']} | {r['title']} | {r['org']}") for r in t['references']] + [('kw', t['references_note'])]
    return out

for lang, base in [('tr', 'Ali_Yazici_CV_TR'), ('en', 'Ali_Yazici_CV_EN')]:
    secs = sections(lang)
    # TXT
    lines = []
    for k, v in secs:
        if k == 'h2': lines += ['', v, '-' * len(v)]
        elif k == 'h3': lines += ['', v]
        elif k == 'li': lines.append('- ' + v)
        else: lines.append(v)
    open(f'public/cv/{base}.txt', 'w', encoding='utf-8').write('\n'.join(lines).strip() + '\n')
    # DOCX
    doc = Document()
    for s in doc.sections:
        s.page_height, s.page_width = Mm(297), Mm(210)
        s.top_margin = s.bottom_margin = Mm(12); s.left_margin = s.right_margin = Mm(15)
    st = doc.styles['Normal']; st.font.name = 'Arial'; st.font.size = Pt(9.5)
    st.paragraph_format.space_after = Pt(1); st.paragraph_format.space_before = Pt(0)
    for k, v in secs:
        if k == 'li':
            p = doc.add_paragraph(v, style='List Bullet')
        else:
            p = doc.add_paragraph()
            r = p.add_run(v)
            if k == 'h1': r.bold = True; r.font.size = Pt(20)
            elif k == 'title': r.bold = True; r.font.color.rgb = TEAL; r.font.size = Pt(10.5)
            elif k == 'h2': r.bold = True; r.font.color.rgb = TEAL; r.font.size = Pt(11); p.paragraph_format.space_before = Pt(8)
            elif k == 'h3': r.bold = True; r.font.size = Pt(10.2); p.paragraph_format.space_before = Pt(4)
            elif k == 'sub': r.bold = True
            elif k == 'kw': r.font.size = Pt(8.8); r.font.color.rgb = RGBColor(0x44, 0x44, 0x44)
    doc.core_properties.author = cv['name']
    doc.core_properties.title = f"{cv['name']} — {cv[lang]['title']}"
    doc.core_properties.language = 'tr-TR' if lang == 'tr' else 'en-GB'
    doc.save(f'public/cv/{base}.docx')
    print('DOCX/TXT:', base)
