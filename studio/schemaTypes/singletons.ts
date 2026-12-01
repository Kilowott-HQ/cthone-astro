/**
 * Singletons: site settings + one document per page (_id "page-<key>"; no dots — Sanity treats dotted IDs as private).
 * Field shapes mirror web/src/data/seed.ts `pages` exactly.
 */
import { defineArrayMember, defineField, defineType, type FieldDefinition } from 'sanity';
import { img, str, strList, txt } from './objects';

const obj = (name: string, title: string, fields: FieldDefinition[]) =>
  defineField({ name, title, type: 'object', options: { collapsible: true }, fields });
const arr = (name: string, title: string, type: string) =>
  defineField({ name, title, type: 'array', of: [defineArrayMember({ type })] });
const linkF = (name: string, title: string) => defineField({ name, title, type: 'link' });
const seoF = defineField({ name: 'seo', title: 'SEO', type: 'seo' });
const heading = str('heading', 'Heading');
const text = txt('text', 'Text', 3);

/* ---------------- Site settings ---------------- */
export const siteSettings = defineType({
  name: 'siteSettings', title: 'Site settings', type: 'document',
  groups: [{ name: 'contact', title: 'Contact', default: true }, { name: 'nav', title: 'Navigation' }, { name: 'rfq', title: 'Quote form' }, { name: 'docs', title: 'Documents' }],
  fields: [
    defineField({ ...str('phone', 'Main phone'), group: 'contact' }),
    defineField({ ...str('email', 'Main email'), group: 'contact' }),
    defineField({ ...str('address', 'Physical address'), group: 'contact' }),
    defineField({ ...str('mailingAddress', 'Mailing address'), group: 'contact' }),
    defineField({ ...obj('hours', 'Hours', [str('days'), str('time')]), group: 'contact' }),
    defineField({ ...str('mapsUrl', 'Google Maps link'), group: 'contact' }),
    defineField({ name: 'socials', type: 'array', group: 'contact', of: [defineArrayMember({ type: 'object', fields: [str('label', 'Network', { options: { list: ['Facebook', 'LinkedIn'] } }), str('href', 'URL')] })] }),
    defineField({ ...str('registration', 'Registration line'), group: 'contact' }),
    defineField({ ...str('footerNote', 'Footer note'), group: 'contact' }),
    defineField({ ...arr('nav', 'Main navigation', 'link'), group: 'nav', description: '“Capabilities” opens the project menu automatically.' }),
    defineField({ ...obj('rfq', 'Quote form copy', [heading, txt('intro', 'Intro'), strList('assurances', 'Assurances'), str('successHeading'), txt('successText', 'Success text', 2)]), group: 'rfq' }),
    defineField({ ...arr('documents', 'Downloads', 'downloadDoc'), group: 'docs' }),
  ],
  preview: { prepare: () => ({ title: 'Site settings' }) },
});

/* ---------------- Pages ---------------- */
const hero = (withImageStats = true) =>
  obj('hero', 'Hero', [
    heading, text, img('image', 'Photo'),
    ...(withImageStats ? [linkF('primary', 'Primary button'), linkF('secondary', 'Secondary button'), arr('stats', 'Stat strip', 'stat')] : []),
  ]);

export const pageHome = defineType({
  name: 'pageHome', title: 'Home page', type: 'document',
  fields: [
    seoF,
    hero(),
    obj('why', 'Why partner', [heading, img('image', 'Decorative image'),
      defineField({ name: 'pillars', type: 'array', of: [defineArrayMember({ type: 'object', fields: [str('title'), strList('facts', 'Facts'), linkF('link', 'Link')] })] })]),
    obj('work', 'Projects list', [heading, img('image', 'Photo'),
      defineField({ name: 'projects', title: 'Projects (in order)', type: 'array', of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })] })]),
    obj('industries', 'Industries served', [heading, text, linkF('link', 'Link'), arr('figures', 'Rotating figures', 'figure'),
      defineField({ name: 'images', type: 'array', of: [defineArrayMember({ type: 'image', options: { hotspot: true } })] })]),
    obj('proof', 'Testimonials', [heading, text, obj('stat', 'Stat', [str('label'), str('value')])]),
    obj('process', 'Process', [heading, text, img('image', 'Photo'), str('cta', 'Button label')]),
    obj('envelope', 'Spec sheet', [heading, arr('columns', 'Columns', 'specColumn'), linkF('link', 'Link')]),
  ],
  preview: { prepare: () => ({ title: 'Home page' }) },
});

