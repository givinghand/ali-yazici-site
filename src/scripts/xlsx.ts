// İmzalı, korumalı Excel (.xlsx) üretici. Bağımlılık yok: OOXML parçaları elle yazılır, ZIP "store" ile paketlenir.
// Her sayfanın başına imza bandı eklenir; sayfalar ve çalışma kitabı yapısı SHA-512 parola karmasıyla kilitlenir,
// kilitli hücreler seçilemez, baskı üst ve alt bilgisinde imza ve belge numarası yer alır, dosya "son hâl" olarak işaretlenir.
// Not: Excel koruması şifreleme değildir; amaç imzanın sıradan düzenlemeyle kaldırılamamasıdır.

export type Cell = string | number | null | undefined | { v: string | number | null | undefined; s?: number };
export interface Sheet { name: string; cols: number[]; rows: Cell[][]; merges?: string[]; freeze?: number; landscape?: boolean }
export interface Imza { yazar: string; site: string; baslik: string; arac: string; kod: string; en: boolean }

// Stil kimlikleri (cellXfs sırası)
export const ST = { def: 0, title: 1, meta: 2, head: 3, text: 4, num: 5, money: 6, factor: 7, totL: 8, totM: 9, band: 10, bandS: 11, grp: 12, cell: 13, pct: 14, label: 15, wrap: 16, mid: 17 } as const;

