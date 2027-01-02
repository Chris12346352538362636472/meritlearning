const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'web', 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(__dirname, '..', 'web', 'styles.css'), 'utf8');

test('every form control has an associated label', () => {
  const controlIds = [...html.matchAll(/<(?:input|select|textarea)[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(controlIds.length > 0);
  for (const id of controlIds) {
    assert.match(html, new RegExp(`<label[^>]*\\bfor="${id}"`), `missing label for #${id}`);
  }
});

test('keyboard focus is visible on interactive elements', () => {
  assert.match(css, /:focus-visible/);
  assert.match(css, /outline:\s*3px solid/);
});
