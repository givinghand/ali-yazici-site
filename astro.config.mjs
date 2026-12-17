import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Yayın adresi. GitHub Actions bunu GitHub Pages ayarlarından otomatik verir (SITE_URL, BASE_PATH).
// Kendi alan adınızı bağladığınızda Pages ayarında "Custom domain" girmeniz yeterli; burada değişiklik gerekmez.
export const SITE = process.env.SITE_URL || 'https://aliyazici.com';
const BASE = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (p) => !p.includes('/cv/') && !p.includes('/og/') })],
  markdown: { shikiConfig: { theme: 'github-dark-dimmed' } },
  security: {
    // İçerik Güvenlik Politikası: Astro, sayfadaki betik ve stillerin özetlerini (hash) hesaplayıp
    // her sayfaya <meta http-equiv="content-security-policy"> olarak yazar. Yabancı betik çalıştırılamaz.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self' https://fonts.gstatic.com",
        "connect-src 'self' https://open.er-api.com",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self' mailto:",
      ],
      styleDirective: { resources: ["'self'", 'https://fonts.googleapis.com', { resource: "'unsafe-inline'", kind: 'attribute' }] },
    },
  },
});
