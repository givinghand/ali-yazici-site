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
test('İçerik yazısı: başlık tipografisi ve kısa etiket derleyiciyle eşleşir', () => {
  const p = 'Bu paragraf deneme için yazılmış yeterince uzun bir metindir ve kurala uyar.';
  const y = { baslik: 'Deneme yazısı başlığı', seo: 'Deneme arama başlığı', aciklama: p, cevap: p, giris: `${p} ${p}`,
    bolumler: [1, 2, 3].map(i => ({ baslik: `L'étape ${i} du permis de construire`, kisa: 'Permis de construire', paragraflar: [p] })), sorular: [{ s: 'Deneme sorusu mu?', c: p }, { s: 'İkinci soru mu?', c: p }] };
  const r = yaziMd(y, 'fr', { date: '2026-12-29', tags: [] });
  assert.match(r.md, /## L’étape 1 du permis de construire/);
  assert.equal(r.kisa['L’étape 1 du permis de construire'], 'Permis de');
});
