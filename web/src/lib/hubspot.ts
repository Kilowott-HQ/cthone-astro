/**
 * RFQ → HubSpot Forms API (v3 "integration/submit").
 *
 * Only standard contact properties are used, so the HubSpot form needs just:
 * firstname, lastname, email, phone, company, message.
 * The part details (material, quantity, finish, drawing link, NDA, page) are written
 * into `message` as labelled lines, so no custom properties have to exist in the portal.
 * Property names can be overridden per portal with HUBSPOT_PROP_<KEY> env vars.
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

export function rfqMessage(i: RfqInput): string {
  const lines = [
    `Material: ${i.material}`,
    i.quantity && `Quantity: ${i.quantity}`,
    i.finish && `Finish: ${i.finish}`,
    i.drawingUrl && `Drawing: ${i.drawingName ? `${i.drawingName} — ` : ''}${i.drawingUrl}`,
    i.nda === 'yes' && 'NDA requested before sending the print: yes',
    i.page && `Sent from: ${i.page}`,
    '',
    'Part / I.D. & tolerance details:',
    i.details,
  ];
  return lines.filter((l) => l !== false && l !== undefined && l !== null).join('\n');
}

export function toHubSpotPayload(i: RfqInput, ctx: HubSpotContext) {
  const name = i.name.trim();
  const sp = name.indexOf(' ');
  const first = sp === -1 ? name : name.slice(0, sp);
  const last = sp === -1 ? '' : name.slice(sp + 1).trim();
  const f = (n: string, value: string | undefined) => ({ objectTypeId: '0-1', name: n, value: value ?? '' });
  const fields = [
    f(prop('FIRSTNAME', 'firstname'), first),
    f(prop('LASTNAME', 'lastname'), last),
    f(prop('EMAIL', 'email'), i.email),
    f(prop('PHONE', 'phone'), i.phone),
    f(prop('COMPANY', 'company'), i.company),
    f(prop('MESSAGE', 'message'), rfqMessage(i)),
  ].filter((x) => x.value !== '');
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
