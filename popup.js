// SiteTrim – okienko. Pokazuje ustawienia strony z bieżącej karty; przełączniki powstają z listy w sites.js.
const REPO = 'https://github.com/Grayekk/sitetrim';
const TEXT = {
  pl: {
    on: (s) => `${s}: włączone`, off: (s) => `${s}: wyłączone`,
    count: (n, all) => `Włączone opcje: ${n} z ${all}`, offHint: 'Strona działa bez zmian',
    notHere: 'Na stronie z tej karty SiteTrim nic nie robi. Możesz ustawić jedną z obsługiwanych:', sites: 'Strona',
    reset: (s) => `Przywróć domyślne: ${s}`, resetSure: 'Na pewno? Kliknij ponownie', resetDone: 'Przywrócono ✓',
    diagOk: 'Samokontrola: bez zmian', diagNew: 'Samokontrola', diagBad: (s, n) => `${s} zmienił stronę. Opcje, które mogą nie działać: ${n}`,
    diagAt: (t) => `Ostatnio sprawdzono: ${t}`, diagWait: 'Wtyczka sama sprawdza, czy strona się nie zmieniła. Jeszcze nic nie sprawdziła.',
    diagHelp: 'Skopiuj raport i wyślij go do naprawy.', diagCopy: 'Kopiuj raport', diagSave: 'Zapisz plik', diagDismiss: 'Odrzuć',
    copied: 'Skopiowano ✓', noReport: (s) => `Wejdź na ${s} w tej karcie, odśwież ją (F5) i spróbuj ponownie.`, rowBad: 'Strona się zmieniła, może nie działać',
    report: 'Coś nie działa? Zgłoś problem', lang: 'Język', auto: 'Język: auto',
    newVer: 'Dostępna nowa wersja', download: 'Pobierz', whatsNew: 'Co nowego',
    updHint: 'Rozpakuj paczkę do folderu wtyczki i podmień pliki. Przeładuje się sama, a ustawienia zostaną.',
    updHintFx: 'Kliknij Pobierz i potwierdź instalację w Firefoksie. Ustawienia zostaną.',
    noAccess: (s) => `Firefox nie pozwala wtyczce działać na ${s}`, allow: 'Zezwól', allowed: 'Gotowe. Odśwież otwarte karty (F5)',
    latest: 'Masz najnowszą wersję – kliknij, aby sprawdzić ponownie',
    failed: 'Nie udało się sprawdzić wersji – kliknij, aby spróbować ponownie', checking: 'Sprawdzam…'
  },
  en: {
    on: (s) => `${s}: on`, off: (s) => `${s}: off`,
    count: (n, all) => `Options on: ${n} of ${all}`, offHint: 'The site runs unchanged',
    notHere: 'SiteTrim does nothing on the site in this tab. You can set up a supported one:', sites: 'Site',
    reset: (s) => `Restore defaults: ${s}`, resetSure: 'Sure? Click again', resetDone: 'Restored ✓',
    diagOk: 'Self-check: no changes', diagNew: 'Self-check', diagBad: (s, n) => `${s} changed its page. Options that may not work: ${n}`,
    diagAt: (t) => `Last checked: ${t}`, diagWait: 'The extension checks on its own whether the site has changed. Nothing checked yet.',
    diagHelp: 'Copy the report and send it in for a fix.', diagCopy: 'Copy report', diagSave: 'Save file', diagDismiss: 'Dismiss',
    copied: 'Copied ✓', noReport: (s) => `Open ${s} in this tab, refresh it (F5) and try again.`, rowBad: 'The site changed, this may not work',
    report: 'Something broken? Report it', lang: 'Language', auto: 'Language: auto',
    newVer: 'New version available', download: 'Download', whatsNew: "What's new",
    updHint: 'Unzip the package into the extension folder and replace the files. It reloads itself and keeps your settings.',
    updHintFx: 'Click Download and confirm the installation in Firefox. Your settings stay.',
    noAccess: (s) => `Firefox does not let the extension run on ${s}`, allow: 'Allow', allowed: 'Done. Refresh open tabs (F5)',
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
let tab = null; // bieżąca karta i obsługiwana strona, która w niej jest
let here = null;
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
  paintDiag();
  paintAccess();
}

// ===== Dostęp do strony: w Firefoksie można go odebrać, a po aktualizacji nie obejmuje nowych stron =====
const origins = () => ({ origins: [`https://${site.host}/*`, `https://*.${site.host}/*`] });
async function paintAccess() {
  const shown = site;
  const missing = ST.isFirefox() && !(await chrome.permissions.contains(origins()));
  if (shown !== site) return;
  $('access').hidden = !missing;
  $('allow').hidden = false;
  $('accessText').textContent = T.noAccess(site.name);
}
$('allow').addEventListener('click', async () => {
  if (!(await chrome.permissions.request(origins()))) return;
  $('allow').hidden = true;
  $('accessText').textContent = T.allowed;
});

// ===== Samokontrola: stan z monitor.js i raport do skopiowania =====
const monitorKey = () => 'monitor.' + site.id;
async function paintDiag() {
  const shown = site;
  const state = (await chrome.storage.local.get(monitorKey()))[monitorKey()];
  if (shown !== site) return;
  const current = state?.version === version ? state : null;
  const broken = site.options.filter((o) => current?.options[o.id]?.broken);
  for (const o of site.options) {
    const row = $(o.id).closest('.row');
    row.classList.toggle('bad', broken.includes(o));
    row.title = broken.includes(o) ? T.rowBad : '';
  }
  const box = $('diag');
  box.classList.toggle('bad', broken.length > 0);
  // problem pokazujemy na górze, a spokojny stan na dole
  if (broken.length) $('hero').after(box); else $('groups').after(box);
  $('diagTitle').textContent = broken.length ? T.diagBad(site.name, broken.length) : current ? T.diagOk : T.diagNew;
  $('diagText').textContent = broken.length ? T.diagHelp : current
    ? T.diagAt(new Date(current.checkedAt).toLocaleString(lang, { dateStyle: 'short', timeStyle: 'short' })) : T.diagWait;
  for (const id of ['diagCopy', 'diagSave', 'diagDismiss']) $(id).textContent = T[id];
  $('diagDismiss').hidden = !broken.length;
}
// Świeży raport z otwartej karty, a gdy jej nie ma – ten zapisany w chwili wykrycia zmiany
async function getReport() {
  if (tab && here === site) {
    const r = await chrome.tabs.sendMessage(tab.id, { type: 'report' }).catch(() => null);
    if (r?.text) return r.text;
  }
  const key = 'report.' + site.id;
  const saved = (await chrome.storage.local.get(key))[key];
  if (!saved) $('diagText').textContent = T.noReport(site.name);
  return saved?.text || null;
}
$('diagCopy').addEventListener('click', async () => {
  const text = await getReport();
  if (!text) return;
  await navigator.clipboard.writeText(text);
  $('diagCopy').textContent = T.copied;
  setTimeout(() => ($('diagCopy').textContent = T.diagCopy), 1500);
});
$('diagSave').addEventListener('click', async () => {
  const text = await getReport();
  if (!text) return;
  const a = el('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/markdown' })),
    download: `sitetrim-raport-${site.id}-${new Date().toISOString().slice(0, 10)}.md` });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});
