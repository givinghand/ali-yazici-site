import test from 'node:test';
import assert from 'node:assert/strict';
import { POLICY, categorize, pageKey, parsePage, selectCandidates, pickDonors, applyPlan, queryRows } from '../scripts/seo/core.mjs';

const html = (lang, title, desc, body) => `<html lang="${lang}"><head><title>${title}</title><meta name="description" content="${desc}"></head><body><main id="main"><h1>${title.split(' — ')[0]}</h1><p>${body}</p></main></body></html>`;
const pages = () => new Map([
  ['/en/glossary/asrs', parsePage(html('en', 'ASRS warehouse meaning — Ali', 'What an automated storage system is and how it is used in a warehouse.', 'An automated warehouse with 45 aisles.'))],
  ['/en/posts/asrs-types', parsePage(html('en', 'ASRS warehouse types — Ali', 'Types of automated warehouse systems explained for site engineers.', 'Stacker cranes and shuttles.'))],
  ['/de/glossary/asrs', parsePage(html('de', 'ASRS Lager — Ali', 'Was ein automatisches Lager ist und wie es im Alltag genutzt wird.', 'Automatisches Lager.'))]
]);
const row = (path, impressions, clicks, position) => ({ keys: [`https://alikyazici.com${path}`], impressions, clicks, position });
const context = () => ({ createdAt: '2026-12-29', candidates: [{ key: '/en/glossary/asrs', category: 'uzak', donors: ['/en/posts/asrs-types'] }] });
const section = { heading: 'How the system works', paragraphs: ['A crane moves each pallet to a stored address and brings it back when the software asks for it.'] };

test('SEO: every category has its own rule', () => {
  assert.equal(categorize({ impressions: POLICY.minImpressions - 1, clicks: 0, position: 2 }), 'azveri');
  assert.equal(categorize({ impressions: 300, clicks: 0, position: 78 }), 'uzak');
  assert.equal(categorize({ impressions: 150, clicks: 5, position: 8 }), 'talep');
  assert.equal(categorize({ impressions: 50, clicks: 0, position: 8 }), 'tiklanmiyor');
  assert.equal(categorize({ impressions: 50, clicks: 3, position: 20 }), 'yakin');
  assert.equal(categorize({ impressions: 50, clicks: 5, position: 7 }), 'iyi');
});
test('SEO: all languages and page types are selected, outside addresses and cooling pages are not', () => {
  const rows = [row('/en/glossary/asrs/', 300, 0, 78), row('/de/glossary/asrs/', 60, 0, 8), row('/en/posts/asrs-types/', 60, 0, 40), { keys: ['https://example.com/x'], impressions: 999, clicks: 0, position: 3 }];
  const r = selectCandidates(rows, pages(), { pages: { '/en/posts/asrs-types': { changedAt: '2026-12-20' } } }, '2026-12-29');
  assert.deepEqual(r.candidates.map(c => c.key), ['/en/glossary/asrs', '/de/glossary/asrs']);
  assert.equal(r.cooling, 1);
  assert.equal(pageKey('https://alikyazici.com/'), '/');
  assert.equal(pageKey('https://alikyazici.com/a/?q=1'), null);
});
test('SEO: internal link sources share the language', () => {
  assert.deepEqual(pickDonors('/en/glossary/asrs', pages(), {}), ['/en/posts/asrs-types']);
  assert.equal(parsePage('<meta http-equiv="refresh">'), null);
});
test('SEO: allowed fields are applied and links added; other fields are ignored', () => {
  const r = applyPlan({ changes: [{ page: '/en/glossary/asrs', title: 'This title is not allowed here', sections: [section] }] }, context(), {}, pages(), '2026-12-29');
  assert.equal(r.store['/en/glossary/asrs'].title, undefined);
  assert.equal(r.store['/en/glossary/asrs'].sections.length, 1);
  assert.equal(r.store['/en/posts/asrs-types'].related[0].h, '/en/glossary/asrs');
});
test('SEO: invented numbers, links and markup drop only that page; unknown pages stop the run', () => {
  for (const bad of ['It saves 90 percent of the space in every warehouse that installs such a system.', 'Read more at https://example.com about this system and how it is installed on site.', '<script>alert(1)</script> this paragraph is long enough to pass the length rule.']) {
    const r = applyPlan({ changes: [{ page: '/en/glossary/asrs', sections: [{ heading: 'A heading here', paragraphs: [bad] }] }] }, context(), {}, pages(), '2026-12-29');
    assert.deepEqual(r.store, {});
    assert.equal(r.rejected.length, 1);
  }
  assert.throws(() => applyPlan({ changes: [{ page: '/en/other' }] }, context(), {}, pages(), '2026-12-29'));
  assert.throws(() => applyPlan({ changes: [] }, context(), {}, pages(), '2026-12-30'));
});
test('SEO: pagination includes later rows and propagates API failure', async () => {
  assert.equal((await queryRows(async b => ({ rows: b.startRow ? [3] : [1, 2] }), {}, 2)).length, 3);
  await assert.rejects(queryRows(async () => { throw new Error('API'); }, {}, 2));
});
