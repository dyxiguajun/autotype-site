const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const html = readFileSync(join(__dirname, '..', '404.html'), 'utf8');
const paths = [...html.matchAll(/<(?:a|link|img)\b[^>]*? (?:href|src)="([^"]+)"/g)].map(m => m[1]);

for (const [root, missing] of [
  ['https://dyxiguajun.github.io/autotype-site/', 'missing'],
  ['https://dyxiguajun.github.io/autotype-site/', 'missing/path/'],
  ['http://localhost:8000/', 'missing/path/'],
  ['file:///example/autotype-site/', '404.html'],
]) {
  test(`404 links resolve to site root from ${root + missing}`, () => {
    const location = new URL(missing, root);
    const base = { href: html.match(/<base href="([^"]+)"/)?.[1] || './' };
    const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
    if (script) vm.runInNewContext(script, { location, document: { querySelector: () => base } });
    const url = new URL(base.href, location);
    assert.deepEqual(paths.map(path => new URL(path, url).href).sort(),
      ['autotype-icon.png', 'favicon.ico', 'index.html', 'styles.css'].map(path => root + path));
  });
}
