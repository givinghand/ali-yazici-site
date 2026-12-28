// CV ve Hakkımda rakamlarının tutarlılığı: kartlarda yazan tutar, toplamlara giren tutarla aynı olmalı.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const cv = JSON.parse(readFileSync(new URL('../src/data/cv.json', import.meta.url), 'utf8'));
// "1,95 mlr EUR", "EUR 15.5M", "230K+ EUR" → avro
const tutar = (s, tr) => {
  const n = parseFloat(tr ? s.match(/[\d.,]+/)[0].replace(/\./g, '').replace(',', '.') : s.match(/[\d.,]+/)[0].replace(/,/g, ''));
  return n * (/mlr|\dB/.test(s) ? 1e9 : /\dM/.test(s) ? 1e6 : /\dK/.test(s) ? 1e3 : 1);
};
for (const L of ['tr', 'en']) for (const e of cv[L].experience) test(`${L} ${e.org}: gösterge kartları toplamlarla aynı`, () => {
  const k = e.kpis.map((x) => x[0]), yakin = (a, b, m) => assert.ok(Math.abs(a - b) <= b * 0.005, `${m}: kartta ${a}, toplamda ${b}`);
  if (e.budget_eur) yakin(tutar(k[0], L === 'tr'), e.budget_eur, 'budget_eur');
  if (e.team) assert.equal(tutar(k[1], L === 'tr'), e.team, 'team');
  yakin(tutar(k[2], L === 'tr'), e.saving_eur, 'saving_eur');
});
test('TR ve EN toplama giren tutarlar aynı', () => {
  const al = (L) => cv[L].experience.map((e) => [e.org, e.budget_eur, e.saving_eur, e.team, e.start, e.end]);
  assert.deepEqual(al('tr'), al('en'));
});
