// Yazının kategori kartı (KatKart.astro)
import { fmtDate, readMins } from '../data/site';
import { kapak } from './acilir';
import { konuAd } from './konu';
import { adi } from './yazi';
import { href, tt, type Lang } from '../i18n';
export const yaziKart = (p: any, lang: Lang) => {
  const T = tt(lang);
  return { h: href(`/yazilar/${adi(p.id)}`, lang), ...kapak(p.id, lang)!, kat: konuAd(p.id, lang), ek: [fmtDate(p.data.date, lang), `${readMins(p.body)} ${T('dk', 'min')}`], ad: p.data.title as string, soz: p.data.description as string, git: T('Yazıyı oku', 'Read the post') };
};
