import test from 'node:test';
import assert from 'node:assert/strict';
import { applyChange, validatePlan, selectCandidates, localPath, queryRows, sha256, parsePost, shift } from '../scripts/seo/core.mjs';

const path = 'src/content/yazilar/teknik-ofis.md';
const source = '---\ntitle: "Teknik ofiste maliyet takibi"\nseo: "Teknik ofis nedir?"\ndescription: "Teknik ofiste maliyet takibi ve metraj sürecinin nasıl yürütüldüğünü bu örneklerle inceleyin."\ndate: 2026-01-01\nanswer: "Özgün teknik cevap 45 km/s."\n---\n# Maliyet takibi\n\nBu süreçte metraj kontrolünü ayrıntılı ele alıyoruz.\n\nSınır 45 km/s olarak korunur.\n';
const target = '/yazilar/metraj/';
const change = () => ({ path, sourceHash: sha256(source), seo: 'Teknik ofiste maliyet ve metraj takibi',
  description: 'Teknik ofiste maliyet ve metraj takibinin adımlarını, imalat kontrolünün nasıl yürütüldüğünü öğrenin.',
  links: [{ anchor: 'metraj kontrolünü', target }] });
const targets = new Set([target]);
const context = () => ({ createdAt: '2026-12-28', candidates: [{ path, sourceHash: sha256(source) }], targets: [{ url: target }] });
const empty = () => ({ version: 1, pages: {} });
test('SEO: metadata and existing anchor change; H1, answer, date and technical body remain', () => {
  const next = applyChange(source, change(), targets);
  assert.match(next, /\[metraj kontrolünü\]\(\/yazilar\/metraj\/\)/);
  assert.equal(parsePost(next).body.replace('[metraj kontrolünü](/yazilar/metraj/)', 'metraj kontrolünü'), parsePost(source).body);
  for (const field of ['title', 'date', 'answer']) assert.equal(next.match(new RegExp(`^${field}:.*$`, 'm'))[0], source.match(new RegExp(`^${field}:.*$`, 'm'))[0]);
});
test('SEO: rejects traversal, stale sources, invented numbers, arbitrary fields and external targets', () => {
  for (const patch of [{ path: '../../package.json' }, { sourceHash: 'stale' },
    { seo: 'Maliyet takibinde yüzde 99 tasarruf' }, { code: 'bad' },
    { links: [{ anchor: 'metraj kontrolünü', target: 'https://evil.example/' }] }]) {
    assert.throws(() => applyChange(source, { ...change(), ...patch }, targets));
  }
});
test('SEO: rejects anchors inside code, links, headings, duplicate occurrences and drafts', () => {
  for (const body of ['```text\nmetraj kontrolünü\n```', '[metraj kontrolünü](/x/)', '# metraj kontrolünü',
    'metraj kontrolünü ve metraj kontrolünü', '    metraj kontrolünü']) {
    const modified = source.slice(0, source.indexOf('# Maliyet')) + body;
    assert.throws(() => applyChange(modified, { ...change(), sourceHash: sha256(modified) }, targets));
  }
  const draft = source.replace('date:', 'draft: true\ndate:');
  assert.throws(() => applyChange(draft, { ...change(), sourceHash: sha256(draft) }, targets));
});
test('SEO: whole plan fails before returning updates; cooldown, duplicates and date are enforced', () => {
  const run = (plan, ctx = context(), state = empty()) => validatePlan(plan, ctx, new Map([[path, source]]), state, '2026-12-28');
  assert.equal(run({ changes: [change()] }).size, 1);
  assert.equal(run({ changes: [] }).size, 0);
  assert.throws(() => run({ changes: [change(), { ...change(), path: 'package.json' }] }));
  assert.throws(() => run({ changes: [change(), change()] }));
  assert.throws(() => run({ changes: [change()] }, { ...context(), createdAt: '2026-12-27' }));
  assert.throws(() => run({ changes: [change()] }, context(), { pages: { [path]: { changedAt: '2026-12-20' } } }));
});
test('SEO: selection is local, unique, data-driven and respects the 28-day cooldown', () => {
  const row = { keys: ['https://alikyazici.com/yazilar/teknik-ofis/'], impressions: 1000, clicks: 10, position: 5 };
  const posts = new Map([[path, { title: 'test' }]]);
  const select = (rows, state = empty()) => selectCandidates(posts, rows, [], state, '2026-12-28');
  assert.equal(select([row, { ...row, keys: [row.keys[0].slice(0, -1)] }]).length, 1);
  assert.equal(select([{ ...row, impressions: 99 }]).length, 0);
  assert.equal(select([{ ...row, position: 50 }]).length, 0);
  assert.equal(select([{ ...row, keys: ['https://evil.example/yazilar/teknik-ofis/'] }]).length, 0);
  assert.equal(select([row], { pages: { [path]: { changedAt: '2026-12-01' } } }).length, 0);
  assert.equal(select([row], { pages: { [path]: { changedAt: '2026-11-30' } } }).length, 1);
  assert.equal(localPath('https://alikyazici.com/en/yazilar/test/'), null);
  assert.equal(localPath('https://alikyazici.com/yazilar/test/?q=bad'), null);
  assert.equal(shift('2027-01-01', -1), '2026-12-31');
});
test('SEO: pagination includes later rows, stops on empty page, propagates API failure', async () => {
  const calls = [];
  const rows = await queryRows(async q => { calls.push(q.startRow); return { rows: q.startRow < 4 ? [{ x: q.startRow }, { x: q.startRow + 1 }] : [] }; }, {}, 2);
  assert.deepEqual(calls, [0, 2, 4]); assert.equal(rows.length, 4);
  assert.deepEqual(await queryRows(async () => ({}), {}), []);
  await assert.rejects(queryRows(async () => { throw new Error('API unavailable'); }, {}));
});
