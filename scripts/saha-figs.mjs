// Saha ve kabul yazılarının şekilleri (7 dil), sitenin pafta renkleriyle SVG.
// Çalıştırma: node scripts/saha-figs.mjs  →  public/yazilar/saha/*.svg
import fs from 'node:fs';
import { DILLER, sahaT } from './figur-dil.mjs';

const OUT = new URL('../public/yazilar/saha/', import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });
const C = { bg: '#0e2c4a', grid: 'rgba(180,210,240,.10)', ink: '#eaf2fb', dim: 'rgba(234,242,251,.72)', line: 'rgba(180,210,240,.45)', box: 'rgba(180,210,240,.10)', teal: '#5fe0d3', org: '#ffa877', red: '#ff8a8a' };
const F = "font-family=\"Inter, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif\"";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const t = (x, y, s, size = 20, fill = C.ink, anchor = 'middle', w = 500) => [].concat(s).map((l, i) => `<text x="${x}" y="${(y + i * size * 1.3).toFixed(1)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${w}">${esc(l)}</text>`).join('');
const box = (x, y, w, h, stroke = C.line, fill = C.box, dash = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const ok = (d, c = C.line, dash = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" marker-end="url(#ah)"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const svg = (w, h, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" ${F}><title>${esc(title)}</title>
<defs><pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="${C.grid}"/></pattern>
<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.line}"/></marker></defs>
<rect width="${w}" height="${h}" rx="14" fill="${C.bg}"/><rect width="${w}" height="${h}" rx="14" fill="url(#g)"/>${body}</svg>\n`;
const yaz = (ad, f) => { for (const l of ['tr', 'en', ...DILLER]) fs.writeFileSync(`${OUT}${ad}-${l}.svg`, f(sahaT(l))); };

// 1. Ölçüm sınırı: aynı duruş, iki sınır
yaz('test-siniri', (T) => {
  const n = [[T('Giriş', 'Infeed'), T('konveyörü', 'conveyor')], [T('Boyut', 'Size'), T('kontrolü', 'check')], [T('İstif', 'Stacker'), T('makinesi', 'crane')], [T('Çıkış', 'Outfeed'), T('konveyörü', 'conveyor', '|conveyor')]];
  const x = [70, 300, 560, 820], w = 170;
  let b = box(36, 84, 988, 300, C.teal, 'rgba(95,224,211,.06)', '10 7') + t(56, 62, T('Kural B sınırı: deponun tamamı', 'Rule B boundary: whole warehouse'), 21, C.teal, 'start', 650);
  b += box(532, 140, 226, 176, C.org, 'rgba(255,168,119,.10)', '10 7') + t(645, 124, T('Kural A sınırı', 'Rule A boundary'), 20, C.org, 'middle', 650);
  n.forEach((s, i) => { b += box(x[i], 186, w, 84) + t(x[i] + w / 2, 222, s, 21); if (i < 3) b += ok(`M${x[i] + w + 6} 228H${x[i + 1] - 8}`); });
  b += t(270, 330, T('D2: palet yok, 10 dk', 'D2: no pallet, 10 min'), 20, C.ink) + `<path d="M270 308V278" stroke="${C.ink}" stroke-width="2"/>`;
  b += t(645, 352, T('D1: çatal hatası, 5 dk', 'D1: fork error, 5 min'), 20, C.ink) + `<path d="M645 330V278" stroke="${C.ink}" stroke-width="2"/>`;
  b += t(56, 430, T('A: 45 ÷ 50 = %90, D2 süreden çıkarılır', 'A: 45 ÷ 50 = 90%, D2 taken out of the time'), 21, C.org, 'start', 600) + t(56, 464, T('B: 45 ÷ 60 = %75, D1 ve D2 duruş sayılır', 'B: 45 ÷ 60 = 75%, D1 and D2 count as downtime'), 21, C.teal, 'start', 600);
  return svg(1060, 496, b, T('AS/RS testinde ölçüm sınırı', 'Measurement boundary in an AS/RS test'));
});

// 2. Palet izi: üç sistem, sıradaki kayıtlar; eksik kayıt kesik çizgili
yaz('palet-izi', (T) => {
  const L = [['WMS', 110], ['WCS', 250], ['PLC', 390]];
  let b = L.map(([a, y]) => `<path d="M110 ${y}H1030" stroke="${C.line}" stroke-dasharray="2 8" stroke-width="2"/>` + t(56, y + 8, a, 24, C.teal, 'middle', 700)).join('');
  const k = [[190, 110, [T('Sipariş', 'Order')], 1], [330, 250, [T('Görev', 'Task'), '7731'], 1], [480, 390, [T('Al ve bırak', 'Pick, drop')], 1], [650, 390, [T('Palet K2’de', 'Pallet at K2')], 1], [820, 390, [T('Sensör B12', 'Sensor B12')], 0], [820, 250, [T('Teslim', 'Handover'), T('teyidi', 'confirmed')], 0], [960, 110, [T('Stok', 'Stock')], 0]];
  const W = 132, H = 64;
  const y0 = (i) => k[i][1], x0 = (i) => k[i][0];
  const e = (d, v) => ok(d, v ? C.line : C.red, v ? '' : '7 6');
  b += e(`M${x0(0)} ${y0(0) + 32}V250H${x0(1) - 72}`, 1) + e(`M${x0(1)} ${y0(1) + 32}V390H${x0(2) - 72}`, 1) + e(`M${x0(2) + 66} 390H${x0(3) - 74}`, 1) + e(`M${x0(3) + 66} 390H${x0(4) - 74}`, 0) + e(`M${x0(4)} 358V290`, 0) + e(`M${x0(5)} 218V110H${x0(6) - 74}`, 0);
  k.forEach(([x, y, s, v]) => { b += box(x - W / 2, y - H / 2, W, H, v ? C.line : C.red, v ? '#17395b' : '#2d2c44', v ? '' : '7 6') + t(x, y + (s.length > 1 ? -3 : 7), s, 19, v ? C.ink : C.red); });
  b += t(820, 452, T('İlk eksik kayıt: arama buradan başlar', 'First missing record: start here'), 20, C.red, 'middle', 650);
  return svg(1060, 484, b, T('Palet kaydının WMS, WCS ve PLC arasındaki yolu', 'Path of a pallet record between WMS, WCS and PLC'));
});

// 3. Kapı boşluklu perde: ön görünüş ve kesit (1 m = 110 birim)
yaz('perde-kalip', (T) => {
  const s = 110, X = 110, Y = 90, N = (v) => T(v.toFixed(2).replace('.', ','), v.toFixed(2));
  const dimH = (x1, x2, y, v) => `<path d="M${x1} ${y}H${x2}M${x1} ${y - 7}V${y + 7}M${x2} ${y - 7}V${y + 7}" stroke="${C.dim}" stroke-width="1.8"/>` + t((x1 + x2) / 2, y - 10, `${v} m`, 19, C.dim);
  const dimV = (x, y1, y2, v) => `<path d="M${x} ${y1}V${y2}M${x - 7} ${y1}H${x + 7}M${x - 7} ${y2}H${x + 7}" stroke="${C.dim}" stroke-width="1.8"/><text x="${x - 12}" y="${(y1 + y2) / 2}" font-size="19" fill="${C.dim}" text-anchor="middle" transform="rotate(-90 ${x - 12} ${(y1 + y2) / 2})">${v} m</text>`;
  const dx = X + 2.2 * s, dw = s, dh = 2.2 * s, H = 3 * s;
  let b = `<path d="M${X} ${Y}H${X + 5 * s}V${Y + H}H${dx + dw}V${Y + H - dh}H${dx}V${Y + H}H${X}Z" fill="rgba(95,224,211,.16)" stroke="${C.teal}" stroke-width="2.5"/>`;
  b += `<path d="M${dx} ${Y + H}V${Y + H - dh}H${dx + dw}V${Y + H}" fill="none" stroke="${C.org}" stroke-width="7"/><path d="M${X - 40} ${Y + H}H${X + 5 * s + 30}" stroke="${C.line}" stroke-width="3"/>`;
  b += dimH(X, X + 5 * s, Y - 22, N(5)) + dimV(X - 24, Y, Y + H, N(3)) + dimH(dx + 8, dx + dw - 8, Y + H - 20, N(1)) + dimV(dx + dw - 14, Y + H - dh + 10, Y + H - 50, N(2.2));
  b += t(X + 1.1 * s, Y + 1.4 * s, [T('Perde yüzü', 'Wall face'), `2 × ${N(15)} m²`], 20, C.teal, 'middle', 650) + t(X + 2.5 * s, Y + H + 40, T('Ön görünüş', 'Elevation'), 20);
  const K = 800, k = 0.3 * s * 2; // kesitte kalınlık iki kat büyütülmüştür
  b += `<rect x="${K}" y="${Y}" width="${k}" height="${H - dh}" fill="rgba(95,224,211,.30)" stroke="${C.teal}" stroke-width="2.5"/><path d="M${K} ${Y + H - dh}H${K + k}" stroke="${C.org}" stroke-width="7"/><path d="M${K} ${Y + H - dh}V${Y + H}M${K + k} ${Y + H - dh}V${Y + H}" stroke="${C.teal}" stroke-width="1.5" stroke-dasharray="6 6"/><path d="M${K - 40} ${Y + H}H${K + k + 40}" stroke="${C.line}" stroke-width="3"/>`;
  b += dimH(K, K + k, Y - 22, N(0.3)) + t(K + k / 2, Y + H + 40, T('Kapıdan kesit', 'Section at door'), 20);
  b += t(K + k + 24, Y + H - dh + 6, [T('Söve (turuncu)', 'Reveals (orange)'), `5${T(',', '.')}40 × ${N(0.3)}`, `= ${N(1.62)} m²`], 19, C.org, 'start', 600);
  return svg(1060, 490, b, T('Kapı boşluklu perde: ön görünüş ve kesit', 'Wall with a door opening: elevation and section'));
});
console.log('tamam');

// 4. Envanter akışı: dört miktar, üç kontrol, malzemenin yeri (yazıdaki KR-27 satırı)
yaz('envanter-akisi', (T) => {
  const n = (v) => v.toLocaleString(T('tr-TR', 'en-US'));
  const k = [[T('Üretilecek', 'Total to'), T('toplam', 'be made'), 18600], [T('Sahaya', 'Received'), T('gelen', 'on site'), 11400], [T('Taşerona', 'Issued to'), T('teslim', 'subcontractor'), 8700], [T('Çelik montajı', 'Steel'), T('yapılan', 'erected'), 7200]];
  const g = [[T('İrsaliye', 'Delivery note'), T('ve sayım', 'and count'), T('Fabrikada', 'At factory'), T('ya da yolda', 'or in transit')], [T('Talep ve', 'Request and'), T('teslim fişi', 'issue slip'), T('Ana yüklenici', 'In the main'), T('deposunda', 'store')], [T('Haftalık', 'Weekly'), T('ortak sayım', 'joint count'), T('Taşeronun', 'With the'), T('elinde', 'subcontractor', '|subcontractor')]];
  const W = 164, x = [36, 311, 586, 860], y = 150;
  let b = t(36, 52, T('Palet kirişi KR-27, adet', 'Pallet beam KR-27, pieces'), 22, C.ink, 'start', 650);
  k.forEach(([a, c, v], i) => { b += box(x[i], y, W, 130, C.teal, 'rgba(95,224,211,.10)') + t(x[i] + W / 2, y + 36, [a, c], 20) + t(x[i] + W / 2, y + 108, n(v), 28, C.teal, 'middle', 700); });
  g.forEach(([a, c, d, e], i) => {
    const m = (x[i] + W + x[i + 1]) / 2;
    b += ok(`M${x[i] + W + 6} ${y + 65}H${x[i + 1] - 8}`) + t(m, y - 44, [a, c], 19, C.org, 'middle', 600) + `<path d="M${m} ${y - 10}V${y + 54}" stroke="${C.org}" stroke-width="2" stroke-dasharray="5 5"/>`;
    b += `<path d="M${m} ${y + 76}V${y + 164}" stroke="${C.line}" stroke-width="2"/>` + box(m - 92, y + 166, 184, 112) + t(m, y + 198, [d, e], 19, C.dim) + t(m, y + 262, n(k[i][2] - k[i + 1][2]), 25, C.ink, 'middle', 700);
  });
  return svg(1060, 456, b, T('Envanterdeki dört miktar ve aralarındaki kontroller', 'Four inventory quantities and the checks between them'));
});
