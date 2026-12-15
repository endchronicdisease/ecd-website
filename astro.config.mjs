import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.endchronicdisease.org',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // Astro 7 changed the default to 'jsx', which strips spaces between inline elements.
  // true keeps the whitespace handling the site was built and checked with.
  compressHTML: true,
  integrations: [sitemap()],
});
