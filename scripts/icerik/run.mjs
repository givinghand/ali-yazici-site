// Haftalık yeni içerik: sitede olmayan ve aranan konuları bulur, 7 dilde yazar, denetler ve ekler.
// Kullanım: node scripts/icerik/run.mjs uret | commit      (önce site derlenmiş olmalı)
import { readFileSync, writeFileSync, readdirSync, mkdirSync, appendFileSync, rmSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { parsePage, queryRows, shift, day } from '../seo/core.mjs';
import { gsc } from '../seo/gsc.mjs';
import { DILLER, SINIR, PLAN_SEMA, TERIM_SEMA, YAZI_SEMA, DENETIM_SEMA, dilliSema, planiSuz, terimDizisi, cizimEtiketi, yaziMd, grup, sade } from './core.mjs';
import { svg, pngYaz, webpYaz } from './ciz.mjs';

const DATA = 'src/data/otomatik.json', STATE = 'scripts/icerik/state.json';
const json = p => JSON.parse(readFileSync(p, 'utf8'));
const save = (p, v) => writeFileSync(p, JSON.stringify(v, null, 1) + '\n');
const today = day(new Date()), basla = Date.now();
const summary = text => { console.log(text); if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + '\n\n'); };
const output = (k, v) => { if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `${k}=${v}\n`); };

let ardArda = 0;
// Claude aboneliği ile tek istek; araçlar kapalı, yalnız yapılandırılmış çıktı
function claude(talimat, veri, sema, model = 'sonnet') {
  const res = spawnSync('claude', ['-p', '--model', model, '--output-format', 'json', '--json-schema', JSON.stringify(sema), '--tools', '', '--permission-mode', 'dontAsk',
    '--disallowedTools', 'mcp__*', '--max-turns', '4', '--append-system-prompt', readFileSync(`scripts/icerik/${talimat}.txt`, 'utf8')],
  { input: `VERI:\n${JSON.stringify(veri)}`, encoding: 'utf8', maxBuffer: 64e6, timeout: 15 * 60e3 });
  let out;
  try { out = JSON.parse(res.stdout); } catch { out = null; }
  if (res.status !== 0 || !out || out.is_error || !out.structured_output) {
    ardArda++;
    throw new Error(`Claude isteği başarısız (${out?.subtype ?? res.status})`);
  }
  ardArda = 0;
  return out.structured_output;
}

function sayfalar() {
  const m = new Map();
  for (const f of readdirSync('dist', { recursive: true }).map(String)) {
    if (!f.endsWith('index.html')) continue;
    const key = '/' + f.replace(/\\/g, '/').replace(/\/?index\.html$/, '');
    if (/^\/(cv|og)(\/|$)/.test(key)) continue;
    const p = parsePage(readFileSync(`dist/${f}`, 'utf8'));
    if (p) m.set(key, p);
  }
  if (m.size < 100) throw new Error('Önce site derlenmeli');
  return m;
}

// Talep: karşılığı zayıf aramalar ve arama kutusu tamamlamaları
async function talep(pages) {
  const sorgular = [], oneriler = [];
  try {
    const { request } = await gsc();
    const end = shift(today, -2), rows = await queryRows(request, { startDate: shift(end, -27), endDate: end, dimensions: ['query', 'page'] });
    const best = new Map();
    for (const r of rows) { const o = best.get(r.keys[0]); if (!o || r.position < o.position) best.set(r.keys[0], r); }
    for (const [q, r] of best) {
      let key; try { key = new URL(r.keys[1]).pathname.replace(/\/+$/, '') || '/'; } catch { continue; }
      const p = pages.get(key), eksik = !p || sade(q).split(' ').filter(w => w.length > 2).some(w => !sade(`${p.title} ${p.h1}`).includes(w));
      if (eksik && r.position > 15) sorgular.push({ q, gosterim: r.impressions, sira: Math.round(r.position) });
    }
    sorgular.sort((a, b) => b.gosterim - a.gosterim);
  } catch (e) { summary(`Search Console okunamadı: ${/HTTP \d+/.exec(e.message)?.[0] ?? 'bağlantı hatası'}`); }
  const tohum = { tr: ['inşaatta', 'şantiyede', 'beton', 'temel', 'kalıp', 'demir', 'çatı', 'yalıtım', 'hakediş', 'metraj', 'ihale', 'iş programı', 'depo raf', 'ev yaparken', 'tadilat', 'ruhsat'], en: ['construction', 'concrete', 'formwork', 'progress payment', 'automated warehouse', 'site engineer'] };
  const kalip = { tr: ['', ' nasıl yapılır', ' nedir', ' hesabı'], en: ['', ' how to', ' what is'] };
  for (const [hl, list] of Object.entries(tohum)) for (const s of list) for (const ek of kalip[hl]) {
    try {
      const res = await fetch(`https://suggestqueries.google.com/complete/search?client=firefox&ie=utf-8&oe=utf-8&hl=${hl}&q=${encodeURIComponent(s + ek)}`, { signal: AbortSignal.timeout(10000) });
      if (res.ok) oneriler.push(...(await res.json())[1]);
    } catch { /* resmi olmayan servis; yoksa diğer kaynaklarla devam edilir */ }
  }
  return { sorgular: sorgular.slice(0, 250), oneriler: [...new Set(oneriler)].slice(0, 600) };
}

