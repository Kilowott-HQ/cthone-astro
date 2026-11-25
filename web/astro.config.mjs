// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.cthone.com',
  // Keep Webflow-style URLs (/about, /services/x) — no trailing slash.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/thank-you') }),
  ],
  image: {
    domains: ['cdn.sanity.io'],
  },
});
