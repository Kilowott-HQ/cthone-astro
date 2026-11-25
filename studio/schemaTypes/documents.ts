import { defineArrayMember, defineField, defineType } from 'sanity';
import { img, str, strList, txt } from './objects';

const orderField = defineField({ name: 'order', title: 'Sort order', type: 'number' });
const byOrder = [{ title: 'Sort order', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' as const }] }];

/* ------------------------------------------------------------------ */
/* Project (12 × /services/{slug})                                      */
/* ------------------------------------------------------------------ */
export const project = defineType({
  name: 'project', title: 'Project', type: 'document',
  groups: [
    { name: 'page', title: 'Page', default: true },
    { name: 'specs', title: 'Job sheet & specs' },
    { name: 'links', title: 'Related' },
  ],
  orderings: byOrder,
  fields: [
    defineField({ name: 'title', type: 'string', group: 'page', description: 'Keep the live page title verbatim — it matches the URL.', validation: (r) => r.required() }),
    defineField({ name: 'slug', type: 'slug', group: 'page', options: { source: 'title' }, description: 'Do not change after launch: it is the URL (/services/…).', validation: (r) => r.required() }),
    defineField({ name: 'shortTitle', title: 'Short title', type: 'string', group: 'page', description: 'Used in menus and cards, e.g. “Aluminum Assembly”.', validation: (r) => r.required() }),
    defineField({ ...orderField, group: 'page', description: 'Index 01–12 shown in the eyebrow.' }),
    defineField({ name: 'sector', type: 'string', group: 'page', options: { list: ['aerospace', 'commercial'], layout: 'radio' }, validation: (r) => r.required() }),
    defineField({ name: 'safetyClass', title: 'Class', type: 'string', group: 'page', description: 'Only if the job names one, e.g. “Flight Safety”. Leave blank otherwise.' }),
    defineField({ name: 'lead', type: 'text', rows: 2, group: 'page', description: 'One sentence: bore count + method + part + tolerance held. No new claims.', validation: (r) => r.required().max(160) }),
    defineField({ name: 'summary', title: 'Card summary', type: 'text', rows: 2, group: 'page' }),
    defineField({ name: 'body', type: 'array', group: 'page', of: [defineArrayMember({ type: 'block', styles: [{ title: 'Normal', value: 'normal' }], lists: [] })] }),
    defineField({ ...img('image', 'Part photo'), group: 'page', description: 'Required. Never borrow another part’s photo.' }),
    defineField({ name: 'featuredOnHome', title: 'Show on home page', type: 'boolean', group: 'page' }),

    ...[
      ['part', 'Part'], ['assembly', 'Assembly'], ['method', 'Method'], ['stockRemoved', 'Stock removed'],
      ['tolerance', 'Tolerance'], ['microfinish', 'Microfinish'], ['material', 'Material'],
      ['materialShort', 'Material (short, for the quote line)'], ['hardness', 'Hardness'],
      ['truePosition', 'True position'], ['partLength', 'Part length'], ['equipment', 'Equipment'], ['workingFrom', 'Working from'],
    ].map(([name, title]) => defineField({ name, title, type: 'string', group: 'specs' })),
    defineField({ name: 'bores', title: 'Bore schedule', type: 'array', group: 'specs', of: [defineArrayMember({ type: 'bore' })], validation: (r) => r.max(4) }),

    defineField({ name: 'related', title: 'Other projects (3)', type: 'array', group: 'links', of: [defineArrayMember({ type: 'reference', to: [{ type: 'project' }] })], validation: (r) => r.max(3) }),
  ],
  preview: { select: { title: 'title', subtitle: 'sector', media: 'image', order: 'order' },
    prepare: ({ title, subtitle, media, order }) => ({ title, subtitle: `${String(order ?? '').padStart(2, '0')} · ${subtitle ?? ''}`, media }) },
});

/* ------------------------------------------------------------------ */
/* Collections                                                         */
/* ------------------------------------------------------------------ */
export const testimonial = defineType({
  name: 'testimonial', title: 'Testimonial', type: 'document', orderings: byOrder,
  fields: [
    txt('quote', 'Quote', 3), str('name'), str('role'), str('company'), img('photo', 'Photo'),
    defineField({ name: 'featured', title: 'Featured (large card)', type: 'boolean' }), orderField,
  ],
  preview: { select: { title: 'name', subtitle: 'company', media: 'photo' } },
});

export const material = defineType({
  name: 'material', title: 'Material', type: 'document', orderings: byOrder,
  fields: [
    str('name'), str('symbol', 'Symbol (optional)', { description: 'e.g. Al, Ti, PTFE. Leave blank to show the name large.' }),
    defineField({ name: 'group', type: 'string', options: { list: [{ title: 'Metal', value: 'metal' }, { title: 'Other', value: 'other' }], layout: 'radio' } }),
    orderField,
  ],
  preview: { select: { title: 'name', subtitle: 'symbol' } },
});

export const machine = defineType({
  name: 'machine', title: 'Honing machine', type: 'document', orderings: byOrder,
  fields: [str('name'), defineField({ name: 'count', type: 'number' }),
    defineField({ name: 'orientation', type: 'string', options: { list: ['horizontal', 'vertical'], layout: 'radio' } }), orderField],
  preview: { select: { title: 'name', subtitle: 'orientation' } },
});

const iconOptions = [
  'plane', 'tractor', 'car', 'building', 'shield', 'chip', 'bolt', 'wrench', 'factory', 'anchor', 'medical', 'motorcycle', 'oil',
  'profilometer', 'diatest', 'air', 'dial', 'pg',
];

export const gage = defineType({
  name: 'gage', title: 'Gage', type: 'document', orderings: byOrder,
  fields: [str('name'), str('range'), str('icon', 'Icon', { options: { list: iconOptions } }), orderField],
  preview: { select: { title: 'name', subtitle: 'range' } },
});

export const industry = defineType({
  name: 'industry', title: 'Industry', type: 'document', orderings: byOrder,
  fields: [
    str('name'), str('icon', 'Icon', { options: { list: iconOptions } }),
    defineField({ name: 'onHome', title: 'Show on home page', type: 'boolean' }),
    defineField({ name: 'onServices', title: 'Show on services page', type: 'boolean', initialValue: true }),
    orderField,
  ],
  preview: { select: { title: 'name' } },
});

export const certification = defineType({
  name: 'certification', title: 'Registration / approval', type: 'document', orderings: byOrder,
  fields: [str('code', 'Code', { description: 'e.g. AS9003' }), str('issuer', 'Issuer / status'), orderField],
  preview: { select: { title: 'code', subtitle: 'issuer' } },
});

export const capability = defineType({
  name: 'capability', title: 'Capability', type: 'document', orderings: byOrder,
  fields: [str('name'), str('group', 'Group', { options: { list: ['Orientation', 'Geometry', 'Part type', 'Program'] } }),
    txt('description', 'Short description (optional)', 2), img('image', 'Backdrop photo (optional)'), orderField],
  preview: { select: { title: 'name', subtitle: 'group' } },
});

export const processStep = defineType({
  name: 'processStep', title: 'Process step', type: 'document', orderings: byOrder,
  fields: [str('title'), str('text'), orderField],
  preview: { select: { title: 'title', subtitle: 'text' } },
});

export const job = defineType({
  name: 'job', title: 'Job opening', type: 'document', orderings: byOrder,
  fields: [
    str('title'), defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }),
    defineField({ name: 'active', title: 'Show on site', type: 'boolean', initialValue: true }),
    strList('tags', 'Tags'), strList('highlights', 'Highlights (card bullets)'),
    defineField({ name: 'summary', title: 'Role summary (4 columns)', type: 'array', of: [defineArrayMember({ type: 'specColumn' })] }),
    strList('duties', 'What you will do'), orderField,
  ],
  preview: { select: { title: 'title', active: 'active' }, prepare: ({ title, active }) => ({ title, subtitle: active ? 'Live' : 'Hidden' }) },
});

export const contact = defineType({
  name: 'contact', title: 'Contact', type: 'document', orderings: byOrder,
  fields: [str('role'), str('name', 'Name (optional)'), str('email'), str('phone', 'Direct line (optional)'), orderField],
  preview: { select: { title: 'role', subtitle: 'email' } },
});

export const documentTypes = [project, testimonial, material, machine, gage, industry, certification, capability, processStep, job, contact];
