/**
 * RFQ → HubSpot Forms API (v3 "integration/submit").
 *
 * Every form input goes to its own contact property so the team can filter and report on it.
 * The HubSpot form must contain these fields (create the rfq_* ones as contact properties first):
 *
 *   firstname, lastname, email, phone, company      standard
 *   message                                          standard — part / I.D. & tolerance details
 *   rfq_material      single-line text
 *   rfq_quantity      single-line text
 *   rfq_finish        single-line text
 *   rfq_drawing_url   single-line text (link to the uploaded drawing)
 *   rfq_nda           single checkbox ("true" when the visitor asked for an NDA)
 *
 * The page the request came from is sent as the submission's pageUri (HubSpot shows it on the
 * contact timeline), so it needs no property. Any property name can be overridden per portal
 * with HUBSPOT_PROP_<KEY> env vars, e.g. HUBSPOT_PROP_MATERIAL=quote_material.
 */
export interface RfqInput {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  material: string;
  quantity?: string;
  finish?: string;
  details: string;
  drawingUrl?: string;
  drawingName?: string;
  nda?: string;
  page?: string;
}

export interface HubSpotContext {
  pageUri: string;
  pageName: string;
  hutk?: string;
  ipAddress?: string;
}

const env = (key: string): string | undefined =>
  (import.meta.env?.[key] as string | undefined) ?? process.env[key];
const prop = (key: string, fallback: string) => env(`HUBSPOT_PROP_${key}`) || fallback;

export function toHubSpotPayload(i: RfqInput, ctx: HubSpotContext) {
  const name = i.name.trim();
  const sp = name.indexOf(' ');
  const first = sp === -1 ? name : name.slice(0, sp);
  const last = sp === -1 ? '' : name.slice(sp + 1).trim();
  const f = (n: string, value: string | undefined) => ({ objectTypeId: '0-1', name: n, value: (value ?? '').trim() });
  const fields = [
    f(prop('FIRSTNAME', 'firstname'), first),
    f(prop('LASTNAME', 'lastname'), last),
    f(prop('EMAIL', 'email'), i.email),
    f(prop('PHONE', 'phone'), i.phone),
    f(prop('COMPANY', 'company'), i.company),
    f(prop('MESSAGE', 'message'), i.details),
    f(prop('MATERIAL', 'rfq_material'), i.material),
    f(prop('QUANTITY', 'rfq_quantity'), i.quantity),
    f(prop('FINISH', 'rfq_finish'), i.finish),
    f(prop('DRAWING_URL', 'rfq_drawing_url'), i.drawingUrl),
    f(prop('NDA', 'rfq_nda'), i.nda === 'yes' ? 'true' : ''),
  ].filter((x) => x.value !== ''); // empty optional fields are left out so HubSpot doesn't blank existing values
  return {
    fields,
    context: {
      pageUri: ctx.pageUri,
      pageName: ctx.pageName,
      ...(ctx.hutk ? { hutk: ctx.hutk } : {}),
      ...(ctx.ipAddress ? { ipAddress: ctx.ipAddress } : {}),
    },
  };
}
