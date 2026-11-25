import type { APIRoute } from 'astro';
import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';

/**
 * Issues short-lived Vercel Blob upload tokens so the browser can send the drawing
 * straight to Blob storage (bypasses the 4.5 MB function body limit).
 * Needs BLOB_READ_WRITE_TOKEN (added automatically when a Blob store is connected to the Vercel project).
 */
export const prerender = false;

export const MAX_DRAWING_BYTES = 100 * 1024 * 1024;
const EXT = /^rfq\/[\w.-]+\.(pdf|tiff?|jpe?g|bmp|gif|png|step|stp|dxf|dwg)$/i;

export const POST: APIRoute = async ({ request }) => {
  const body = (await request.json().catch(() => null)) as HandleUploadBody | null;
  if (!body) return new Response(JSON.stringify({ error: 'bad request' }), { status: 400 });
  try {
    const result = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async (pathname) => {
        if (!EXT.test(pathname)) throw new Error('File type not allowed');
        return {
          // CAD types arrive with odd or empty MIME types, so the extension check above is the gate.
          allowedContentTypes: [
            'application/pdf', 'image/*', 'application/octet-stream', 'application/step', 'model/step',
            'application/dxf', 'image/vnd.dxf', 'application/acad', 'image/vnd.dwg', 'application/x-dwg',
          ],
          maximumSizeInBytes: MAX_DRAWING_BYTES,
          addRandomSuffix: true, // store is PRIVATE: files are only reachable through /api/drawing links we issue
        };
      },
      // Not needed: the browser sends the final URL with the quote. (Vercel can't call back to localhost anyway.)
      onUploadCompleted: async () => {},
    });
    return new Response(JSON.stringify(result), { headers: { 'content-type': 'application/json' } });
  } catch (e) {
    return new Response(JSON.stringify({ error: (e as Error).message }), { status: 400 });
  }
};
