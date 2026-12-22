// SiteTrim – tło (service worker, a w Firefoksie skrypt w tle): blokada analityki, sprawdzanie aktualizacji (GitHub Releases)
// i samo-przeładowanie wtyczki wgranej z folderu.
if (typeof importScripts === 'function') importScripts('sites.js'); // w Firefoksie wczytuje go manifest

// ===== Przeniesienie ustawień z Kick Optimizer 1.x („ambient” → „kick.ambient”) =====
async function migrate() {
  const all = await chrome.storage.sync.get(null);
  const old = Object.keys(all).filter((k) => k !== 'uiLang' && !k.includes('.'));
  if (!old.length) return;
  const moved = {};
  for (const k of old) if (('kick.' + k) in ST.DEFAULTS && !(('kick.' + k) in all)) moved['kick.' + k] = all[k];
  await chrome.storage.sync.set(moved);
  await chrome.storage.sync.remove(old);
}

// ===== Blokada analityki: każda strona ma gotowy zestaw reguł w rules/<strona>.json =====
async function syncAnalytics() {
  const settings = await chrome.storage.sync.get(ST.DEFAULTS);
  const enableRulesetIds = [], disableRulesetIds = [];
  for (const site of ST.SITES) {
    const network = site.options.filter((o) => o.network).map((o) => o.id);
    if (!network.length) continue;
    const on = ST.active(site, settings).some((id) => network.includes(id));
    (on ? enableRulesetIds : disableRulesetIds).push(site.id);
  }
  await chrome.declarativeNetRequest.updateEnabledRulesets({ enableRulesetIds, disableRulesetIds });
}
let queue = Promise.resolve();
const enqueue = (job) => (queue = queue.then(job).catch((e) => console.warn('SiteTrim:', e)));
chrome.storage.onChanged.addListener((_changes, area) => { if (area === 'sync') enqueue(syncAnalytics); });

// ===== Sprawdzanie aktualizacji =====
// Wtyczka wgrana z folderu nie aktualizuje się sama, więc co kilka godzin pytamy GitHuba
// o numer najnowszego wydania. To zwykłe zapytanie o publiczne dane repozytorium.
const RELEASES_API = 'https://api.github.com/repos/Grayekk/sitetrim/releases/latest';
const UPDATE_EVERY = 12 * 60 * 60 * 1000;

function isNewer(remote, local) {
  const a = String(remote).split('.').map(Number);
  const b = String(local).split('.').map(Number);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const x = a[i] || 0, y = b[i] || 0;
    if (x !== y) return x > y;
  }
  return false;
}

async function knownUpdate() {
  const { update } = await chrome.storage.local.get('update');
  return update && isNewer(update.version, chrome.runtime.getManifest().version) ? update : null;
}

// Ikona: NEW = jest nowsza wersja, ! = samokontrola (monitor.js) wykryła zmianę na stronie
async function paintBadge() {
  const all = await chrome.storage.local.get(ST.SITES.map((s) => 'monitor.' + s.id));
  const { version } = chrome.runtime.getManifest();
  const broken = Object.values(all).some((m) => m.version === version && Object.values(m.options).some((o) => o.broken));
  const text = (await knownUpdate()) ? 'NEW' : broken ? '!' : '';
  await chrome.action.setBadgeText({ text });
  if (!text) return;
  await chrome.action.setBadgeBackgroundColor({ color: text === 'NEW' ? '#d42f26' : '#ffb020' });
  await chrome.action.setBadgeTextColor({ color: text === 'NEW' ? '#ffffff' : '#1b1b1f' });
}
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'local' && Object.keys(changes).some((k) => k.startsWith('monitor.'))) paintBadge();
});

async function checkUpdate(force) {
  const { checkedAt = 0 } = await chrome.storage.local.get('checkedAt');
  if (force || Date.now() - checkedAt >= UPDATE_EVERY) {
    try {
      const r = await fetch(RELEASES_API, { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const rel = await r.json();
      // Firefox instaluje na stałe tylko podpisaną paczkę .xpi; bez niej odsyłamy na stronę wydania
      const wanted = ST.isFirefox() ? /^sitetrim-firefox-v[\d.]+\.xpi$/i : /\.zip$/i;
      const zip = (rel.assets || []).find((a) => wanted.test(a.name));
      await chrome.storage.local.set({
        checkedAt: Date.now(), checkFailed: false,
        update: {
          version: String(rel.tag_name || '').replace(/^v/i, ''),
          page: rel.html_url,
          zip: zip ? zip.browser_download_url : rel.html_url
        }
      });
    } catch (_) {
      // brak sieci albo limit GitHuba – następna próba za godzinę
      await chrome.storage.local.set({ checkedAt: Date.now() - UPDATE_EVERY + 60 * 60 * 1000, checkFailed: true });
    }
  }
  const update = await knownUpdate();
  await paintBadge();
  const { checkFailed } = await chrome.storage.local.get('checkFailed');
  return { ok: !!update || !checkFailed, update };
}

// ===== Samo-przeładowanie =====
// Gdy w folderze wtyczki pojawi się inna wersja w manifest.json, wtyczka przeładowuje się sama.
// Dotyczy tylko wtyczek wgranych przez „Załaduj rozpakowane”.
async function reloadIfFolderChanged() {
  try {
    if ((await chrome.management.getSelf()).installType !== 'development') return;
    const r = await fetch(chrome.runtime.getURL('manifest.json') + '?t=' + Date.now(), { cache: 'no-store' });
    const { version } = await r.json();
    if (version && version !== chrome.runtime.getManifest().version) chrome.runtime.reload();
  } catch (_) {
    // plik w trakcie podmiany – spróbujemy przy następnym sprawdzeniu
  }
}

function start(force) {
  chrome.alarms.create('update', { periodInMinutes: 6 * 60 });
  // wtyczki zainstalowanej na stałe nie ma po co budzić co pół minuty
  chrome.management.getSelf().then(({ installType }) => (installType === 'development'
    ? chrome.alarms.create('selfreload', { periodInMinutes: 0.5 }) : chrome.alarms.clear('selfreload')));
  enqueue(migrate);
  enqueue(syncAnalytics);
  checkUpdate(force);
}
chrome.runtime.onInstalled.addListener(() => start(true));
chrome.runtime.onStartup.addListener(() => { start(false); reloadIfFolderChanged(); });
chrome.alarms.onAlarm.addListener((a) => (a.name === 'update' ? checkUpdate(false) : reloadIfFolderChanged()));
chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg?.type !== 'check-update') return;
  checkUpdate(!!msg.force).then(sendResponse);
  return true;
});
