import rss from '@astrojs/rss';
import { yaziListe } from '../../lib/yazi';
import { XLANGS, ACIK, href, locale, tt } from '../../i18n';
export const getStaticPaths = () => XLANGS.filter((l) => ACIK[l].includes('yazilar')).map((lang) => ({ params: { lang } }));
export async function GET({ params: { lang }, site }) {
  const T = tt(lang), posts = await yaziListe(lang);
  const kok = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site).href;
  return rss({
    title: `Ali K. Yazıcı — ${T('Yazılar', 'Posts')}`,
    description: T('İnşaat yönetimi, maliyet, planlama ve saha notları.', 'Construction management, cost, planning and site notes.'),
    site: kok,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: new URL(href(`/yazilar/${p.id}`, lang).slice(1) + '/', kok).href })),
    customData: `<language>${locale(lang)}</language>`,
  });
}