// Fałszywy alarm: liczymy od nowa, dziennik zostaje
$('diagDismiss').addEventListener('click', async () => {
  const state = (await chrome.storage.local.get(monitorKey()))[monitorKey()];
  for (const o of Object.values(state.options)) Object.assign(o, { broken: 0, miss: [] });
  await chrome.storage.local.set({ [monitorKey()]: state });
  paintDiag();
});

// Całe okienko w wybranym języku (także po zmianie języka, bez przeładowania)
function build() {
  lang = TEXT[S.uiLang] ? S.uiLang : /^pl/i.test(navigator.language) ? 'pl' : 'en';
  T = TEXT[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach((e) => (e.textContent = T[e.dataset.t]));
  if (ST.isFirefox()) $('updHint').textContent = T.updHintFx;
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
  const browser = [navigator.brave ? 'Brave' : '', ST.browser(), navigator.userAgentData?.platform || navigator.platform]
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
  [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  try { return ST.siteFor(new URL(tab.url).hostname); } catch (_) { return null; }
}

(async () => {
  $('ver').textContent = 'v' + version;
  [S, here] = await Promise.all([chrome.storage.sync.get(ST.DEFAULTS), currentSite()]);
  if (here) site = here;
  $('note').hidden = !!here;
  build();
  checkUpdate(false);
})();
