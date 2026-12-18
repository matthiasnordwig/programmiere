// Dateigrößen-Grenze (gilt in jedem Projekt, ~/.claude/CLAUDE.md): eigene Quelldateien höchstens 600 Rohzeilen,
// Testdateien 1000. Darüber entlang der Verantwortlichkeiten teilen. Ausnahmen nur mit Grund und eigenem Deckel in
// EXCEPTIONS; fällt eine Datei wieder unter die Grenze, ist ihr Eintrag zu streichen (der Test meldet das). Aufruf: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const DIRS = ['src', 'scripts', 'terminal-cv/src'];
const EXT = /\.(astro|ts|tsx|js|mjs|css|sh)$/;
const LIMIT = 600;
const TEST_LIMIT = 1000;
const EXCEPTIONS = {}; // 'pfad': { cap: Zeilen, why: 'Grund' }

function* files(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (EXT.test(name)) yield p;
  }
}
const sizes = DIRS.flatMap((d) => [...files(join(root, d))]).map((p) => ({
  path: relative(root, p),
  lines: readFileSync(p, 'utf8').split('\n').length - 1,
}));

test('keine Quelldatei über der Grenze', () => {
  const over = sizes.filter((f) => {
    const limit = EXCEPTIONS[f.path]?.cap ?? (f.path.endsWith('.test.mjs') ? TEST_LIMIT : LIMIT);
    return f.lines > limit;
  });
  assert.deepEqual(over.map((f) => `${f.path}: ${f.lines}`), []);
});

test('Ausnahmen nur für Dateien, die die Grenze noch brauchen', () => {
  const stale = Object.keys(EXCEPTIONS).filter((p) => (sizes.find((f) => f.path === p)?.lines ?? 0) <= LIMIT);
  assert.deepEqual(stale, [], 'streichen');
});
