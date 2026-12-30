import type { APIRoute } from 'astro';
import { toHubSpotPayload, type RfqInput } from '../../lib/hubspot';
import { DRAWING_PATH, drawingLink } from '../../lib/drawing-link';

/** On-demand route (Vercel function); every page is still prerendered. */
export const prerender = false;

const HUBSPOT_TIMEOUT_MS = 8000;
// Read when the request runs. import.meta.env would copy the values into the built files.
const env = (key: string): string | undefined => process.env[key];

type Fields = Record<string, string>;

const json = (body: object, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
// No-JS fallback: a plain form POST lands on the thank-you page (or back with an error flag).
const redirect = (to: string) => new Response(null, { status: 303, headers: { location: to } });

async function readFields(request: Request): Promise<{ fields: Fields; isForm: boolean }> {
  const type = request.headers.get('content-type') ?? '';
  const out: Fields = {};
  if (type.includes('application/json')) {
    const data = await request.json().catch(() => ({}));
    if (data && typeof data === 'object') {
      for (const [k, v] of Object.entries(data)) if (typeof v === 'string') out[k] = v;
    }
    return { fields: out, isForm: false };
  }
  const form = await request.formData().catch(() => null);
  form?.forEach((v, k) => { if (typeof v === 'string') out[k] = v; });
  return { fields: out, isForm: true };
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const max = (f: Fields, k: string, n: number) => (f[k] ?? '').length > n;

export function validate(f: Fields): string[] {
  const bad: string[] = [];
  const name = (f.name ?? '').trim();
  if (!name || name.length > 120) bad.push('name');
  if (!EMAIL.test(f.email ?? '') || max(f, 'email', 254)) bad.push('email');
  if (max(f, 'phone', 40)) bad.push('phone');
  if (f.phoneRequired === 'yes' && (f.phone ?? '').replace(/\D/g, '').length < 7) bad.push('phone');
  if (!(f.material ?? '').trim() || max(f, 'material', 200)) bad.push('material');
  if (!(f.details ?? '').trim() || max(f, 'details', 5000)) bad.push('details');
  for (const k of ['company', 'quantity', 'finish', 'page', 'drawingName']) if (max(f, k, 300)) bad.push(k);
  // Only pathnames our private upload route produces; never a caller-supplied URL.
  if (f.drawingPath && !DRAWING_PATH.test(f.drawingPath)) bad.push('drawingPath');
  if (f.drawingUrl) bad.push('drawingUrl');
  return bad;
}

function hutkFrom(request: Request): string | undefined {
  const m = /(?:^|;\s*)hubspotutk=([^;]+)/.exec(request.headers.get('cookie') ?? '');
  return m ? decodeURIComponent(m[1]) : undefined;
}

async function submitToHubSpot(request: Request, f: Fields, ip: string | null): Promise<boolean> {
  const portal = env('HUBSPOT_PORTAL_ID');
  const guid = env('HUBSPOT_FORM_GUID');
  if (!portal || !guid) {
    console.error('quote: HUBSPOT_PORTAL_ID / HUBSPOT_FORM_GUID not set');
    return false;
  }
  // The address the visitor actually used (staging or live): HubSpot sees a real page, and
  // drawing links point at the deployment that holds the link key.
  const site = new URL(request.url).origin;
  const input = { ...f, drawingUrl: f.drawingPath ? drawingLink(site, f.drawingPath) : undefined } as unknown as RfqInput;
  const payload = toHubSpotPayload(input, {
    pageUri: f.page ? new URL(f.page, site).href : request.headers.get('referer') ?? site,
    pageName: f.pageName || 'Request a quote',
    hutk: hutkFrom(request),
    ipAddress: ip ?? undefined, // helps HubSpot's spam filter tell people from bots
  });
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), HUBSPOT_TIMEOUT_MS);
  try {
    const res = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${encodeURIComponent(portal)}/${encodeURIComponent(guid)}`,
      { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload), signal: ctl.signal },
    );
    if (!res.ok) console.error('quote: hubspot status', res.status, (await res.text()).slice(0, 300));
    return res.ok;
  } catch (e) {
    console.error('quote: hubspot error', (e as Error).name);
    return false;
  } finally {
    clearTimeout(timer);
  }
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const { fields, isForm } = await readFields(request);
  const back = fields.page && fields.page.startsWith('/') ? fields.page : '/contact';
  const fail = (error: 'validation' | 'upstream', status: number, extra: object = {}) =>
    isForm ? redirect(`${back}?error=1#quote`) : json({ ok: false, error, ...extra }, status);

  // Honeypot: bots fill it, people never see it. Pretend success.
  if (fields.company_url) return isForm ? redirect('/thank-you') : json({ ok: true }, 200);

  const bad = validate(fields);
  if (bad.length) return fail('validation', 400, { fields: bad });

  let ip: string | null = null;
  try { ip = clientAddress ?? null; } catch { /* not available in every runtime */ }

  if (!(await submitToHubSpot(request, fields, ip))) return fail('upstream', 502);
  return isForm ? redirect('/thank-you') : json({ ok: true }, 200);
};
