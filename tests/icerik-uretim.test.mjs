import test from 'node:test';
import assert from 'node:assert/strict';
import { SINIR, metin, planiSuz, terimDizisi, yaziMd } from '../scripts/icerik/core.mjs';

const aday = (id, konu) => ({ id, en: `${id}-en`, ad: id.replace(/-/g, ' '), konu, neden: 'x' });
test('İçerik planı: yazı en çok 5, terim sınırsız; yinelenen ve konusuz öneri düşer', () => {
  const plan = { yazilar: Array.from({ length: 9 }, (_, i) => aday(`yazi-${i}`, 'santiye/kalite')),
    terimler: [...Array.from({ length: 40 }, (_, i) => aday(`terim-${i}`, 'betonarme/beton')), aday('var-olan', 'betonarme/beton'), aday('elenen', 'betonarme/beton'), aday('baska', 'yok/yok'), aday('../kacak', 'betonarme/beton')] };
  const r = planiSuz(plan, { ids: ['var-olan'], enIds: [], adlar: [], red: ['elenen'], konular: ['betonarme/beton'], yerler: ['santiye/kalite'] });
  assert.equal(r.yazilar.length, SINIR.yazi);
  assert.equal(r.terimler.length, 40);
});
test('İçerik metni: işaretleme, bağlantı ve eksik alan reddedilir', () => {
  for (const x of ['<b>kalın</b> bir metin', 'bakın https://example.com adresine', '[bağ](/x) burada', 'fiyatı 100 TL olur']) assert.throws(() => metin(x, 1, 100));
  assert.throws(() => terimDizisi({ ad: 'Ad' }));
  assert.throws(() => yaziMd({ bolumler: [] }, 'tr', { date: '2026-12-29', tags: [] }));
});
