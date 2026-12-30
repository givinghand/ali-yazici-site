import { enSlug } from '../../data/enslugs';
import rss from '@astrojs/rss';
import { ATOM, hubBag } from '../../lib/websub';
import { getCollection } from 'astro:content';
export async function GET(context) {
  const posts = (await getCollection('yazilar', (p) => !p.data.draft && p.id.startsWith('en/'))).sort((a, b) => +b.data.date - +a.data.date);
  const site = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), context.site).href;
  return rss({
    title: 'Ali K. Yazıcı — Posts',
    description: 'Construction management, cost, planning and site notes.',
    site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: new URL(`en/posts/${enSlug(p.id)}/`, site).href })),
    xmlns: ATOM,
    customData: '<language>en-GB</language>' + hubBag(new URL('en/rss.xml', site).href),
  });
}
