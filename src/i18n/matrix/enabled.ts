// Languages whose Matrix sales pages are built and published. A language goes on this list only after its language file
// is complete and was proofread (scripts/matrix-i18n.test.mjs then requires it to have exactly the keys of en.ts).
// Languages not on the list are not built: no pages, no hreflang, no switcher entry, no visitor hint.
export const ENABLED: readonly string[] = [
  'en', 'de', 'es', 'es-MX', 'fr', 'fr-CA', 'it', 'nl', 'pl', 'pt-BR', 'tr', 'vi', 'ru', 'ar', 'hi', 'ja', 'ko', 'zh-Hans', 'zh-Hant',
];
