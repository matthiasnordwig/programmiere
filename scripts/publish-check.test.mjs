// Tests für scripts/publish-check.mjs (node:test, ohne Abhängigkeiten). Aufruf: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { checkPost, exceptionKey, findHtmlComments, publishedPosts } from './publish-check.mjs';

const dir = mkdtempSync(join(tmpdir(), 'publish-check-'));
const FM = '---\ntitle: T\ndescription: D\ndate: 2026-12-02\ntype: diy\ndraft: false\n---\n';
const FILLER = Array.from({ length: 130 }, (_, i) => `wort${i}`).join(' ');
const post = (name, body, fm = FM) => {
  const file = join(dir, name);
  writeFileSync(file, fm + body);
  return file;
};

test('sauberer Beitrag geht durch', () => {
  const r = checkPost(post('ok.md', `${FILLER}\n`));
  assert.deepEqual(r.problems, []);
});

test('HTML-Kommentar wird mit Datei und Zeile gemeldet', () => {
  const file = post('kommentar.md', `${FILLER}\n\nAbsatz\n<!--\nGliederung: lokaler Kram\n-->\n`);
  const r = checkPost(file);
  assert.equal(r.problems.length, 1);
  assert.match(r.problems[0], /HTML-Kommentar/);
  // Frontmatter 7 Zeilen + FILLER, Leerzeile, Absatz → Kommentar beginnt in Zeile 11.
  assert.ok(r.problems[0].includes(`${file}:11 <!-- Gliederung: lokaler Kram`), r.problems[0]);
});

test('mehrere Kommentare, auch einzeilig und mitten im Satz, jeweils eigene Meldung', () => {
  const r = checkPost(post('mehrere.md', `${FILLER} <!-- a -->\n\nText <!--b--> weiter\n`));
  assert.equal(r.problems.filter((p) => p.includes('HTML-Kommentar')).length, 2);
});

test('nicht geschlossener Kommentar zählt auch', () => {
  const r = checkPost(post('offen.md', `${FILLER}\n<!-- vergessen\n`));
  assert.match(r.problems.join('\n'), /nicht geschlossen/);
});

test('Kommentare in Codeblöcken und Inline-Code sind erlaubt', () => {
  const body = `${FILLER}\n\n\`\`\`html\n<!-- im Beispiel -->\n\`\`\`\n\n~~~\n<!-- auch hier -->\n~~~\n\nInline \`<!-- x -->\` ok.\n`;
  assert.deepEqual(findHtmlComments(body), []);
  assert.deepEqual(checkPost(post('code.md', body)).problems, []);
});

test('Kommentar nach einem Codeblock wird wieder gefunden', () => {
  const found = findHtmlComments('```\n<!-- a -->\n```\n<!-- b -->\n');
  assert.deepEqual(found.map((c) => c.line), [4]);
});

test('Ausnahme macht den Kommentar zum Hinweis, die Fundstelle bleibt sichtbar', () => {
  const file = post('ausnahme.md', `${FILLER}\n<!-- alte Gliederung -->\n`);
  const r = checkPost(file, { exceptions: { [exceptionKey(file)]: 'Grund' } });
  assert.deepEqual(r.problems, []);
  assert.equal(r.notes.length, 1);
  assert.match(r.notes[0], /Ausnahme: Grund.*:9 <!-- alte Gliederung/);
});

test('Ausnahme ohne Kommentar ist ein Fehler (streichen)', () => {
  const file = post('ausnahme-leer.md', `${FILLER}\n`);
  const r = checkPost(file, { exceptions: { [exceptionKey(file)]: 'Grund' } });
  assert.match(r.problems.join('\n'), /überflüssig/);
});

test('bestehende Regeln greifen weiter (lokaler Pfad, REVIEW-Marker)', () => {
  const r = checkPost(post('alt.md', `${FILLER}\n/Users/jemand/x\n<!-- REVIEW: prüfen -->\n`));
  assert.ok(r.problems.includes('lokaler Benutzerpfad'));
  assert.ok(r.problems.includes('offener REVIEW-Marker'));
});

test('--published nimmt nur Beiträge mit draft: false', () => {
  const sub = mkdtempSync(join(dir, 'posts-'));
  writeFileSync(join(sub, 'a.md'), FM + 'x');
  writeFileSync(join(sub, 'b.md'), FM.replace('draft: false', 'draft: true') + 'x');
  writeFileSync(join(sub, 'c.md'), FM.replace('draft: false\n', '') + 'draft: false\n');
  assert.deepEqual(publishedPosts(sub).map((f) => f.split('/').pop()), ['a.md']);
});