const denet = veri => claude('denetim', veri, DENETIM_SEMA);
const cevir = (tr, diller, sema) => claude('cevir', { diller, tr }, dilliSema(diller, sema));
const altYazi = c => `${c.baslik}: ${c.kutular.join(', ')}`;
const cizimYolu = (kok, id, lang) => `${kok}/${lang === 'tr' ? '' : lang + '/'}${id}`;

function terimUret(x, ctx) {
  const tr = claude('yaz', { tur: 'terim', ad: x.ad, neden: x.neden }, TERIM_SEMA);
  const d = denet({ tur: 'terim', icerik: tr });
  if (!d.uygun) return { red: d.sorunlar[0] };
  const diger = DILLER.slice(1), c = { tr, ...cevir(tr, diger, TERIM_SEMA) };
  const dil = Object.fromEntries(DILLER.map(l => [l, terimDizisi(c[l])]));
  const etiket = Object.fromEntries(DILLER.map(l => [l, cizimEtiketi(c[l].cizim)]));
  for (const l of DILLER) if (ctx.basliklar.has(sade(dil[l][1]))) throw new Error('Başlık sitede var');
  // İlgili terimler: aynı alt konudakiler
  const b = (ctx.altTerim.get(x.konu) ?? []).slice(0, 4);
  for (const l of DILLER) ctx.basliklar.add(sade(dil[l][1]));
  return { kayit: { id: x.id, en: x.en, konu: x.konu, g: grup(x.konu), b, tarih: today, dil }, etiket };
}

function yaziUret(x, ctx) {
  const tr = claude('yaz', { tur: 'yazi', baslik: x.ad, neden: x.neden }, YAZI_SEMA);
  const d = denet({ tur: 'yazi', icerik: tr });
  if (!d.uygun) return { red: d.sorunlar[0] };
  const c = { tr };
  for (const diller of [['en', 'de'], ['fr', 'es'], ['ar', 'ru']]) Object.assign(c, cevir(tr, diller, YAZI_SEMA));
  const dosyalar = [], cizimler = [], alt = [{}, {}], kisalar = {};
  for (const l of DILLER) {
    const et = (c[l].cizimler ?? []).slice(0, 2).map(cizimEtiketi);
    if (et.length < 2) throw new Error('2 çizim gerekli');
    const { baslik, md, kisa } = yaziMd(c[l], l, { date: today, tags: [x.konu.split('/')[1]] });
    if (ctx.basliklar.has(sade(baslik))) throw new Error('Başlık sitede var');
    kisalar[l] = kisa;
    dosyalar.push([`src/content/yazilar/${l === 'tr' ? '' : l + '/'}${x.id}.md`, md]);
    et.forEach((e, i) => { alt[i][l] = altYazi(e); cizimler.push([cizimYolu('public/gorseller/yazilar', `${x.id}-${i + 1}`, l), e, l]); });
  }
  const resim = alt.map((a, i) => ({ f: `${x.id}-${i + 1}`, w: 1600, h: 1040, alt: a }));
  return { kayit: { slug: x.id, en: x.en, yer: x.konu, tarih: today, resim }, dosyalar, cizimler, kisalar };
}

const yaz = (yol, icerik) => { mkdirSync(yol.slice(0, yol.lastIndexOf('/')), { recursive: true }); writeFileSync(yol, icerik); };

