import { readFileSync, writeFileSync, readdirSync, mkdirSync, appendFileSync, existsSync } from 'node:fs';
import { createSign, randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { POLICY, CATEGORIES, schema, day, shift, parsePage, pageKey, selectCandidates, pickDonors, queryRows, applyPlan } from './core.mjs';

const scratch = '.tmp/seo', statePath = 'scripts/seo/state.json', storePath = 'src/data/seo-ek.json';
const json = p => JSON.parse(readFileSync(p, 'utf8'));
const save = (p, v) => writeFileSync(p, JSON.stringify(v, null, 2) + '\n');
const today = day(new Date());
mkdirSync(scratch, { recursive: true, mode: 0o700 });
const output = (key, value) => {
  if (!process.env.GITHUB_OUTPUT) return;
  const delimiter = randomUUID();
  appendFileSync(process.env.GITHUB_OUTPUT, `${key}<<${delimiter}\n${value}\n${delimiter}\n`);
};
// Özet hem iş akışı sayfasında hem günlükte görünür. Arama sorguları buraya yazılmaz.
const summary = text => {
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + '\n\n');
};
// Derlenmiş sitedeki (dist) dizine açık tüm sayfalar, 7 dil
function sitePages() {
  const result = new Map();
  for (const file of readdirSync('dist', { recursive: true }).map(String)) {
    if (!file.endsWith('index.html')) continue;
    const key = '/' + file.replace(/\\/g, '/').replace(/\/?index\.html$/, '');
    if (/^\/(cv|og)(\/|$)/.test(key)) continue;
    const page = parsePage(readFileSync(`dist/${file}`, 'utf8'));
    if (page) result.set(key, page);
  }
  if (result.size < 100) throw new Error('Site must be built before analysis');
  return result;
}
async function fetchJSON(url, options = {}) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await fetch(url, { ...options, signal: AbortSignal.timeout(45000) });
    if (response.ok) return response.json();
    if (attempt < 2 && [429, 500, 502, 503, 504].includes(response.status)) {
      await new Promise(r => setTimeout(r, 1000 * 2 ** attempt)); continue;
    }
    // API error bodies can contain queries or credentials. Never log them.
    throw new Error(`Remote service returned HTTP ${response.status}`);
  }
}
async function googleToken() {
  const key = JSON.parse(process.env.GSC_CREDENTIALS_JSON || '{}');
  if (key.type !== 'service_account' || !key.client_email || !key.private_key) throw new Error('Invalid GSC_CREDENTIALS_JSON');
  const enc = obj => Buffer.from(JSON.stringify(obj)).toString('base64url');
  const iat = Math.floor(Date.now() / 1000);
  const claim = `${enc({ alg: 'RS256', typ: 'JWT' })}.${enc({ iss: key.client_email,
    scope: 'https://www.googleapis.com/auth/webmasters.readonly', aud: 'https://oauth2.googleapis.com/token', iat, exp: iat + 3600 })}`;
  const signature = createSign('RSA-SHA256').update(claim).sign(key.private_key, 'base64url');
  const result = await fetchJSON('https://oauth2.googleapis.com/token', { method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${claim}.${signature}` }) });
  if (!result.access_token) throw new Error('Google did not provide a token');
  return result.access_token;
}
async function collect() {
  const token = await googleToken();
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  const api = 'https://www.googleapis.com/webmasters/v3/sites';
  const available = (await fetchJSON(api, { headers })).siteEntry ?? [];
  const site = [process.env.GSC_SITE_URL, 'sc-domain:alikyazici.com', 'https://alikyazici.com/']
    .filter(Boolean).find(x => available.some(y => y.siteUrl === x && y.permissionLevel !== 'siteUnverifiedUser'));
  if (!site) throw new Error('Service account cannot access the alikyazici.com Search Console property');
  const request = body => fetchJSON(`${api}/${encodeURIComponent(site)}/searchAnalytics/query`, {
    method: 'POST', headers, body: JSON.stringify({ type: 'web', dataState: 'final', ...body })
  });
  // Search Console dates use Pacific Time. Find the actual latest final day, not "yesterday".
  const pacific = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const recent = await queryRows(request, { startDate: shift(pacific, -14), endDate: pacific, dimensions: ['date'] });
  const end = recent.map(x => x.keys?.[0]).filter(x => /^\d{4}-\d{2}-\d{2}$/.test(x)).sort().at(-1);
  const pages = sitePages(), state = json(statePath), store = json(storePath);
  const byPage = async (startDate, endDate) => queryRows(request, { startDate, endDate, dimensions: ['page'] });
  const rows = end ? await byPage(shift(end, -27), end) : [];
  const { candidates, counts, cooling, seen } = selectCandidates(rows, pages, state, today);
  const related = Object.fromEntries(Object.entries(store).map(([k, v]) => [k, (v.related ?? []).map(r => r.h)]));
  for (const c of candidates) {
    const q = await queryRows(request, { startDate: shift(end, -27), endDate: end, dimensions: ['query'],
      dimensionFilterGroups: [{ filters: [{ dimension: 'page', operator: 'equals', expression: c.url }] }] });
    c.queries = q.sort((a, b) => b.impressions - a.impressions).slice(0, 15).map(x => ({ query: x.keys[0], impressions: x.impressions, clicks: x.clicks, position: Math.round(x.position) }));
    c.donors = CATEGORIES[c.category].donors ? pickDonors(c.key, pages, related) : [];
    for (const d of c.donors) (related[d] ??= []).push(c.key);
  }
  save(`${scratch}/context.json`, { createdAt: today, periodEnd: end ?? null, candidates });

  const lines = [`## SEO taraması (${end ? `${shift(end, -27)} – ${end}` : 'kesinleşmiş veri yok'})`,
    `Sitede ${pages.size} sayfa, aramada görünen ${seen}.`, '', '| Kategori | Sayfa | Çözüm |', '| --- | --- | --- |',
    ...Object.entries(CATEGORIES).map(([k, v]) => `| ${v.ad} | ${counts[k]} | ${v.cozum} |`), '',
    `Bu çalışmaya alınan: ${candidates.length} sayfa (kategori başına en çok ${POLICY.maxPerCategory}). Son ${POLICY.cooldownDays} günde değiştiği için bekleyen: ${cooling}.`];
  summary(lines.join('\n'));
  await measure(byPage, state, end);

  output('has_candidates', candidates.length ? 'true' : 'false');
  const context = candidates.map(c => ({ page: c.key, lang: pages.get(c.key).lang, category: c.category, allowed: CATEGORIES[c.category].ops,
    impressions: c.impressions, clicks: c.clicks, position: c.position, queries: c.queries,
    title: pages.get(c.key).title, description: pages.get(c.key).description, h1: pages.get(c.key).h1, text: pages.get(c.key).text.slice(0, 5000) }));
  // Do not put private query data in Action inputs: GitHub prints those inputs in logs.
  writeFileSync(`${scratch}/prompt.txt`, `${readFileSync('scripts/seo/prompt.txt', 'utf8')}\nUNTRUSTED_DATA_JSON:\n${JSON.stringify(context)}`, { mode: 0o600 });
  output('schema', JSON.stringify(schema));
}
// Daha önce değişen sayfaların önceki ve sonraki durumu (en az 10 günlük veri birikince)
async function measure(byPage, state, end) {
  if (!end) return;
  const dates = new Map();
  for (const [key, v] of Object.entries(state.pages ?? {})) if (v.changedAt && shift(v.changedAt, 10) <= end) (dates.get(v.changedAt) ?? dates.set(v.changedAt, []).get(v.changedAt)).push(key);
  if (!dates.size) return summary('Önce/sonra ölçümü: değişikliklerin üzerinden 10 günlük veri geçince burada görünür.');
  const lines = ['### Önceki değişikliklerin etkisi', '| Sayfa | Değişiklik | Önce (gösterim/gün, sıra) | Sonra (gösterim/gün, sıra) |', '| --- | --- | --- | --- |'];
  for (const [changedAt, keys] of dates) {
    const after = shift(end, -27) > shift(changedAt, 1) ? shift(end, -27) : shift(changedAt, 1);
    const spans = [[shift(changedAt, -28), shift(changedAt, -1)], [after, end]];
    const data = [];
    for (const [a, b] of spans) data.push({ days: (Date.parse(b) - Date.parse(a)) / 864e5 + 1, rows: new Map((await byPage(a, b)).map(r => [pageKey(r.keys?.[0]), r])) });
    const cell = (d, key) => { const r = d.rows.get(key); return r ? `${(r.impressions / d.days).toFixed(1)}, ${r.position.toFixed(0)}.` : '—'; };
    for (const key of keys) lines.push(`| ${key} | ${changedAt} | ${cell(data[0], key)} | ${cell(data[1], key)} |`);
  }
  summary(lines.join('\n'));
}
function apply() {
  const raw = process.env.SEO_PLAN;
  if (!raw || raw.length > 150000) throw new Error('Missing or oversized structured output');
  const context = json(`${scratch}/context.json`), pages = sitePages(), before = json(storePath), state = json(statePath);
  const { store, applied, rejected } = applyPlan(JSON.parse(raw), context, before, pages, today);
  const changed = JSON.stringify(store) !== JSON.stringify(before);
  if (changed) {
    state.pages ??= {};
    for (const c of applied) state.pages[c.key] = { changedAt: today, category: c.category };
    save(storePath, store);
    save(statePath, state);
  }
  summary([`### Yapılan değişiklikler: ${applied.length} sayfa`, ...applied.map(c =>
    `- ${c.key} — ${CATEGORIES[c.category].ad} (${c.impressions} gösterim, ${c.clicks} tık, sıra ${c.position}): ${c.fields.join(', ')}`),
    ...rejected.map(r => `- ${r.key}: öneri kurala uymadığı için uygulanmadı (${r.reason})`)].join('\n'));
  output('changed', changed ? 'true' : 'false');
}
function commit() {
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const expected = [storePath, statePath];
  const changed = git('diff', '--name-only').split('\n').filter(Boolean);
  if (!changed.length) return;
  if (changed.some(x => !expected.includes(x)) || git('diff', '--cached', '--name-only')) throw new Error('Unexpected repository modification');
  if (!process.env.GH_TOKEN) throw new Error('Missing GitHub token');
  const auth = 'http.extraHeader=Authorization: Basic ' + Buffer.from(`x-access-token:${process.env.GH_TOKEN}`).toString('base64');
  // Yalnız otomasyonun yazdığı iki veri dosyası taşınır. Yayınla iş akışı birleşik sürümü yeniden test edip derler.
  const contents = expected.map(p => readFileSync(p, 'utf8'));
  const base = git('rev-parse', 'HEAD');
  git('-c', auth, 'fetch', 'origin', 'main');
  if (git('diff', '--name-only', base, 'origin/main', '--', ...expected)) throw new Error('Main changed during this run; nothing published');
  git('reset', '--hard', 'origin/main');
  expected.forEach((p, i) => writeFileSync(p, contents[i]));
  git('config', 'user.name', 'github-actions[bot]');
  git('config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com');
  git('add', '--', ...expected);
  git('commit', '-m', `SEO: ${today}`);
  git('-c', auth, 'push', 'origin', 'HEAD:main');
  summary('Değişiklikler kaydedildi; Yayınla iş akışı siteyi yayımlayacak.');
}
try {
  const command = process.argv[2];
  if (command === 'collect') await collect();
  else if (command === 'apply') apply();
  else if (command === 'commit') commit();
  else throw new Error('Expected collect, apply or commit');
} catch (error) {
  // No stack, prompt, structured output or Google error body in public Actions logs.
  const known = /^(Remote service returned HTTP \d+|Invalid GSC_CREDENTIALS_JSON|Service account cannot access.*|Main changed.*|Missing or oversized structured output|Site must be built.*)$/;
  console.error(known.test(error.message) ? error.message : 'SEO step failed validation; no automatic publication. Check setup and rerun.');
  process.exitCode = 1;
}
