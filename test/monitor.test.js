// Uruchomienie: node --test
const test = require('node:test');
const assert = require('node:assert');
require('../sites.js');
require('../monitor.js');
const M = STMonitor;
const kick = ST.SITES.find((s) => s.id === 'kick');
const twitch = ST.SITES.find((s) => s.id === 'twitch');

// n kolejnych sprawdzeń, każde na innej stronie
function run(site, state, results, n, version = '1', from = 0) {
  let fresh = [];
  for (let i = 0; i < n; i++) ({ state, fresh } = M.update(state, site, results, from + i, 1000 + from + i, version));
  return { state, fresh };
}

test('stały element: alarm po trzech różnych stronach, nie wcześniej', () => {
  const two = run(kick, null, { ambient: false }, 2);
  assert.equal(two.state.options.ambient.broken, 0);
  const three = run(kick, two.state, { ambient: false }, 1, '1', 2);
  assert.deepEqual(three.fresh, ['ambient']);
  assert.deepEqual(three.state.log.map((l) => l.e), ['gone']);
});

test('ta sama strona odświeżana w kółko liczy się raz', () => {
  let state = null;
  for (let i = 0; i < 10; i++) ({ state } = M.update(state, kick, { ambient: false }, 7, i, '1'));
  assert.equal(state.options.ambient.broken, 0);
});

test('element, który bywa: bez alarmu, jeśli nigdy go nie było; po zobaczeniu dopiero po 20 stronach', () => {
  assert.equal(run(kick, null, { hideKicks: false }, 50).state.options.hideKicks.broken, 0);
  const seen = run(kick, null, { hideKicks: true }, 1).state;
  assert.equal(run(kick, seen, { hideKicks: false }, 19, '1', 1).state.options.hideKicks.broken, 0);
  assert.ok(run(kick, seen, { hideKicks: false }, 20, '1', 1).state.options.hideKicks.broken);
});

test('rzadki element nigdy nie alarmuje', () => {
  const seen = run(kick, null, { hideReplay: true }, 1).state;
  assert.equal(run(kick, seen, { hideReplay: false }, 100, '1', 1).state.options.hideReplay.broken, 0);
});

test('powrót elementu kasuje alarm i trafia do dziennika, a nowa wersja liczy od zera', () => {
  const gone = run(kick, null, { ambient: false }, 3).state;
  const back = run(kick, gone, { ambient: true }, 1, '1', 5).state;
  assert.equal(back.options.ambient.broken, 0);
  assert.deepEqual(back.log.map((l) => l.e), ['gone', 'back']);
  assert.equal(run(kick, gone, {}, 1, '2').state.options.ambient.broken, 0);
});

test('rodzaj strony', () => {
  assert.equal(M.pageType(kick, '/'), 'home');
  assert.equal(M.pageType(kick, '/xqc'), 'channel');
  assert.equal(M.pageType(kick, '/browse'), 'other');
  assert.equal(M.pageType(twitch, '/directory'), 'other');
  assert.equal(M.pageType(twitch, '/xqc/videos'), 'other');
});

test('podpowiada podobne nazwy', () => {
  const names = ['data-testid="live-viewer-counter"', 'data-testid="gift-sub"', '#chatroom-messages'];
  assert.deepEqual(M.similar('[data-testid="viewer-count"]', names), ['data-testid="live-viewer-counter"']);
});

test('każda opcja poza ogólnymi i sieciowymi ma sprawdzenie', () => {
  const general = ['blur', 'animations', 'blockAnalytics'];
  for (const s of ST.SITES) for (const o of s.options) {
    if (general.includes(o.id)) { assert.equal(o.check, undefined); continue; }
    assert.ok(o.check && (o.check.sel || o.check.keyframes), s.id + '.' + o.id);
    assert.ok(['steady', 'often', 'rare'].includes(o.check.kind), o.id);
    assert.ok(['any', 'home', 'channel'].includes(o.check.on), o.id);
  }
});
