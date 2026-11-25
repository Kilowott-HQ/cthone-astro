/**
 * Export web/src/data/seed.ts → seed/content.ndjson for `sanity dataset import`.
 *
 *   npm run seed:export            (from repo root)
 *   npm run import-seed -w studio  (needs SANITY_STUDIO_PROJECT_ID + `npx sanity login`)
 *
 * - Local image/PDF paths become `_sanityAsset` entries, uploaded by the importer.
 * - Project body strings become Portable Text blocks; related slugs become references.
 * - Every array item gets a stable `_key`.
 *
 * Runs on Node ≥ 22.6 (native TypeScript type-stripping for the seed import).
 */
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const webRoot = resolve(here, '..');
const publicDir = resolve(webRoot, 'public');
const outFile = resolve(webRoot, '..', 'seed', 'content.ndjson');

const seed = await import(pathToFileURL(resolve(webRoot, 'src/data/seed.ts')).href);

/* ---------- helpers ---------- */
let keyN = 0;
const key = () => `k${(keyN++).toString(36).padStart(4, '0')}`;

const asset = (kind, publicPath) => {
  const abs = resolve(publicDir, publicPath.replace(/^\//, ''));
  if (!existsSync(abs)) {
    console.warn(`  ! missing ${kind}: ${publicPath} (skipped)`);
    return undefined;
  }
  return { _type: kind, _sanityAsset: `${kind}@${pathToFileURL(abs).href}` };
};
const image = (p) => (p ? asset('image', p) : undefined);
const isLocalImage = (v) => typeof v === 'string' && /^\/img\/.+\.(jpe?g|png|webp|svg)$/i.test(v);

/** Array field name → Sanity member _type (for arrays of objects). */
const ARRAY_TYPES = {
  stats: 'stat', figures: 'figure', columns: 'specColumn', items: 'specItem', summary: 'specColumn',
  nav: 'link', bores: 'bore', documents: 'downloadDoc', pillars: 'object', socials: 'object',
};

/** Recursively prepare a plain seed object for Sanity. */
function prep(value, fieldName) {
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (isLocalImage(item)) {
          const img = image(item);
          return img && { ...img, _key: key() };
        }
        if (item && typeof item === 'object') {
          const out = prep(item);
          const t = ARRAY_TYPES[fieldName];
          return { ...(t && t !== 'object' ? { _type: t } : {}), ...out, _key: key() };
        }
        return item;
      })
      .filter((v) => v !== undefined);
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (v === undefined) continue;
      const p = isLocalImage(v) ? image(v) : prep(v, k);
      if (p !== undefined) out[k] = p;
    }
    return out;
  }
  return value;
}

const block = (text) => ({
  _type: 'block', _key: key(), style: 'normal', markDefs: [],
  children: [{ _type: 'span', _key: key(), text, marks: [] }],
});
const ref = (id) => ({ _type: 'reference', _ref: id, _key: key() });
const slug = (s) => ({ _type: 'slug', current: s });

/* ---------- documents ---------- */
const docs = [];
const projectIdBySlug = Object.fromEntries(seed.projects.map((p) => [p.slug, p._id]));

for (const p of seed.projects) {
  const { related, body, slug: s, image: img, bores, ...rest } = p;
  docs.push({
    ...prep(rest),
    _type: 'project',
    slug: slug(s),
    body: body.map(block),
    ...(img ? { image: image(img) } : {}),
    bores: prep(bores, 'bores'),
    related: (related ?? []).map((r) => projectIdBySlug[r]).filter(Boolean).map(ref),
  });
}

const collection = (items, type) => items.forEach((item, i) => docs.push({ ...prep(item), _type: type, order: item.order ?? i + 1 }));
collection(seed.testimonials, 'testimonial');
collection(seed.materials, 'material');
collection(seed.machines, 'machine');
collection(seed.gages, 'gage');
collection(seed.industries, 'industry');
collection(seed.certifications, 'certification');
collection(seed.capabilities, 'capability');
collection(seed.processSteps, 'processStep');
collection(seed.contacts, 'contact');
seed.jobs.forEach((j, i) => docs.push({ ...prep(j), _type: 'job', slug: slug(j.slug), order: i + 1 }));

/* Site settings */
{
  const { capabilitiesNav, documents, ...rest } = seed.siteSettings;
  docs.push({
    ...prep(rest),
    _id: 'siteSettings',
    _type: 'siteSettings',
    documents: documents.map((d) => ({
      _type: 'downloadDoc', _key: key(), title: d.title, meta: d.meta,
      ...(d.file ? { file: asset('file', d.file) } : {}),
    })),
  });
}

/* Page singletons */
const pageTypes = { home: 'pageHome', honingServices: 'pageHoningServices', about: 'pageAbout', contact: 'pageContact', careers: 'pageCareers', project: 'pageProject' };
for (const [k, type] of Object.entries(pageTypes)) {
  const page = prep(seed.pages[k]);
  if (k === 'home') page.work.projects = seed.homeProjectOrder.map((s) => projectIdBySlug[s]).filter(Boolean).map(ref);
  docs.push({ ...page, _id: `page.${k}`, _type: type });
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, docs.map((d) => JSON.stringify(d)).join('\n') + '\n');
console.log(`✓ Wrote ${docs.length} documents → ${outFile}`);
