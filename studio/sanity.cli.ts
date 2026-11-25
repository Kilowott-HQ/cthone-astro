import { defineCliConfig } from 'sanity/cli';

export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID ?? '',
    dataset: process.env.SANITY_STUDIO_DATASET ?? 'production',
  },
  // Hosted Studio: https://ct-hone.sanity.studio
  studioHost: 'ct-hone',
  deployment: { appId: 'ge5ze4a75j3w027kg1vgcrkp' },
  // Static web build reads published content; rebuild on publish via webhook (see README).
});
