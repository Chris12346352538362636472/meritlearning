import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(root, 'web', 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'web', 'styles.css'), 'utf8');

test('every form control has an associated label', () => {
  const controlIds = [...html.matchAll(/<(?:input|select|textarea)[^>]*\bid="([^"]+)"/g)].map(
    (match) => match[1]
  );
  assert.ok(controlIds.length > 0);
  for (const id of controlIds) {
    assert.match(html, new RegExp(`<label[^>]*\\bfor="${id}"`), `missing label for #${id}`);
  }
});

test('keyboard focus is visible on interactive elements', () => {
  assert.match(css, /:focus-visible/);
  assert.match(css, /outline:\s*3px solid/);
});
