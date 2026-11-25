# CT Hone — Astro + Sanity

Rebuild of the CT Hone Webflow site from the "CTHone Improvements" Figma redesign.

```
CT-Hone/
├─ web/        Astro site (static output, no framework JS)
├─ studio/     Sanity Studio (content editing)
├─ seed/       content.ndjson — generated import of all current content
└─ design-ref/ Figma exports + extracted text used while building
```

## Run locally

```bash
npm install           # from repo root (workspaces)
npm run dev           # site → http://localhost:4321
```

With no Sanity project configured, the site builds from `web/src/data/seed.ts`.

## Connect Sanity

1. Create a project: `cd studio && npx sanity login && npx sanity init --env` (or create one at sanity.io/manage).
2. Copy `studio/.env.example` → `studio/.env` and `web/.env.example` → `web/.env`, then fill in the project ID.
3. Load the content:
   ```bash
   npm run seed:export            # regenerate seed/content.ndjson from seed.ts
   npm run import-seed -w studio  # uploads images/PDFs + all documents
   ```
4. `npm run studio` → http://localhost:3333. Deploy the Studio with `npm run deploy -w studio`.
5. Add a Sanity webhook (on publish) → the Vercel deploy hook, so edits rebuild the static site.

## Content model

| Type | What it drives |
|---|---|
| Pages → Home / Honing services / About / Contact / Careers | Fixed-layout page copy (singletons) |
| Site settings | Phone, email, addresses, nav, footer, quote-form copy, PDFs |
| Projects (12) | `/services/{slug}` pages, Capabilities menu, home list |
| Job openings | Careers list + role dialog (toggle *Show on site*) |
| Testimonials, Contacts, Materials, Machines, Gages, Capabilities, Industries, Registrations, Process steps | Shared lists reused across pages |

Project pages follow the Figma field-spec rules (`web/src/lib/project-fields.ts`): no empty cells,
missing job-sheet values fall back to Hardness → True position → Part length → Equipment → Working from.

## Forms

The RFQ form posts to `/api/quote` (a Vercel function), which sends it to **HubSpot** through the
Forms API. Drawings (PDF/TIFF/JPG/STEP/DXF/DWG, up to 100 MB) are uploaded by the browser straight to
a **private** **Vercel Blob** store (`/api/upload` issues a short-lived upload token). HubSpot receives a link to `/api/drawing`, protected with an HMAC so only links we issued can download the file (key: `DRAWING_LINK_SECRET`, or the Blob token if unset).

Each input goes to its own HubSpot contact property so leads can be filtered and reported on.
Create these contact properties first, then add all of them to the HubSpot form:

| Form input | Property | Type |
|---|---|---|
| Name | `firstname`, `lastname` | standard |
| Email / Phone / Company | `email`, `phone`, `company` | standard |
| Part / I.D. & tolerance details | `message` | standard |
| Material | `rfq_material` | single-line text |
| Quantity | `rfq_quantity` | single-line text |
| Finish | `rfq_finish` | single-line text |
| Drawing (link) | `rfq_drawing_url` | single-line text |

The page the request came from is sent as the submission page (shown on the contact timeline).
Env vars (see `web/.env.example`): `HUBSPOT_PORTAL_ID`, `HUBSPOT_FORM_GUID`, `BLOB_READ_WRITE_TOKEN`;
any property name can be overridden with `HUBSPOT_PROP_<KEY>` (e.g. `HUBSPOT_PROP_MATERIAL`). Staging uses the agency test portal; swap to the client portal at launch and
register the site domain in HubSpot (tracking settings) or submissions are flagged as spam.

Without JavaScript the form still posts (no drawing) and lands on `/thank-you`.

## Before launch — content to confirm with the client

Search the code for `TODO(content)`:
- Standard lead time (`[X–Y] days`) — placeholder in the design
- Testimonial names are design placeholders — need real, approved quotes
- Steel Piston Shock Strut: live copy describes a bellcrank; needs real job data
- Steel Pitchlink length (“15,750″” on live site), Plunger tolerance (“+/- 0001”)
- Facebook / LinkedIn URLs
- About title said “Since 1972” on the live site; body says 1971 (site now uses 1971)
- Figma-only photos (services hero, capability carousel, hangar, careers collage, map) still to export
