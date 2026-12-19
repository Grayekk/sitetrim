// Kick Optimizer – okienko. Przełączniki powstają z listy w options.js.
const REPO = 'https://github.com/Grayekk/kick-optimizer';
const TEXT = {
  pl: {
    on: 'Optymalizacja włączona', off: 'Optymalizacja wyłączona',
    count: (n, all) => `Włączone opcje: ${n} z ${all}`, offHint: 'Kick działa bez zmian',
    reset: 'Przywróć domyślne', resetSure: 'Na pewno? Kliknij ponownie', resetDone: 'Przywrócono ✓',
    report: 'Coś nie działa? Zgłoś problem', lang: 'Język', auto: 'Język: auto',
    newVer: 'Dostępna nowa wersja', download: 'Pobierz', whatsNew: 'Co nowego',
    updHint: 'Rozpakuj paczkę do folderu wtyczki i podmień pliki. Przeładuje się sama, a ustawienia zostaną.',
    latest: 'Masz najnowszą wersję – kliknij, aby sprawdzić ponownie',
    failed: 'Nie udało się sprawdzić wersji – kliknij, aby spróbować ponownie', checking: 'Sprawdzam…'
  },
  en: {
    on: 'Optimization on', off: 'Optimization off',
    count: (n, all) => `Options on: ${n} of ${all}`, offHint: 'Kick runs unchanged',
    reset: 'Restore defaults', resetSure: 'Sure? Click again', resetDone: 'Restored ✓',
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
let S = { ...KO.DEFAULTS };
let T = TEXT.en;

function paint() {
  $('enabled').checked = S.enabled;
  $('hero').classList.toggle('on', S.enabled);
  $('groups').classList.toggle('dim', !S.enabled);
  $('heroTitle').textContent = S.enabled ? T.on : T.off;
  $('heroCount').textContent = S.enabled ? T.count(KO.active(S).length, KO.OPTIONS.length) : T.offHint;
  for (const o of KO.OPTIONS) $(o.id).checked = !!S[o.id];
}

// Teksty i przełączniki w wybranym języku (także po zmianie języka, bez przeładowania)
function build() {
  const lang = TEXT[S.uiLang] ? S.uiLang : /^pl/i.test(navigator.language) ? 'pl' : 'en';
  T = TEXT[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((e) => (e.textContent = T[e.dataset.t]));
  $('reset').textContent = T.reset;
  $('groups').replaceChildren(...KO.GROUPS.map((g) => el('section', {}, el('h2', { textContent: g[lang] }),
    ...g.options.map((o) => {
      const [title, hint] = o[lang];
      const box = el('input', { type: 'checkbox', id: o.id });
      box.addEventListener('change', () => save({ [o.id]: box.checked }));
      const txt = el('span', { className: 'txt' }, title);
      if (hint) txt.append(el('small', { textContent: hint }));
      return el('label', { className: 'row' }, txt, box);
    }))));
  const sel = $('uiLang');
  sel.setAttribute('aria-label', T.lang);
  sel.replaceChildren(...[['auto', T.auto], ['pl', 'Polski'], ['en', 'English']]
    .map(([value, textContent]) => el('option', { value, textContent })));
  sel.value = S.uiLang;
  paint();
}

function save(patch) {
  Object.assign(S, patch);
  chrome.storage.sync.set(patch);
  paint();
}

$('enabled').addEventListener('change', () => save({ enabled: $('enabled').checked }));
$('uiLang').addEventListener('change', () => { save({ uiLang: $('uiLang').value }); build(); checkUpdate(false); });

// Przywracanie domyślnych: dwa kliknięcia, żeby nie skasować ustawień przypadkiem
let armed = null;
$('reset').addEventListener('click', () => {
  const btn = $('reset');
  const back = () => { armed = null; btn.classList.remove('confirm'); btn.textContent = T.reset; };
  if (!armed) {
    btn.classList.add('confirm');
    btn.textContent = T.resetSure;
    armed = setTimeout(back, 4000);
    return;
  }
  clearTimeout(armed);
  save({ ...KO.DEFAULTS, uiLang: S.uiLang });
  back();
  btn.textContent = T.resetDone;
  setTimeout(() => { if (!armed) btn.textContent = T.reset; }, 1500);
});

// Formularz na GitHubie z wpisaną wersją wtyczki, przeglądarką i włączonymi opcjami
$('report').addEventListener('click', () => {
  const chromium = (navigator.userAgent.match(/Chrome\/(\d+)/) || [])[1] || '';
  const browser = [navigator.brave ? 'Brave' : '', 'Chromium ' + chromium, navigator.userAgentData?.platform]
    .filter(Boolean).join(' / ');
  $('report').href = REPO + '/issues/new?' + new URLSearchParams({
    template: 'bug_report.yml', version, browser, options: KO.active(S).join(', ')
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

$('ver').textContent = 'v' + version;
chrome.storage.sync.get(KO.DEFAULTS).then((s) => { S = s; build(); checkUpdate(false); });
