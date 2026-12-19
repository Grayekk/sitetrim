// SiteTrim – na stronie. Cała robota jest w sites/<strona>.css; ten skrypt tylko mówi, które reguły
// mają działać (atrybut data-st na <html>), oznacza elementy z animacjami rozpoznanymi po nazwie
// i wstrzymuje polecany stream na stronie głównej.
// Bez MutationObservera i bez odpytywania w pętli – wtyczka sama nie może obciążać strony.
(() => {
  'use strict';
  const site = ST.siteFor(location.hostname);
  if (!site) return;
  const root = document.documentElement;
  let stopHome = false;

  function apply(settings) {
    const value = ST.active(site, settings).join(' ');
    if (value) root.setAttribute('data-st', value);
    else root.removeAttribute('data-st');
    // usunięty z widoku film też musi stać, bo inaczej grałby i pobierał dane w ukryciu
    const stop = ST.active(site, settings).some((id) => id === 'stopHome' || id === 'hideHome');
    if (stop && !stopHome) document.querySelectorAll(site.homeVideo).forEach((v) => v.pause());
    stopHome = stop;
  }
  const refresh = () => chrome.storage.sync.get(ST.DEFAULTS, apply);
  refresh();
  chrome.storage.onChanged.addListener((_changes, area) => { if (area === 'sync') refresh(); });

  // Polecany stream na stronie głównej: wstrzymujemy go przy każdej próbie startu (także po zmianie
  // slajdu), chyba że przed chwilą ktoś sam kliknął przycisk odtwarzania.
  let clickedPlay = 0;
  document.addEventListener('click', (e) => {
    if (e.isTrusted && site.playButton && e.target.closest?.(site.playButton)) clickedPlay = Date.now();
  }, { capture: true, passive: true });
  document.addEventListener('play', (e) => {
    if (stopHome && e.target.matches?.(site.homeVideo) && Date.now() - clickedPlay > 1500) e.target.pause();
  }, { capture: true, passive: true });

  // Zdarzenie przychodzi przy starcie każdej animacji, także po przejściu na inny kanał bez przeładowania.
  document.addEventListener('animationstart', (e) => {
    const mark = ST.markFor(site, e.animationName);
    if (mark && e.target instanceof Element && !e.target.hasAttribute(mark)) e.target.setAttribute(mark, '');
  }, { capture: true, passive: true });

  // Samokontrola tylko na głównej domenie (bez paneli twórcy itp.)
  if (location.hostname.replace(/^www\./, '') === site.host) STMonitor.start(site);
})();
