const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const script = readFileSync(join(__dirname, '..', 'script.js'), 'utf8');

test('English bootstrap avoids rewriting labels or storage, even with a bad preference', () => {
  let text = 'Start', writes = 0, saved, click;
  const label = {
    dataset: { en: 'Start', zh: '开始' },
    get textContent() { return text; },
    set textContent(next) { text = next; writes++; },
  };
  const button = { setAttribute() {}, addEventListener(_, fn) { click = fn; } };
  const document = { documentElement: {}, querySelector: () => button, querySelectorAll: () => [label] };
  const localStorage = { getItem: () => 'invalid', setItem(_, value) { saved = value; } };
  vm.runInNewContext(script, { document, localStorage });
  assert.equal(writes, 0);
  assert.equal(saved, undefined);
  click();
  assert.equal(text, '开始');
  assert.equal(saved, 'zh');
  click();
  assert.equal(text, 'Start');
  assert.equal(saved, 'en');
});
