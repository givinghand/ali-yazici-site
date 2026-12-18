import { defineConfig } from 'astro/config';
import fs from 'node:fs';
import sitemap from '@astrojs/sitemap';

// Yayın adresi. GitHub Actions bunu GitHub Pages ayarlarından otomatik verir (SITE_URL, BASE_PATH).
// Kendi alan adınızı bağladığınızda Pages ayarında "Custom domain" girmeniz yeterli; burada değişiklik gerekmez.
export const SITE = process.env.SITE_URL || 'https://givinghand.github.io';
const BASE = process.env.BASE_PATH || '/';
// Ziyaret istatistiği (GoatCounter, çerezsiz). Boşsa hiçbir sayaç betiği eklenmez.
// Açmak için: GitHub → Settings → Secrets and variables → Actions → Variables → GOATCOUNTER = hesap kodu (ör. alikyazici).
const GC = (process.env.GOATCOUNTER || '').trim().toLowerCase();
if (GC && !/^[a-z0-9-]{2,40}$/.test(GC)) throw new Error('GOATCOUNTER geçersiz: yalnızca hesap kodu girin');
const GC_HOST = GC ? `https://${GC}.goatcounter.com` : '';
// Yalnızca yönlendirme yapan (noindex) sayfalar site haritasına girmez
const OLD_EN = [...fs.readFileSync('./src/data/enslugs.ts', 'utf8').matchAll(/'([a-z0-9-]+)': '([a-z0-9-]+)'/g)].filter((m) => m[1] !== m[2]).map((m) => `/en/posts/${m[1]}/`);
const REDIRECTS = ['/hakkimda/', '/projeler/', ...OLD_EN];

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [{
    // Ek dillerde (DE/FR/ES/AR/RU) eksik ya da eskimiş çevirileri derleme sonunda listeler (I18N_REPORT=1 ile tamamı)
    name: 'i18n-report',
    hooks: { 'astro:build:done': () => {
      const m = [...(globalThis.__i18nMiss || [])];
      if (!m.length) return console.log('i18n: tüm çeviriler tam');
      console.warn(`i18n: ${m.length} eksik/eskimiş çeviri (İngilizce gösteriliyor)`);
      if (process.env.I18N_REPORT) fs.writeFileSync('i18n-eksik.txt', m.sort().join('\n') + '\n');
    } },
  }, sitemap({ filter: (p) => !p.includes('/cv/') && !p.includes('/og/') && !REDIRECTS.some((r) => p.endsWith(r)) })],
  vite: { define: { 'import.meta.env.PUBLIC_GOATCOUNTER': JSON.stringify(GC) } },
  markdown: { shikiConfig: { theme: 'github-dark-dimmed' } },
  security: {
    // İçerik Güvenlik Politikası: Astro, sayfadaki betik ve stillerin özetlerini (hash) hesaplayıp
    // her sayfaya <meta http-equiv="content-security-policy"> olarak yazar. Yabancı betik çalıştırılamaz.
    csp: {
      directives: [
        "default-src 'self'",
        `img-src 'self' data:${GC ? ' ' + GC_HOST : ''}`,
        "font-src 'self'",
        `connect-src 'self' https://open.er-api.com${GC ? ' ' + GC_HOST : ''}`,
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self' mailto:",
      ],
      ...(GC ? { scriptDirective: { resources: ["'self'", 'https://gc.zgo.at'] } } : {}),
      styleDirective: { resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
});
