// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.cthone.com',
  // Keep Webflow-style URLs (/about, /services/x) — no trailing slash.
  trailingSlash: 'never',
  // Ads may link here; the quote form lives on Contact.
  redirects: { '/request-a-quote': '/contact#quote' },
  // Pages are prerendered; only /api/quote and /api/upload run as Vercel functions.
  output: 'static',
  adapter: vercel(),
  build: { format: 'file' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/thank-you') }),
  ],
  image: {
    domains: ['cdn.sanity.io'],
  },
});
