// Sözlük çizimlerinin ortak kalemleri: 800×500 pafta, malzeme taramaları, ölçü çizgisi, etiket, izometrik kutu.
export const C = { bg: '#0e2c4a', ink: '#eaf2fb', dim: '#a9bed3', line: '#7d97b2', teal: '#5fe0d3', org: '#ffa877', red: '#ff8a8a', yes: '#8fdd9a', sar: '#ffd98a', koyu: '#0a2139' };
const MAT = { bt: 'url(#bt)', zm: 'url(#zm)', tg: 'url(#tg)', gz: 'url(#gz)', iz: 'url(#iz)', ah: 'url(#ah)', cl: 'url(#cl)', su: 'url(#su)', ck: 'url(#ck)', gb: 'url(#gb)', sv: '#e9dfcf', cam: 'rgba(140,205,240,.35)', ...C };
// Dil: D[tr] → çeviri. Metin uzarsa punto küçülür; sayılar dilin ondalık işaretine döner.
let DIL = 'tr', SOZ = {}; const YENI = new Set(); export const eksik = new Set();
export const dilSec = (l, s) => { DIL = l; SOZ = s; YENI.clear(); };
// Tek harfli işaretler: kuzey oku ve ay baş harfleri
export const kuzey = () => ({ tr: 'K', ar: 'ش', ru: 'С' })[DIL] || 'N';
export const aylar = () => (DIL === 'tr' ? [...'OŞMNMHTAEEKA'] : Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(DIL, { month: 'narrow', timeZone: 'UTC' }).format(Date.UTC(2026, i, 15))));
const sozsuz = (s) => !/\p{L}{2}/u.test(s.replace(/kg|MPa|kNm|kN|mm|cm|TV|CEM I+/g, ''));
export const cev = (s) => {
  if (DIL === 'tr') return s;
  const a = [].concat(s).map(String).join('|'); if (YENI.has(a)) return s;
  let v = SOZ[a]; if (v === undefined) { if (!sozsuz(a)) eksik.add(a); v = ['en', 'ar'].includes(DIL) ? a.replace(/\d{1,3}(\.\d{3})+(?!\d)/g, (q) => q.replaceAll('.', '\u0001')).replace(/(\d),(\d)/g, '$1.$2').replaceAll('\u0001', ',') : ['fr', 'ru'].includes(DIL) ? a.replace(/\d{1,3}(\.\d{3})+(?!\d)/g, (q) => q.replaceAll('.', '\u202f')) : a; v = v.replace(/%(\d+(?:[.,]\d+)?)/g, ['en', 'ar'].includes(DIL) ? '$1%' : '$1 %'); }
  if (DIL === 'ar' && /[\u0600-\u06ff]/.test(v)) v = v.split('|').map((q) => `\u202b${q}\u202c`).join('|');
  YENI.add(v); return v.includes('|') ? v.split('|') : v;
};
// Çeviri, kabının genişliğine (mx) ya da özgün etiketin payına sığana dek küçülür
const sig = (es, yn, z, pay, mx = 0) => { const w = (q) => Math.max(...[].concat(q).map((x) => gen(x, z))), b = w(yn), m = mx || Math.max(w(es) * pay, 105); return DIL === 'tr' || b <= m ? z : Math.max(14, Math.floor(z * m / b)); };
const F = (f) => (f ? MAT[f] || f : 'none');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const n = (v) => (typeof v === 'number' ? +v.toFixed(1) : v);
export const r = (x, y, w, h, f = 'bt', s = '', sw = 2, rx = 0) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${F(f)}"${s ? ` stroke="${F(s)}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''}/>`;
export const p = (d, s = 'ink', w = 3, f = '', da = '') => `<path d="${d}" fill="${F(f)}"${s ? ` stroke="${F(s)}" stroke-width="${w}"` : ''} stroke-linecap="round" stroke-linejoin="round"${da ? ` stroke-dasharray="${da}"` : ''}/>`;
export const l = (x1, y1, x2, y2, s = 'ink', w = 3, da = '') => p(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`, s, w, '', da);
export const c = (x, y, R, f = 'org', s = '', sw = 2) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(R)}" fill="${F(f)}"${s ? ` stroke="${F(s)}" stroke-width="${sw}"` : ''}/>`;
export const t = (x, y, es, col = 'ink', a = 'm', size = 23, w = 600, mx = 0) => { if (es === '') return ''; const s = cev(es); size = sig(es, s, size, 1.2, mx); return yaz(x, y, s, col, a, size, w); };
const yaz = (x, y, s, col, a, size, w) => [].concat(s).map((q, i) => `<text x="${n(x)}" y="${n(y + i * size * 1.22)}" font-size="${size}" fill="${F(col)}" text-anchor="${{ m: 'middle', s: 'start', e: 'end' }[a]}" font-weight="${w}">${esc(q)}</text>`).join('');
const gen = (s, z) => [...String(s)].reduce((a, h) => a + (/[ilıİI.,:’'1 ]/.test(h) ? 0.32 : /[mMWwÖOGÜ%]/.test(h) ? 0.8 : /[A-ZÇŞĞ]/.test(h) ? 0.68 : 0.57), 0) * z;
// Zemini koyu etiket: okunurluk için arkasına pafta rengi hap konur
export const et = (x, y, es, col = 'ink', a = 'm', size = 23) => { const ce = cev(es); size = sig(es, ce, size, 1.4); const L = [].concat(ce), w = Math.max(...L.map((q) => gen(q, size))) + 18, h = L.length * size * 1.22 + 9; let x0 = a === 'm' ? x - w / 2 : a === 's' ? x - 9 : x - w + 9; const kay = Math.max(6 - x0, 0) || Math.min(794 - w - x0, 0); x += kay; x0 += kay; y = Math.min(y, 494 - h + size * 0.98); return `<rect x="${n(x0)}" y="${n(y - size * 0.98)}" width="${n(w)}" height="${n(h)}" rx="7" fill="${C.bg}" fill-opacity=".9"/>` + yaz(x, y, L, col, a, size, 600); };
// k: gösterge. Hedef nokta, kısa çizgi, etiket
export const k = (x, y, tx, ty, s, col = 'ink', a = tx > x + 30 ? 's' : tx < x - 30 ? 'e' : 'm') => l(x, y, tx, ty, col, 2) + c(x, y, 5, col) + et(tx + (a === 's' ? 6 : a === 'e' ? -6 : 0), ty + (a === 'm' ? (ty > y ? 24 : -8) : 8), s, col, a);
export const dh = (x1, x2, y, s, col = 'sar') => p(`M${x1} ${y}H${x2}M${x1} ${y - 8}V${y + 8}M${x2} ${y - 8}V${y + 8}`, col, 2) + (s ? et((x1 + x2) / 2, y - 12, s, col) : '');
export const dv = (y1, y2, x, s, col = 'sar', a = 'e') => p(`M${x} ${y1}V${y2}M${x - 8} ${y1}H${x + 8}M${x - 8} ${y2}H${x + 8}`, col, 2) + (s ? et(x + (a === 'e' ? -14 : 14), (y1 + y2) / 2 + 8, s, col, a) : '');
export const ok = (x1, y1, x2, y2, col = 'teal', w = 4) => { const A = Math.atan2(y2 - y1, x2 - x1), q = 10 + w, h = (d) => `${n(x2 - q * Math.cos(A + d))} ${n(y2 - q * Math.sin(A + d))}`; return l(x1, y1, x2 - 6 * Math.cos(A), y2 - 6 * Math.sin(A), col, w) + p(`M${n(x2)} ${n(y2)}L${h(0.45)}L${h(-0.45)}Z`, '', 0, col); };
export const zem = (y, x1 = 0, x2 = 800, h = 500 - y) => r(x1, y, x2 - x1, h, 'zm') + l(x1, y, x2, y, '#b99a74', 4);
export const ins = (x, y, h = 120, col = '#dfe9f3') => { const u = h / 100; return c(x, y - 91 * u, 8 * u, col) + `<path d="M${n(x - 11 * u)} ${n(y - 91 * u)}a${n(11 * u)} ${n(11 * u)} 0 0 1 ${n(22 * u)} 0z" fill="${C.sar}"/>` + p(`M${n(x)} ${n(y - 76 * u)}V${n(y - 44 * u)}`, col, 17 * u) + p(`M${n(x - 4 * u)} ${n(y - 42 * u)}L${n(x - 6 * u)} ${n(y - 4 * u)}M${n(x + 4 * u)} ${n(y - 42 * u)}L${n(x + 7 * u)} ${n(y - 4 * u)}`, col, 7 * u) + p(`M${n(x - 9 * u)} ${n(y - 76 * u)}L${n(x - 14 * u)} ${n(y - 46 * u)}M${n(x + 9 * u)} ${n(y - 76 * u)}L${n(x + 15 * u)} ${n(y - 48 * u)}`, col, 6 * u); };
export const evet = (x, y, R = 20) => c(x, y, R, 'yes') + p(`M${x - R * 0.45} ${y}L${x - R * 0.1} ${y + R * 0.38}L${x + R * 0.5} ${y - R * 0.38}`, 'koyu', 5);
export const hayir = (x, y, R = 20) => c(x, y, R, 'red') + p(`M${x - R * 0.38} ${y - R * 0.38}L${x + R * 0.38} ${y + R * 0.38}M${x + R * 0.38} ${y - R * 0.38}L${x - R * 0.38} ${y + R * 0.38}`, 'koyu', 5);
export const kart = (x, y, w, h, bas, alt = '', col = 'teal') => r(x, y, w, h, 'rgba(180,210,240,.10)', col, 2.5, 12) + t(x + w / 2, y + (alt ? 34 : h / 2 + 8 - ([].concat(bas).length - 1) * 14), bas, col === 'line' ? 'ink' : col, 'm', 23, 700, w - 14) + (alt ? t(x + w / 2, y + 36 + [].concat(bas).length * 28, alt, 'ink', 'm', 20, 500, w - 14) : '');
export const no = (x, y, s, col = 'teal') => c(x, y, 19, col) + t(x, y + 8, s, 'koyu', 'm', 23, 800);
// Donatı: çubuk ve kesit
export const don = (d, w = 6, col = 'org') => p(d, '#7c3f1d', w + 3) + p(d, col, w);
export const dn = (x, y, R = 7) => c(x, y, R, 'org', '#7c3f1d', 2);
// Tablo: sütun genişlikleri, satırlar (ilk satır başlık)
export const tab = (x, y, g, sat, h = 40, size = 21) => { const W = g.reduce((a, b) => a + b, 0); let b = r(x, y, W, h * sat.length, 'rgba(180,210,240,.07)', 'line', 1.5, 8) + r(x, y, W, h, 'rgba(95,224,211,.18)'); sat.forEach((s, i) => { let q = x; s.forEach((v, j) => { b += t(j ? q + g[j] / 2 : q + 14, y + i * h + h / 2 + 7, v, i ? (j ? 'ink' : 'sar') : 'teal', j ? 'm' : 's', size, i ? 500 : 700, g[j] - 22); q += g[j]; }); if (i) b += l(x, y + i * h, x + W, y + i * h, 'rgba(180,210,240,.25)', 1); }); return b; };
export const cubuk = (x, y, w, sat, max, h = 34, bos = 16, etk = 190) => sat.map(([ad, v, ys, col = 'teal'], i) => { const Y = y + i * (h + bos); return t(x + etk - 12, Y + h / 2 + 8, ad, 'ink', 'e', 21, 600, x + etk - 22) + r(x + etk, Y, (w - etk - 110) * v / max, h, col, '', 0, 5) + t(x + etk + (w - etk - 110) * v / max + 10, Y + h / 2 + 8, ys, 'sar', 's', 21, 700); }).join('');
// İzometrik: x sağa-aşağı, y sola-aşağı, z yukarı. Kutular arkadan öne sırayla çizilir.
const YUZ = { bt: ['#d3dde7', '#9aabbc', '#788c9f'], zm: ['#9b7d5c', '#6f573f', '#5c4733'], tg: ['#e29b73', '#c07450', '#a25d3d'], gz: ['#f4f7f9', '#d0d9e1', '#b3c0cb'], ah: ['#e8c48e', '#c79d63', '#a98149'], cl: ['#8fc0ee', '#5f92c4', '#4577a6'], ys: ['#93cf9b', '#62a56d', '#4d8a58'], su: ['#7cc4ee', '#4f9bcb', '#3b82b0'], te: ['#7ff0e4', '#3fbfb3', '#2c9c92'], or: ['#ffc19d', '#ef9462', '#d17a4a'], gr: ['#5b7088', '#45586d', '#374859'], cam: ['rgba(170,215,240,.45)', 'rgba(130,185,220,.38)', 'rgba(110,165,205,.38)'], iz: ['#ffe7a6', '#e9c767', '#cda94a'], kr: ['#ff9d9d', '#d87070', '#bb5757'] };
export const iso = (ox, oy, s) => {
  const P = (x, y, z = 0) => [ox + (x - y) * 0.866 * s, oy + (x + y) * 0.5 * s - z * s];
  const pol = (pts, f, st = 'rgba(8,28,50,.55)', w = 1.2) => `<polygon points="${pts.map((q) => P(...q).map(n).join(',')).join(' ')}" fill="${F(f)}" stroke="${F(st)}" stroke-width="${w}" stroke-linejoin="round"/>`;
  const b = (x, y, z, dx, dy, dz, m = 'bt') => { const [u, a, g] = YUZ[m]; return pol([[x, y + dy, z], [x + dx, y + dy, z], [x + dx, y + dy, z + dz], [x, y + dy, z + dz]], a) + pol([[x + dx, y, z], [x + dx, y + dy, z], [x + dx, y + dy, z + dz], [x + dx, y, z + dz]], g) + pol([[x, y, z + dz], [x + dx, y, z + dz], [x + dx, y + dy, z + dz], [x, y + dy, z + dz]], u); };
  const L = (a, q, col = 'org', w = 4, da = '') => { const [x1, y1] = P(...a), [x2, y2] = P(...q); return l(x1, y1, x2, y2, col, w, da); };
  return { P, pol, b, L };
};
export const cizim = (ad, govde, gen = 800, yuk = 500, x0 = 0, y0 = 0) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${gen} ${yuk}" width="${gen}" height="${yuk}" role="img" font-family="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif"><title>${esc([].concat(cev(ad)).join(' ').replace(/[\u202b\u202c]/g, ''))}</title><defs>
<pattern id="g" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M25 0H0V25" fill="none" stroke="#b4d2f0" stroke-opacity=".07"/></pattern>
<pattern id="bt" width="46" height="46" patternUnits="userSpaceOnUse"><rect width="46" height="46" fill="#a9b8c7"/><path d="M6 9l5-3 2 6zM29 5l6 2-4 5zM17 25l6-1-3 6zM38 27l4 4-6 2zM8 37l6 1-4 4zM28 39l5-3 1 6z" fill="#7f92a5"/><path d="M20 12h1M12 20h1M33 19h1M24 34h1M42 14h1M3 29h1M40 42h1M19 43h1" stroke="#6d8094" stroke-width="2"/></pattern>
<pattern id="gb" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill="#cfd6d8"/><path d="M5 7h2M19 4h2M27 15h2M12 18h2M4 27h2M22 28h2" stroke="#93a0a6" stroke-width="2"/></pattern>
<pattern id="zm" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#6e563e"/><path d="M4 9l7-5M23 11l8-6M10 27l7-5M29 31l7-5" stroke="#8f7252" stroke-width="2.4"/><path d="M17 14h1M34 20h1M4 36h1M22 37h1" stroke="#b08e69" stroke-width="2.6"/></pattern>
<pattern id="tg" width="48" height="28" patternUnits="userSpaceOnUse"><rect width="48" height="28" fill="#d9c7b4"/><path d="M1 1h46v12H1zM-23 15h46v12h-46zM25 15h46v12H25z" fill="#c9714a"/></pattern>
<pattern id="gz" width="72" height="44" patternUnits="userSpaceOnUse"><rect width="72" height="44" fill="#a7b4bf"/><path d="M1 1h70v20H1zM-35 23h70v20h-70zM37 23h70v20H37z" fill="#eef2f5"/><path d="M12 8h1M30 14h1M55 7h1M20 32h1M50 36h1" stroke="#b9c5cf" stroke-width="3"/></pattern>
<pattern id="iz" width="30" height="30" patternUnits="userSpaceOnUse"><rect width="30" height="30" fill="#f3d884"/><path d="M0 15q7.500 -14 15 0t15 0" fill="none" stroke="#c39b34" stroke-width="2"/></pattern>
<pattern id="ah" width="60" height="16" patternUnits="userSpaceOnUse"><rect width="60" height="16" fill="#d3a868"/><path d="M0 4q15 -3 30 0t30 0M0 11q15 3 30 0t30 0" fill="none" stroke="#a97e42" stroke-width="1.5"/></pattern>
<linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#a9d0f3"/><stop offset=".5" stop-color="#6fa3d2"/><stop offset="1" stop-color="#4b7dab"/></linearGradient>
<pattern id="su" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#3f8fc2"/><path d="M0 8q10 -6 20 0t20 0" fill="none" stroke="#8fd0f2" stroke-width="2"/></pattern>
<pattern id="ck" width="36" height="32" patternUnits="userSpaceOnUse"><rect width="36" height="32" fill="#4d5a66"/><g fill="#93a1ad" stroke="#4d5a66"><ellipse cx="9" cy="8" rx="8" ry="6.500"/><ellipse cx="27" cy="9" rx="8" ry="7"/><ellipse cx="18" cy="24" rx="8.500" ry="7"/><ellipse cx="0" cy="24" rx="8" ry="6.500"/><ellipse cx="36" cy="24" rx="8" ry="6.500"/></g></pattern>
</defs><rect x="${x0}" y="${y0}" width="${gen}" height="${yuk}" fill="${C.bg}"/><rect x="${x0}" y="${y0}" width="${gen}" height="${yuk}" fill="url(#g)"/>${govde}<rect x="24" y="17" width="6" height="30" rx="3" fill="${C.teal}"/>${t(42, 41, ad, 'ink', 's', 27, 800, 640)}</svg>\n`;
