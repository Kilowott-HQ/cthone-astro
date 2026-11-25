import type { APIRoute } from 'astro';

/** Staging (PUBLIC_NOINDEX=1) blocks all crawlers; production allows all and lists the sitemap. */
export const GET: APIRoute = ({ site }) => {
  const body =
    import.meta.env.PUBLIC_NOINDEX === '1'
      ? 'User-agent: *\nDisallow: /\n'
      : `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
