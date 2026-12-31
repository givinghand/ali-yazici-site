// Sözlük maddesinin sonundaki “İlgili yazılar”: maddenin adı metninde geçen yazılar önce, sonra aynı konudakiler
import { yaziListe, adi } from './yazi';
import { yerler } from './konu';
import { terimKart } from './acilir';
import type { Lang } from '../i18n';

const KONU: Record<string, string> = { asrs: 'santiye/asrs', betonarme: 'santiye/betonarme', celik: 'santiye/celik', 'teknik-ofis': 'proje', imar: 'proje' };
let tr: Promise<{ ad: string; baslik: string; govde: string; yer: string[]; gundem: boolean }[]> | undefined;
const secili = new Map<string, string[]>();
const kucuk = (s: string) => s.toLocaleLowerCase('tr');

async function sec(id: string, konu: string) {
  tr ||= yaziListe('tr').then((l) => l.map((p) => ({ ad: adi(p.id), baslik: kucuk(p.data.title), govde: kucuk(p.body || ''), yer: yerler(p.id), gundem: p.data.tags.includes('gündem') })));
  const ad = kucuk(terimKart(id, 'tr').ad.replace(/\s*\(.*$/, '')).trim();
  const re = new RegExp(`(?<![\\p{L}\\d])${ad.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'gu');
  const hedef = KONU[konu] || 'santiye';
  return (await tr).filter((p) => !p.gundem)
    .map((p, i) => {
      const n = Math.min(10, p.govde.match(re)?.length ?? 0);
      return { ad: p.ad, i, puan: (n ? 10 + n : 0) + (p.baslik.match(re) ? 10 : 0) + (p.yer.some((y) => y === hedef || y.startsWith(`${hedef}/`)) ? 8 : 0) };
    })
    .sort((a, b) => b.puan - a.puan || a.i - b.i).slice(0, 3).map((p) => p.ad);
}

export async function ilgiliYazilar(id: string, konu: string, lang: Lang) {
  if (!secili.has(id)) secili.set(id, await sec(id, konu));
  const l = await yaziListe(lang);
  return secili.get(id)!.flatMap((ad) => l.filter((p) => adi(p.id) === ad));
}
