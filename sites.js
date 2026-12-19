// SiteTrim – lista obsługiwanych stron i ich opcji. Korzystają z niej: strona (content.js),
// tło (background.js), okienko (popup.js) i testy.
// Nowa strona = wpis tutaj + plik sites/<id>.css + wpis w "content_scripts" w manifest.json.
(() => {
  'use strict';
  const SITES = [
    {
      id: 'kick', name: 'Kick', host: 'kick.com', color: '#53fc18',
      // Film, który sam rusza na stronie głównej (opcja stopHome). Miniodtwarzacz jest poza karuzelą.
      homeVideo: '[data-testid="carousel"] video',
      groups: [
        {
          pl: 'Efekty i animacje', en: 'Effects and animations',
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
              en: ['Turn off scroll effects', 'Fading and blurring edges of lists, tabs and chat'] }
          ]
        },
        {
          pl: 'Odtwarzacz', en: 'Player',
          options: [
            { id: 'stopHome', on: true,
              pl: ['Nie odpalaj streama na głównej', 'Polecany stream nie gra sam. Miniodtwarzacz działa dalej'],
              en: ['No autoplay on the home page', 'The featured stream stays stopped. The mini player still works'] },
            { id: 'squarePlayer', on: true,
              pl: ['Proste rogi odtwarzacza', 'Film bez zaokrąglonych narożników'],
              en: ['Square player corners', 'Video without rounded corners'] }
          ]
        },
        {
          pl: 'Ukryj elementy', en: 'Hide elements',
          options: [
            { id: 'hideKicks', on: false, pl: ['KICKs na górnym pasku'], en: ['KICKs in the top bar'] },
            { id: 'hideRewards', on: false, pl: ['Ikona nagród (Rewards)'], en: ['Rewards icon'] },
            { id: 'hideGifts', on: false, pl: ['Przyciski prezentów', 'Podaruj suba i sklep z prezentami'], en: ['Gift buttons', 'Gift a sub and the gift shop'] },
            { id: 'hideReplay', on: false, pl: ['Baner „Replay”', 'Przycisk promocyjny na górnym pasku'], en: ['“Replay” banner', 'The promo button in the top bar'] },
            { id: 'hideViewers', on: false, pl: ['Licznik widzów streamu'], en: ['Stream viewer count'] },
            { id: 'hideLeaderboard', on: false, pl: ['Ranking nad czatem'], en: ['Leaderboard above the chat'] },
            { id: 'hideRecommended', on: false, pl: ['Polecane kanały w pasku bocznym', 'Obserwowane zostają'], en: ['Recommended channels in the sidebar', 'Followed channels stay'] },
            { id: 'hideSidebar', on: false, pl: ['Cały pasek boczny', 'Wraca na czas, gdy gra w nim miniodtwarzacz'], en: ['The whole sidebar', 'Comes back while the mini player is in it'] }
          ]
        },
        {
          pl: 'Sieć', en: 'Network',
          options: [
            { id: 'blockAnalytics', on: false, network: true,
              pl: ['Blokuj analitykę odtwarzacza', 'Zapytania do platform.datazoom.io. Bloker reklam zwykle już to robi'],
              en: ['Block player analytics', 'Requests to platform.datazoom.io. Ad blockers usually do this already'] }
          ]
        }
      ],
      // Animacje rozpoznajemy po nazwie @keyframes, bo klasy zmieniają się z wersjami strony.
      // Element z taką animacją dostaje atrybut data-st-<nazwa>, a resztę robi CSS.
      animations: [
        [/^goal-stripes$/, 'goal'],
        [/^leaderboards-marquee$/, 'marquee'],
        [/^(scroll-fade-|scroll-box-mask|progressive-blur|chat-island-fade)/, 'scroll']
      ]
    },
    {
      id: 'twitch', name: 'Twitch', host: 'twitch.tv', color: '#a970ff',
      homeVideo: '[data-a-target="front-page-carousel"] video',
      playButton: '[data-a-target="front-page-carousel"] [data-a-target="player-play-pause-button"]',
      groups: [
        {
          pl: 'Efekty i animacje', en: 'Effects and animations',
          options: [
            { id: 'animations', on: true,
              pl: ['Wyłącz animacje i przejścia', 'Także hype train i konfetti. Emotki dalej się ruszają'],
              en: ['Turn off animations and transitions', 'Also the hype train and confetti. Emotes keep moving'] },
            { id: 'marquee', on: true,
              pl: ['Zatrzymaj przewijany ranking', 'Przesuwająca się lista prezentów nad czatem'],
              en: ['Stop the scrolling leaderboard', 'The gift list sliding above the chat'] },
            { id: 'gradient', on: true,
              pl: ['Zatrzymaj tło prezentów', 'Kolory na wyróżnieniach subów, które przelewają się bez przerwy'],
              en: ['Stop gift backgrounds', 'The endlessly shifting colours on gifted sub highlights'] }
          ]
        },
        {
          pl: 'Czat i wideo', en: 'Chat and video',
          options: [
            { id: 'stopHome', on: true, script: true,
              pl: ['Nie odpalaj streama na głównej', 'Polecany stream rusza dopiero po kliknięciu ▶'],
              en: ['No autoplay on the home page', 'The featured stream starts only when you press ▶'] },
            { id: 'shortChat', on: true,
              pl: ['Krótszy czat', 'Tylko 60 ostatnich wiadomości zamiast ok. 150'],
              en: ['Shorter chat', 'Only the last 60 messages instead of about 150'] },
            { id: 'plainNames', on: false,
              pl: ['Zwykłe kolory nicków (7TV)', 'Bez animowanych „paints” z rozszerzenia 7TV'],
              en: ['Plain name colours (7TV)', 'No animated paints from the 7TV extension'] },
            { id: 'hideOverlay', on: true,
              pl: ['Ukryj nakładki na filmie', 'Interaktywne dodatki streamera, np. rankingi i ankiety na obrazie'],
              en: ['Hide overlays on the video', 'The streamer’s interactive extensions, like rankings and polls'] }
          ]
        },
        {
          pl: 'Ukryj elementy', en: 'Hide elements',
          options: [
            { id: 'hideHighlights', on: false, pl: ['Wyróżnienia nad czatem', 'Hype train, prezenty, dropy'], en: ['Highlights above the chat', 'Hype train, gifts, drops'] },
            { id: 'hideViewers', on: false, pl: ['Licznik widzów streamu', 'Odciąża: przy każdej zmianie Twitch przelicza całą stronę'], en: ['Stream viewer count', 'Saves work: Twitch recalculates the whole page on every change'] },
            { id: 'hidePrime', on: false, pl: ['Oferty Prime na górnym pasku'], en: ['Prime offers in the top bar'] },
            { id: 'hideBits', on: false, pl: ['Przyciski Bits', 'Na górnym pasku i przy czacie. Punkty kanału zostają'], en: ['Bits buttons', 'In the top bar and by the chat. Channel points stay'] },
            { id: 'hideSidebar', on: false, pl: ['Cały pasek boczny'], en: ['The whole sidebar'] }
          ]
        },
        {
          pl: 'Sieć', en: 'Network',
          options: [
            { id: 'blockAnalytics', on: false, network: true,
              pl: ['Blokuj analitykę i śledzenie', 'comScore i Amazon Ads. Bloker reklam zwykle już to robi'],
              en: ['Block analytics and tracking', 'comScore and Amazon Ads. Ad blockers usually do this already'] }
          ]
        }
      ],
      animations: [
        [/^marquee(Offset)?--/, 'marquee'],
        [/^gradient$/, 'gradient']
      ]
    }
  ];

  // Ustawienia trzymamy pod kluczami "strona.opcja", np. "twitch.marquee".
  const DEFAULTS = { uiLang: 'auto' };
  for (const s of SITES) {
    s.options = s.groups.flatMap((g) => g.options);
    DEFAULTS[s.id + '.enabled'] = true;
    for (const o of s.options) DEFAULTS[s.id + '.' + o.id] = o.on;
  }

  const siteFor = (host) => SITES.find((s) => host === s.host || host.endsWith('.' + s.host)) || null;
  // Włączone opcje strony; pusta lista, gdy strona jest wyłączona głównym przełącznikiem.
  const active = (site, settings) => (settings[site.id + '.enabled']
    ? site.options.filter((o) => settings[site.id + '.' + o.id]).map((o) => o.id) : []);
  const markFor = (site, name) => {
    const hit = site.animations.find(([re]) => re.test(name || ''));
    return hit ? 'data-st-' + hit[1] : null;
  };

  globalThis.ST = { SITES, DEFAULTS, siteFor, active, markFor };
})();