async function uret() {
  const pages = sayfalar(), data = json(DATA), state = json(STATE);
  const { TERIM_EN } = await import('../../src/data/adresler.ts');
  const { SOZLUK } = await import('../../src/data/sozluk-konu.ts');
  const { KONULAR, YERLER } = await import('../../src/data/kategoriler.ts');
  const konular = SOZLUK.filter(k => k.id !== 'malzeme').flatMap(k => k.alt.map(a => `${k.id}/${a.id}`));
  const yerler = KONULAR.flatMap(k => k.alt.map(a => `${k.id}/${a[0]}`));
  const trAd = [...pages].filter(([k]) => /^\/(sozluk|yazilar|sablonlar|araclar)\//.test(k)).map(([, p]) => p.h1);
  const basliklar = new Set([...pages.values()].flatMap(p => [sade(p.h1), sade(p.title.split(' — ')[0])]));
  const altTerim = new Map(SOZLUK.flatMap(k => k.alt.map(a => [`${k.id}/${a.id}`, a.t])));
  const d = await talep(pages);
  summary(`## Yeni içerik taraması\nKarşılığı zayıf arama: ${d.sorgular.length}, arama tamamlaması: ${d.oneriler.length}, mevcut sözlük terimi: ${Object.keys(TERIM_EN).length}.`);
  const red = state.red.map(x => x.id);
  const plan = claude('plan', { ...d, mevcutSayfalar: trAd, mevcutTerimIdleri: Object.keys(TERIM_EN), konular, yerler, elenenler: red }, PLAN_SEMA);
  const secim = planiSuz(plan, { ids: [...Object.keys(TERIM_EN), ...Object.keys(YERLER)], enIds: [...Object.values(TERIM_EN), ...data.yazilar.map(y => y.en)], adlar: trAd, red, konular, yerler });
  summary(`Seçilen aday: ${secim.yazilar.length} yazı, ${secim.terimler.length} terim.`);

  const ctx = { basliklar, altTerim }, eklenen = [], elenen = [], pngIsleri = [], webpIsleri = [];
  const altlar = Object.fromEntries(DILLER.map(l => [l, l === 'tr' ? 'src/data/sozluk-cizim.json' : `src/data/cizim-alt/${l}.json`]));
  // Önce yazılar (haftalık sınırlı), sonra terimler. Her öğe tüm dilleri hazır olunca yazılır.
  const sira = [...secim.yazilar.map(x => ['yazı', x]), ...secim.terimler.map(x => ['terim', x])];
  let kalan = 0;
  for (const [i, [tur, x]] of sira.entries()) {
    // Kota dolarsa ya da süre biterse biten içerik yayınlanır, kalanı sonraki hafta yeniden değerlendirilir
    if (ardArda >= 3 || Date.now() - basla > 4 * 3600e3) { kalan = sira.length - i; break; }
    try {
      const u = tur === 'yazı' ? yaziUret(x, ctx) : terimUret(x, ctx);
      if (u.red) { elenen.push(`${x.ad}: ${u.red}`); state.red.push({ id: x.id, tarih: today }); continue; }
      if (tur === 'yazı') {
        for (const [p, s] of u.dosyalar) yaz(p, s);
        for (const [p, e, l] of u.cizimler) { mkdirSync(p.slice(0, p.lastIndexOf('/')), { recursive: true }); webpIsleri.push([p, svg(e, l, 'yazi')]); }
        for (const l of DILLER) { const p = `src/data/kisa/${l}.json`; writeFileSync(p, `{\n${Object.entries({ ...json(p), ...u.kisalar[l] }).map(([k, v]) => `${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`); }
        data.yazilar.push(u.kayit);
      } else {
        for (const l of DILLER) {
          const yol = `public${cizimYolu('/sozluk', x.id, l)}`;
          yaz(`${yol}.svg`, svg(u.etiket[l], l));
          pngIsleri.push([`${yol}.png`, svg(u.etiket[l], l, 'paylasim')]);
          const a = json(altlar[l]); a[x.id] = altYazi(u.etiket[l]); save(altlar[l], a);
        }
        data.terimler.push(u.kayit);
      }
      eklenen.push([tur, x]);
      save(DATA, data);
    } catch (e) { elenen.push(`${x.ad}: ${e.message}`); }
  }
  await pngYaz(pngIsleri);
  await webpYaz(webpIsleri);
  save(STATE, state);
  summary([`### Eklenen: ${eklenen.filter(e => e[0] === 'yazı').length} yazı, ${eklenen.filter(e => e[0] === 'terim').length} terim (7 dil)`,
    ...eklenen.map(([t, x]) => `- ${t}: ${x.ad} — ${t === 'yazı' ? `/yazilar/${x.id}/` : `/sozluk/${x.id}/`} (${x.neden})`),
    ...(elenen.length ? ['', '### Eklenmeyen', ...elenen.map(e => `- ${e}`)] : []),
    ...(kalan ? [`Kota ya da süre nedeniyle ${kalan} aday sonraki çalışmaya kaldı.`] : [])].join('\n'));
  output('changed', eklenen.length ? 'true' : 'false');
  if (ardArda >= 3 && !eklenen.length) throw new Error('Claude isteği başarısız (kota ya da yetki)');
}

function commit() {
  const git = (...a) => execFileSync('git', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  if (!process.env.GH_TOKEN) throw new Error('Missing GitHub token');
  const auth = 'http.extraHeader=Authorization: Basic ' + Buffer.from(`x-access-token:${process.env.GH_TOKEN}`).toString('base64');
  git('config', 'user.name', 'github-actions[bot]');
  git('config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com');
  git('add', '--', DATA, STATE, 'src/data/sozluk-cizim.json', 'src/data/cizim-alt', 'src/data/kisa', 'src/content/yazilar', 'public/sozluk', 'public/gorseller/yazilar', 'public/og');
  if (!git('diff', '--cached', '--name-only')) return;
  git('commit', '-m', `İçerik: ${today}`);
  git('checkout', '--', '.');
  git('clean', '-qfd', 'public');
  git('-c', auth, 'pull', '--rebase', 'origin', 'main');
  git('-c', auth, 'push', 'origin', 'HEAD:main');
  summary('Yeni sayfalar kaydedildi; Yayınla iş akışı siteyi yayımlayacak.');
}

try {
  const k = process.argv[2];
  if (k === 'uret') await uret();
  else if (k === 'commit') commit();
  else throw new Error('Expected uret or commit');
} catch (e) {
  console.error(/^(Claude isteği|Önce site|Missing)/.test(e.message) ? e.message : `İçerik adımı başarısız: ${e.code ?? e.name}`);
  process.exitCode = 1;
}
