#!/usr/bin/env node
// Deterministischer Teil des Publish-Gates (docs/decisions/0008-automated-publish-gate.md).
// Prüft einen Beitrag, BEVOR er veröffentlicht wird. Exit 0 = darf raus, 1 = darf nicht.
// Absichtlich ohne Modell: was hier steht, kann kein Prompt wegdiskutieren.
// Aufruf: node scripts/publish-check.mjs src/content/posts/<datei>.md [weitere …]
//         node scripts/publish-check.mjs --published   (alle Beiträge mit draft: false; läuft in CI)
// Tests:  npm test (scripts/publish-check.test.mjs)
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const POSTS = join(ROOT, 'src/content/posts');
const OWN_EMAIL = 'matthias.nordwig@programmiere.de';

// Astro übernimmt <!-- … --> aus Markdown unverändert ins ausgelieferte HTML, also ist jeder
// Kommentar öffentlich. Ausnahmen nur mit Grund; eine Ausnahme ohne Kommentar ist ein Fehler.
// Schlüssel: Pfad relativ zum Repo.
export const COMMENT_EXCEPTIONS = {
  'src/content/posts/nobody-actually-noticed.md':
    'alte Gliederung bleibt stehen, bis der Beitrag ohnehin überarbeitet wird (Matthias, 2026-12-02; ISSUES.md)',
};

export const exceptionKey = (file) => relative(ROOT, resolve(file)).split('\\').join('/');

// Code (Fences und Inline-Code) durch Leerzeichen ersetzen, Zeilenumbrüche bleiben: so zählen
// <!-- … --> in Codebeispielen nicht (Astro maskiert sie), die Zeilennummern stimmen trotzdem.
function maskCode(body) {
  let fence = null;
  return body.split('\n').map((line) => {
    const open = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (fence) {
      if (open && open[1][0] === fence[0] && open[1].length >= fence.length && !line.slice(open[0].length).trim()) fence = null;
      return ' '.repeat(line.length);
    }
    if (open) { fence = open[1]; return ' '.repeat(line.length); }
    return line.replace(/(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/g, (s) => ' '.repeat(s.length));
  }).join('\n');
}

// Alle HTML-Kommentare im Beitragsrumpf: [{ line, preview }], line bezogen auf die ganze Datei.
export function findHtmlComments(body, lineOffset = 0) {
  const masked = maskCode(body);
  const found = [];
  for (const hit of masked.matchAll(/<!--/g)) {
    const line = lineOffset + masked.slice(0, hit.index).split('\n').length;
    const end = body.indexOf('-->', hit.index + 4);
    const inner = body.slice(hit.index + 4, end === -1 ? undefined : end).replace(/\s+/g, ' ').trim();
    found.push({ line, preview: end === -1 ? `nicht geschlossen: ${inner.slice(0, 50)}` : inner.slice(0, 60) });
  }
  return found;
}

export function checkPost(file, { exceptions = COMMENT_EXCEPTIONS } = {}) {
  const src = readFileSync(file, 'utf8');
  const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const problems = [];
  const notes = [];
  if (!m) problems.push('kein Frontmatter');
  const fm = m ? m[1] : '';
  const body = m ? m[2] : src;
  for (const key of ['title', 'description', 'date', 'type']) {
    if (!new RegExp(`^${key}:\\s*\\S`, 'm').test(fm)) problems.push(`Frontmatter-Feld fehlt: ${key}`);
  }
  const words = body.replace(/```[\s\S]*?```/g, '').split(/\s+/).filter(Boolean).length;
  const type = (fm.match(/^type:\s*(\S+)/m) || [])[1];
  const MIN = { 'deep-dive': 800, 'build-log': 120, diy: 120 };
  if (type && MIN[type] && words < MIN[type]) problems.push(`zu kurz für ${type}: ${words} Wörter (< ${MIN[type]})`);

  const text = src;
  const rules = [
    [/<!--\s*REVIEW/i, 'offener REVIEW-Marker'],
    [/\b(TODO|FIXME|TBD|XXX)\b/, 'Platzhalter (TODO/FIXME/TBD/XXX)'],
    [/(sk-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|xox[abprs]-[A-Za-z0-9-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY)/, 'sieht nach Zugangsdaten aus'],
    // Lookbehind: /home/ und /Users/ zählen nur als Pfadanfang, nicht mitten in URLs (…/rh/home/home/…).
    [/((?<![\w.-])\/Users\/[A-Za-z]|(?<![\w.-])\/home\/[a-z]|C:\\Users\\)/, 'lokaler Benutzerpfad'],
    [/\b(10\.\d{1,3}\.\d{1,3}\.\d{1,3}|192\.168\.\d{1,3}\.\d{1,3}|172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3})\b/, 'private IP-Adresse'],
  ];
  for (const [re, why] of rules) if (re.test(text)) problems.push(why);

  const emails = [...text.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)].map((x) => x[0]);
  const foreign = emails.filter((e) => e.toLowerCase() !== OWN_EMAIL && !/@(example\.(com|org)|anthropic\.com)$/i.test(e));
  if (foreign.length) problems.push(`fremde E-Mail-Adresse(n): ${[...new Set(foreign)].join(', ')}`);

  const terms = readFileSync(join(ROOT, 'config/confidential-terms.txt'), 'utf8')
    .split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
  for (const t of terms) if (text.toLowerCase().includes(t.toLowerCase())) problems.push(`gesperrter Begriff: "${t}"`);

  const offset = m ? fm.split('\n').length + 2 : 0; // Zeilen von Frontmatter samt beider ---
  const comments = findHtmlComments(body, offset);
  const reason = exceptions[exceptionKey(file)];
  const where = comments.map((c) => `${file}:${c.line} <!-- ${c.preview}`);
  if (reason && !comments.length) problems.push('Ausnahme für HTML-Kommentare überflüssig — in COMMENT_EXCEPTIONS (scripts/publish-check.mjs) streichen');
  else if (reason) notes.push(...where.map((w) => `HTML-Kommentar (Ausnahme: ${reason}): ${w}`));
  else problems.push(...where.map((w) => `HTML-Kommentar landet im öffentlichen HTML: ${w}`));

  return { problems, notes, words };
}

export function publishedPosts(dir = POSTS) {
  return readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => join(dir, f))
    .filter((f) => /^draft:\s*false\s*$/m.test((readFileSync(f, 'utf8').match(/^---\n([\s\S]*?)\n---\n/) || [])[1] || ''))
    .map((f) => relative(process.cwd(), f));
}

function main(args) {
  if (!args.length) { console.error('usage: publish-check.mjs <post.md> […] | --published'); return 2; }
  const files = args[0] === '--published' ? publishedPosts() : args;
  let failed = 0;
  for (const file of files) {
    const { problems, notes, words } = checkPost(file);
    for (const n of notes) console.error(`publish-check: Hinweis — ${n}`);
    if (problems.length) {
      failed++;
      console.error(`publish-check: NICHT freigegeben — ${file}\n  - ${problems.join('\n  - ')}`);
    } else console.log(`publish-check: ok — ${file} (${words} Wörter)`);
  }
  return failed ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  process.exitCode = main(process.argv.slice(2));
}
