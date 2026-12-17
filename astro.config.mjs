import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Alan adını aldıktan sonra yalnızca bu satırı değiştirin (örn. https://aliyazici.com).
export const SITE = process.env.SITE_URL || 'https://aliyazici.com';

export default defineConfig({
  site: SITE,
  trailingSlash: 'ignore',
  integrations: [sitemap({ filter: (p) => !p.includes('/cv/') && !p.includes('/og/') })],
  markdown: { shikiConfig: { theme: 'github-dark-dimmed' } },
});
