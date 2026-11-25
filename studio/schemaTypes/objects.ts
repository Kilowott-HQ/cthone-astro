import { defineArrayMember, defineField, defineType } from 'sanity';

/** Small reusable field helpers */
export const str = (name: string, title?: string, opts: Record<string, unknown> = {}) =>
  defineField({ name, title, type: 'string', ...opts });
export const txt = (name: string, title?: string, rows = 3) =>
  defineField({ name, title, type: 'text', rows });
export const img = (name: string, title?: string) =>
  defineField({
    name, title, type: 'image', options: { hotspot: true },
    fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string', description: 'Describe the photo for screen readers. Leave empty if decorative.' })],
  });
export const strList = (name: string, title?: string) =>
  defineField({ name, title, type: 'array', of: [defineArrayMember({ type: 'string' })] });

export const link = defineType({
  name: 'link', title: 'Link', type: 'object',
  fields: [str('label', 'Label', { validation: (r: any) => r.required() }), str('href', 'URL or #anchor', { validation: (r: any) => r.required() })],
  preview: { select: { title: 'label', subtitle: 'href' } },
});

export const stat = defineType({
  name: 'stat', title: 'Stat', type: 'object',
  fields: [str('value'), str('label'), defineField({ name: 'accent', title: 'Highlight in amber', type: 'boolean' })],
  preview: { select: { title: 'value', subtitle: 'label' } },
});

export const figure = defineType({
  name: 'figure', title: 'Big figure', type: 'object',
  fields: [str('value'), str('label')],
  preview: { select: { title: 'value', subtitle: 'label' } },
});

export const specItem = defineType({
  name: 'specItem', title: 'Spec', type: 'object',
  fields: [str('label'), str('value'), str('note', 'Small note (optional)'), defineField({ name: 'accent', title: 'Highlight in amber', type: 'boolean' })],
  preview: { select: { title: 'label', subtitle: 'value' } },
});

export const specColumn = defineType({
  name: 'specColumn', title: 'Spec column', type: 'object',
  fields: [str('heading'), defineField({ name: 'items', type: 'array', of: [defineArrayMember({ type: 'specItem' })] })],
  preview: { select: { title: 'heading' } },
});

export const bore = defineType({
  name: 'bore', title: 'Bore', type: 'object',
  fields: [
    str('label', 'Label', { description: 'e.g. “Bore A”, or the part name for multi-part sets (“Plunger”)' }),
    str('diameter', 'Finished I.D.', { description: 'e.g. .6300″' }),
  ],
  preview: { select: { title: 'label', subtitle: 'diameter' } },
});

export const doc = defineType({
  name: 'downloadDoc', title: 'Document', type: 'object',
  fields: [str('title'), str('meta', 'Date range / note'), defineField({ name: 'file', type: 'file', options: { accept: '.pdf' } })],
  preview: { select: { title: 'title', subtitle: 'meta' } },
});

export const seo = defineType({
  name: 'seo', title: 'SEO', type: 'object',
  options: { collapsible: true, collapsed: true },
  fields: [
    str('title', 'Page title', { validation: (r: any) => r.max(65).warning('Keep under ~60 characters') }),
    txt('description', 'Meta description', 2),
    img('ogImage', 'Social share image'),
  ],
});

export const objectTypes = [link, stat, figure, specItem, specColumn, bore, doc, seo];
