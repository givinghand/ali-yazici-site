// Süre bölümünün ekranı: proje süresi kırılımı, zamansal sapma ve il hava arşivi. Hesap src/lib/asrs-sure.js içinde.
import { sureAnaliz, havaGunleri, KAYIP } from '../lib/asrs-sure.js';
import { KABUL_MAP } from '../data/asrs-kabuller.js';
import { BOLGE_IL } from '../data/bolge-endeks.js';

type Kur = { EN: boolean; el: (n: string) => any; parse: (s: string) => any; numStr: (v: any) => string; getJSON: (n: string) => Promise<any>; yenile: () => void };
const ORAN = [...KAYIP.map((x: any) => x[0]), 'telafi'] as string[];
const NEDEN: [string, string, string][] = [['yagis', 'Yağış', 'Rain'], ['ruzgar', 'Rüzgâr', 'Wind'], ['soguk', 'Don', 'Frost']];

export function sureKur({ EN, el, parse, numStr, getJSON, yenile }: Kur) {
  const Tr = (tr: string, en: string) => (EN ? en : tr), dil = EN ? 'en-GB' : 'tr-TR';
  const box = document.getElementById('sz-out')!;
  const isN = (v: any): v is number => typeof v === 'number' && Number.isFinite(v);
  const n0 = new Intl.NumberFormat(dil, { maximumFractionDigits: 0 }), n1 = new Intl.NumberFormat(dil, { maximumFractionDigits: 1 });
  const f0 = (v: number) => n0.format(v), f1 = (v: number) => n1.format(v);
  const pc = (v: number) => (EN ? `${f1(v)}%` : `%${f1(v)}`);
  const ayK = (m: number) => new Date(Date.UTC(2024, m - 1, 1)).toLocaleDateString(dil, { month: 'short', timeZone: 'UTC' });
  const ayU = (m: number) => new Date(Date.UTC(2024, m - 1, 1)).toLocaleDateString(dil, { month: 'long', timeZone: 'UTC' });
  const gunS = (t: string) => new Date(`${t}T00:00:00Z`).toLocaleDateString(dil, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const ayYil = (t: string) => new Date(`${t}T00:00:00Z`).toLocaleDateString(dil, { month: 'short', year: 'numeric', timeZone: 'UTC' });
  const sonraki = () => { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() + 1); return { yil: d.getFullYear(), ay: d.getMonth() + 1 }; };
  const plaka = (il?: string) => (il ? (BOLGE_IL as any[]).findIndex((r) => r[0] === il) + 1 : 0);
  const arsiv: Record<number, any> = {}; // undefined: istenmedi, null: yükleniyor, false: alınamadı
  let son: any = null, gunler: any[] = [];

  const oku = () => ({ ay: Number(el('sz:ay').value) || null, yil: Number(el('sz:yil').value) || null, alan: el('sz:alan').value, ...Object.fromEntries(ORAN.map((k) => [k, parse(el(`sz:${k}`).value)])) });
  function yaz(o: any) {
    el('sz:ay').value = o?.ay ? String(o.ay) : ''; el('sz:yil').value = o?.yil ? String(o.yil) : ''; el('sz:alan').value = o?.alan || '';
    for (const k of ORAN) el(`sz:${k}`).value = numStr(o?.[k]);
  }

  function ciz(R: any, S: any) {
    const il = S.lok?.proje?.il, p = plaka(il), v = sonraki(), o = { ...S.surec };
    for (const k of ORAN) el(`sz:${k}`).placeholder = S.kutuphane !== false ? f1((KABUL_MAP as any)[`T.${k}`].deger) : Tr('girilmedi', 'not entered');
    // Yalnız ay seçilirse o ayın ilk gelecek tarihi, yalnız yıl seçilirse sonraki takvim ayı kullanılır
    o.ay = o.ay || v.ay; o.yil = o.yil || (o.ay >= v.ay ? v.yil : v.yil + 1);
    if (p && arsiv[p] === undefined) { arsiv[p] = null; getJSON(`hava/${String(p).padStart(2, '0')}.json`).then((h) => { arsiv[p] = h || false; yenile(); }); }
    const H = p ? arsiv[p] : null;
    const A: any = sureAnaliz(R, S, o, H || null);
    son = A ? { A, H: H || null, il, o } : null;
    const yan = (k: string, t: string) => { const d = document.querySelector(`[data-o="${k}"]`); if (d) d.textContent = t; };
    yan('tProje', A ? `${f1(A.P)} ${Tr('ay', 'months')}` : '—');
    yan('tBek', A && (A.hava || !A.acik) ? `${f1(A.beklenen)} ${Tr('ay', 'months')}` : '—');
    if (!A) { box.innerHTML = `<p class="dim">${Tr('Ana parametreler girilince görünür.', 'Shown once the main parameters are entered.')}</p>`; return; }
    const acik = [...box.querySelectorAll<HTMLDetailsElement>('details[open]')].map((d) => d.dataset.d);
    const yz = (x: number) => `${((x / A.P) * 100).toFixed(2)}%`;
    const bar = (x: any, c: string) => `<span class="sz-i"><i class="${c}" style="left:${yz(x.bas)};width:${yz(x.ay)}" data-tip="${EN ? x.en : x.tr}|${f1(x.ay)} ${Tr('ay', 'months')} · ${Tr(`${f1(x.bas)}. aydan ${f1(x.son)}. aya`, `month ${f1(x.bas)} to ${f1(x.son)}`)}"></i></span>`;
    const sat = (x: any, c: string) => `<div class="sz-r ${c}"><span>${EN ? x.en : x.tr}</span><b>${f1(x.ay)} ${Tr('ay', 'mo')}</b>${bar(x, c)}</div>`;
    const W = A.hava, havaYok = !p ? Tr('Hava kaybı için <a href="#s-lok">proje ilini seçin</a>.', 'For the weather loss, <a href="#s-lok">select the province</a>.') : H === false ? Tr('Hava arşivi alınamadı.', 'The weather archive could not be loaded.') : !H ? Tr('Hava arşivi yükleniyor…', 'Loading the weather archive…') : '';
    const adim = A.P > 30 ? 6 : A.P > 14 ? 3 : 1, N = Math.ceil(A.P - 1e-9);
    const eksen = `<div class="sz-x">${Array.from({ length: N }, (_, i) => (i % adim ? '' : `<span style="left:${yz(i)}">${ayK(((o.ay - 1 + i) % 12) + 1)}${i === 0 || (o.ay - 1 + i) % 12 < adim ? ` ’${String(o.yil + Math.floor((o.ay - 1 + i) / 12)).slice(2)}` : ''}</span>`)).join('')}</div>`;
    const enY = W ? Math.max(4, Math.ceil(Math.max(...W.aylar.map((a: any) => a.kayip)) / 2) * 2) : 0;
    const kolon = W && A.acik ? `<div class="sz-h"><p>${Tr(`Hava nedeniyle çalışılamayan gün, çelik montaj ayları (${H.ist})`, `Days lost to weather, steel erection months (${H.ist})`)}</p>
      <div class="sz-lg">${NEDEN.map(([k, a, e]) => `<span><i class="n-${k}"></i>${EN ? e : a}</span>`).join('')}</div>
      <div class="sz-k"><em style="bottom:100%">${enY}</em><em style="bottom:50%">${enY / 2}</em>${W.aylar.map((a: any) => `<span style="left:${yz(a.i)};width:${yz(Math.min(1, A.P - a.i))}" data-tip="${ayU(a.m)}|${a.pay > 0 ? `${f1(a.kayip)} ${Tr('gün kayıp', 'days lost')}: ${NEDEN.map(([k, t, e]) => `${(EN ? e : t).toLocaleLowerCase(dil)} ${f1(a[k])}`).join(', ')}` : Tr('çelik montaj yok', 'no steel erection')}">${NEDEN.map(([k]) => (a[k] > 0.05 ? `<i class="n-${k}" style="height:${((a[k] / enY) * 100).toFixed(1)}%"></i>` : '')).join('')}</span>`).join('')}</div>${eksen}</div>` : '';
    const tr = (x: any) => `<tr><td>${EN ? x.en : x.tr}${x.k === 'hava' ? `<small>${!A.acik ? Tr('Çelik montaj kapalı binada; hava kaybı sayılmadı.', 'Steel erection is indoors; no weather loss counted.') : W ? Tr(`3 yıllık kayıtta ${f0(W.enAz)}–${f0(W.enCok)} gün`, `${f0(W.enAz)}–${f0(W.enCok)} days across the 3 recorded years`) : havaYok}</small>` : ''}</td><td>${isN(x.pay) ? pc(x.pay) : isN(x.gun) && x.gun ? pc((x.gun / A.isGun) * 100) : '—'}</td><td>${isN(x.gun) ? f0(x.gun) : '—'}</td></tr>`;
    let ipucu = '';
    if (A.secenek && Math.max(...A.secenek.map((x: any) => x.gun)) - Math.min(...A.secenek.map((x: any) => x.gun)) >= 3) {
      const s = [...A.secenek].sort((a: any, b: any) => a.gun - b.gun), iyi = s[0], kotu = s[11];
      ipucu = `<p class="sz-n">${Tr(`Proje ${ayU(iyi.m)} ayında başlarsa hava kaybı en az (${f0(iyi.gun)} gün), ${ayU(kotu.m)} ayında başlarsa en çok (${f0(kotu.gun)} gün) olur. Seçili başlangıçta ${f0(W.ort)} gün.`, `Starting the project in ${ayU(iyi.m)} gives the smallest weather loss (${f0(iyi.gun)} days), ${ayU(kotu.m)} the largest (${f0(kotu.gun)}). The selected start gives ${f0(W.ort)}.`)}</p>`;
    }
    const eksikHava = A.acik && !W;
    box.innerHTML = `
      <div class="sz-t">
        <div><small>${Tr('Proje süresi', 'Project duration')}</small><b>${f1(A.P)} ${Tr('ay', 'months')}</b><span>${ayYil(`${o.yil}-${String(o.ay).padStart(2, '0')}-01`)} – ${ayYil(A.bitis.plan)}</span></div>
        <div><small>${Tr('Öngörülen gecikme', 'Expected delay')}</small><b class="u">+${f0(A.net)} ${Tr('iş günü', 'working days')}</b><span>${eksikHava ? Tr('hava kaybı hariç', 'excluding weather') : `≈ ${f1(A.netAy)} ${Tr('ay', 'months')}`}</span></div>
        <div><small>${Tr('Beklenen bitiş', 'Expected completion')}</small><b>${ayYil(A.bitis.beklenen)}</b><span>${Tr('toplam', 'total')} ${f1(A.beklenen)} ${Tr('ay', 'months')}</span></div>
      </div>
      ${A.uyum ? '' : `<p class="sz-n bad">${Tr('Proje süresi çelik montaj süresinden kısa girildi; süreleri kontrol edin.', 'The project duration entered is shorter than the steel erection duration; check both.')}</p>`}
      <div class="sz-g">${sat({ tr: 'Toplam proje süresi', en: 'Total project duration', bas: 0, son: A.P, ay: A.P }, 'c-top')}${A.liste.map((g: any) => sat(g, 'c-ana') + g.alt.map((x: any) => sat(x, 'c-alt')).join('')).join('')}${eksen}${kolon}</div>
      <table class="sz-s"><thead><tr><th>${Tr('Zamansal sapma', 'Schedule variance')}</th><th>${Tr(`${f0(A.isGun)} iş gününün payı`, `Share of ${f0(A.isGun)} days`)}</th><th>${Tr('İş günü', 'Days')}</th></tr></thead>
        <tbody>${A.satir.map(tr).join('')}</tbody>
        <tfoot><tr><td>${Tr('Toplam kayıp', 'Total loss')}</td><td>${pc((A.brut / A.isGun) * 100)}</td><td>${f0(A.brut)}</td></tr>
        <tr><td>${Tr('Pazar mesaisi ve ek ekiple kapatılan', 'Recovered by Sunday work and extra crews')}</td><td>${pc(A.telafiPay)}</td><td>−${f0(A.telafi)}</td></tr>
        <tr class="t"><td>${Tr('Bitişe yansıyan gecikme', 'Delay to completion')}</td><td>≈ ${f1(A.netAy)} ${Tr('ay', 'mo')}</td><td>+${f0(A.net)}</td></tr></tfoot></table>
      ${ipucu}
      ${H ? `<details class="sz-d" data-d="ay"><summary>${Tr('Ay ay hava kaydı', 'Weather record by month')}</summary><div class="sz-w"><table><thead><tr><th>${Tr('Ay', 'Month')}</th><th>${Tr('Yağış, mm', 'Rain, mm')}</th><th>${Tr('Yağışlı gün', 'Rainy days')}</th><th>${Tr('Rüzgârlı gün', 'Windy days')}</th><th>${Tr('Donlu gün', 'Frost days')}</th><th>${Tr('Kayıp gün', 'Days lost')}</th></tr></thead><tbody>${W.aylar.map((a: any) => `<tr class="${a.pay > 0 ? '' : 'y'}"><td>${ayK(a.m)} ${o.yil + Math.floor((o.ay - 1 + a.i) / 12)}</td><td>${f0(a.mm)}</td><td>${f0(a.yagisli)}</td><td>${f0(a.ruzgarli)}</td><td>${f0(a.donlu)}</td><td>${A.acik && a.pay > 0 ? f1(a.kayip) : '—'}</td></tr>`).join('')}</tbody></table></div>
        <p class="sz-n">${Tr('Her ayın değeri, aynı ayın üç yıllık ortalamasıdır. Yağışlı gün en az 1 mm, rüzgârlı gün en az 10 m/s. Soluk satırlarda çelik montaj yoktur.', 'Each value is the three-year average of that month. A rainy day has at least 1 mm, a windy day at least 10 m/s. Faded rows have no steel erection.')}</p></details>
      <details class="sz-d" data-d="gun"><summary>${Tr('Gün gün arşiv', 'Day-by-day archive')}</summary><div class="sz-lg">${NEDEN.map(([k, a, e]) => `<span><i class="n-${k}"></i>${EN ? e : a}</span>`).join('')}<span>${Tr('uzun çizgi tam gün, kısa çizgi yarım gün kayıp', 'tall bar: full day lost, short bar: half day')}</span></div><div class="sz-a"></div></details>
      <p class="sz-n">${Tr(`Yağış ve sıcaklık: ${H.ist}${H.komsu ? ' (en yakın komşu il istasyonu)' : ''}. Rüzgâr: ${H.rist}${H.acik ? ' havalimanı' : ' il istasyonu; açık arazide daha yüksek olabilir'}. NOAA günlük istasyon kayıtları, Eylül 2022 – Ağustos 2025.`, `Rain and temperature: ${H.ist}${H.komsu ? ' (nearest station in a neighbouring province)' : ''}. Wind: ${H.rist}${H.acik ? ' airport' : ' city station; open sites can be windier'}. NOAA daily station records, September 2022 – August 2025.`)} <a href="#kab-T.yagTam">${Tr('Kayıp gün sınırları', 'Lost-day limits')}</a></p>` : ''}`;
    acik.forEach((d) => box.querySelector(`details[data-d="${d}"]`)?.setAttribute('open', ''));
    gunler = []; arsivCiz();
  }

  // Gün gün arşiv yalnız açılınca çizilir: her satır bir arşiv yılı
  function arsivCiz() {
    const d = box.querySelector<HTMLDetailsElement>('details[data-d="gun"]'), a = d?.querySelector('.sz-a');
    if (!d?.open || !a || a.childElementCount || !son?.H) return;
    const G = havaGunleri(son.H) as any[], yil: any[][] = [];
    for (const g of G) { if (g.tarih.endsWith('-09-01') || !yil.length) yil.push([]); yil.at(-1)!.push(g); }
    gunler = yil;
    a.innerHTML = yil.map((L, i) => `<div><b>${ayYil(L[0].tarih)} – ${ayYil(L.at(-1).tarih)}</b><svg viewBox="0 0 ${L.length} 30" preserveAspectRatio="none" data-y="${i}">${L.map((g, x) => (g.kayip ? `<rect class="n-${g.neden}" x="${x}" width="1" y="${30 - 30 * g.kayip}" height="${30 * g.kayip}"/>` : '')).join('')}</svg></div>`).join('') + `<div class="sz-x">${Array.from({ length: 12 }, (_, i) => `<span style="left:${(i / 12) * 100}%">${ayK(((8 + i) % 12) + 1)}</span>`).join('')}</div>`;
  }
  box.addEventListener('toggle', arsivCiz, true);

  // Üzerine gelince ayrıntı
  const ip = document.createElement('div'); ip.className = 'sz-ip'; ip.hidden = true; box.parentElement!.append(ip);
  const goster = (e: PointerEvent) => {
    const t = e.target as Element; let bas = '', alt = '';
    const s = t.closest<SVGElement>('svg[data-y]');
    if (s) {
      const L = gunler[Number(s.dataset.y)], r = s.getBoundingClientRect(), g = L?.[Math.min(L.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * L.length)))];
      if (g) { bas = gunS(g.tarih); alt = g.olcum ? [isN(g.y) ? `${f1(g.y)} mm` : '', isN(g.r) ? `${Tr('rüzgâr', 'wind')} ${f1(g.r)} m/s` : '', isN(g.a) && isN(g.u) ? `${g.a} / ${g.u} °C` : ''].filter(Boolean).join(' · ') : Tr('ölçüm yok', 'no record'); }
    } else { const d = t.closest<HTMLElement>('[data-tip]'); if (d) [bas, alt] = d.dataset.tip!.split('|'); }
    ip.hidden = !bas; if (!bas) return;
    const b = document.createElement('b'), y = document.createElement('span'); b.textContent = bas; y.textContent = alt; ip.replaceChildren(b, y);
    const k = box.parentElement!.getBoundingClientRect(), g = ip.offsetWidth;
    ip.style.left = `${Math.max(0, Math.min(k.width - g, e.clientX - k.left - g / 2))}px`; ip.style.top = `${e.clientY - k.top - ip.offsetHeight - 14}px`;
  };
  box.addEventListener('pointermove', goster); box.addEventListener('pointerdown', goster); box.addEventListener('pointerleave', () => (ip.hidden = true));

  // Excel sayfası: [tür, hücreler]; tür: b başlık, s satır
  function tablo(): [string, any[]][] {
    if (!son) return [];
    const { A, H, il, o } = son, W = A.hava, r1 = (v: number) => Math.round(v * 10) / 10, T: [string, any[]][] = [];
    T.push(['b', [Tr('Proje süresi', 'Project duration'), Tr('Süre (ay)', 'Duration (months)'), Tr('Başlangıç (ay)', 'Start (month)'), Tr('Bitiş (ay)', 'End (month)')]], ['s', [Tr('Toplam proje süresi', 'Total project duration'), r1(A.P), 0, r1(A.P)]]);
    for (const g of A.liste) { T.push(['s', [EN ? g.en : g.tr, r1(g.ay), r1(g.bas), r1(g.son)]]); for (const x of g.alt) T.push(['s', [`   ${EN ? x.en : x.tr}`, r1(x.ay), r1(x.bas), r1(x.son)]]); }
    T.push(['s', []], ['b', [Tr('Zamansal sapma', 'Schedule variance'), Tr('İş günü', 'Working days'), Tr('Pay (%)', 'Share (%)'), '']]);
    for (const x of A.satir) T.push(['s', [EN ? x.en : x.tr, isN(x.gun) ? r1(x.gun) : null, isN(x.gun) ? r1((x.gun / A.isGun) * 100) : null, isN(x.gun) ? '' : Tr('il seçilmedi', 'no province')]]);
    T.push(['s', [Tr('Toplam kayıp', 'Total loss'), r1(A.brut), r1((A.brut / A.isGun) * 100)]], ['s', [Tr('Pazar mesaisi ve ek ekiple kapatılan', 'Recovered by Sunday work and extra crews'), -r1(A.telafi), r1(A.telafiPay)]], ['s', [Tr('Bitişe yansıyan gecikme', 'Delay to completion'), r1(A.net)]],
      ['s', [Tr('Planlanan bitiş', 'Planned completion'), gunS(A.bitis.plan)]], ['s', [Tr('Beklenen bitiş', 'Expected completion'), gunS(A.bitis.beklenen)]]);
    if (W && H) {
      T.push(['s', []], ['b', [`${Tr('Hava kaydı', 'Weather record')}: ${il}, ${H.ist}`, Tr('Yağış (mm)', 'Rain (mm)'), Tr('Rüzgârlı gün', 'Windy days'), Tr('Kayıp gün', 'Days lost')]]);
      for (const a of W.aylar) T.push(['s', [`${ayU(a.m)} ${o.yil + Math.floor((o.ay - 1 + a.i) / 12)}`, r1(a.mm), r1(a.ruzgarli), A.acik ? r1(a.kayip) : 0]]);
      T.push(['s', [Tr('Kaynak: NOAA günlük istasyon kayıtları, Eylül 2022 – Ağustos 2025', 'Source: NOAA daily station records, September 2022 – August 2025')]]);
    }
    return T;
  }
  return { oku, yaz, ciz, tablo };
}
