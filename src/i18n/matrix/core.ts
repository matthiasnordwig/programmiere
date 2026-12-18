// Language files of the Matrix sales pages: reading them (with the fallback of regional variants to their base),
// turning their HTML strings into page HTML, and checking that a translation has the same keys, placeholders, tags and
// links as en.ts. Pure functions without Astro or Vite features, so the build (dict.ts) and the test
// (scripts/matrix-i18n.test.mjs) use the same code.
import { localeInfo, localePath, pageOfPath } from './locales.ts';

type Tree = { [k: string]: unknown } | unknown[];
export type Files = Record<string, Record<string, unknown>>; // language code → contents of <code>.ts

const isTree = (v: unknown): v is Tree => typeof v === 'object' && v !== null;

// Language files to consult for a language: itself, then its base (es-MX → es).
export function chain(code: string): string[] {
  const base = localeInfo(code).base;
  return base ? [code, base] : [code];
}

function at(root: unknown, path: (string | number)[]): unknown {
  let v = root;
  for (const k of path) {
    if (!isTree(v)) return undefined;
    v = (v as Record<string | number, unknown>)[k];
  }
  return v;
}

// The texts of a language (or one section of them) in the shape of en.ts: every key of en.ts, its value taken from the
// first file of the chain that has it. Throws with the list of missing keys, so a page never shows English silently.
export function resolve(files: Files, code: string, section?: string): any {
  const sources = chain(code).map((c) => files[c]);
  const missing: string[] = [];
  const walk = (ref: unknown, path: (string | number)[]): unknown => {
    if (Array.isArray(ref)) return ref.map((r, i) => walk(r, [...path, i]));
    if (isTree(ref)) return Object.fromEntries(Object.entries(ref).map(([k, r]) => [k, walk(r, [...path, k])]));
    for (const s of sources) {
      const v = at(s, path);
      if (typeof v === 'string') return v;
    }
    missing.push(path.join('.'));
    return '';
  };
  const start = section ? [section] : [];
  const out = walk(at(files.en, start), start);
  if (missing.length) throw new Error(`Matrix pages, language ${code}: missing ${missing.slice(0, 10).join(', ')}${missing.length > 10 ? ` and ${missing.length - 10} more` : ''}`);
  return out;
}

// Links to pages in scope point to the same page in the current language. A link that carries lang or hreflang points
// to a language version on purpose and stays as written.
export function localizeLinks(html: string, locale: string): string {
  return html.replace(/<a\b([^>]*)>/g, (tag, attrs: string) => {
    if (/\s(?:hreflang|lang)=/.test(attrs)) return tag;
    return tag.replace(/href="([^"]*)"/, (h, href: string) => {
      const page = pageOfPath(href);
      if (!page) return h;
      const hash = href.includes('#') ? href.slice(href.indexOf('#')) : '';
      return `href="${localePath(page, locale)}${hash}"`;
    });
  });
}

// Fills {name} placeholders; an unknown name fails the build.
export function fill(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (_, name: string) => {
    if (!(name in vars)) throw new Error(`Matrix pages: no value for placeholder {${name}} in "${text.slice(0, 60)}…"`);
    return vars[name];
  });
}

// What must be the same in every translation of a string: placeholders, tags (opening and closing, by name) and link
// targets. Sorted, because word order may change.
export function shape(text: string) {
  const sorted = (re: RegExp) => [...text.matchAll(re)].map((m) => m[1]).sort();
  return {
    placeholders: sorted(/\{(\w+)\}/g),
    tags: sorted(/<(\/?[a-z][a-z0-9]*)\b/gi),
    hrefs: sorted(/href="([^"]*)"/g),
  };
}

// Differences between a language file and en.ts: keys en.ts does not have, keys missing (only when `complete`),
// different list lengths, and strings whose placeholders, tags or links differ. `id` values (anchors) must be equal.
export function compare(en: unknown, other: unknown, complete: boolean, path = ''): string[] {
  const out: string[] = [];
  if (Array.isArray(en)) {
    if (!Array.isArray(other)) return [`${path}: should be a list`];
    if (other.length !== en.length) out.push(`${path}: ${other.length} entries instead of ${en.length}`);
    en.forEach((e, i) => { if (i < other.length) out.push(...compare(e, other[i], complete, `${path}[${i}]`)); });
    return out;
  }
  if (isTree(en)) {
    if (!isTree(other) || Array.isArray(other)) return [`${path}: should be a group of keys`];
    const o = other as Record<string, unknown>;
    const e = en as Record<string, unknown>;
    for (const k of Object.keys(o)) if (!(k in e)) out.push(`${path ? path + '.' : ''}${k}: key not in en.ts`);
    for (const k of Object.keys(e)) {
      const p = path ? `${path}.${k}` : k;
      if (!(k in o)) { if (complete) out.push(`${p}: missing`); continue; }
      out.push(...compare(e[k], o[k], complete, p));
    }
    return out;
  }
  if (typeof other !== 'string') return [`${path}: should be text`];
  if (path.endsWith('.id') && other !== en) return [`${path}: anchor must stay "${en}"`];
  const a = shape(en as string);
  const b = shape(other);
  for (const k of ['placeholders', 'tags', 'hrefs'] as const) {
    if (a[k].join('|') !== b[k].join('|')) out.push(`${path}: ${k} differ (en: ${a[k].join(' ') || '-'}; here: ${b[k].join(' ') || '-'})`);
  }
  return out;
}

// Number of texts in a language file or a part of it (for the progress line of the test).
export function countStrings(v: unknown): number {
  if (typeof v === 'string') return 1;
  if (isTree(v)) return Object.values(v).reduce((n: number, x) => n + countStrings(x), 0);
  return 0;
}
