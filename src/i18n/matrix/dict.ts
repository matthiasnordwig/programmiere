// Entry point of the Matrix page texts for Astro: loads every language file in lang/, gives a page its texts
// (`texts`), turns HTML strings into page HTML (`html`: links to the same page in the current language, placeholders
// filled), formats dates and prices per language, and builds the language-dependent parts every Matrix page shares
// (shop links, versions for switcher and hreflang). Rules for the language files: core.ts, locales.ts.
import { SITE } from '../../site';
import { PADDLE, MATRIX_PLANS, MATRIX_CURRENCY, MATRIX_SHOP_LINKS, MATRIX_CANCEL } from '../../data/matrix-shop';
import { ENABLED } from './enabled.ts';
import { fill, localizeLinks, resolve, type Files } from './core.ts';
import { LOCALES, PAGES, alternates, contentLang, localeInfo, localePath, pageOfPath, pathSegment, versions, BINDING, type PageId } from './locales.ts';

const modules = import.meta.glob('./lang/*.ts', { eager: true }) as Record<string, { default?: Record<string, unknown> }>;
export const FILES: Files = Object.fromEntries(
  LOCALES.flatMap((l) => {
    const m = modules[`./lang/${l.code}.ts`];
    return m?.default ? [[l.code, m.default]] : [];
  }),
);

export type Texts = ReturnType<typeof textsOf>;
const textsOf = (code: string) => resolve(FILES, code) as typeof import('./lang/en.ts').default;
const cache = new Map<string, Texts>();
// All texts of an enabled language, shaped like en.ts. Fails the build if a key is missing.
export function texts(code: string): Texts {
  if (!cache.has(code)) cache.set(code, textsOf(code));
  return cache.get(code)!;
}
// One section of a language that is not enabled yet (the German originals shown on English pages).
export const section = (code: string, name: string) => resolve(FILES, code, name);

// Values every text may use as {name}.
export const GLOBALS: Record<string, string> = {
  email: SITE.email,
  author: SITE.author,
  winId: SITE.matrixWinId,
  dmgUrl: SITE.matrixDmg,
  dmgSha: `${SITE.matrixDmg}.sha256`,
  dmgVersion: SITE.matrixDmgVersion,
  dmgMacos: SITE.matrixDmgMacos,
  paddlePortal: PADDLE.portal,
  paddleBuyerTerms: PADDLE.buyerTerms,
  paddleRefundPolicy: PADDLE.refundPolicy,
  paddlePrivacy: PADDLE.privacy,
};

// Plain text with its placeholders filled (escaped by Astro on output).
export const fmt = (text: string, vars: Record<string, string> = {}) => fill(text, { ...GLOBALS, ...vars });

// Address of an English page address in a language (other addresses unchanged).
export function href(locale: string, path: string): string {
  const page = pageOfPath(path);
  if (!page) return path;
  return localePath(page, locale) + (path.includes('#') ? path.slice(path.indexOf('#')) : '');
}

// HTML for set:html from a text of the language file.
export const html = (locale: string, text: string, vars: Record<string, string> = {}) =>
  fill(localizeLinks(text, locale), { ...GLOBALS, ...vars });

export const formatDate = (locale: string, iso: string) =>
  new Intl.DateTimeFormat(localeInfo(locale).intl, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${iso}T00:00:00Z`));

export const formatPrice = (locale: string, amount: number) =>
  new Intl.NumberFormat(localeInfo(locale).intl, { style: 'currency', currency: MATRIX_CURRENCY }).format(amount);

// Plans with their texts and formatted price.
export function plans(locale: string) {
  const t = texts(locale);
  return MATRIX_PLANS.map((p) => ({
    ...p,
    name: t.plans[p.id].name,
    line: t.plans[p.id].line,
    price: formatPrice(locale, p.amount),
    periodText: p.period === 'once' ? t.plans.once : t.plans.perYear,
  }));
}

// Links of the shop row (footer and MatrixShopLinks) and the cancel link, in a language.
export function shopLinks(locale: string) {
  const t = texts(locale);
  return {
    links: MATRIX_SHOP_LINKS.map((l) => ({ href: localePath(l.page, locale), label: t.shop[l.label] })),
    cancel: { href: MATRIX_CANCEL.href, label: t.shop.cancel, de: locale === 'de' ? undefined : MATRIX_CANCEL.labelDe },
  };
}

// Everything the layout needs for a Matrix page in a language.
export function pageInfo(page: PageId, locale: string) {
  const lang = contentLang(page, locale);
  const binding = BINDING[page];
  return {
    page,
    locale,
    lang,
    dir: localeInfo(lang).dir,
    versions: versions(page, ENABLED).map((v) => ({ ...v, endonym: localeInfo(v.lang).endonym })),
    alternates: alternates(page, ENABLED),
    original: PAGES[page],
    isTranslation: binding ? !binding.includes(lang) : false,
  };
}

// getStaticPaths of a Matrix page: the unprefixed address for English, /<segment>/… for every other enabled language
// that has an address of its own.
export function staticPaths(page: PageId) {
  return ENABLED.filter((code) => code === 'en' || localePath(page, code) !== PAGES[page]).map((code) => ({
    params: { lang: code === 'en' ? undefined : pathSegment(code) },
    props: { locale: code },
  }));
}
