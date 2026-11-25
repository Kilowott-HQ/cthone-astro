import { defineConfig } from 'sanity';
import { structureTool, type StructureBuilder } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes, SINGLETONS } from './schemaTypes';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? '';
const dataset = process.env.SANITY_STUDIO_DATASET ?? 'production';

const singletonTypeNames = new Set<string>(SINGLETONS.map((s) => s.type));

const collections: [string, string][] = [
  ['project', 'Projects'],
  ['job', 'Job openings'],
  ['testimonial', 'Testimonials'],
  ['contact', 'Contacts'],
  ['material', 'Materials'],
  ['machine', 'Honing machines'],
  ['gage', 'Gages'],
  ['capability', 'Capabilities'],
  ['industry', 'Industries'],
  ['certification', 'Registrations & approvals'],
  ['processStep', 'Process steps'],
];

const structure = (S: StructureBuilder) =>
  S.list()
    .title('CT Hone')
    .items([
      S.listItem().title('Pages').child(
        S.list().title('Pages').items(
          SINGLETONS.filter((s) => s.id !== 'siteSettings').map((s) =>
            S.listItem().title(s.title).id(s.id).child(S.document().schemaType(s.type).documentId(s.id))
          )
        )
      ),
      S.listItem().title('Site settings').id('siteSettings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.divider(),
      ...collections.map(([type, title]) =>
        S.listItem().title(title).schemaType(type).child(
          S.documentTypeList(type).title(title).defaultOrdering([{ field: 'order', direction: 'asc' }])
        )
      ),
    ]);

export default defineConfig({
  name: 'ct-hone',
  title: 'CT Hone',
  projectId,
  dataset,
  plugins: [structureTool({ structure }), visionTool()],
  schema: {
    types: schemaTypes,
    // Singletons can't be created from "New document".
    templates: (templates) => templates.filter(({ schemaType }) => !singletonTypeNames.has(schemaType)),
  },
  document: {
    // Singletons can't be duplicated or deleted.
    actions: (input, { schemaType }) =>
      singletonTypeNames.has(schemaType)
        ? input.filter(({ action }) => action && ['publish', 'discardChanges', 'restore'].includes(action))
        : input,
  },
});
