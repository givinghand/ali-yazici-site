// "Şantiye taşeron yönetim prosedürü" yazısının şekilleri (TR/EN), sitenin pafta renkleriyle SVG.
// Çalıştırma: node scripts/taseron-figs.mjs  →  public/yazilar/taseron/*.svg
import fs from 'node:fs';

const OUT = new URL('../public/yazilar/taseron/', import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });

const C = { bg: '#0e2c4a', grid: 'rgba(180,210,240,.10)', ink: '#eaf2fb', dim: 'rgba(234,242,251,.62)', line: 'rgba(180,210,240,.45)', teal: '#5fe0d3', org: '#ffa877', red: '#ff6b6b' };
const F = "font-family=\"Inter, system-ui, -apple-system, 'Segoe UI', Arial, sans-serif\"";
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const lines = (x, y, arr, size, fill, anchor = 'middle', weight = 400, lh = 1.3) =>
  arr.map((t, i) => `<text x="${x}" y="${(y + i * size * lh).toFixed(1)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(t)}</text>`).join('');
const svg = (w, h, body, title) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" ${F}><title>${esc(title)}</title>
<defs><pattern id="g" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="${C.grid}"/></pattern>
<marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${C.line}"/></marker></defs>
<rect width="${w}" height="${h}" rx="14" fill="${C.bg}"/><rect width="${w}" height="${h}" rx="14" fill="url(#g)"/>${body}</svg>\n`;

const T = {
  tr: {
    f1: { title: 'Koz iş başlamadan kurulur: kaldıraç işin ilerlemesiyle azalır', y: 'Ana yüklenicinin kozu (göreli)', x: 'İşin ilerlemesi (%)',
      marks: [['Sözleşme', 'imzası'], ['İşin', 'ortası'], ['Bitime', '10 gün']],
      a1: ['Elde tutulan teminat ve kesintiler', 'kozu iş sonuna kadar korur'], a2: ['Taşeronun pazarlık gücü', 'en yüksek nokta'],
      l1: 'Sistemli yönetim (teminat + kesinti + belge kapısı + ikame hakkı)', l2: 'Sistemsiz yönetim (iyi niyet ve sözlü talimat)' },
    f2: { title: 'Sahada yaşanan vakalar, kök nedenler ve karşılık gelen kontroller', h: ['SORUN', 'KÖK NEDEN', 'KONTROL / ÖNLEM'],
      rows: [
        [['Alt taşeron işçisi', '4 ay ücret alamadı,', 'tehlikeli eylem'], ['Ücret ödemesi hiç', 'kontrol edilmedi; izinsiz', 'alt taşeron zinciri'], ['Belge kapısı', 'Doğrudan ödeme yetkisi', 'Alt taşeron onay şartı']],
        [['Bitime 10 gün kala', 'ekip sahadan çekildi,', 'ek para baskısı'], ['Elde teminat/kesinti yok;', 'yedek ekip yok; fiyat', 'şikâyeti erken görülmedi'], ['Teminat + kesinti', 'İş durdurmama maddesi', 'Yedek taşeron havuzu']],
        [['Karotçu kendi suyunu', 'temizlemiyor,', 'işi yavaşlatıyor'], ['Kapsam sözleşmede açık', 'yazılmadı; ikame hakkı', 've cezası yok'], ['Kapsam matrisi', 'TBK 473/2 ikame maddesi', 'Günlük alan teslimi']],
      ] },
    f3: { title: 'Belgesiz hakediş ödenmez: ücret güvencesi hakediş akışının içinde',
      steps: [['Metraj ve', 'imalat tespiti'], ['Kalite / NCR', 'kontrolü'], ['BELGE KAPISI', 'Bordro, dekont,', 'MUHSGK, puantaj'], ['Kesintiler', 'Teminat · ceza', 'İkame masrafı'], ['Onay', 'Şantiye şefi +', 'proje müdürü'], ['Ödeme']],
      b1: ['Belge eksik / işçi ücreti ödenmemiş:', 'hakediş bekletilir; ödenmeyen net ücret', 'hakedişten kesilip işçi hesabına yatırılır.'],
      b2: ['Ödeme sırası: önce işçi ücretleri', '(doğrudan veya dekontla teyitli),', 'sonra taşeron payı.'] },
    f4: { title: 'Yaptırım merdiveni: her basamak yazılı kayda dayanır',
      steps: [['Sözlü uyarı', '+ kayıt'], ['Yazılı uyarı', '/ NCR'], ['Resmi ihtar'], ['Mali yaptırım'], ['İkame ifa'], ['Fesih']],
      sub: [['Aynı gün fotoğraf', '+ şantiye günlüğü'], ['E-posta + imzalı', 'form, süre yazılır'], ['Noter / KEP', 'süre + ikame uyarısı'], ['Hakediş blokajı', 'cezai şart kesintisi'], ['İş üçüncü kişiye,', 'masraf + genel gider'], ['Teminat irat,', 'fark maliyeti rücu']],
      rule: 'Her basamak bir öncekinden ağırdır ve önceden ilan edilmiştir. Basamak atlanabilir, geri dönülmez.' },
  },
  en: {
    f1: { title: 'Leverage is built before work starts and erodes as the job progresses', y: 'Main contractor leverage (relative)', x: 'Work progress (%)',
      marks: [['Contract', 'signed'], ['Mid-', 'point'], ['10 days', 'to finish']],
      a1: ['Retained bond and retention', 'keep leverage to the end'], a2: ['Subcontractor bargaining', 'power at its peak'],
      l1: 'Systematic control (bond + retention + document gate + step-in right)', l2: 'No system (goodwill and verbal instructions)' },
    f2: { title: 'Site cases, root causes and the matching controls', h: ['PROBLEM', 'ROOT CAUSE', 'CONTROL'],
      rows: [
        [['Sub-subcontractor workers', 'unpaid for 4 months,', 'dangerous protest'], ['Wage payments never', 'checked; unapproved', 'subcontracting chain'], ['Document gate', 'Direct payment right', 'Sub-subcontract approval']],
        [['Crew pulled off site', '10 days before finish,', 'demand for more money'], ['No bond or retention held;', 'no back-up crew; price', 'complaints missed early'], ['Bond + retention', 'No-stoppage clause', 'Back-up subcontractor pool']],
        [['Core driller leaves', 'own slurry water,', 'slows the work'], ['Scope not written', 'clearly; no step-in right', 'or penalty'], ['Scope matrix', 'Step-in clause (TBK 473/2)', 'Daily area handover']],
      ] },
    f3: { title: 'No documents, no payment: wage security built into the payment flow',
      steps: [['Measurement', 'and works check'], ['Quality / NCR', 'check'], ['DOCUMENT GATE', 'Payroll, bank slips,', 'SSI, timesheets'], ['Deductions', 'Bond · penalties', 'Step-in costs'], ['Approval', 'Site manager +', 'project manager'], ['Payment']],
      b1: ['Missing documents / unpaid wages:', 'payment is held; unpaid net wages are', 'deducted and paid into workers\u2019 accounts.'],
      b2: ['Payment order: workers\u2019 wages first', '(paid directly or proven by bank slip),', 'then the subcontractor\u2019s share.'] },
    f4: { title: 'Enforcement ladder: every step rests on a written record',
      steps: [['Verbal warning', '+ record'], ['Written', 'warning / NCR'], ['Formal notice'], ['Financial', 'sanction'], ['Step-in'], ['Termination']],
      sub: [['Same-day photos', '+ site diary'], ['E-mail + signed form,', 'deadline stated'], ['Notary / registered', 'e-mail, step-in warning'], ['Payment hold,', 'penalty deduction'], ['Work given to others,', 'cost + overhead'], ['Bond called,', 'extra cost recovered']],
      rule: 'Each step is heavier than the last and announced in advance. Steps can be skipped, never reversed.' },
  },
};

for (const [lang, t] of Object.entries(T)) {
  // Şekil 1: koz eğrisi
  {
    const W = 1000, H = 560, x0 = 90, x1 = 950, y0 = 80, y1 = 420;
    const X = (p) => x0 + (x1 - x0) * p / 100, Y = (v) => y1 - (y1 - y0) * v;
    const a = (p) => 0.42 + 0.48 * Math.exp(-p / 28), b = (p) => 0.06 + 0.84 * Math.exp(-p / 22);
    const path = (f) => 'M' + Array.from({ length: 101 }, (_, p) => `${X(p).toFixed(1)} ${Y(f(p)).toFixed(1)}`).join(' L');
    const area = path(a) + ' L' + Array.from({ length: 101 }, (_, i) => 100 - i).map((p) => `${X(p).toFixed(1)} ${Y(b(p)).toFixed(1)}`).join(' L') + 'Z';
    const f = t.f1;
    let s = lines(40, 46, [f.title], 22, C.ink, 'start', 700);
    s += `<path d="${area}" fill="rgba(95,224,211,.10)"/>`;
    s += `<path d="M${x0} ${y0 - 10}V${y1}H${x1 + 10}" fill="none" stroke="${C.line}" stroke-width="1.5"/>`;
    [0, 20, 40, 60, 80, 100].forEach((p) => { s += `<path d="M${X(p)} ${y1}v6" stroke="${C.line}"/>` + lines(X(p), y1 + 26, [String(p)], 14, C.dim); });
    [[0, f.marks[0]], [50, f.marks[1]], [90, f.marks[2]]].forEach(([p, m]) => { s += `<path d="M${X(p)} ${y0 - 10}V${y1}" stroke="${C.line}" stroke-dasharray="3 5"/>` + lines(X(p) + 10, y0 + 6, m, 14, C.dim, 'start'); });
    s += `<path d="${path(b)}" fill="none" stroke="${C.org}" stroke-width="4" stroke-dasharray="12 8" stroke-linecap="round"/>`;
    s += `<path d="${path(a)}" fill="none" stroke="${C.teal}" stroke-width="4.5" stroke-linecap="round"/>`;
    s += lines(X(52), Y(0.86), f.a1, 16, C.teal, 'start', 600) + `<path d="M${X(70)} ${Y(0.77)}L${X(85)} ${Y(a(85)) - 8}" stroke="${C.teal}" stroke-width="1.5" marker-end="url(#ah)"/>`;
    s += lines(X(56), Y(0.36), f.a2, 16, C.org, 'start', 600) + `<path d="M${X(73)} ${Y(0.27)}L${X(89)} ${Y(b(90)) - 8}" stroke="${C.org}" stroke-width="1.5" marker-end="url(#ah)"/>`;
    s += `<text transform="translate(44 ${(y0 + y1) / 2}) rotate(-90)" font-size="15" fill="${C.dim}" text-anchor="middle">${esc(f.y)}</text>` + lines((x0 + x1) / 2, y1 + 56, [f.x], 15, C.dim);
    s += `<path d="M150 512h44" stroke="${C.teal}" stroke-width="4.5"/>` + lines(206, 517, [f.l1], 15, C.ink, 'start');
    s += `<path d="M150 540h44" stroke="${C.org}" stroke-width="4" stroke-dasharray="12 8"/>` + lines(206, 545, [f.l2], 15, C.ink, 'start');
    fs.writeFileSync(OUT + `koz-egrisi-${lang}.svg`, svg(W, H + 10, s, f.title));
  }
  // Şekil 2: sorun → kök neden → kontrol
  {
    const W = 1000, f = t.f2, cols = [C.red, C.org, C.teal], bw = 280, gap = 50, x0 = 40, top = 120, bh = 120, vg = 26;
    let s = lines(40, 46, [f.title], 22, C.ink, 'start', 700);
    f.h.forEach((h, c) => { s += lines(x0 + c * (bw + gap) + bw / 2, 96, [h], 15, cols[c], 'middle', 700); });
    f.rows.forEach((row, r) => row.forEach((cell, c) => {
      const x = x0 + c * (bw + gap), y = top + r * (bh + vg);
      s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" fill="rgba(234,242,251,.04)" stroke="${cols[c]}" stroke-width="2"/>`;
      s += lines(x + bw / 2, y + bh / 2 - 16, cell, 16, C.ink);
      if (c < 2) s += `<path d="M${x + bw + 8} ${y + bh / 2}h${gap - 18}" stroke="${C.line}" stroke-width="3" marker-end="url(#ah)"/>`;
    }));
    const H = top + 3 * (bh + vg) + 14;
    fs.writeFileSync(OUT + `vakalar-${lang}.svg`, svg(W, H, s, f.title));
  }
  // Şekil 3: hakediş akışı
  {
    const W = 1000, H = 470, f = t.f3, n = 6, bw = 140, gap = 22, x0 = 40, y = 100, bh = 150;
    let s = lines(40, 46, [f.title], 22, C.ink, 'start', 700);
    f.steps.forEach((st, i) => {
      const x = x0 + i * (bw + gap), gate = i === 2, last = i === n - 1;
      const stroke = gate ? C.org : last ? C.teal : C.line;
      s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="12" fill="${gate ? 'rgba(255,168,119,.16)' : last ? 'rgba(95,224,211,.14)' : 'rgba(234,242,251,.05)'}" stroke="${stroke}" stroke-width="${gate || last ? 2.5 : 1.5}"/>`;
      s += lines(x + bw / 2, y + 36, [String(i + 1)], 20, gate ? C.org : last ? C.teal : C.dim, 'middle', 700);
      s += lines(x + bw / 2, y + 70, st, 14, C.ink, 'middle', gate ? 700 : 500);
      if (i < n - 1) s += `<path d="M${x + bw + 3} ${y + bh / 2}h${gap - 6}" stroke="${C.line}" stroke-width="2.5" marker-end="url(#ah)"/>`;
    });
    const gx = x0 + 2 * (bw + gap) + bw / 2, px = x0 + 5 * (bw + gap) + bw / 2;
    s += `<path d="M${gx} ${y + bh + 6}V${y + bh + 58}" stroke="${C.org}" stroke-width="2.5" marker-end="url(#ah)"/>`;
    s += `<rect x="${gx - 190}" y="${y + bh + 66}" width="380" height="100" rx="12" fill="rgba(255,168,119,.10)" stroke="${C.org}" stroke-width="2"/>` + lines(gx, y + bh + 104, f.b1, 14, C.ink, 'middle', 500);
    s += `<path d="M${px} ${y + bh + 6}V${y + bh + 58}" stroke="${C.teal}" stroke-width="2.5" marker-end="url(#ah)"/>`;
    s += `<rect x="${px - 200}" y="${y + bh + 66}" width="270" height="100" rx="12" fill="rgba(95,224,211,.10)" stroke="${C.teal}" stroke-width="2"/>` + lines(px - 65, y + bh + 104, f.b2, 14, C.ink, 'middle', 500);
    fs.writeFileSync(OUT + `hakedis-akisi-${lang}.svg`, svg(W, H, s, f.title));
  }
  // Şekil 4: yaptırım merdiveni
  {
    const W = 1000, H = 560, f = t.f4, n = 6, bw = 148, gap = 8, x0 = 40, base = 490, step = 58;
    const tone = ['rgba(180,210,240,.55)', 'rgba(180,210,240,.75)', C.teal, '#e8c15a', C.org, C.red];
    let s = lines(40, 46, [f.title], 22, C.ink, 'start', 700);
    f.steps.forEach((st, i) => {
      const x = x0 + i * (bw + gap), top = base - 110 - i * step;
      s += `<rect x="${x}" y="${top}" width="${bw}" height="${base - top}" rx="10" fill="rgba(234,242,251,.04)" stroke="${tone[i]}" stroke-opacity=".5"/>`;
      s += `<rect x="${x}" y="${top}" width="${bw}" height="58" rx="10" fill="${tone[i]}" fill-opacity=".22" stroke="${tone[i]}" stroke-width="2"/>`;
      s += lines(x + 14, top + (st.length > 1 ? 25 : 35), [String(i + 1)], 18, tone[i], 'start', 800);
      s += lines(x + 34, top + (st.length > 1 ? 25 : 35), st, 13.5, C.ink, 'start', 700, 1.2);
      s += lines(x + bw / 2, top + 84, f.sub[i], 13, C.dim);
    });
    s += lines(W - 40, base + 40, [f.rule], 14, C.dim, 'end', 400);
    fs.writeFileSync(OUT + `yaptirim-merdiveni-${lang}.svg`, svg(W, H, s, f.title));
  }
}
console.log('taseron-figs: 8 SVG yazıldı →', OUT);
