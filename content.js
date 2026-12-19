// Kick Optimizer – na stronie. Cała robota jest w optimize.css; ten skrypt tylko mówi, które reguły
// mają działać (atrybut data-ko na <html>) i oznacza elementy z animacjami rozpoznanymi po nazwie.
// Bez MutationObservera i bez odpytywania w pętli – wtyczka sama nie może obciążać strony.
(() => {
  'use strict';
  const root = document.documentElement;

  function apply(settings) {
    const value = KO.active(settings).join(' ');
    if (value) root.setAttribute('data-ko', value);
    else root.removeAttribute('data-ko');
  }
  const refresh = () => chrome.storage.sync.get(KO.DEFAULTS, apply);
  refresh();
  chrome.storage.onChanged.addListener((_changes, area) => { if (area === 'sync') refresh(); });

  // Zdarzenie przychodzi przy starcie każdej animacji, także po przejściu na inny kanał bez przeładowania.
  document.addEventListener('animationstart', (e) => {
    const mark = KO.markFor(e.animationName);
    if (mark && e.target instanceof Element && !e.target.hasAttribute(mark)) e.target.setAttribute(mark, '');
  }, { capture: true, passive: true });
})();
