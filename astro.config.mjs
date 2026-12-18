// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://programmiere.de',
  // Astro 7 defaults to JSX whitespace rules, which drop the space at a line break before a link or <code>
  // ("is in<a>DEMO.md</a>"). true keeps one space, as before Astro 7.
  compressHTML: true,
  // The checkout page (/projects/matrix/buy/) is opened only by the app: noindex, not in the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/projects/matrix/buy/') })],
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
});
