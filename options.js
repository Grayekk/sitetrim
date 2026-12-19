// Kick Optimizer – jedna lista wszystkich opcji. Korzystają z niej: strona (content.js),
// tło (background.js), okienko (popup.js) i testy. Nowa opcja = wpis tutaj + reguła w optimize.css.
(() => {
  'use strict';
  const GROUPS = [
    {
      id: 'effects', pl: 'Efekty i animacje', en: 'Effects and animations',
      options: [
        { id: 'ambient', on: true,
          pl: ['Wyłącz poświatę (ambient mode)', 'Kolorowa poświata za odtwarzaczem – najcięższy efekt na Kicku'],
          en: ['Turn off ambient mode', 'The coloured glow behind the player – the heaviest effect on Kick'] },
        { id: 'blur', on: true,
          pl: ['Wyłącz rozmycie „szkła”', 'Rozmyte tła na kontrolkach odtwarzacza i panelach'],
          en: ['Turn off glass blur', 'Blurred backgrounds on player controls and panels'] },
        { id: 'animations', on: true,
          pl: ['Wyłącz animacje i przejścia', 'Menu i przyciski reagują od razu. Emotki dalej się ruszają'],
          en: ['Turn off animations and transitions', 'Menus and buttons react instantly. Emotes keep moving'] },
        { id: 'goal', on: true,
          pl: ['Zatrzymaj paski celu', 'Paski na celach subów i obserwujących, które ruszają się bez przerwy'],
          en: ['Stop goal stripes', 'The stripes on sub and follower goals that never stop moving'] },
        { id: 'marquee', on: true,
          pl: ['Zatrzymaj przewijany ranking', 'Przesuwające się nicki nad czatem'],
          en: ['Stop the scrolling leaderboard', 'The names sliding above the chat'] },
        { id: 'scroll', on: true,
          pl: ['Wyłącz efekty przewijania', 'Zanikanie i rozmywanie krawędzi list, zakładek i czatu'],
          en: ['Turn off scroll effects', 'Fading and blurring edges of lists, tabs and chat'] },
        { id: 'squarePlayer', on: true,
          pl: ['Proste rogi odtwarzacza', 'Film bez zaokrąglonych narożników'],
          en: ['Square player corners', 'Video without rounded corners'] }
      ]
    },
    {
      id: 'hide', pl: 'Ukryj elementy', en: 'Hide elements',
      options: [
        { id: 'hideKicks', on: false, pl: ['KICKs na górnym pasku', ''], en: ['KICKs in the top bar', ''] },
        { id: 'hideRewards', on: false, pl: ['Ikona nagród (Rewards)', ''], en: ['Rewards icon', ''] },
        { id: 'hideGifts', on: false, pl: ['Przyciski prezentów', 'Podaruj suba i sklep z prezentami'], en: ['Gift buttons', 'Gift a sub and the gift shop'] },
        { id: 'hideReplay', on: false, pl: ['Baner „Replay”', 'Przycisk promocyjny na górnym pasku'], en: ['“Replay” banner', 'The promo button in the top bar'] },
        { id: 'hideViewers', on: false, pl: ['Licznik widzów streamu', ''], en: ['Stream viewer count', ''] },
        { id: 'hideLeaderboard', on: false, pl: ['Ranking nad czatem', ''], en: ['Leaderboard above the chat', ''] },
        { id: 'hideRecommended', on: false, pl: ['Polecane kanały w pasku bocznym', 'Obserwowane zostają'], en: ['Recommended channels in the sidebar', 'Followed channels stay'] },
        { id: 'hideSidebar', on: false, pl: ['Cały pasek boczny', 'Wraca na czas, gdy gra w nim miniodtwarzacz'], en: ['The whole sidebar', 'Comes back while the mini player is in it'] }
      ]
    },
    {
      id: 'network', pl: 'Sieć', en: 'Network',
      options: [
        { id: 'blockAnalytics', on: false,
          pl: ['Blokuj analitykę odtwarzacza', 'Zapytania do platform.datazoom.io. Bloker reklam zwykle już to robi'],
          en: ['Block player analytics', 'Requests to platform.datazoom.io. Ad blockers usually do this already'] }
      ]
    }
  ];

  const OPTIONS = GROUPS.flatMap((g) => g.options);
  const DEFAULTS = { enabled: true, uiLang: 'auto' };
  for (const o of OPTIONS) DEFAULTS[o.id] = o.on;

  // Lista włączonych opcji; pusta, gdy wyłączona jest cała wtyczka.
  const active = (s) => (s.enabled ? OPTIONS.filter((o) => s[o.id]).map((o) => o.id) : []);

  // Animacje rozpoznajemy po nazwie @keyframes, bo klasy Tailwinda zmieniają się z wersjami strony.
  const ANIMATIONS = [
    [/^goal-stripes$/, 'data-ko-goal'],
    [/^leaderboards-marquee$/, 'data-ko-marquee'],
    [/^(scroll-fade-|scroll-box-mask|progressive-blur|chat-island-fade)/, 'data-ko-scroll']
  ];
  const markFor = (name) => (ANIMATIONS.find(([re]) => re.test(name || '')) || [])[1] || null;

  globalThis.KO = { GROUPS, OPTIONS, DEFAULTS, active, markFor };
})();
