import { createClient, type SanityClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import type { ImageSource } from './types';

const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID as string | undefined;
const dataset = (import.meta.env.PUBLIC_SANITY_DATASET as string | undefined) ?? 'production';

/** True once a Sanity project is configured in .env — otherwise the seed is used. */
export const sanityEnabled = Boolean(projectId);

export const client: SanityClient | null = sanityEnabled
  ? createClient({
      projectId,
      dataset,
      apiVersion: '2026-01-01',
      // Static build: use the CDN-free API so a publish → rebuild always sees fresh content.
      useCdn: false,
      token: import.meta.env.SANITY_READ_TOKEN as string | undefined,
      perspective: 'published',
    })
  : null;

const builder = client ? createImageUrlBuilder(client) : null;

/**
 * Resolve any ImageSource to a URL.
 * - string → served from /public as-is
 * - Sanity image → CDN URL sized to `width`, auto format (webp/avif)
 */
export function imageUrl(src: ImageSource, width = 1600): string | undefined {
  if (!src) return undefined;
  if (typeof src === 'string') return src;
  if (src.asset?.url && !builder) return src.asset.url;
  if (!builder) return undefined;
  return builder.image(src).width(width).fit('max').auto('format').quality(80).url();
}

/** Build a srcset for Sanity images; local images return undefined (single src). */
export function imageSrcset(src: ImageSource, widths = [480, 800, 1200, 1600, 2400]): string | undefined {
  if (!src || typeof src === 'string' || !builder) return undefined;
  return widths.map((w) => `${imageUrl(src, w)} ${w}w`).join(', ');
}

export function imageAlt(src: ImageSource, fallback = ''): string {
  if (src && typeof src !== 'string' && src.alt) return src.alt;
  return fallback;
}
