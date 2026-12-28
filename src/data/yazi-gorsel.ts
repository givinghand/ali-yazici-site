// Yazılardaki karşılaştırma çizimleri. Yazıda <div data-gorsel="ad"></div> ile yerleştirilir (lib/govde.ts).
// Sayılar yazının kendi örneğinden gelir; yazıdaki sayı değişirse burası da değişir.
import type { Gorsel, S } from '../lib/gorsel';
import { href, type Lang } from '../i18n';
import { ASRS_SVG } from './asrs-tip';
import { SABLON_EN } from './adresler';

export const YAZI_GORSEL: Record<string, Gorsel> = {
  koridor: {
    baslik: ['2 yerleşimin toplam bütçesi', 'Total budget of the 2 layouts'],
    cubuk: [{ son: 19536744, sat: [
      { ad: ['6 koridor, 6 makine', '6 aisles, 6 cranes'], p: [{ v: 16799502 }], txt: ['16.799.502 €', '€16,799,502'] },
      { ad: ['8 koridor, 8 makine', '8 aisles, 8 cranes'], p: [{ v: 16799502 }, { v: 1503248, t: 'c' }], txt: ['18.302.750 €', '€18,302,750'] }] }],
    fark: ['2 koridor ve 2 makine: +1.503.248 € (%8,9)', '2 aisles and 2 cranes: +€1,503,248 (8.9%)'] },
  palet: {
    baslik: ['4 ana adım', '4 main steps'],
    adim: [
      { ad: ['Giriş', 'Entry'], txt: ['Barkod okunur, ölçü ve ağırlık denetlenir (1–3)', 'Barcode read, size and weight checked (1–3)'] },
      { ad: ['Taşıma', 'Transport'], txt: ['İstif makinesi adrese gider (4)', 'The crane travels to the address (4)'] },
      { ad: ['Raf', 'Rack'], txt: ['Palet göze bırakılır, stok kaydı işlenir (5)', 'Pallet set down, stock record updated (5)'] },
      { ad: ['Çıkış', 'Exit'], txt: ['Dönüşte çıkış paleti alınır, rampaya iner (6–7)', 'An outbound pallet is picked up on the way back (6–7)'] }],
    not: ['Parantezdeki numaralar aşağıdaki kesitin ve listenin numaralarıdır.', 'Numbers in brackets match the drawing and the list below.'] },
  envanter: {
    baslik: ['Sahadaki malzeme kaç modüle yetiyor?', 'How many modules does the material on site cover?'],
    cubuk: [{ son: 100, sat: [
      { ad: ['Ayak', 'Uprights'], p: [{ v: 100 }], txt: ['100 modül', '100 modules'] },
      { ad: ['Palet kirişi', 'Pallet beams'], p: [{ v: 70 }], txt: ['70 modül', '70 modules'] },
      { ad: ['Deprem kolonu', 'Seismic columns'], p: [{ v: 80 }], txt: ['80 modül', '80 modules'] },
      { ad: ['Deprem çaprazı', 'Seismic braces'], p: [{ v: 36, t: 'b' }], txt: ['36 modül', '36 modules'] },
      { ad: ['Sigma profil', 'Sigma profiles'], p: [{ v: 70 }], txt: ['70 modül', '70 modules'] },
      { ad: ['Cıvata', 'Bolts'], p: [{ v: 100 }], txt: ['100 modül', '100 modules'] },
      { ad: ['Somun', 'Nuts'], p: [{ v: 80 }], txt: ['80 modül', '80 modules'] }] }],
    fark: ['Tamamlanabilecek modül: 36', 'Modules that can be completed: 36'] },
  senaryo: {
    baslik: ['5 senaryoda geri ödeme süresi, aynı ölçekte', 'Payback in the 5 scenarios, on one scale'],
    cubuk: [{ son: 32.2, sat: [
      { ad: ['Temel', 'Base case'], p: [{ v: 5.2 }], txt: ['5,2 yıl', '5.2 years'] },
      { ad: ['Hareket yarıya iner', 'Half the movements'], p: [{ v: 7.3 }], txt: ['7,3 yıl', '7.3 years'] },
      { ad: ['Arsa ucuz (m² 10 €)', 'Cheap land (€10/m²)'], p: [{ v: 11.6 }], txt: ['11,6 yıl', '11.6 years'] },
      { ad: ['İkisi birden', 'Both together'], p: [{ v: 32.2, t: 'b' }], txt: ['32,2 yıl', '32.2 years'] },
      { ad: ['Tek vardiya, ucuz arsa, az hata', 'Single shift, cheap land, few errors'], p: [], txt: ['Geri ödemez', 'No payback'] }] }],
    not: ['Varsayımlar: ek yatırım 8.500.000 €; yıllık yeni gider 384.000 €; temel senaryoda 34 kişi × 24.000 €, 18.000 m² × 60 € ve 120.000 € hasar tasarrufu. Süre iskontosuzdur.', 'Assumptions: extra investment €8,500,000; new annual cost €384,000; base case saves 34 people × €24,000, 18,000 m² × €60 and €120,000 of damage. Payback is not discounted.'] },
};

