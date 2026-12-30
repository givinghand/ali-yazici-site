import { PUBLIC_SITE } from '../data/site';
// Arama motorları ve arama/alıntı botları açıkça izinli; paylaşım görselleri (/og/*.png) taranabilir, görseli üreten ara sayfalar taranmaz. Yalnız alan adının kökünde (/robots.txt) geçerlidir:
// github.io alt dizininde okunmaz, kendi alan adına geçince devreye girer.
const AI = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'DuckAssistBot', 'meta-externalagent', 'CCBot'];
export const GET = () => new Response(
  ['User-agent: *', 'User-agent: Googlebot', 'User-agent: Googlebot-News', 'Allow: /', 'Allow: /og/*.png$', 'Disallow: /og/', '', ...AI.flatMap((a) => [`User-agent: ${a}`, 'Allow: /', '']),
   `Sitemap: ${PUBLIC_SITE}/sitemap-index.xml`, `Sitemap: ${PUBLIC_SITE}/sitemap-images.xml`, `Sitemap: ${PUBLIC_SITE}/news-sitemap.xml`, ''].join('\n'),
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
