// No model-generated code or markup is executed. Model output only becomes validated plain text in src/data/seo-ek.json.
import { createHash } from 'node:crypto';

export const POLICY = Object.freeze({
  minImpressions: 30, highDemand: 100, lowCtr: 0.02, cooldownDays: 28,
  maxPerCategory: 5, maxPages: 12, maxSections: 4, maxFaq: 6, maxRelated: 5, donorsPerPage: 3
});

// Her kategorinin çözümü ayrıdır. ops: modelin değiştirebileceği alanlar; donors: başka sayfalardan iç bağlantı verilir.
export const CATEGORIES = Object.freeze({
  talep: { ad: 'Çok talep gören', cozum: 'içerik büyütme (yeni bölüm, soru-cevap), başlık/açıklama, iç bağlantı', ops: ['title', 'description', 'sections', 'faq'], donors: true },
  tiklanmiyor: { ad: 'Görünüyor ama tıklanmıyor', cozum: 'arama başlığı ve açıklamayı yeniden yazma', ops: ['title', 'description'], donors: false },
  yakin: { ad: 'İlk sayfaya yakın (11-30)', cozum: 'başlık/açıklama, kısa ek bölüm, iç bağlantı', ops: ['title', 'description', 'sections'], donors: true },
  uzak: { ad: 'Geride (30 sonrası)', cozum: 'konuyu derinleştirme (bölüm, soru-cevap) ve iç bağlantı', ops: ['sections', 'faq'], donors: true },
  iyi: { ad: 'İyi gidiyor', cozum: 'dokunulmaz', ops: [], donors: false },
  azveri: { ad: 'Veri az', cozum: 'beklenir', ops: [], donors: false }
});

export const day = date => new Date(date).toISOString().slice(0, 10);
export const shift = (date, days) => day(Date.parse(date) + days * 864e5);
export const sha256 = text => createHash('sha256').update(text).digest('hex');

export function categorize({ impressions, clicks, position }) {
  if (impressions < POLICY.minImpressions) return 'azveri';
  if (position > 30) return 'uzak';
  if (impressions >= POLICY.highDemand) return 'talep';
  if (position <= 15 && clicks / impressions < POLICY.lowCtr) return 'tiklanmiyor';
  if (position > 10) return 'yakin';
  return 'iyi';
}

// Sitedeki adres anahtarı: sondaki "/" olmadan ("/" kök için)
export function pageKey(url, origin = 'https://alikyazici.com') {
  try {
    const u = new URL(url);
    if (u.origin !== origin || u.search || u.hash) return null;
    return u.pathname.replace(/\/+$/, '') || '/';
  } catch { return null; }
}

const decode = s => s.replace(/&nbsp;/g, ' ').replace(/&shy;|\u00ad/g, '').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&amp;/g, '&');

