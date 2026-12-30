import type { APIRoute } from 'astro';
import { toHubSpotPayload } from '../../lib/hubspot';

/** Contact form (Contact and About pages) → HubSpot. Runs on demand; answers JSON only. */
export const prerender = false;

const HUBSPOT_TIMEOUT_MS = 8000;
// Read when the request runs. import.meta.env would copy the values into the built files.
const env = (key: string): string | undefined => process.env[key];

const json = (body: object, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 120, email: 254, phone: 40, company: 300, message: 5000, page: 300 } as const;
type Fields = Partial<Record<keyof typeof LIMITS | 'company_url', string>>;

function validate(f: Fields): string[] {
  const bad = (Object.keys(LIMITS) as (keyof typeof LIMITS)[]).filter((k) => (f[k] ?? '').length > LIMITS[k]);
  if (!f.name?.trim()) bad.push('name');
  if (!EMAIL.test(f.email ?? '')) bad.push('email');
  if (!f.message?.trim()) bad.push('message');
  return bad;
}

function hutkFrom(request: Request): string | undefined {
  const m = /(?:^|;\s*)hubspotutk=([^;]+)/.exec(request.headers.get('cookie') ?? '');
  return m?.[1];
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const data: unknown = await request.json().catch(() => null);
  const f: Fields = {};
  if (data && typeof data === 'object') {
    for (const [k, v] of Object.entries(data)) if (typeof v === 'string') f[k as keyof Fields] = v;
  }

  // Honeypot: bots fill it, people never see it. Pretend success.
  if (f.company_url) return json({ ok: true }, 200);

  const bad = validate(f);
  if (bad.length) return json({ ok: false, error: 'validation', fields: bad }, 400);

  const portal = env('HUBSPOT_PORTAL_ID');
  const guid = env('HUBSPOT_CONTACT_FORM_GUID');
  if (!portal || !guid) {
    console.error('contact: HUBSPOT_PORTAL_ID / HUBSPOT_CONTACT_FORM_GUID not set');
    return json({ ok: false, error: 'upstream' }, 502);
  }

  let ip: string | undefined;
  try { ip = clientAddress; } catch { /* not available in every runtime */ }

  const site = new URL(request.url).origin;
  // Same field mapping as the quote form; its quote-only fields are empty here, so they are left out.
  const payload = toHubSpotPayload(
    { name: f.name!, email: f.email!, phone: f.phone, company: f.company, material: '', details: f.message! },
    {
      pageUri: f.page?.startsWith('/') ? new URL(f.page, site).href : site,
      pageName: 'Contact us',
      hutk: hutkFrom(request),
      ipAddress: ip,
    },
  );

  try {
    const res = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/${encodeURIComponent(portal)}/${encodeURIComponent(guid)}`,
      { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload), signal: AbortSignal.timeout(HUBSPOT_TIMEOUT_MS) },
    );
    if (res.ok) return json({ ok: true }, 200);
    // Error types only: HubSpot's messages can repeat what the visitor typed.
    const detail = (await res.json().catch(() => null)) as { errors?: { errorType?: string }[] } | null;
    console.error('contact: hubspot status', res.status, detail?.errors?.map((e) => e.errorType).join(',') ?? '');
  } catch (e) {
    console.error('contact: hubspot error', (e as Error).name);
  }
  return json({ ok: false, error: 'upstream' }, 502);
};
