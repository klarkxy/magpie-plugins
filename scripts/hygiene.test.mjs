import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

test('README and package docs have no broken relative links', () => {
  const docs = [
    'README.md',
    'packages/new-api/README.md',
    'packages/quota-collector/README.md',
  ];
  const linkRe = /!?\[[^\]]*\]\(([^)\s]+)\)/g;
  for (const rel of docs) {
    const abs = resolve(ROOT, rel);
    assert.ok(existsSync(abs), `Missing expected doc: ${rel}`);
    const text = readFileSync(abs, 'utf8').replace(/```[\s\S]*?```/g, '');
    for (const m of text.matchAll(linkRe)) {
      const target = m[1];
      if (/^(https?:|mailto:|#)/.test(target)) continue;
      const filePart = target.split('#')[0];
      if (!filePart) continue;
      const resolved = resolve(dirname(abs), filePart);
      assert.ok(existsSync(resolved), `${rel}: broken relative link -> ${target}`);
    }
  }
});

test('generated directory is gitignored to prevent leaking local state', () => {
  const gitignore = readFileSync(resolve(ROOT, '.gitignore'), 'utf8');
  assert.match(gitignore, /^generated\/?$/m, '.gitignore must ignore generated/');
});
