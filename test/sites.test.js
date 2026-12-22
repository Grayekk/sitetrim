// Uruchomienie: node --test
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const file = (f) => path.join(__dirname, '..', f);
const read = (f) => fs.readFileSync(file(f), 'utf8');
require('../sites.js');
const manifest = JSON.parse(read('manifest.json'));
const rulesets = manifest.declarative_net_request.rule_resources;
const site = (id) => ST.SITES.find((s) => s.id === id);

for (const s of ST.SITES) {
  test(s.name + ': opcje mają teksty po polsku i angielsku oraz unikalne nazwy', () => {
    for (const o of s.options) for (const l of ['pl', 'en']) assert.ok(o[l][0], o.id + ' ' + l);
    assert.equal(new Set(s.options.map((o) => o.id)).size, s.options.length);
  });

  test(s.name + ': opcje i reguły CSS zgadzają się w obie strony', () => {
    const css = read(`sites/${s.id}.css`);
    const inCss = new Set([...css.matchAll(/data-st~="(\w+)"/g)].map((m) => m[1]));
    assert.deepEqual([...inCss].sort(), s.options.filter((o) => !o.network && !o.script).map((o) => o.id).sort());
    if (s.options.some((o) => o.id === 'stopHome')) assert.ok(s.homeVideo);
    for (const [, mark] of s.animations) assert.ok(css.includes(`[data-st-${mark}]`), mark);
  });

  test(s.name + ': strona jest w manifeście i ma regułę sieciową, jeśli jej używa', () => {
    const cs = manifest.content_scripts.find((c) => c.css.includes(`sites/${s.id}.css`));
    assert.deepEqual(cs.js, ['sites.js', 'monitor.js', 'content.js']);
    assert.deepEqual(cs.matches, [`https://${s.host}/*`, `https://*.${s.host}/*`]);
    assert.equal(rulesets.some((r) => r.id === s.id), s.options.some((o) => o.network));
  });

  test(s.name + ': główny przełącznik wyłącza wszystko', () => {
    assert.deepEqual(ST.active(s, { ...ST.DEFAULTS, [s.id + '.enabled']: false }), []);
    assert.deepEqual(ST.active(s, ST.DEFAULTS), s.options.filter((o) => o.on).map((o) => o.id));
  });
}

test('wtyczka działa tylko na stronach z listy', () => {
  assert.equal(manifest.content_scripts.length, ST.SITES.length);
  assert.equal(manifest.host_permissions, undefined);
  assert.equal(ST.siteFor('www.twitch.tv').id, 'twitch');
  assert.equal(ST.siteFor('kick.com').id, 'kick');
  for (const h of ['example.com', 'notkick.com', 'kick.com.example.com']) assert.equal(ST.siteFor(h), null);
});

test('animacje są rozpoznawane po nazwie, obce zostają', () => {
  const kick = site('kick'), twitch = site('twitch');
  assert.equal(ST.markFor(kick, 'goal-stripes'), 'data-st-goal');
  assert.equal(ST.markFor(kick, 'leaderboards-marquee'), 'data-st-marquee');
  for (const n of ['scroll-fade-start', 'scroll-box-mask-top', 'progressive-blur-grown', 'chat-island-fade'])
    assert.equal(ST.markFor(kick, n), 'data-st-scroll');
  for (const n of ['marquee--RVNWa', 'marqueeOffset--RVNWa']) assert.equal(ST.markFor(twitch, n), 'data-st-marquee');
  assert.equal(ST.markFor(twitch, 'gradient'), 'data-st-gradient');
  // reel-spin musi dojść do końca, bo inaczej licznik pokaże złą cyfrę
  for (const n of ['reel-spin', 'dvEfcS', '', undefined]) assert.equal(ST.markFor(twitch, n), null);
});

test('Firefox: manifest różni się tylko tłem i danymi dla Mozilli', () => {
  const { background, browser_specific_settings, ...rest } = require('../tools/firefox.js').firefoxManifest(manifest);
  const { background: _bg, minimum_chrome_version, ...common } = manifest;
  assert.deepEqual(rest, common);
  assert.deepEqual(background, { scripts: ['sites.js', 'background.js'] });
  // zmiana id odcięłaby zainstalowane wtyczki od ustawień i aktualizacji
  assert.equal(browser_specific_settings.gecko.id, 'sitetrim@grayekk.github.io');
});

test('manifest wskazuje istniejące pliki', () => {
  const files = [...manifest.content_scripts.flatMap((c) => [...c.css, ...c.js]), manifest.background.service_worker,
    manifest.action.default_popup, ...Object.values(manifest.icons), ...rulesets.map((r) => r.path)];
  for (const f of files) assert.ok(fs.existsSync(file(f)), f);
});
