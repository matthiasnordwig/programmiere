// Tests der Sprachdateien der Matrix-Verkaufsseiten (src/i18n/matrix/). Aufruf: npm test
// Rot, wenn eine Sprachdatei Schlüssel hat, die en.ts nicht hat, oder wenn Platzhalter, Tags oder Linkziele eines Texts
// von en.ts abweichen. Freigeschaltete Sprachen (enabled.ts) müssen zusätzlich vollständig sein (mit Rückfall es-MX → es,
// fr-CA → fr). Nicht freigeschaltete dürfen unvollständig sein; ihr Stand erscheint als Diagnose-Zeile.
// Dazu die Regeln für Adressen, hreflang, Sprachvorschlag und Links (locales.ts, core.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { LOCALES, alternates, localePath, pickLocale, versions } from '../src/i18n/matrix/locales.ts';
import { compare, countStrings, fill, localizeLinks, resolve, shape } from '../src/i18n/matrix/core.ts';
import { ENABLED } from '../src/i18n/matrix/enabled.ts';

const dir = fileURLToPath(new URL('../src/i18n/matrix/lang/', import.meta.url));
const codes = readdirSync(dir).filter((f) => f.endsWith('.ts')).map((f) => f.slice(0, -3));
const files = {};
for (const c of codes) files[c] = (await import(join(dir, `${c}.ts`))).default;
const en = files.en;

test('jede Sprachdatei gehört zu einer Sprache der App', () => {
  const known = LOCALES.map((l) => l.code);
  assert.deepEqual(codes.filter((c) => !known.includes(c)), []);
  assert.ok(codes.includes('en'));
});

test('freigeschaltete Sprachen sind bekannt und haben eine Datei', () => {
  assert.ok(ENABLED.includes('en'));
  for (const c of ENABLED) {
    assert.ok(LOCALES.some((l) => l.code === c), `${c} steht nicht in locales.ts`);
    assert.ok(codes.includes(c), `${c} hat keine Sprachdatei`);
  }
});

for (const c of codes.filter((x) => x !== 'en')) {
  test(`${c}: keine fremden Schlüssel, gleiche Platzhalter, Tags und Links wie en.ts`, (t) => {
    assert.deepEqual(compare(en, files[c], false), []);
    t.diagnostic(`${c}: ${countStrings(files[c])} von ${countStrings(en)} Texten${ENABLED.includes(c) ? ', freigeschaltet' : ''}`);
  });
}

for (const c of ENABLED) {
  test(`${c} (freigeschaltet): vollständig`, () => {
    const all = resolve(files, c); // wirft mit der Liste der fehlenden Schlüssel
    assert.deepEqual(compare(en, all, true), []);
  });
}

test('die App-Store-Bedingungen in en.ts sind das deutsche Original aus de.ts', () => {
  assert.deepEqual(en.terms, files.de.terms);
});

test('Prüfung erkennt abweichende Tags, Links, Platzhalter, Anker und fremde Schlüssel', () => {
  const ref = { a: 'x <a href="/p/">y</a> {email}', list: [{ h2: 'T', id: 'k' }] };
  assert.deepEqual(compare(ref, { a: 'x <a href="/p/">y</a> {email}', list: [{ h2: 'U', id: 'k' }] }, true), []);
  assert.equal(compare(ref, { a: 'x <a href="/q/">y</a> {email}' }, false).length, 1);
  assert.equal(compare(ref, { a: 'x <strong>y</strong> {email}' }, false).length, 2); // Tags und Link
  assert.equal(compare(ref, { a: 'x <a href="/p/">y</a>' }, false).length, 1);
  assert.equal(compare(ref, { a: ref.a, list: [{ h2: 'T', id: 'other' }] }, false).length, 1);
  assert.equal(compare(ref, { a: ref.a, extra: 'z' }, false).length, 1);
  assert.equal(compare(ref, { a: ref.a }, true).length, 1); // list fehlt
  assert.equal(compare(ref, { a: ref.a, list: [] }, false).length, 1); // Länge
  assert.deepEqual(shape('<em>a</em> {x}').tags, ['/em', 'em']);
});

