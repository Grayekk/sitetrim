// SiteTrim – okienko. Pokazuje ustawienia strony z bieżącej karty; przełączniki powstają z listy w sites.js.
const REPO = 'https://github.com/Grayekk/sitetrim';
const TEXT = {
  pl: {
    on: (s) => `${s}: włączone`, off: (s) => `${s}: wyłączone`,
    count: (n, all) => `Włączone opcje: ${n} z ${all}`, offHint: 'Strona działa bez zmian',
    notHere: 'Na stronie z tej karty SiteTrim nic nie robi. Możesz ustawić jedną z obsługiwanych:', sites: 'Strona',
    reset: (s) => `Przywróć domyślne: ${s}`, resetSure: 'Na pewno? Kliknij ponownie', resetDone: 'Przywrócono ✓',
    report: 'Coś nie działa? Zgłoś problem', lang: 'Język', auto: 'Język: auto',
    newVer: 'Dostępna nowa wersja', download: 'Pobierz', whatsNew: 'Co nowego',
    updHint: 'Rozpakuj paczkę do folderu wtyczki i podmień pliki. Przeładuje się sama, a ustawienia zostaną.',
    latest: 'Masz najnowszą wersję – kliknij, aby sprawdzić ponownie',
    failed: 'Nie udało się sprawdzić wersji – kliknij, aby spróbować ponownie', checking: 'Sprawdzam…'
  },
  en: {
    on: (s) => `${s}: on`, off: (s) => `${s}: off`,
    count: (n, all) => `Options on: ${n} of ${all}`, offHint: 'The site runs unchanged',
    notHere: 'SiteTrim does nothing on the site in this tab. You can set up a supported one:', sites: 'Site',
    reset: (s) => `Restore defaults: ${s}`, resetSure: 'Sure? Click again', resetDone: 'Restored ✓',
    report: 'Something broken? Report it', lang: 'Language', auto: 'Language: auto',
    newVer: 'New version available', download: 'Download', whatsNew: "What's new",
    updHint: 'Unzip the package into the extension folder and replace the files. It reloads itself and keeps your settings.',
    latest: 'You have the latest version – click to check again',
    failed: 'Could not check the version – click to try again', checking: 'Checking…'
  }
};
const $ = (id) => document.getElementById(id);
const el = (tag, props, ...kids) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
};
const version = chrome.runtime.getManifest().version;
let S = { ...ST.DEFAULTS };
let T = TEXT.en;
let lang = 'en';
let site = ST.SITES[0];
const key = (id) => site.id + '.' + id;

function paint() {
  const on = S[key('enabled')];
  $('enabled').checked = on;
  $('hero').classList.toggle('on', on);
  $('groups').classList.toggle('dim', !on);
  $('heroTitle').textContent = (on ? T.on : T.off)(site.name);
  $('heroCount').textContent = on ? T.count(ST.active(site, S).length, site.options.length) : T.offHint;
  for (const o of site.options) $(o.id).checked = !!S[key(o.id)];
}

// Ustawienia wybranej strony
function showSite(next) {
  site = next;
  document.documentElement.style.setProperty('--accent', site.color);
  for (const b of $('sites').children) b.setAttribute('aria-pressed', String(b.dataset.id === site.id));
  disarm();
  $('groups').replaceChildren(...site.groups.map((g) => el('section', {}, el('h2', { textContent: g[lang] }),
    ...g.options.map((o) => {
      const [title, hint] = o[lang];
      const box = el('input', { type: 'checkbox', id: o.id });
      box.addEventListener('change', () => save({ [key(o.id)]: box.checked }));
      const txt = el('span', { className: 'txt' }, title);
      if (hint) txt.append(el('small', { textContent: hint }));
      return el('label', { className: 'row' }, txt, box);
    }))));
  paint();
}

