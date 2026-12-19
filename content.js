// SiteTrim – na stronie. Cała robota jest w sites/<strona>.css; ten skrypt tylko mówi, które reguły
// mają działać (atrybut data-st na <html>) i oznacza elementy z animacjami rozpoznanymi po nazwie.
// Bez MutationObservera i bez odpytywania w pętli – wtyczka sama nie może obciążać strony.
(() => {
  'use strict';
  const site = ST.siteFor(location.hostname);
  if (!site) return;
  const root = document.documentElement;

  function apply(settings) {
    const value = ST.active(site, settings).join(' ');
    if (value) root.setAttribute('data-st', value);
    else root.removeAttribute('data-st');
  }
  const refresh = () => chrome.storage.sync.get(ST.DEFAULTS, apply);
  refresh();
  chrome.storage.onChanged.addListener((_changes, area) => { if (area === 'sync') refresh(); });

  // Zdarzenie przychodzi przy starcie każdej animacji, także po przejściu na inny kanał bez przeładowania.
  document.addEventListener('animationstart', (e) => {
    const mark = ST.markFor(site, e.animationName);
    if (mark && e.target instanceof Element && !e.target.hasAttribute(mark)) e.target.setAttribute(mark, '');
  }, { capture: true, passive: true });
})();
