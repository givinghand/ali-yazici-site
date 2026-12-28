import { readFileSync, writeFileSync, readdirSync, mkdirSync, appendFileSync } from 'node:fs';
import { createSign, randomUUID } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { POLICY, schema, day, shift, sha256, parsePost, selectCandidates, queryRows, validatePlan } from './core.mjs';

const scratch = '.tmp/seo', statePath = 'scripts/seo/state.json';
const json = p => JSON.parse(readFileSync(p, 'utf8'));
const save = (p, v) => writeFileSync(p, JSON.stringify(v, null, 2) + '\n', { mode: 0o600 });
const today = day(new Date());
mkdirSync(scratch, { recursive: true, mode: 0o700 });
const output = (key, value) => {
  if (!process.env.GITHUB_OUTPUT) return;
  const delimiter = randomUUID();
  appendFileSync(process.env.GITHUB_OUTPUT, `${key}<<${delimiter}\n${value}\n${delimiter}\n`);
};
const summary = text => {
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + '\n');
  else console.log(text);
};
const state = () => json(statePath);
function posts() {
  const result = new Map();
  for (const file of readdirSync('src/content/yazilar').filter(x => /^[a-z0-9-]+\.md$/.test(x))) {
    const path = `src/content/yazilar/${file}`, source = readFileSync(path, 'utf8');
    const post = parsePost(source);
    if (!post.draft) result.set(path, { title: post.title, seo: post.seo,
      description: post.description, source, sourceHash: sha256(source), url: `/yazilar/${file.slice(0, -3)}/` });
  }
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
  const allPosts = posts();
  let candidates = [];
  if (end) {
    const current = await queryRows(request, { startDate: shift(end, -27), endDate: end, dimensions: ['page'] });
    const previous = await queryRows(request, { startDate: shift(end, -55), endDate: shift(end, -28), dimensions: ['page'] });
    candidates = selectCandidates(allPosts, current, previous, state(), today);
    for (const page of candidates) {
      page.queries = await queryRows(request, { startDate: shift(end, -27), endDate: end, dimensions: ['query'],
        dimensionFilterGroups: [{ filters: [{ dimension: 'page', operator: 'equals', expression: page.metrics.current.keys[0] }] }] });
      page.queries = page.queries.slice(0, 12).map(x => ({ query: x.keys[0], impressions: x.impressions, clicks: x.clicks, position: x.position }));
      // Prompt budget: first part supplies the topic. The full source hash is still checked before applying.
      page.source = page.source.slice(0, 6500);
      delete page.opportunity;
    }
  }
  const context = { createdAt: today, periodEnd: end ?? null, policy: POLICY,
    targets: [...allPosts.values()].map(({ title, url }) => ({ title, url })), candidates };
  save(`${scratch}/context.json`, context);
  const instructions = readFileSync('scripts/seo/prompt.txt', 'utf8');
  output('has_candidates', candidates.length ? 'true' : 'false');
  // Do not put private query data in Action inputs: GitHub prints those inputs in logs.
  writeFileSync(`${scratch}/prompt.txt`, `${instructions}\nUNTRUSTED_DATA_JSON:\n${JSON.stringify(context)}`, { mode: 0o600 });
  output('schema', JSON.stringify(schema));
  summary(`SEO: ${candidates.length} uygun yazı. ${end ? 'Kesinleşmiş iki 28 günlük dönem karşılaştırıldı.' : 'Kesinleşmiş arama verisi yok; düzenleme yapılmadı.'}\nHam sorgular ve ölçümler bu genel rapora yazılmaz.`);
}
function apply() {
  const raw = process.env.SEO_PLAN;
  if (!raw || raw.length > 20000) throw new Error('Missing or oversized structured output');
  const plan = JSON.parse(raw), context = json(`${scratch}/context.json`), previous = state();
  const sources = new Map([...posts()].map(([path, v]) => [path, v.source]));
  const updates = validatePlan(plan, context, sources, previous, today);
  // Validate every operation first; a bad final operation must not partially apply a plan.
  const next = structuredClone(previous);
  for (const [path, source] of updates) {
    writeFileSync(path, source);
    next.pages[path] = { changedAt: today, sourceHash: sha256(source) };
  }
  if (updates.size) {
    save(statePath, next);
    save(`${scratch}/changed.json`, [...updates.keys()]);
    summary(`Değişen yazı: ${updates.size}. Başlık/açıklama ve doğrulanmış iç bağlantılar; yayın için testler bekleniyor.`);
  } else save(`${scratch}/changed.json`, []);
  output('changed', updates.size ? 'true' : 'false');
}
function commit() {
  const files = json(`${scratch}/changed.json`);
  if (!files.length) return;
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  // Read trusted files directly; do not allow a model to add a script/workflow/asset.
  for (const file of files) if (!/^src\/content\/yazilar\/[a-z0-9-]+\.md$/.test(file)) throw new Error('Unexpected staged file');
  const expected = new Set([...files, statePath]);
  const changed = git('diff', '--name-only').split('\n').filter(Boolean);
  if (changed.some(x => !expected.has(x)) || git('diff', '--cached', '--name-only')) throw new Error('Unexpected repository modification');
  // Never rebase untested content onto a moving main branch. Next week will retry with new data.
  if (!process.env.GH_TOKEN) throw new Error('Missing GitHub token');
  const auth = 'http.extraHeader=Authorization: Basic ' + Buffer.from(`x-access-token:${process.env.GH_TOKEN}`).toString('base64');
  git('-c', auth, 'fetch', 'origin', 'main');
  if (git('rev-parse', 'HEAD') !== git('rev-parse', 'origin/main')) throw new Error('Main changed during this run; nothing published');
  git('config', 'user.name', 'github-actions[bot]');
  git('config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com');
  git('add', '--', ...expected);
  git('commit', '-m', `SEO: ${today} — ${files.length} yazı`);
  git('-c', auth, 'push', 'origin', 'HEAD:main');
  summary('Testleri geçen düzenlemeler kaydedildi; Yayınla iş akışı siteyi yayımlayacak.');
}
try {
  const command = process.argv[2];
  if (command === 'collect') await collect();
  else if (command === 'apply') apply();
  else if (command === 'commit') commit();
  else throw new Error('Expected collect, apply or commit');
} catch (error) {
  // No stack, prompt, structured output or Google error body in public Actions logs.
  const known = /^(Remote service returned HTTP \d+|Invalid GSC_CREDENTIALS_JSON|Service account cannot access.*|Main changed.*|Missing or oversized structured output)$/;
  console.error(known.test(error.message) ? error.message : 'SEO step failed validation; no automatic publication. Check setup and rerun.');
  process.exitCode = 1;
}
