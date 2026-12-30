/**
 * Drawings are stored in a PRIVATE Vercel Blob store. HubSpot gets a link to our own
 * /api/drawing route, signed with HMAC so only links we issued can fetch a file.
 * Key: DRAWING_LINK_SECRET, or the Blob read-write token if no dedicated secret is set.
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

// Read when the request runs. import.meta.env would copy the values into the built files.
const env = (key: string): string | undefined => process.env[key];

/** Only pathnames our upload route can produce: rfq/<safe-name>-<random>.<ext> */
export const DRAWING_PATH = /^rfq\/[\w.-]{1,200}$/;

function key(): string {
  const k = env('DRAWING_LINK_SECRET') || env('BLOB_READ_WRITE_TOKEN');
  if (!k) throw new Error('No DRAWING_LINK_SECRET / BLOB_READ_WRITE_TOKEN configured');
  return k;
}

export const signPath = (pathname: string): string =>
  createHmac('sha256', key()).update(pathname).digest('base64url');

export function verifyPath(pathname: string, sig: string): boolean {
  if (!DRAWING_PATH.test(pathname) || !sig) return false;
  const a = Buffer.from(signPath(pathname));
  const b = Buffer.from(sig);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const drawingLink = (origin: string, pathname: string): string =>
  `${origin.replace(/\/$/, '')}/api/drawing?p=${encodeURIComponent(pathname)}&s=${signPath(pathname)}`;
