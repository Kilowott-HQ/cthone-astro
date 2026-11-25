import type { APIRoute } from 'astro';
import { get } from '@vercel/blob';
import { verifyPath } from '../../lib/drawing-link';

/**
 * Serves a privately stored drawing to whoever holds a signed link (the links are only
 * ever sent to HubSpot with the quote request). Unsigned or tampered links get 404.
 */
export const prerender = false;

const notFound = () => new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });

export const GET: APIRoute = async ({ url }) => {
  const pathname = url.searchParams.get('p') ?? '';
  const sig = url.searchParams.get('s') ?? '';
  let ok = false;
  try { ok = verifyPath(pathname, sig); } catch { return notFound(); }
  if (!ok) return notFound();

  const res = await get(pathname, { access: 'private' }).catch(() => null);
  if (!res || res.statusCode !== 200 || !res.stream) return notFound();

  const name = pathname.split('/').pop() ?? 'drawing';
  return new Response(res.stream, {
    headers: {
      'content-type': res.blob.contentType || 'application/octet-stream',
      'content-length': String(res.blob.size),
      'content-disposition': `attachment; filename="${name.replace(/"/g, '')}"`,
      'cache-control': 'private, no-store',
      'x-robots-tag': 'noindex',
    },
  });
};
