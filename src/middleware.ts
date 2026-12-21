// Tüm sayfalardaki site içi bağlantıları tek biçime getirir:
//  • sayfa adresleri canonical ve site haritasıyla aynı olsun diye "/" ile biter (dosyalar, #bölüm ve ?sorgu korunur),
//  • DE/FR/ES/AR/RU sayfalarında İngilizce sayfaya giden bağlantılar hreflang="en" ve "EN" etiketi alır.
import { defineMiddleware } from 'astro:middleware';

const X = /^\/(de|fr|es|ar|ru)(\/|$)/;
export const egik = (u: string) => {
  const m = u.match(/^([^?#]*)(.*)$/)!;
  return m[1].endsWith('/') || /\.[a-z0-9]+$/i.test(m[1]) ? u : m[1] + '/' + m[2];
};
export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  if (!(res.headers.get('content-type') || '').includes('text/html')) return res;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const ek = X.test(ctx.url.pathname.slice(base.length));
  const html = (await res.text()).replace(/<a\s[^>]*>/g, (tag) => {
    const h = tag.match(/\shref="(\/(?!\/)[^"]*)"/);
    if (!h) return tag;
    let t = tag.replace(h[0], ` href="${egik(h[1])}"`);
    if (ek && /^\/en(\/|$)/.test(h[1]) && !/\shreflang=/.test(t)) t = t.replace(/^<a/, '<a hreflang="en" data-en');
    return t;
  });
  return new Response(html, { status: res.status, headers: res.headers });
});