// Derlenmiş sayfadan dil, başlık, açıklama ve ana metin. Her sayfa türü ve 7 dil aynı yoldan okunur.
export function parsePage(html) {
  if (/<meta name="robots" content="[^"]*noindex/.test(html) || /http-equiv="refresh"/.test(html)) return null;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1], description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const lang = html.match(/<html[^>]*\slang="?([a-z]{2})/)?.[1];
  const main = html.match(/<main\b[\s\S]*<\/main>/)?.[0];
  if (!title || !description || !lang || !main) return null;
  const plain = s => decode(s.replace(/<(script|style|svg|nav|template|button)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
  return { lang, title: decode(title), description: decode(description), h1: plain(main.match(/<h1\b[\s\S]*?<\/h1>/)?.[0] ?? ''), text: plain(main) };
}

export function selectCandidates(rows, pages, state, today) {
  const byKey = new Map();
  for (const row of rows) {
    const key = pageKey(row.keys?.[0]);
    if (!key || !pages.has(key)) continue;
    if (![row.impressions, row.clicks, row.position].every(Number.isFinite) || row.clicks < 0 || row.clicks > row.impressions || row.position < 1) continue;
    if (!byKey.has(key) || row.impressions > byKey.get(key).impressions) byKey.set(key, row);
  }
  const counts = Object.fromEntries(Object.keys(CATEGORIES).map(k => [k, 0]));
  let cooling = 0;
  const all = [];
  for (const [key, row] of byKey) {
    const category = categorize(row);
    counts[category]++;
    if (!CATEGORIES[category].ops.length) continue;
    const changed = state.pages?.[key]?.changedAt;
    if (changed && Date.parse(today) - Date.parse(changed) < POLICY.cooldownDays * 864e5) { cooling++; continue; }
    all.push({ key, category, url: row.keys[0], impressions: row.impressions, clicks: row.clicks, position: Math.round(row.position * 10) / 10 });
  }
  all.sort((a, b) => b.impressions - a.impressions);
  const taken = {}, candidates = [];
  for (const c of all) {
    if (candidates.length === POLICY.maxPages || (taken[c.category] ?? 0) === POLICY.maxPerCategory) continue;
    taken[c.category] = (taken[c.category] ?? 0) + 1;
    candidates.push(c);
  }
  return { candidates, counts, cooling, seen: byKey.size };
}

// İç bağlantı kaynakları: aynı dilde, başlık sözcükleri en çok örtüşen sayfalar (model seçmez)
const words = s => new Set(s.toLocaleLowerCase('tr').match(/[\p{L}\p{N}]{3,}/gu) ?? []);
export function pickDonors(key, pages, related, limit = POLICY.donorsPerPage) {
  const target = pages.get(key), want = words(`${target.h1} ${target.title.split(' — ')[0]}`);
  return [...pages].filter(([k, p]) => k !== key && p.lang === target.lang && k.split('/').length > 2 && (related[k]?.length ?? 0) < POLICY.maxRelated && !related[k]?.includes(key))
    .map(([k, p]) => [[...words(`${p.h1} ${p.title.split(' — ')[0]}`)].filter(w => want.has(w)).length, k])
    .filter(([score]) => score > 0).sort((a, b) => b[0] - a[0] || a[1].localeCompare(b[1])).slice(0, limit).map(([, k]) => k);
}

const str = (min, max) => ({ type: 'string', minLength: min, maxLength: max });
export const schema = {
  type: 'object', additionalProperties: false, required: ['changes'], properties: {
    changes: { type: 'array', maxItems: POLICY.maxPages, items: {
      type: 'object', additionalProperties: false, required: ['page'], properties: {
        page: { type: 'string' }, title: str(15, 70), description: str(60, 170),
        sections: { type: 'array', maxItems: 2, items: { type: 'object', additionalProperties: false, required: ['heading', 'paragraphs'],
          properties: { heading: str(8, 90), paragraphs: { type: 'array', minItems: 1, maxItems: 3, items: str(60, 700) } } } },
        faq: { type: 'array', maxItems: 3, items: { type: 'object', additionalProperties: false, required: ['q', 'a'], properties: { q: str(10, 140), a: str(40, 500) } } }
      }
    } }
  }
};

const BANNED = /https?:\/\/|www\.|[<>\[\]{}`*#|\x00-\x1f]|yapay zek|artificial intelligence|\bTL\b|\bTRY\b|toolbox|\bİSG\b|\bISG\b/i;
function exactKeys(obj, allowed) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj) || Object.keys(obj).some(x => !allowed.includes(x))) throw new Error('Unexpected output fields');
}
const digits = s => s.match(/\d+(?:[.,]\d+)*/g) ?? [];
function text(value, min, max, numbers) {
  if (typeof value !== 'string' || value.length < min || value.length > max || value.trim() !== value || BANNED.test(value)) throw new Error('Invalid text');
  if (digits(value).some(x => !numbers.has(x))) throw new Error('New numeric claim');
  return value;
}

// Bir sayfanın önerisi geçersizse yalnız o sayfa atlanır; diğerleri uygulanır.
export function applyPlan(plan, context, store, pages, today) {
  exactKeys(plan, ['changes']);
  if (!Array.isArray(plan.changes) || plan.changes.length > POLICY.maxPages) throw new Error('Too many changes');
  if (context.createdAt !== today) throw new Error('Stale context');
  const next = structuredClone(store), candidates = new Map(context.candidates.map(x => [x.key, x]));
  const titles = new Set([...pages.values()].map(p => p.title));
  const applied = [], rejected = [], done = new Set();
  for (const change of plan.changes) {
    const c = candidates.get(change?.page);
    if (!c || done.has(c.key)) throw new Error('Not an eligible candidate');
    done.add(c.key);
    try {
      exactKeys(change, ['page', 'title', 'description', 'sections', 'faq']);
      const ops = CATEGORIES[c.category].ops, page = pages.get(c.key), numbers = new Set(digits(`${page.title} ${page.description} ${page.text}`));
      const entry = structuredClone(next[c.key] ?? {}), fields = [];
      if (ops.includes('title') && change.title !== undefined && change.title !== page.title) {
        const title = text(change.title, 15, 70, numbers);
        if (titles.has(title) || [...titles].some(t => t.startsWith(`${title} — `))) throw new Error('Duplicate title');
        entry.title = title; titles.add(title); fields.push('başlık');
      }
      if (ops.includes('description') && change.description !== undefined && change.description !== page.description) {
        entry.description = text(change.description, 60, 170, numbers); fields.push('açıklama');
      }
      if (ops.includes('sections') && change.sections?.length) {
        const have = entry.sections ?? [];
        const add = change.sections.slice(0, 2).map(s => {
          exactKeys(s, ['heading', 'paragraphs']);
          if (!Array.isArray(s.paragraphs) || !s.paragraphs.length || s.paragraphs.length > 3) throw new Error('Invalid section');
          return { heading: text(s.heading, 8, 90, numbers), paragraphs: s.paragraphs.map(p => text(p, 60, 700, numbers)) };
        }).filter(s => !have.some(h => h.heading === s.heading) && !page.text.includes(s.paragraphs[0]));
        if (add.length && have.length < POLICY.maxSections) { entry.sections = [...have, ...add].slice(0, POLICY.maxSections); fields.push('yeni bölüm'); }
      }
      if (ops.includes('faq') && change.faq?.length) {
        const have = entry.faq ?? [];
        const add = change.faq.slice(0, 3).map(f => { exactKeys(f, ['q', 'a']); return { q: text(f.q, 10, 140, numbers), a: text(f.a, 40, 500, numbers) }; })
          .filter(f => !have.some(h => h.q === f.q));
        if (add.length && have.length < POLICY.maxFaq) { entry.faq = [...have, ...add].slice(0, POLICY.maxFaq); fields.push('soru-cevap'); }
      }
      const donors = CATEGORIES[c.category].donors ? c.donors ?? [] : [];
      let links = 0;
      for (const donor of donors) {
        const d = next[donor] ?? {}, related = d.related ?? [];
        if (!pages.has(donor) || related.some(r => r.h === c.key) || related.length >= POLICY.maxRelated) continue;
        next[donor] = { ...d, related: [...related, { h: c.key, ad: page.h1 || page.title.split(' — ')[0] }], changed: today }; links++;
      }
      if (links) fields.push(`${links} iç bağlantı`);
      if (!fields.length) continue;
      next[c.key] = { ...entry, ...(next[c.key]?.related ? { related: next[c.key].related } : {}), changed: today };
      applied.push({ ...c, fields });
    } catch (error) { rejected.push({ key: c.key, reason: error.message }); }
  }
  return { store: next, applied, rejected };
}

export async function queryRows(request, base, pageSize = 25000) {
  const rows = [];
  for (let startRow = 0; startRow < 250000; startRow += pageSize) {
    const data = await request({ ...base, rowLimit: pageSize, startRow });
    if (!Array.isArray(data.rows ?? [])) throw new Error('Invalid Search Console rows');
    rows.push(...(data.rows ?? []));
    if ((data.rows?.length ?? 0) < pageSize) return rows;
  }
  throw new Error('Pagination limit reached; refusing partial analysis');
}