test('Rückfall: es-MX nimmt, was fehlt, aus es; fehlt es auch dort, scheitert es laut', () => {
  const f = { en: { a: 'A', b: 'B' }, es: { a: 'a-es', b: 'b-es' }, 'es-MX': { b: 'b-mx' } };
  assert.deepEqual(resolve(f, 'es-MX'), { a: 'a-es', b: 'b-mx' });
  assert.throws(() => resolve({ en: f.en, es: { a: 'x' } }, 'es'), /missing b/);
});

test('Adressen: Englisch ohne Präfix, andere Sprachen klein geschrieben, App-Store-Bedingungen deutsch ohne /de/', () => {
  assert.equal(localePath('privacy', 'en'), '/projects/matrix/privacy/');
  assert.equal(localePath('privacy', 'pt-BR'), '/pt-br/projects/matrix/privacy/');
  assert.equal(localePath('matrix', 'zh-Hant'), '/zh-hant/projects/matrix/');
  assert.equal(localePath('terms', 'de'), '/projects/matrix/terms/');
  assert.equal(localePath('terms', 'fr'), '/fr/projects/matrix/terms/');
  assert.equal(localePath('termsWebsite', 'de'), '/de/projects/matrix/terms/website/');
});

test('Links in Texten zeigen auf die eigene Sprache, außer sie tragen lang oder hreflang', () => {
  const t = '<a href="/projects/matrix/terms/website/#de">x</a> <a href="/projects/matrix/privacy/" lang="en">y</a> <a href="/impressum/">z</a>';
  assert.equal(localizeLinks(t, 'fr'), '<a href="/fr/projects/matrix/terms/website/#de">x</a> <a href="/projects/matrix/privacy/" lang="en">y</a> <a href="/impressum/">z</a>');
  assert.equal(localizeLinks(t, 'en'), t);
  assert.throws(() => fill('{nope}', {}), /nope/);
});

test('hreflang: alle Fassungen, englische Varianten, x-default; nichts bei nur einer Fassung', () => {
  assert.deepEqual(alternates('pricing', ['en']), []);
  const a = alternates('pricing', ['en', 'de', 'ar']);
  assert.deepEqual(a.map((x) => x.hreflang), ['en', 'de', 'ar', 'en-GB', 'en-AU', 'en-CA', 'x-default']);
  assert.equal(a.find((x) => x.hreflang === 'ar').href, '/ar/projects/matrix/pricing/');
  // App-Store-Bedingungen: die Adresse ohne Präfix ist deutsch, eine englische Fassung gibt es nicht
  const t = alternates('terms', ['en', 'de', 'fr']);
  assert.deepEqual(t.map((x) => x.hreflang), ['de', 'fr', 'x-default']);
  assert.deepEqual(versions('terms', ['en', 'de']).map((v) => v.lang), ['de']);
});

test('Sprachvorschlag folgt navigator.languages', () => {
  const on = ['en', 'de', 'es', 'es-MX', 'fr', 'pt-BR', 'zh-Hans', 'zh-Hant'];
  assert.equal(pickLocale(['de-DE', 'en'], on), 'de');
  assert.equal(pickLocale(['en-GB', 'de'], on), 'en');
  assert.equal(pickLocale(['es-419'], on), 'es-MX');
  assert.equal(pickLocale(['es-ES'], on), 'es');
  assert.equal(pickLocale(['es-AR'], ['en', 'es']), 'es'); // es-MX nicht frei → Basis
  assert.equal(pickLocale(['fr-CA'], on), 'fr'); // fr-CA nicht frei → fr
  assert.equal(pickLocale(['pt-PT'], on), 'pt-BR');
  assert.equal(pickLocale(['zh-TW'], on), 'zh-Hant');
  assert.equal(pickLocale(['zh-Hant-HK'], on), 'zh-Hant');
  assert.equal(pickLocale(['zh-CN'], on), 'zh-Hans');
  assert.equal(pickLocale(['sv-SE', 'fr-FR'], on), 'fr'); // erste vorhandene Sprache zählt
  assert.equal(pickLocale(['sv-SE'], on), undefined);
});
