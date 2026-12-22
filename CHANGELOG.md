# Lista zmian

Wszystkie ważniejsze zmiany w SiteTrim (do wersji 1.1: Kick Optimizer). Format oparty na [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/).

> **Jak dopisywać:** zmiany zapisuj w sekcji **[Nieopublikowane]**. Przy wydaniu zmień jej nagłówek na `## [X.Y] – RRRR-MM-DD`
> (taki sam numer jak `"version"` w `manifest.json`) i dodaj nad nią nową, pustą sekcję **[Nieopublikowane]**.
> Opis z tej sekcji trafi automatycznie do wydania na GitHubie.

## [Nieopublikowane]

## [2.3] – 2026-12-22

### Dodano
- **Firefox** (od wersji 140) – te same opcje co w Brave, Chrome i Edge. Osobna paczka `sitetrim-firefox-v….xpi`.
- W Firefoksie okienko mówi, gdy przeglądarka nie dała wtyczce dostępu do strony, i pozwala go nadać.

### Zmieniono
- Wtyczka zainstalowana na stałe nie sprawdza już co pół minuty, czy zmieniły się jej pliki. Dotyczy to tylko wtyczek wgranych z folderu.

## [2.2] – 2026-12-19

### Dodano
- **Usuń polecany stream z głównej** (Kick i Twitch, domyślnie wyłączone) – cała karuzela znika, a strona zaczyna się od list kanałów.
- **Samokontrola** – wtyczka sama sprawdza, czy strona nie zmieniła elementów, na których opierają się opcje. Gdy któryś zniknie, na ikonie pojawia się **!**, a w okienku widać, które opcje mogą nie działać.
- **Miniraport** – przyciski **Kopiuj raport** i **Zapisz plik** dają gotowy opis do naprawy: czego brakuje, jakie podobne nazwy są teraz na stronie, co ją obciąża i dziennik zmian. Raport zostaje w przeglądarce, dopóki sam go nie wyślesz.

## [2.1] – 2026-12-19

### Dodano
- **Nie odpalaj streama na głównej** (Kick i Twitch, domyślnie włączone) – polecany stream na stronie głównej nie gra sam i nic nie pobiera. Miniodtwarzacz działa dalej, a na Twitchu film ruszy po kliknięciu ▶.

## [2.0] – 2026-12-19

**Kick Optimizer nazywa się teraz SiteTrim** i obsługuje więcej niż jedną stronę. Ustawienia Kicka przenoszą się same.

### Dodano
- **Twitch**: wyłączanie animacji (także hype train i konfetti), zatrzymanie przewijanego rankingu i tła prezentów, krótszy czat (60 wiadomości), ukrywanie nakładek na filmie, wyróżnień, licznika widzów, Prime, Bits i paska bocznego, zwykłe kolory nicków 7TV, blokada comScore i Amazon Ads.
- **Okienko rozpoznaje stronę** z bieżącej karty i pokazuje jej opcje. Każda strona ma własny główny przełącznik i przywracanie domyślnych.

### Zmieniono
- Nowa nazwa, nowe logo i nowy adres: `github.com/Grayekk/sitetrim` (stary przekierowuje).
- Nowe uprawnienie `activeTab`: po kliknięciu ikony wtyczka widzi, która strona jest w karcie.

## [1.1] – 2026-12-19

### Dodano
- **Proste rogi odtwarzacza** – nowy przełącznik (domyślnie włączony), który usuwa zaokrąglenie narożników filmu.

## [1.0] – 2026-12-19

Pierwsza wersja.

### Dodano
- **Efekty i animacje** (domyślnie wyłączane): poświata za odtwarzaczem, rozmycie „szkła”, animacje i przejścia, paski celu, przewijany ranking, efekty przewijania. Animowane emotki zostają.
- **Ukrywanie elementów** (do włączenia): KICKs, nagrody, prezenty, baner „Replay”, licznik widzów, ranking, polecane kanały, cały pasek boczny.
- **Blokada analityki odtwarzacza** (`platform.datazoom.io`, do włączenia).
- **Okienko** z osobnym przełącznikiem dla każdej opcji i jednym głównym. Zmiany działają od razu, bez odświeżania strony.
- Język polski i angielski, przywracanie domyślnych, powiadomienie o nowej wersji i samo-przeładowanie.

[Nieopublikowane]: https://github.com/Grayekk/sitetrim/compare/v2.3...HEAD
[2.3]: https://github.com/Grayekk/sitetrim/compare/v2.2...v2.3
[2.2]: https://github.com/Grayekk/sitetrim/compare/v2.1...v2.2
[2.1]: https://github.com/Grayekk/sitetrim/compare/v2.0...v2.1
[2.0]: https://github.com/Grayekk/sitetrim/compare/v1.1...v2.0
[1.1]: https://github.com/Grayekk/sitetrim/compare/v1.0...v1.1
[1.0]: https://github.com/Grayekk/sitetrim/releases/tag/v1.0
