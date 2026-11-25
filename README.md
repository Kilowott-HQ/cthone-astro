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
5. Add a Sanity webhook (on publish) → your Netlify build hook, so edits rebuild the static site.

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

The RFQ form posts to **Netlify Forms** (`name="rfq"`, multipart, drawing upload ≤ 8 MB, honeypot spam
filter). Set the notification email in Netlify → Forms. Larger files: the form asks people to email them.

## Before launch — content to confirm with the client

Search the code for `TODO(content)`:
- Standard lead time (`[X–Y] days`) — placeholder in the design
- Testimonial names are design placeholders — need real, approved quotes
- Steel Piston Shock Strut: live copy describes a bellcrank; needs real job data
- Steel Pitchlink length (“15,750″” on live site), Plunger tolerance (“+/- 0001”)
- Facebook / LinkedIn URLs
- About title said “Since 1972” on the live site; body says 1971 (site now uses 1971)
- Figma-only photos (services hero, capability carousel, hangar, careers collage, map) still to export
