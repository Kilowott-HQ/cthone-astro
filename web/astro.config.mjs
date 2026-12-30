// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import node from '@astrojs/node';

// The server routes read process.env, so load a local .env for development. Variables already set win.
try { process.loadEnvFile(new URL('./.env', import.meta.url)); } catch { /* no .env file */ }

// Hosts the site is served from. Behind Railway's proxy, Astro only believes the forwarded https
// address for these (used for drawing links, HubSpot page addresses and the form origin check).
const hosts = [
  'www.cthone.com',
  'cthone.com',
  'cthone-astro-production.up.railway.app',
  process.env.RAILWAY_PUBLIC_DOMAIN,
  process.env.SITE_URL && new URL(process.env.SITE_URL).hostname,
].filter(Boolean);

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://www.cthone.com',
  // Keep Webflow-style URLs (/about, /services/x) — no trailing slash.
  trailingSlash: 'never',
  // Ads may link to /request-a-quote; the quote form is on the homepage. /search has no page.
  redirects: { '/request-a-quote': '/#quote', '/search': '/' },
  // Pages are prerendered; only the /api routes run on the Node server.
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  security: { allowedDomains: [...new Set(hosts)].map((hostname) => ({ hostname, protocol: 'https' })) },
  build: { format: 'file' },
  integrations: [
    sitemap({ filter: (page) => !page.includes('/thank-you') }),
  ],
  image: {
    domains: ['cdn.sanity.io'],
  },
});
