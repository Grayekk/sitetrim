// SiteTrim – samokontrola. Sprawdza, czy elementy, na których opierają się opcje ("check" w sites.js),
// nadal są na stronie, prowadzi dziennik zmian i układa miniraport do naprawy.
// Wszystko zostaje w przeglądarce. W raporcie nie ma nazw kanałów, adresów ani treści czatu.
(() => {
  'use strict';
  // Ile różnych stron z rzędu musi nie mieć elementu, zanim uznamy, że strona się zmieniła:
  // steady – element jest zawsze, often – bywa (np. tylko na żywo), rare – nie alarmujemy wcale.
  const LIMIT = { steady: 3, often: 20, rare: Infinity };
  const LOG_MAX = 60;

  function pageType(site, path) {
    if (path === '/') return 'home';
    const m = path.match(/^\/([\w-]+)\/?$/);
    return m && !site.notChannels.includes(m[1].toLowerCase()) ? 'channel' : 'other';
  }

  // Skrót zamiast adresu, żeby nie zapisywać, które kanały były oglądane. Ta sama strona liczy się raz na godzinę.
  function pageKey(path, now) {
    let h = 0;
    for (const c of path + '|' + Math.floor(now / 3600000)) h = (h * 31 + c.charCodeAt(0)) | 0;
    return h;
  }

  // Dopisuje wynik jednego sprawdzenia ({ idOpcji: czyJest }). Zwraca nowy stan i świeżo wykryte problemy.
  function update(old, site, results, key, now, version) {
    const state = { version, checkedAt: now, options: {}, log: [...(old?.log || [])] };
    const sameVersion = old?.version === version;
    for (const [id, o] of Object.entries(old?.options || {})) {
      // nowa wersja wtyczki mogła już naprawić regułę, więc liczymy od zera
      state.options[id] = sameVersion ? { ...o, miss: [...o.miss] } : { seen: o.seen, miss: [], broken: 0 };
    }
    const fresh = [];
    for (const [id, found] of Object.entries(results)) {
      const kind = site.options.find((o) => o.id === id).check.kind;
      const o = state.options[id] || (state.options[id] = { seen: 0, miss: [], broken: 0 });
      if (found) {
        if (o.broken) state.log.push({ t: now, id, e: 'back' });
        Object.assign(o, { seen: now, miss: [], broken: 0 });
      } else if (!o.broken && LIMIT[kind] !== Infinity && (kind === 'steady' || o.seen) && !o.miss.includes(key)) {
        o.miss.push(key);
        if (o.miss.length >= LIMIT[kind]) {
          Object.assign(o, { broken: now, miss: [] });
          state.log.push({ t: now, id, e: 'gone' });
          fresh.push(id);
        }
      }
    }
    state.log = state.log.slice(-LOG_MAX);
    return { state, fresh };
  }

  // Nazwy podobne do zaginionego selektora – zwykle element dostał po prostu nową nazwę.
  const DULL = new Set(['data', 'target', 'testid', 'test', 'selector', 'button', 'container', 'wrapper', 'true', 'html']);
  const words = (s) => [...new Set(s.toLowerCase().match(/[a-z]{4,}/g) || [])].filter((w) => !DULL.has(w));
  function similar(selector, names) {
    const want = words(selector);
    return names.map((n) => [n, want.filter((w) => n.toLowerCase().includes(w)).length])
      .filter(([, hits]) => hits).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([n]) => n);
  }

  // ===== Część działająca na stronie =====

  function keyframeNames() {
    const names = new Set();
    const walk = (rules) => {
      for (const r of rules) {
        if (r instanceof CSSKeyframesRule) names.add(r.name);
        else if (!(r instanceof CSSStyleRule) && r.cssRules) walk(r.cssRules);
      }
    };
    for (const s of document.styleSheets) try { walk(s.cssRules); } catch (_) { /* arkusz z innej domeny */ }
    return names;
  }

  // true / false, albo null, gdy na tej stronie elementu nie ma prawa być
  function look(site, option, type, frames) {
    const c = option.check;
    if (!c || (c.on !== 'any' && c.on !== type)) return null;
    if (c.when && !document.querySelector(c.when)) return null;
    if (c.keyframes) return [...frames()].some((n) => c.keyframes.test(n));
    return !!document.querySelector(c.sel);
  }
  function lookAll(site) {
    const type = pageType(site, location.pathname);
    let cache;
    const frames = () => (cache ||= keyframeNames());
    const out = {};
    for (const o of site.options) {
      const r = look(site, o, type, frames);
      if (r !== null) out[o.id] = r;
    }
    return out;
  }

  // Strona błędu, sprawdzanie przeglądarki, wąskie okno, pełny ekran – wtedy brak elementów nic nie znaczy.
  const healthy = () => document.visibilityState === 'visible' && navigator.onLine && innerWidth >= 1100
    && !document.fullscreenElement && document.getElementsByTagName('*').length > 800;

  const MARKERS = ['data-testid', 'data-a-target', 'data-test-selector'];
  // Nazwa nadana przez twórców strony, a nie treść: Twitch wpisuje w data-a-target także tagi streama (bez myślnika).
  // Wypada też wszystko, co zawiera nazwę otwartego kanału.
  function markerName(e, attr) {
    const v = e.getAttribute(attr) || '';
    const channel = location.pathname.split('/')[1].toLowerCase();
    if (!/^[a-z][\w-]{2,60}$/i.test(v) || (attr === 'data-a-target' && !v.includes('-'))) return '';
    if (channel && v.toLowerCase().includes(channel)) return '';
    return `${attr}="${v.replace(/\d+/g, 'N')}"`;
  }
  function markers() {
    const out = new Set();
    for (const a of MARKERS) for (const e of document.querySelectorAll(`[${a}]`)) out.add(markerName(e, a));
    out.delete('');
    return [...out].sort();
  }
  function stableNames() {
    const out = new Set(markers());
    for (const e of document.querySelectorAll('*')) {
      for (const a of e.getAttributeNames()) if (/^data-(?!st\b)[a-z-]{4,40}$/.test(a)) out.add(`[${a}]`);
      if (/^[a-z][a-z-]{5,50}$/.test(e.id)) out.add('#' + e.id);
      for (const c of e.classList) if (/^[a-z][a-z-]+__[a-z-]+$/.test(c)) out.add('.' + c);
    }
    return [...out];
  }
  function describe(el) {
    for (let e = el, up = 0; e && up < 6; e = e.parentElement, up++) {
      const m = MARKERS.map((a) => markerName(e, a)).find(Boolean);
      const name = m ? `[${m}]` : /^[a-z][a-z-]{5,50}$/.test(e.id) ? '#' + e.id : '';
      if (name) return up ? `${el.tagName.toLowerCase()} w ${name}` : name;
    }
    return el.tagName.toLowerCase();
  }
  const countBy = (list) => {
    const m = new Map();
    for (const x of list) m.set(x, (m.get(x) || 0) + 1);
    return [...m].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([x, n]) => `- ${x}${n > 1 ? ` (×${n})` : ''}`);
  };

  // Co obciąża stronę w tej chwili, mimo włączonych opcji. Dokładniejsze, więc tylko na potrzeby raportu.
  function load() {
    const shown = (e) => e.checkVisibility() && e.getBoundingClientRect().width > 0;
    const loops = document.getAnimations()
      .filter((a) => a.playState === 'running' && a.timeline === document.timeline && a.effect?.target && a.effect.getTiming().iterations === Infinity)
      .map((a) => `animacja bez końca \`${a.animationName || '?'}\`: ${describe(a.effect.target)}`);
    const blur = [...document.querySelectorAll('*')]
      .filter((e) => /blur/.test(getComputedStyle(e).backdropFilter) && shown(e)).map((e) => `rozmycie tła: ${describe(e)}`);
    const canvas = [...document.querySelectorAll('canvas')].filter(shown).map((e) => {
      const r = e.getBoundingClientRect();
      return `canvas ${Math.round(r.width)}×${Math.round(r.height)}: ${describe(e)}`;
    });
    const video = [...document.querySelectorAll('video')].filter((v) => !v.paused).map((v) => `grający film${shown(v) ? '' : ' (niewidoczny!)'}: ${describe(v)}`);
    const frames = [...document.querySelectorAll('iframe')].filter((f) => /^https?:/.test(f.src)).map((f) => `iframe: ${new URL(f.src).hostname}`);
    return countBy([...loops, ...blur, ...canvas, ...video, ...frames]);
  }

  const when = (t) => (t ? new Date(t).toLocaleString('pl-PL', { dateStyle: 'short', timeStyle: 'short' }) : '–');
  const PAGES = { home: 'strona główna', channel: 'kanał', other: 'inna' };
  const rule = (c) => (c.keyframes ? '@keyframes ' + c.keyframes.source : c.sel);

  function report(site, settings, state) {
    const now = lookAll(site);
    const on = ST.active(site, settings);
    const title = (id) => site.options.find((o) => o.id === id)?.pl[0] || id;
    const broken = site.options.filter((o) => state?.options?.[o.id]?.broken);
    const names = stableNames();
    const lines = [
      `# SiteTrim: miniraport – ${site.name}`, '',
      `- Data: ${when(Date.now())}`,
      `- Wersja wtyczki: ${chrome.runtime.getManifest().version}`,
      `- Przeglądarka: Chromium ${(navigator.userAgent.match(/Chrome\/(\d+)/) || [])[1] || '?'}, okno ${innerWidth}×${innerHeight}`,
      `- Rodzaj strony: ${PAGES[pageType(site, location.pathname)]}, elementów: ${document.getElementsByTagName('*').length}`,
      `- 7TV: ${document.querySelector('[class*="seventv"]') ? 'tak' : 'nie'}`,
      '', '## Co mogło się zepsuć', ''
    ];
    if (!broken.length) lines.push('Nic nie wykryto.');
    for (const o of broken) {
      const s = state.options[o.id];
      const near = o.check.sel ? similar(o.check.sel, names) : [];
      lines.push(`### ${o.pl[0]} (\`${o.id}\`)`,
        `- Szukany element: \`${rule(o.check)}\``,
        `- Ostatnio widziany: ${s.seen ? when(s.seen) : 'nigdy na tym komputerze'}, zgłoszony brak: ${when(s.broken)}`,
        `- Podobne nazwy na tej stronie: ${near.length ? near.map((n) => `\`${n}\``).join(', ') : 'brak'}`, '');
    }
    lines.push('', '## Stan opcji', '', '| Opcja | Włączona | Element na tej stronie | Ostatnio widziany |', '|---|---|---|---|');
    for (const o of site.options) {
      const here = !o.check ? 'reguła ogólna' : !(o.id in now) ? 'nie dotyczy' : now[o.id] ? 'jest' : 'brak';
      lines.push(`| ${o.pl[0]} (\`${o.id}\`) | ${on.includes(o.id) ? 'tak' : 'nie'} | ${here} | ${o.check ? when(state?.options?.[o.id]?.seen) : '–'} |`);
    }
    const heavy = load();
    lines.push('', '## Co teraz obciąża stronę', '', ...(heavy.length ? heavy : ['Nic szczególnego.']));
    lines.push('', '## Dziennik zmian', '');
    const log = state?.log || [];
    lines.push(...(log.length ? log.map((l) => `- ${when(l.t)}: ${l.e === 'gone' ? 'zniknęło' : 'wróciło'} – ${title(l.id)} (\`${l.id}\`)`) : ['Pusto.']));
    lines.push('', '## Nazwy elementów na tej stronie', '', '```', ...markers(), '```', '');
    return lines.join('\n');
  }

  const stateKey = (site) => 'monitor.' + site.id;
  const reportKey = (site) => 'report.' + site.id;

  async function check(site) {
    if (!chrome.runtime?.id || !healthy()) return;
    const settings = await chrome.storage.sync.get(ST.DEFAULTS);
    if (!settings[site.id + '.enabled']) return;
    const key = stateKey(site);
    const old = (await chrome.storage.local.get(key))[key];
    const now = Date.now();
    const { state, fresh } = update(old, site, lookAll(site), pageKey(location.pathname, now), now, chrome.runtime.getManifest().version);
    const patch = { [key]: state };
    if (fresh.length) patch[reportKey(site)] = { t: now, text: report(site, settings, state) };
    await chrome.storage.local.set(patch);
  }

  function start(site) {
    // Jedno sprawdzenie po wczytaniu strony i po każdym przejściu bez przeładowania
    let timer;
    const plan = () => {
      clearTimeout(timer);
      timer = setTimeout(() => requestIdleCallback(() => check(site).catch(() => {}), { timeout: 5000 }), 12000);
    };
    plan();
    globalThis.navigation?.addEventListener('currententrychange', plan);

    // Okienko prosi o świeży raport z otwartej karty
    chrome.runtime.onMessage.addListener((msg, _sender, reply) => {
      if (msg?.type !== 'report') return;
      const key = stateKey(site);
      Promise.all([chrome.storage.sync.get(ST.DEFAULTS), chrome.storage.local.get(key)])
        .then(([settings, local]) => reply({ text: report(site, settings, local[key]) }))
        .catch(() => reply(null));
      return true;
    });
  }

  globalThis.STMonitor = { start, update, similar, pageType, pageKey, stateKey, reportKey };
})();