export const pageHoningServices = defineType({
  name: 'pageHoningServices', title: 'Honing services page', type: 'document',
  fields: [
    seoF, hero(),
    obj('capabilities', 'Capabilities', [heading, text, img('image', 'Carousel photo')]),
    obj('materials', 'Materials', [heading, text]),
    obj('specs', 'What we can hold', [heading, arr('columns', 'Columns', 'specColumn')]),
    obj('equipment', 'Equipment', [heading, text]),
    obj('industries', 'Industries', [heading, text, img('image', 'Photo')]),
    obj('applications', 'Intended applications', [heading, strList('items', 'Applications')]),
    obj('secondary', 'Secondary services', [heading, strList('items', 'Services'), txt('note', 'Note', 2)]),
    obj('approvals', 'Approvals', [heading, text]),
    obj('rfq', 'Quote section', [heading, text]),
  ],
  preview: { prepare: () => ({ title: 'Honing services page' }) },
});

export const pageAbout = defineType({
  name: 'pageAbout', title: 'About page', type: 'document',
  fields: [
    seoF, hero(false),
    obj('quote', 'Leadership quote', [txt('text', 'Quote'), str('name'), str('role'), img('photo', 'Portrait')]),
    obj('story', 'Story', [heading, strList('paragraphs', 'Paragraphs'), str('valuesHeading', 'Core values heading'), strList('values', 'Core values'), arr('figures', 'Rotating figures', 'figure')]),
    obj('registration', 'Registration', [heading]),
  ],
  preview: { prepare: () => ({ title: 'About page' }) },
});

export const pageContact = defineType({
  name: 'pageContact', title: 'Contact page', type: 'document',
  fields: [seoF, str('eyebrow'), heading, text, str('directoryHeading', 'Directory heading'), img('mapImage', 'Map image (links to Google Maps)')],
  preview: { prepare: () => ({ title: 'Contact page' }) },
});

export const pageCareers = defineType({
  name: 'pageCareers', title: 'Careers page', type: 'document',
  fields: [
    seoF, heading, txt('intro', 'Intro'), txt('statement', 'Statement'), txt('statementSub', 'Statement sub-line', 2),
    defineField({ ...txt('headline', 'Headline', 2), description: 'Put [square brackets] around words shown in an amber chip, and a / where the line should break on desktop.' }),
    txt('openingsLead', 'Open positions lead', 2), txt('beforeYouApply', 'Before you apply', 2), txt('reachUs', 'Reach us', 2),
    defineField({ name: 'images', title: 'Photos (7)', type: 'array', of: [defineArrayMember({ type: 'image', options: { hotspot: true } })], validation: (r) => r.length(7),
      description: 'In order: 1 intro photo (beside the statement), 2–6 the collage left→right (4 = tall centre photo), 7 the “Before you apply” photo.' }),
  ],
  preview: { prepare: () => ({ title: 'Careers page' }) },
});

export const pageProject = defineType({
  name: 'pageProject', title: 'Project pages (shared)', type: 'document',
  fields: [
    str('relatedHeading', 'Other projects heading'), txt('relatedText', 'Other projects intro', 4),
    str('rfqHeading', 'Quote section heading'),
    defineField({ ...txt('rfqText', 'Quote section text', 3), description: '{material} is replaced with the project’s material, e.g. “aluminum”.' }),
  ],
  preview: { prepare: () => ({ title: 'Project pages (shared)' }) },
});

/** Singleton document IDs used by the website. */
export const SINGLETONS = [
  { id: 'siteSettings', type: 'siteSettings', title: 'Site settings' },
  { id: 'page-home', type: 'pageHome', title: 'Home' },
  { id: 'page-honingServices', type: 'pageHoningServices', title: 'Honing services' },
  { id: 'page-about', type: 'pageAbout', title: 'About' },
  { id: 'page-contact', type: 'pageContact', title: 'Contact' },
  { id: 'page-careers', type: 'pageCareers', title: 'Careers' },
  { id: 'page-project', type: 'pageProject', title: 'Project pages (shared)' },
] as const;

export const singletonTypes = [siteSettings, pageHome, pageHoningServices, pageAbout, pageContact, pageCareers, pageProject];
