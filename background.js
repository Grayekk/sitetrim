// Kick Optimizer – service worker: blokada analityki, sprawdzanie aktualizacji (GitHub Releases)
// i samo-przeładowanie wtyczki wgranej z folderu.
importScripts('options.js');

// ===== Blokada analityki (gotowa reguła z analytics-rules.json, włączana i wyłączana) =====
async function syncAnalytics() {
  const on = KO.active(await chrome.storage.sync.get(KO.DEFAULTS)).includes('blockAnalytics');
  await chrome.declarativeNetRequest.updateEnabledRulesets(
    on ? { enableRulesetIds: ['analytics'] } : { disableRulesetIds: ['analytics'] });
}
let queue = Promise.resolve();
const queueSync = () => (queue = queue.then(syncAnalytics).catch((e) => console.warn('Kick Optimizer:', e)));
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === 'sync' && ('enabled' in changes || 'blockAnalytics' in changes)) queueSync();
});

// ===== Sprawdzanie aktualizacji =====
// Wtyczka wgrana z folderu nie aktualizuje się sama, więc co kilka godzin pytamy GitHuba
// o numer najnowszego wydania. To zwykłe zapytanie o publiczne dane repozytorium.
const RELEASES_API = 'https://api.github.com/repos/Grayekk/kick-optimizer/releases/latest';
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

async function checkUpdate(force) {
  const { checkedAt = 0 } = await chrome.storage.local.get('checkedAt');
  if (force || Date.now() - checkedAt >= UPDATE_EVERY) {
    try {
      const r = await fetch(RELEASES_API, { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const rel = await r.json();
      const zip = (rel.assets || []).find((a) => /\.zip$/i.test(a.name));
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
  await chrome.action.setBadgeText({ text: update ? 'NEW' : '' });
  if (update) {
    await chrome.action.setBadgeBackgroundColor({ color: '#d42f26' });
    await chrome.action.setBadgeTextColor({ color: '#ffffff' });
  }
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
  chrome.alarms.create('selfreload', { periodInMinutes: 0.5 });
  queueSync();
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
