// Uruchomienie: node --test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const file = (f) => path.join(__dirname, '..', f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
require('../options.js');
const manifest = JSON.parse(read('manifest.json'));

test('każda opcja ma teksty po polsku i angielsku oraz unikalną nazwę', () => {
  for (const o of KO.OPTIONS) for (const l of ['pl', 'en']) assert.ok(o[l][0], o.id + ' ' + l);
  assert.equal(new Set(KO.OPTIONS.map((o) => o.id)).size, KO.OPTIONS.length);
});

test('opcje i reguły CSS zgadzają się w obie strony', () => {
  const inCss = new Set([...read('optimize.css').matchAll(/data-ko~="(\w+)"/g)].map((m) => m[1]));
  const wanted = KO.OPTIONS.map((o) => o.id).filter((id) => id !== 'blockAnalytics');
  assert.deepEqual([...inCss].sort(), wanted.sort());
});

test('wyłączona wtyczka nie stosuje żadnej opcji', () => {
  assert.deepEqual(KO.active({ ...KO.DEFAULTS, enabled: false }), []);
  assert.deepEqual(KO.active(KO.DEFAULTS), KO.OPTIONS.filter((o) => o.on).map((o) => o.id));
});

test('animacje Kicka są rozpoznawane po nazwie, obce zostają', () => {
  assert.equal(KO.markFor('goal-stripes'), 'data-ko-goal');
  assert.equal(KO.markFor('leaderboards-marquee'), 'data-ko-marquee');
  for (const n of ['scroll-fade-start', 'scroll-fade-end', 'scroll-box-mask-top', 'progressive-blur-grown', 'chat-island-fade'])
    assert.equal(KO.markFor(n), 'data-ko-scroll');
  for (const n of ['spin', 'fadeIn', '', undefined]) assert.equal(KO.markFor(n), null);
});

test('manifest wskazuje istniejące pliki', () => {
  const files = [...manifest.content_scripts.flatMap((c) => [...c.css, ...c.js]), manifest.background.service_worker,
    manifest.action.default_popup, ...Object.values(manifest.icons), manifest.declarative_net_request.rule_resources[0].path];
  for (const f of files) assert.ok(fs.existsSync(file(f)), f);
});
