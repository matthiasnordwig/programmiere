// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { ENABLED } from './src/i18n/matrix/enabled.ts';
import { pathSegment } from './src/i18n/matrix/locales.ts';

export default defineConfig({
  site: 'https://programmiere.de',
  // Astro 7 defaults to JSX whitespace rules, which drop the space at a line break before a link or <code>
  // ("is in<a>DEMO.md</a>"). true keeps one space, as before Astro 7.
  compressHTML: true,
  // Languages of the Matrix sales pages (src/i18n/matrix/): English at the existing addresses, every other enabled
  // language under /<code in lower case>/projects/matrix/…. The rest of the site is English only.
  i18n: {
    defaultLocale: 'en',
    locales: ENABLED.map((code) => (code === 'en' ? 'en' : { path: pathSegment(code), codes: [code] })),
    routing: { prefixDefaultLocale: false },
  },
  // The checkout page (/projects/matrix/buy/ and its language versions) is opened only by the app: noindex, not in the
  // sitemap. Every other language version is in the sitemap like any page.
  integrations: [sitemap({ filter: (page) => !page.includes('/projects/matrix/buy/') })],
  markdown: { shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } } },
});