// Całe okienko w wybranym języku (także po zmianie języka, bez przeładowania)
function build() {
  lang = TEXT[S.uiLang] ? S.uiLang : /^pl/i.test(navigator.language) ? 'pl' : 'en';
  T = TEXT[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((e) => (e.textContent = T[e.dataset.t]));
  $('sites').setAttribute('aria-label', T.sites);
  $('sites').replaceChildren(...ST.SITES.map((s) => {
    const b = el('button', { type: 'button', textContent: s.name });
    b.dataset.id = s.id;
    b.style.setProperty('--dot', s.color);
    b.addEventListener('click', () => showSite(s));
    return b;
  }));
  const sel = $('uiLang');
  sel.setAttribute('aria-label', T.lang);
  sel.replaceChildren(...[['auto', T.auto], ['pl', 'Polski'], ['en', 'English']]
    .map(([value, textContent]) => el('option', { value, textContent })));
  sel.value = S.uiLang;
  showSite(site);
}

function save(patch) {
  Object.assign(S, patch);
  chrome.storage.sync.set(patch);
  paint();
}

$('enabled').addEventListener('change', () => save({ [key('enabled')]: $('enabled').checked }));
$('uiLang').addEventListener('change', () => { save({ uiLang: $('uiLang').value }); build(); checkUpdate(false); });

// Przywracanie domyślnych: dwa kliknięcia, żeby nie skasować ustawień przypadkiem. Tylko wybrana strona.
let armed = null;
function disarm() {
  clearTimeout(armed);
  armed = null;
  $('reset').classList.remove('confirm');
  $('reset').textContent = T.reset(site.name);
}
$('reset').addEventListener('click', () => {
  if (!armed) {
    $('reset').classList.add('confirm');
    $('reset').textContent = T.resetSure;
    armed = setTimeout(disarm, 4000);
    return;
  }
  disarm();
  save(Object.fromEntries(Object.entries(ST.DEFAULTS).filter(([k]) => k.startsWith(site.id + '.'))));
  $('reset').textContent = T.resetDone;
  setTimeout(() => { if (!armed) disarm(); }, 1500);
});

// Formularz na GitHubie z wpisaną wersją wtyczki, przeglądarką, stroną i włączonymi opcjami
$('report').addEventListener('click', () => {
  const chromium = (navigator.userAgent.match(/Chrome\/(\d+)/) || [])[1] || '';
  const browser = [navigator.brave ? 'Brave' : '', 'Chromium ' + chromium, navigator.userAgentData?.platform]
    .filter(Boolean).join(' / ');
  $('report').href = REPO + '/issues/new?' + new URLSearchParams({
    template: 'bug_report.yml', version, browser, options: site.name + ': ' + ST.active(site, S).join(', ')
  });
});

// Status wersji w nagłówku i pasek z pobieraniem
async function checkUpdate(force) {
  const pill = $('status');
  const set = (cls, text, title) => {
    pill.className = cls; pill.textContent = text; pill.title = title;
    pill.setAttribute('aria-label', title); pill.hidden = false;
  };
  if (force) set('busy', '…', T.checking);
  const r = await chrome.runtime.sendMessage({ type: 'check-update', force }).catch(() => null);
  $('updateBar').hidden = !r?.update;
  if (r?.update) {
    $('updTitle').textContent = T.newVer + ' v' + r.update.version;
    $('updZip').href = r.update.zip;
    $('updPage').href = r.update.page;
    set('new', '●', T.newVer);
  } else if (r?.ok) set('ok', '✓', T.latest);
  else set('err', '?', T.failed);
}
$('status').addEventListener('click', () => checkUpdate(true));

// Adres karty widzimy tylko po kliknięciu ikony (uprawnienie activeTab)
async function currentSite() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try { return ST.siteFor(new URL(tab.url).hostname); } catch (_) { return null; }
}

(async () => {
  $('ver').textContent = 'v' + version;
  const [settings, here] = await Promise.all([chrome.storage.sync.get(ST.DEFAULTS), currentSite()]);
  S = settings;
  if (here) site = here;
  $('note').hidden = !!here;
  build();
  checkUpdate(false);
})();
