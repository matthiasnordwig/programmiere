// Languages of the Matrix sales pages (product page, pricing, checkout, terms, refunds, privacy and the footer row with
// the buying links). Same codes, endonyms and writing directions as the app (~/matrix/app/src/i18n/locales.ts, without
// the QA locales en-XA/en-XB). en-GB, en-AU and en-CA have no pages of their own: they read the English page, which
// names them in hreflang. es-MX and fr-CA may hold only what differs from es and fr (`base`).
// Pure data and functions, no Astro or Vite features: scripts/matrix-i18n.test.mjs imports this file with plain Node.
// A new app language: one entry here plus its language file lang/<code>.ts (HANDBUCH.md "Neue Sprache").

export interface LocaleInfo {
  code: string; // BCP 47 tag as in the app, also the language file name and the hreflang value
  endonym: string; // name of the language in that language (switcher label), never translated
  dir: 'ltr' | 'rtl';
  intl: string; // tag for Intl date and price formatting
  paddle?: string; // locale for Paddle.js Checkout.open settings.locale; missing = Paddle picks from the browser
  base?: string; // language file that fills what this file leaves out (regional variants only)
}

// Paddle.js accepts (developer.paddle.com, Paddle.Checkout.open settings.locale, read 2026-12-18): ar, zh-Hans, zh-TW,
// da, nl, en, fr, de, it, ja, ko, no, pl, pt, pt-BR, tr, ru, es, sv. Not offered: vi, hi; for them the checkout follows
// the browser and the buyer can switch language at the bottom of the checkout.
export const LOCALES: readonly LocaleInfo[] = [
  { code: 'en', endonym: 'English', dir: 'ltr', intl: 'en-GB', paddle: 'en' },
  { code: 'de', endonym: 'Deutsch', dir: 'ltr', intl: 'de-DE', paddle: 'de' },
  { code: 'es', endonym: 'Español (España)', dir: 'ltr', intl: 'es-ES', paddle: 'es' },
  { code: 'es-MX', endonym: 'Español (México)', dir: 'ltr', intl: 'es-MX', paddle: 'es', base: 'es' },
  { code: 'fr', endonym: 'Français', dir: 'ltr', intl: 'fr-FR', paddle: 'fr' },
  { code: 'fr-CA', endonym: 'Français (Canada)', dir: 'ltr', intl: 'fr-CA', paddle: 'fr', base: 'fr' },
  { code: 'it', endonym: 'Italiano', dir: 'ltr', intl: 'it-IT', paddle: 'it' },
  { code: 'nl', endonym: 'Nederlands', dir: 'ltr', intl: 'nl-NL', paddle: 'nl' },
  { code: 'pl', endonym: 'Polski', dir: 'ltr', intl: 'pl-PL', paddle: 'pl' },
  { code: 'pt-BR', endonym: 'Português (Brasil)', dir: 'ltr', intl: 'pt-BR', paddle: 'pt-BR' },
  { code: 'tr', endonym: 'Türkçe', dir: 'ltr', intl: 'tr-TR', paddle: 'tr' },
  { code: 'vi', endonym: 'Tiếng Việt', dir: 'ltr', intl: 'vi-VN' },
  { code: 'ru', endonym: 'Русский', dir: 'ltr', intl: 'ru-RU', paddle: 'ru' },
  { code: 'ar', endonym: 'العربية', dir: 'rtl', intl: 'ar-u-nu-latn', paddle: 'ar' },
  { code: 'hi', endonym: 'हिन्दी', dir: 'ltr', intl: 'hi-IN' },
  { code: 'ja', endonym: '日本語', dir: 'ltr', intl: 'ja-JP', paddle: 'ja' },
  { code: 'ko', endonym: '한국어', dir: 'ltr', intl: 'ko-KR', paddle: 'ko' },
  { code: 'zh-Hans', endonym: '简体中文', dir: 'ltr', intl: 'zh-CN', paddle: 'zh-Hans' },
  { code: 'zh-Hant', endonym: '繁體中文', dir: 'ltr', intl: 'zh-TW', paddle: 'zh-TW' },
];

// English variants of the app: they read the English page (hreflang only, no pages of their own).
export const EN_VARIANTS = ['en-GB', 'en-AU', 'en-CA'];

export function localeInfo(code: string): LocaleInfo {
  const info = LOCALES.find((l) => l.code === code);
  if (!info) throw new Error(`unknown Matrix page locale ${code}`);
  return info;
}