type T = (s: S) => string;
const svg = (w: number, h: number, ad: string, ic: string) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${ad}">${ic}</svg>`;
const sar = (baslik: string, ic: string, alt = '') => `<figure class="gr"><p class="gr-h">${baslik}</p>${ic}${alt}</figure>`;
const not = (s: string) => `<p class="gr-n">${s}</p>`;
const ok = (x1: number, y1: number, x2: number, y2: number, c = 'ok') => {
  const a = Math.atan2(y2 - y1, x2 - x1), k = (d: number) => `${(x2 - 8 * Math.cos(a + d)).toFixed(1)} ${(y2 - 8 * Math.sin(a + d)).toFixed(1)}`;
  return `<path class="${c}" d="M${x1} ${y1}L${x2} ${y2}M${k(0.5)}L${x2} ${y2}L${k(-0.5)}"/>`;
};

export const YAZI_SVG: Record<string, (t: T, lang: Lang) => string> = {
  ...ASRS_SVG,
  // Aynı döşeme, iki revizyon: planlar 1 m = 12 birim
  doseme: (t) => {
    const plan = (x: number, ad: string, kal: string, saft: boolean) => `<g transform="translate(${x} 30)"><text x="72" y="-12" text-anchor="middle" class="b">${ad}</text><rect width="144" height="96" class="f"/>${saft ? '<rect x="102" y="18" width="24" height="18" class="bos"/><path class="cb" d="M102 18l24 18M126 18l-24 18"/>' : ''}<text x="60" y="60" text-anchor="middle">12,00 × 8,00 m</text><rect y="112" width="144" height="${saft ? 18 : 15}" class="f"/><text x="72" y="150" text-anchor="middle" class="b">${kal}</text></g>`;
    const ad = t(['Aynı döşemenin A ve B revizyonu', 'Revisions A and B of the same slab']);
    const s = svg(340, 190, ad, (plan(8, t(['Revizyon A', 'Revision A']), t(['kalınlık 15 cm', '15 cm thick']), false) + plan(188, t(['Revizyon B', 'Revision B']), t(['kalınlık 18 cm', '18 cm thick']), true)).replace(/12,00 × 8,00/g, t(['12,00 × 8,00', '12.00 × 8.00'])));
    return sar(ad, s, `<p class="gr-uc"><span><small>${t(['A: beton', 'A: concrete'])}</small><b>${t(['14,40 m³', '14.40 m³'])}</b></span><span class="d"><small>${t(['değişim', 'change'])}</small><b>${t(['+2,34 m³', '+2.34 m³'])}</b></span><span><small>${t(['B: beton', 'B: concrete'])}</small><b>${t(['16,74 m³', '16.74 m³'])}</b></span></p>` + not(t(['Elle ölçülen değerler. B’de 2,00 × 1,50 m şaft düşülür, kalınlık 3 cm artar.', 'Manual quantities. Revision B deducts a 2.00 × 1.50 m shaft and adds 3 cm of thickness.'])));
  },
  // Selektif ve çift derinlikli raf, üstten, aynı palet ölçeği (palet 26 × 22)
  raf: (t) => {
    const p = (x: number, y: number, c: string) => `<rect x="${x}" y="${y}" width="26" height="22" class="${c}"/>`;
    const sira = (x: number, y: number, c: string) => [0, 1, 2, 3].map((i) => p(x + i * 30, y, c)).join('');
    const ad = t(['Selektif ve çift derinlikli raf, üstten, aynı palet ölçeğinde', 'Selective and double-deep racking from above, same pallet scale']);
    const kor = t(['koridor', 'aisle']);
    const sol = `<text x="67" y="16" text-anchor="middle" class="b">${t(['Selektif', 'Selective'])}</text>${sira(9, 28, 'f')}<rect x="5" y="54" width="126" height="46" class="kor"/><text x="67" y="96" text-anchor="middle">${kor}</text>${ok(22, 80, 22, 54)}${ok(112, 74, 112, 100)}${sira(9, 104, 'f')}<text x="138" y="43">1</text>`;
    const sag = `<g transform="translate(180 0)"><text x="67" y="16" text-anchor="middle" class="b">${t(['Çift derinlikli', 'Double-deep'])}</text>${sira(9, 28, 'g')}${sira(9, 54, 'f')}<rect x="5" y="80" width="126" height="46" class="kor"/><text x="67" y="122" text-anchor="middle">${kor}</text>${ok(22, 106, 22, 80)}${ok(112, 100, 112, 126)}${sira(9, 130, 'f')}${sira(9, 156, 'g')}<text x="138" y="43">2</text><text x="138" y="69">1</text></g>`;
    return sar(ad, svg(340, 186, ad, sol + sag), `<ul class="gr-lj"><li><i class="f"></i>${t(['Koridordan doğrudan alınan palet', 'Pallet reached directly from the aisle'])}</li><li><i class="g"></i>${t(['Arkadaki palet: önce öndeki alınır', 'Rear pallet: the front one is moved first'])}</li><li><i class="o"></i>${t(['Ok: erişim yönü', 'Arrow: access direction'])}</li><li><b>1, 2</b> ${t(['Derinlik: koridordan kaçıncı palet', 'Depth: position of the pallet from the aisle'])}</li></ul>`);
  },
  // Altı faaliyetli ağ
  ag: (t) => {
    const kutu = (x: number, y: number, h: string, g: string, k: boolean) => `<g transform="translate(${x} ${y})"><rect width="42" height="38" rx="6" class="${k ? 'kr' : 'nr'}"/><text x="21" y="17" text-anchor="middle" class="b">${h}</text><text x="21" y="32" text-anchor="middle">${g}</text></g>`;
    const gun = (n: number) => `${n} ${t(['g', 'd'])}`;
    const ad = t(['Bağımlılık ağı: kritik yol A–B–C–E–F', 'Dependency network: critical path A–B–C–E–F']);
    const s = svg(340, 142, ad, ok(48, 39, 76, 39, 'krc') + ok(118, 39, 146, 39, 'krc') + ok(188, 39, 220, 39, 'krc') + ok(262, 39, 292, 39, 'krc') + ok(27, 58, 76, 108, 'nrc') + ok(118, 108, 238, 58, 'nrc')
      + kutu(6, 20, 'A', gun(3), true) + kutu(76, 20, 'B', gun(2), true) + kutu(146, 20, 'C', gun(5), true) + kutu(220, 20, 'E', gun(4), true) + kutu(292, 20, 'F', gun(1), true) + kutu(76, 90, 'D', gun(3), false)
      + `<text x="170" y="12" text-anchor="middle" class="b krt">${t(['kritik yol: 15 gün', 'critical path: 15 days'])}</text><text x="128" y="126">${t(['D: 4 gün bolluk', 'D: 4 days of float'])}</text>`);
    return sar(ad, s, `<ul class="gr-lj"><li><i class="s1"></i>${t(['Kritik iş, bolluk 0', 'Critical activity, zero float'])}</li><li><i class="s2"></i>${t(['Bolluğu olan iş', 'Activity with float'])}</li></ul>`);
  },
  // S eğrisi: plan ve tahsilat yazıdaki örnekten (tahsilat = önceki ayın birikimli harcamasının %90'ı)
  segri: (t) => {
    const pl = [0, 200, 650, 1450, 2650, 4150, 5650, 6950, 7950], ge = [0, 180, 600, 1350, 2480, 3900, 5350], ta = [0, 0, ...pl.slice(1, 8).map((v) => v * 0.9)];
    const X = (i: number) => 34 + i * 36, Y = (v: number) => 186 - (v / 8000) * 160;
    const yol = (d: number[]) => d.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(v).toFixed(1)}`).join('');
    const ad = t(['S-eğrisi: planlanan, gerçekleşen ve tahsil edilen', 'S-curve: planned, actual and received']);
    const eks = [0, 2, 4, 6, 8].map((m) => `<path class="iz" d="M34 ${Y(m * 1000)}H322"/><text x="28" y="${Y(m * 1000) + 5}" text-anchor="end">${m}</text>`).join('') + [1, 2, 3, 4, 5, 6, 7, 8].map((m) => `<text x="${X(m)}" y="204" text-anchor="middle"${m === 6 ? ' class="b"' : ''}>${m}</text>`).join('');
    const s = svg(340, 226, ad, eks + `<path class="c1" d="${yol(pl)}"/><path class="c2" d="${yol(ge)}"/><path class="c3" d="${yol(ta)}"/><path class="acik" d="M${X(6)} ${Y(5650)}V${Y(3735)}"/><text x="${X(6) - 8}" y="22" text-anchor="end" class="b">${t(['6. ay: en yüksek açık', 'Month 6: largest gap'])}</text><text x="${X(6) - 8}" y="39" text-anchor="end" class="b">${t(['1.915.000 TL', 'TRY 1,915,000'])}</text><text x="322" y="222" text-anchor="end">${t(['ay', 'month'])}</text><text x="6" y="14">${t(['milyon TL', 'TRY million'])}</text>`);
    return sar(ad, s, `<ul class="gr-lj"><li><i class="s1"></i>${t(['Planlanan harcama', 'Planned spend'])}</li><li><i class="s2"></i>${t(['Gerçekleşen harcama, 6. aya kadar örnek', 'Actual spend, example up to month 6'])}</li><li><i class="s3"></i>${t(['Tahsil edilen, bir ay sonra', 'Received, one month later'])}</li></ul>`);
  },
  // Aynı bina, iki kapsam: her sütunun altında kendi aracı
  kapsam: (t, lang) => {
    const li = (a: [S, boolean][]) => `<ul>${a.map(([s, v]) => `<li class="${v ? 'v' : 'y'}"><b>${v ? t(['Dahil', 'In']) : t(['Hariç', 'Out'])}</b> ${t(s)}</li>`).join('')}</ul>`;
    const k: S[] = [['Beton, donatı, kalıp', 'Concrete, rebar, formwork'], ['Duvar, sıva, ince işler', 'Walls, plaster, finishes'], ['Elektrik ve mekanik', 'Electrical and mechanical'], ['Çatı ve cephe', 'Roof and façade'], ['Arsa, proje, ruhsat', 'Land, design, permits']];
    return `<figure class="gr"><p class="gr-h">${t(['Aynı bina, 2 kapsam: 1.500 m²', 'One building, 2 scopes: 1,500 m²'])}</p><div class="gr-iki"><div><h4>${t(['Kaba yapı hesabı', 'Frame estimate'])}</h4><p class="bd">${t(['9.964.411 TL', 'TRY 9,964,411'])}</p>${li(k.map((s, i) => [s, i === 0]))}<a class="btn" href="${href('/araclar/kaba-yapi-maliyet', lang)}/#?a=1500&amp;k=5&amp;fiyat=2026-11">${t(['Kaba yapı aracını aç', 'Open the frame tool'])}</a></div><div><h4>${t(['Yapı yaklaşık maliyeti', 'Official building cost'])}</h4><p class="bd">${t(['31.575.000 TL', 'TRY 31,575,000'])}</p>${li(k.map((s, i) => [s, i < 4]))}<a class="btn" href="${href('/araclar/yapi-yaklasik-maliyet', lang)}/#?g=III.B&amp;a=1500">${t(['Yapı maliyeti aracını aç', 'Open the building cost tool'])}</a></div></div><p class="gr-n">${t(['Tutarlar KDV hariçtir.', 'Amounts exclude VAT.'])}</p></figure>`;
  },
  // İlk hafta paketi: tek kontrol listesi
  paket: (t, lang) => {
    const d: [S, S, S, string][] = [
      [['Bir katın duvarlarını ölç, kapı boşluklarını düş', 'Measure the walls of one floor, deduct door openings'], ['Metraj', 'Take-off'], ['Metraj cetveli', 'Take-off sheet'], 'metraj-cetveli-sablonu'],
      [['Paftalar arasında uyuşmayan bir ölçüyü sor', 'Ask about a dimension that differs between drawings'], ['Doküman kontrolü', 'Document control'], ['RFI ve doküman listesi', 'RFI and document register'], 'rfi-ve-dokuman-kayit-listesi'],
      [['Duvarın birim fiyatını girdilerinden kur', "Build the wall's unit rate from its inputs"], ['Keşif ve maliyet', 'Estimating'], ['Birim fiyat analizi', 'Unit rate analysis'], 'birim-fiyat-analizi-sablonu'],
      [['Sahada ölç, ataşmanla karşılaştır', 'Measure on site, compare with the measurement sheet'], ['Metraj ve hakediş', 'Take-off and payment'], ['Metraj cetveli, 2. ölçüm sütunu', 'Take-off sheet, second-measurement column'], 'metraj-cetveli-sablonu'],
      [['Kümülatif hakedişi doldur, neti açıkla', 'Fill in the cumulative payment, explain the net amount'], ['Hakediş', 'Payment'], ['Hakediş icmali', 'Payment summary'], 'hakedis-icmal-sablonu']];
    return `<div data-kl-bar></div><ul class="kl">${d.map(([is, gorev, dosya, f], i) => `<li><label><input type="checkbox"><span><b>${t(['%. gün', 'Day %']).replace('%', String(i + 1))}</b> ${t(is)}<small>${t(['Görev', 'Job'])}: ${t(gorev)}</small></span></label><a href="/sablonlar/${lang === 'tr' ? f : SABLON_EN[f]}.xlsx">${t(dosya)} (.xlsx)</a></li>`).join('')}</ul>`;
  },
};