// Parola karması (ECMA-376 agile, SHA-512, 100.000 tur). Parola depoda yok; yalnız site sahibinde.
const PW = { alg: 'SHA-512', salt: 'YMusyAvCdQ52bxWzm02tLg==', hash: 'LEZprRENeT1AuEyAuKlGUR9+jZbx0EkIxQiQNoY7i7tisn38IxpS4EQzaeXl656zwXEGo3wUDxTTUl3Tfi7wdg==', spin: 100000 };

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '');
const colL = (i: number) => { let s = ''; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
const ref = (c: number, r: number) => `${colL(c)}${r + 1}`;

const STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<numFmts count="4"><numFmt numFmtId="164" formatCode="#,##0.00"/><numFmt numFmtId="165" formatCode="#,##0"/><numFmt numFmtId="166" formatCode="0.000"/><numFmt numFmtId="167" formatCode="0.0%"/></numFmts>
<fonts count="7">
<font><sz val="10"/><color rgb="FF101418"/><name val="Calibri"/><family val="2"/></font>
<font><b/><sz val="16"/><color rgb="FF101418"/><name val="Calibri"/><family val="2"/></font>
<font><sz val="9"/><color rgb="FF5A6570"/><name val="Calibri"/><family val="2"/></font>
<font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Calibri"/><family val="2"/></font>
<font><b/><sz val="10"/><color rgb="FF101418"/><name val="Calibri"/><family val="2"/></font>
<font><sz val="9"/><color rgb="FFB8C4CC"/><name val="Calibri"/><family val="2"/></font>
<font><b/><sz val="10"/><color rgb="FF09706A"/><name val="Calibri"/><family val="2"/></font>
</fonts>
<fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FF0B7D76"/><bgColor indexed="64"/></patternFill></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FF101418"/><bgColor indexed="64"/></patternFill></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FFE6F2F1"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="3"><border><left/><right/><top/><bottom/><diagonal/></border>
<border><left/><right/><top/><bottom style="thin"><color rgb="FFD5D9DD"/></bottom><diagonal/></border>
<border><left/><right/><top style="medium"><color rgb="FF101418"/></top><bottom/><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="18">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>
<xf numFmtId="0" fontId="3" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="left" wrapText="1" vertical="top" indent="1"/></xf>
<xf numFmtId="164" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="top"/></xf>
<xf numFmtId="165" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="top"/></xf>
<xf numFmtId="166" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="top"/></xf>
<xf numFmtId="0" fontId="4" fillId="0" borderId="2" xfId="0" applyFont="1" applyBorder="1"/>
<xf numFmtId="165" fontId="4" fillId="0" borderId="2" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1"/>
<xf numFmtId="0" fontId="3" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center"/></xf>
<xf numFmtId="0" fontId="5" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center"/></xf>
<xf numFmtId="0" fontId="6" fillId="4" borderId="0" xfId="0" applyFont="1" applyFill="1"/>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="1"/></xf>
<xf numFmtId="167" fontId="0" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyBorder="1" applyAlignment="1"><alignment vertical="top"/></xf>
<xf numFmtId="0" fontId="4" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top"/></xf>
</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
</styleSheet>`;

function sheetXml(sh: Sheet, im: Imza, tarih: string) {
  const n = sh.cols.length, son = colL(n - 1);
  const band: Cell[][] = [
    [{ v: `${im.yazar} · ${im.site}`, s: ST.band }, ...Array(n - 1).fill({ v: null, s: ST.band })],
    [{ v: `${im.kod} · ${tarih} · ${im.en ? 'generated with the original tool and design of ' : ''}${im.site}${im.en ? '; protected document' : ' özgün aracı ve tasarımıyla üretilmiştir; korumalı belge'}`, s: ST.bandS }, ...Array(n - 1).fill({ v: null, s: ST.bandS })],
    [{ v: im.baslik, s: ST.title }],
    [{ v: `${im.arac} · ${sh.name}`, s: ST.meta }],
    [],
  ];
  const rows = [...band, ...sh.rows];
  const off = band.length;
  const merges = [`A1:${son}1`, `A2:${son}2`, `A3:${son}3`, `A4:${son}4`, ...(sh.merges || []).map((m) => m.replace(/(\d+)/g, (d) => String(+d + off)))];
  const sd = rows.map((r, ri) => {
    const cs = r.map((c, ci) => {
      const o = c && typeof c === 'object' ? c : { v: c as any, s: typeof c === 'number' ? ST.num : ST.cell };
      const s = o.s ?? 0, v = o.v;
      if (v === null || v === undefined || v === '') return s ? `<c r="${ref(ci, ri)}" s="${s}"/>` : '';
      if (typeof v === 'number') return Number.isFinite(v) ? `<c r="${ref(ci, ri)}" s="${s}"><v>${v}</v></c>` : `<c r="${ref(ci, ri)}" s="${s}"/>`;
      return `<c r="${ref(ci, ri)}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${esc(String(v))}</t></is></c>`;
    }).join('');
    const ht = ri === 0 ? ' ht="22" customHeight="1"' : ri === 2 ? ' ht="24" customHeight="1"' : '';
    return `<row r="${ri + 1}"${ht}>${cs}</row>`;
  }).join('');
  const fr = (sh.freeze ?? 0) + off;
  const pane = sh.freeze ? `<pane ySplit="${fr}" topLeftCell="A${fr + 1}" activePane="bottomLeft" state="frozen"/>` : '';
  const ft = esc(`&L&8${im.yazar} · ${im.site}&C&8${im.kod}&R&8&P / &N`);
  const hd = esc(`&L&8&K0B7D76${im.site}&R&8${im.baslik}`);
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheetPr><pageSetUpPr fitToPage="1"/></sheetPr><dimension ref="A1:${son}${rows.length}"/>
<sheetViews><sheetView workbookViewId="0" showGridLines="0">${pane}</sheetView></sheetViews>
<sheetFormatPr defaultRowHeight="15"/>
<cols>${sh.cols.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join('')}</cols>
<sheetData>${sd}</sheetData>
<sheetProtection algorithmName="${PW.alg}" hashValue="${PW.hash}" saltValue="${PW.salt}" spinCount="${PW.spin}" sheet="1" objects="1" scenarios="1" selectLockedCells="1" selectUnlockedCells="1"/>
<mergeCells count="${merges.length}">${merges.map((m) => `<mergeCell ref="${m}"/>`).join('')}</mergeCells>
<pageMargins left="0.4" right="0.4" top="0.6" bottom="0.6" header="0.3" footer="0.3"/>
<pageSetup paperSize="9" orientation="${sh.landscape ? 'landscape' : 'portrait'}" fitToWidth="1" fitToHeight="0"/>
<headerFooter><oddHeader>${hd}</oddHeader><oddFooter>${ft}</oddFooter></headerFooter>
</worksheet>`;
}

// ZIP (store, sıkıştırmasız)
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (b: Uint8Array) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function zip(files: [string, string][]) {
  const te = new TextEncoder(); const parts: Uint8Array[] = []; const cen: Uint8Array[] = []; let off = 0;
  const d = new Date(); const dt = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate(); const tm = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  for (const [name, text] of files) {
    const nb = te.encode(name), data = te.encode(text), crc = crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, tm, true); h.setUint16(12, dt, true);
    h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nb.length, true); h.setUint16(28, 0, true);
    parts.push(new Uint8Array(h.buffer), nb, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, tm, true); c.setUint16(14, dt, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nb.length, true); c.setUint32(42, off, true);
    cen.push(new Uint8Array(c.buffer), nb);
    off += 30 + nb.length + data.length;
  }
  const csz = cen.reduce((a, b) => a + b.length, 0);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, csz, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...cen, new Uint8Array(e.buffer)] as BlobPart[], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

export function xlsx(sheets: Sheet[], im: Imza) {
  const now = new Date(); const iso = now.toISOString().replace(/\.\d+Z$/, 'Z');
  const tarih = now.toLocaleString(im.en ? 'en-GB' : 'tr-TR', { dateStyle: 'medium', timeStyle: 'short' });
  const names = sheets.map((s) => s.name.replace(/[\\/?*[\]:]/g, ' ').slice(0, 31));
  const custom = [['_MarkAsFinal', 'bool', 'true'], [im.en ? 'Author' : 'Hazırlayan', 'lpwstr', im.yazar], [im.en ? 'Source' : 'Kaynak', 'lpwstr', im.site], [im.en ? 'Document no' : 'Belge no', 'lpwstr', im.kod]];
  const files: [string, string][] = [
    ['[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/><Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/><Override PartName="/docProps/custom.xml" ContentType="application/vnd.openxmlformats-officedocument.custom-properties+xml"/></Types>`],
    ['_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/><Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/><Relationship Id="rId4" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/custom-properties" Target="docProps/custom.xml"/></Relationships>`],
    ['docProps/core.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:dcmitype="http://purl.org/dc/dcmitype/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${esc(im.baslik)}</dc:title><dc:subject>${esc(im.arac)}</dc:subject><dc:creator>${esc(im.yazar)}</dc:creator><cp:keywords>${esc(`${im.site} ${im.kod}`)}</cp:keywords><dc:description>${esc(`${im.yazar} · ${im.site} · ${im.kod}`)}</dc:description><cp:lastModifiedBy>${esc(im.yazar)}</cp:lastModifiedBy><cp:contentStatus>Final</cp:contentStatus><dcterms:created xsi:type="dcterms:W3CDTF">${iso}</dcterms:created><dcterms:modified xsi:type="dcterms:W3CDTF">${iso}</dcterms:modified></cp:coreProperties>`],
    ['docProps/app.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties"><Application>Microsoft Excel</Application><DocSecurity>0</DocSecurity><Company>${esc(im.site)}</Company><Manager>${esc(im.yazar)}</Manager><HyperlinkBase>https://${esc(im.site)}/</HyperlinkBase></Properties>`],
    ['docProps/custom.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/custom-properties" xmlns:vt="http://schemas.openxmlformats.org/officeDocument/2006/docPropsVTypes">${custom.map(([k, t, v], i) => `<property fmtid="{D5CDD505-2E9C-101B-9397-08002B2CF9AE}" pid="${i + 2}" name="${esc(k)}"><vt:${t}>${esc(v)}</vt:${t}></property>`).join('')}</Properties>`],
    ['xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><workbookPr/><workbookProtection workbookAlgorithmName="${PW.alg}" workbookHashValue="${PW.hash}" workbookSaltValue="${PW.salt}" workbookSpinCount="${PW.spin}" lockStructure="1"/><bookViews><workbookView xWindow="0" yWindow="0" windowWidth="28800" windowHeight="15000"/></bookViews><sheets>${names.map((nm, i) => `<sheet name="${esc(nm)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets><definedNames>${names.map((nm, i) => `<definedName name="_xlnm.Print_Titles" localSheetId="${i}">'${esc(nm.replace(/'/g, "''"))}'!$1:$2</definedName>`).join('')}</definedNames></workbook>`],
    ['xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', STYLES],
    ...sheets.map((s, i) => [`xl/worksheets/sheet${i + 1}.xml`, sheetXml({ ...s, name: names[i] }, im, tarih)] as [string, string]),
  ];
  return zip(files);
}

// Belge numarası: araç kodu + tarih + içeriğin SHA-256 özetinden 8 hane
export async function belgeNo(arac: string, icerik: string) {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  let h = '';
  try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(icerik)); h = [...new Uint8Array(b)].slice(0, 4).map((x) => x.toString(16).padStart(2, '0')).join('').toUpperCase(); } catch { h = Math.random().toString(16).slice(2, 10).toUpperCase(); }
  return `AKY-${arac}-${d}-${h}`;
}

export function indir(blob: Blob, name: string) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

// Basit araçlar için: özet satırları ("Etiket: değer") ve formdaki girdilerden imzalı çalışma kitabı
export function formGirdileri(form: HTMLElement): [string, string][] {
  const out: [string, string][] = [];
  form.querySelectorAll<HTMLInputElement | HTMLSelectElement>('input, select').forEach((e) => {
    if ((e as HTMLInputElement).type === 'hidden' || (e as HTMLInputElement).type === 'file' || e.closest('[hidden]')) return;
    const lab = e.closest('label');
    const ad = (lab?.querySelector('span')?.textContent || lab?.textContent || e.getAttribute('aria-label') || e.name || e.id || '').replace(/\s+/g, ' ').trim();
    const v = e instanceof HTMLSelectElement ? e.selectedOptions[0]?.textContent?.trim() || '' : (e as HTMLInputElement).type === 'checkbox' ? ((e as HTMLInputElement).checked ? '✓' : '—') : e.value || e.placeholder || '';
    if (ad) out.push([ad, v]);
  });
  return out;
}
export async function ozetExcel(o: { baslik: string; arac: string; etiket: string; satirlar: string[]; girdiler: [string, string][]; en: boolean; dosya: string }) {
  const L = (v: string) => ({ v, s: ST.label });
  const oz = o.satirlar.map((s) => { const i = s.indexOf(': '); return i > 0 && i < 60 ? [L(s.slice(0, i)), { v: s.slice(i + 2), s: ST.wrap }] : [{ v: s, s: ST.label }, null]; });
  const kod = await belgeNo(o.etiket, JSON.stringify([o.satirlar, o.girdiler]));
  const yil = new Date().getFullYear();
  const kn = [
    [L(o.en ? 'Prepared by' : 'Hazırlayan'), 'Ali K. Yazıcı'],
    [L(o.en ? 'Source' : 'Kaynak'), `https://alikyazici.com${location.pathname}`],
    [L(o.en ? 'Document no' : 'Belge no'), kod],
    [L(o.en ? 'Rights' : 'Hak'), { v: o.en ? `© ${yil} Ali K. Yazıcı. Produced with the original method and design of the alikyazici.com ${o.arac}. The signature, document number and source are an integral part of this document; it may not be reproduced or distributed with them removed or without attribution.` : `© ${yil} Ali K. Yazıcı. Bu belge alikyazici.com ${o.arac} aracının özgün yöntemi ve tasarımıyla üretilmiştir. İmza, belge numarası ve kaynak bilgisi belgenin ayrılmaz parçasıdır; kaldırılarak ya da kaynak gösterilmeden çoğaltılamaz, dağıtılamaz.`, s: ST.wrap }],
  ];
  const blob = xlsx([
    { name: o.en ? 'Summary' : 'Özet', cols: [44, 70], rows: oz },
    { name: o.en ? 'Inputs' : 'Girdiler', cols: [52, 40], rows: [[{ v: o.en ? 'Input' : 'Girdi', s: ST.head }, { v: o.en ? 'Value' : 'Değer', s: ST.head }], ...o.girdiler.map(([a, b]) => [{ v: a, s: ST.text }, { v: b, s: ST.text }])], freeze: 1 },
    { name: o.en ? 'Imprint' : 'Künye', cols: [20, 90], rows: kn },
  ], { yazar: 'Ali K. Yazıcı', site: 'alikyazici.com', baslik: o.baslik, arac: o.arac, kod, en: o.en });
  indir(blob, `${o.dosya}_${new Date().toISOString().slice(0, 10)}_${kod.slice(-8)}.xlsx`);
  return kod;
}
