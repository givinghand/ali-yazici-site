import rss from '@astrojs/rss';
import { ATOM, hubBag } from '../lib/websub';
import { getCollection } from 'astro:content';
export async function GET(context) {
  const posts = (await getCollection('yazilar', (p) => !p.data.draft && !p.id.includes('/'))).sort((a, b) => +b.data.date - +a.data.date);
  const site = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), context.site).href;
  return rss({
    title: 'Ali K. Yazıcı — Yazılar',
    description: 'İnşaat yönetimi, maliyet, planlama ve saha notları.',
    site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: new URL(`yazilar/${p.id}/`, site).href })),
    xmlns: ATOM,
    customData: '<language>tr-TR</language>' + hubBag(new URL('rss.xml', site).href),
  });
}
