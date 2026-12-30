/**
 * Start file for the Node server: `node web/server.mjs` (after `npm run build`).
 *
 * Wraps Astro's standalone handler to keep the clean URLs the site had on the static host:
 *   - /about.html redirects to /about (and /index.html to /)
 *   - /contact and /services serve their page, although folders with those names also exist
 * Redirects, trailing slashes, /_astro caching and the /api routes are handled by Astro.
 */
import { existsSync } from 'node:fs';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

process.env.ASTRO_NODE_AUTOSTART = 'disabled';
const { handler } = await import('./dist/server/entry.mjs');

const client = fileURLToPath(new URL('./dist/client', import.meta.url));

http
  .createServer((req, res) => {
    const [path, ...rest] = req.url.split('?');
    const query = rest.length ? `?${rest.join('?')}` : '';

    if (req.method === 'GET' || req.method === 'HEAD') {
      if (path.endsWith('.html')) {
        // Leading slashes are collapsed so the Location can never point at another host.
        const clean = path.slice(0, -'.html'.length).replace(/\/index$/, '/').replace(/^[/\\]+/, '/') || '/';
        res.writeHead(301, { location: clean + query });
        return res.end();
      }
      if (path !== '/' && !path.endsWith('/') && !path.includes('..') && existsSync(`${client}${path}.html`)) {
        req.url = `${path}.html${query}`;
      }
    }
    handler(req, res);
  })
  .listen(Number(process.env.PORT) || 8080, process.env.HOST || '0.0.0.0', function () {
    console.log(`Listening on ${this.address().address}:${this.address().port}`);
  });