// Path segment of a language: the code in lower case (/pt-br/…, /zh-hans/…).
export const pathSegment = (code: string) => code.toLowerCase();

// The pages in scope, by id, with their English (unprefixed) address. Other languages live under /<segment><address>.
export const PAGES = {
  matrix: '/projects/matrix/',
  pricing: '/projects/matrix/pricing/',
  buy: '/projects/matrix/buy/',
  terms: '/projects/matrix/terms/',
  termsWebsite: '/projects/matrix/terms/website/',
  refunds: '/projects/matrix/refunds/',
  privacy: '/projects/matrix/privacy/',
} as const;
export type PageId = keyof typeof PAGES;

// Language of the original at the unprefixed address. The App Store terms exist only in German: the unprefixed address
// shows the German original, and there is no separate /de/ page for them.
const SOURCE: Partial<Record<PageId, string>> = { terms: 'de' };
export const sourceLang = (page: PageId) => SOURCE[page] ?? 'en';

// Binding versions of the legal texts; every other language shows the translation notice (common.translationNotice).
export const BINDING: Partial<Record<PageId, string[]>> = {
  terms: ['de'],
  termsWebsite: ['en', 'de'],
  refunds: ['en'],
  privacy: ['en'],
};

// Language the page body is written in, for <html lang> and dir.
export const contentLang = (page: PageId, locale: string) => (locale === 'en' ? sourceLang(page) : locale);

// Address of a page in a language. English and the page's original language use the unprefixed address.
export function localePath(page: PageId, locale: string): string {
  if (locale === 'en' || locale === sourceLang(page)) return PAGES[page];
  localeInfo(locale);
  return `/${pathSegment(locale)}${PAGES[page]}`;
}

// Page id of an English address (with or without #fragment), or undefined for any other address.
export function pageOfPath(path: string): PageId | undefined {
  const bare = path.split('#')[0];
  return (Object.keys(PAGES) as PageId[]).find((id) => PAGES[id] === bare);
}

// The language versions of a page among the given enabled languages: one entry per distinct address, in list order.
export function versions(page: PageId, enabled: readonly string[]) {
  const seen = new Set<string>();
  const out: { locale: string; lang: string; href: string }[] = [];
  for (const l of LOCALES) {
    if (!enabled.includes(l.code)) continue;
    const href = localePath(page, l.code);
    if (seen.has(href)) continue;
    seen.add(href);
    out.push({ locale: l.code, lang: contentLang(page, l.code), href });
  }
  return out;
}

// hreflang entries of a page: every version under its language, the English variants on the English page, x-default
// on the unprefixed address. Empty while the page has only one version.
export function alternates(page: PageId, enabled: readonly string[]) {
  const v = versions(page, enabled);
  if (v.length < 2) return [];
  const out = v.map((x) => ({ hreflang: x.lang, href: x.href }));
  if (sourceLang(page) === 'en') for (const code of EN_VARIANTS) out.push({ hreflang: code, href: PAGES[page] });
  out.push({ hreflang: 'x-default', href: PAGES[page] });
  return out;
}

// The visitor's best page language from navigator.languages, or undefined. Takes the first browser language that maps
// to an enabled language (regional Spanish outside Spain → es-MX, Chinese by script or region, Portuguese → pt-BR,
// French in Canada → fr-CA, any English → en); a variant that is not enabled falls back to its base.
export function pickLocale(browser: readonly string[], enabled: readonly string[]): string | undefined {
  const has = (c: string) => enabled.includes(c);
  for (const raw of browser) {
    const tag = raw.toLowerCase();
    const [lang, ...rest] = tag.split('-');
    const region = rest.find((p) => p.length === 2 || /^\d{3}$/.test(p));
    let want: string | undefined = LOCALES.find((l) => l.code.toLowerCase() === tag)?.code;
    if (!want) {
      if (lang === 'zh') want = rest.includes('hant') || ['tw', 'hk', 'mo'].includes(region ?? '') ? 'zh-Hant' : 'zh-Hans';
      else if (lang === 'es') want = region && region !== 'es' ? 'es-MX' : 'es';
      else if (lang === 'fr') want = region === 'ca' ? 'fr-CA' : 'fr';
      else if (lang === 'pt') want = 'pt-BR';
      else want = LOCALES.find((l) => l.code === lang)?.code;
    }
    if (!want) continue;
    if (has(want)) return want;
    const base = LOCALES.find((l) => l.code === want)?.base;
    if (base && has(base)) return base;
  }
  return undefined;
}
