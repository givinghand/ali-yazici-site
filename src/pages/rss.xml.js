import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
export async function GET(context) {
  const posts = (await getCollection('yazilar', (p) => !p.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: 'Ali Yazıcı — Yazılar',
    description: 'İnşaat yönetimi, maliyet, planlama ve saha notları.',
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/yazilar/${p.id}/` })),
    customData: '<language>tr-TR</language>',
  });
}
