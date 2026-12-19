<div align="center">

<img src="icons/icon128.png" width="96" alt="Kick Optimizer">

# Kick Optimizer

**Lżejszy Kick – bez poświaty, rozmyć i animacji, które obciążają komputer.**

Każdą opcję włączasz i wyłączasz jednym kliknięciem, a zmiany widać od razu. Animowane emotki zostają.

[![Wersja](https://img.shields.io/github/v/release/Grayekk/kick-optimizer?label=wersja&color=53fc18)](https://github.com/Grayekk/kick-optimizer/releases/latest)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4)
![Przeglądarki](https://img.shields.io/badge/Brave%20%7C%20Chrome%20%7C%20Edge-obsługiwane-2ea44f)
![Języki](https://img.shields.io/badge/języki-PL%20%7C%20EN-blueviolet)

[**⬇️ Pobierz najnowszą wersję**](https://github.com/Grayekk/kick-optimizer/releases/latest) · [Instalacja](#-instalacja) · [Lista zmian](CHANGELOG.md) · [Zgłoś problem](https://github.com/Grayekk/kick-optimizer/issues/new?template=bug_report.yml)

<br>

<img src="docs/screenshots/popup-pl.png" width="300" alt="Okienko wtyczki: lista przełączników">

</div>

---

## 📉 Ile to daje

Pomiar na jednym kanale na żywo (Brave, Windows 11, okno 1600×900), na przemian bez wtyczki i z ustawieniami domyślnymi:

| Zużycie procesora przez proces GPU przeglądarki | Bez wtyczki | Z wtyczką |
|---|---|---|
| Poświata (ambient mode) włączona na Kicku | ok. 55% | **ok. 11%** |
| Poświata wyłączona na Kicku | ok. 36% | **ok. 13%** |

100% oznacza jeden cały rdzeń procesora. Przy włączonej poświacie spadło też zużycie samej karty z Kickiem: z ok. 16% do ok. 7%. Przy wyłączonej nie było tu wyraźnej różnicy. To wynik z jednego komputera, więc u Ciebie liczby będą inne. Na samo dekodowanie filmu wtyczka nie ma wpływu.

---

## ✨ Funkcje

### ⚡ Efekty i animacje (domyślnie włączone)
- **Poświata (ambient mode)** – znika kolorowa poświata za odtwarzaczem, czyli dwie warstwy wielkości strony, które ciągle się przenikają.
- **Rozmycie „szkła”** – znika rozmycie na kontrolkach i panelach. Nad filmem przeglądarka musi je liczyć od nowa przy każdej klatce.
- **Animacje i przejścia** – menu, okna i przyciski reagują od razu.
- **Paski celu** – stają paski na celach subów i obserwujących, które normalnie ruszają się bez przerwy.
- **Przewijany ranking** – nicki nad czatem stoją w miejscu.
- **Efekty przewijania** – znika zanikanie i rozmywanie krawędzi list, zakładek i czatu.
- **Proste rogi odtwarzacza** – film bez zaokrąglonych narożników.

### 🙈 Ukrywanie elementów (domyślnie wyłączone)
- KICKs na górnym pasku, ikona nagród, przyciski prezentów, baner „Replay”.
- Licznik widzów streamu i ranking nad czatem.
- **Polecane kanały** w pasku bocznym – obserwowane zostają.
- **Cały pasek boczny** – film dostaje więcej miejsca, a pasek wraca na czas, gdy gra w nim miniodtwarzacz.

### 🌐 Sieć (domyślnie wyłączone)
- **Analityka odtwarzacza** – blokuje zapytania do `platform.datazoom.io`. Bloker reklam albo Brave Shields zwykle już to robi.

### ⚙️ Okienko
- **Główny przełącznik** – jednym kliknięciem wraca zwykły Kick, a Twój wybór opcji zostaje zapamiętany.
- Zmiany działają **od razu** na otwartych kartach, bez odświeżania.
- **Przywracanie domyślnych**, język polski i angielski.

### 😀 Czego wtyczka nie rusza
- **Emotek** – to animowane obrazki, których wyłączenie animacji strony nie zatrzymuje. Efekty emotek z 7TV są pominięte celowo.
- **Filmu, czatu i płatności** – odtwarzacz, wiadomości i suby działają jak zawsze.

### 🔄 Aktualizacje i zgłoszenia
- **Status wersji w nagłówku** – zielone **✓** albo czerwona kropka, gdy na GitHubie jest nowsza wersja (wtedy też **NEW** na ikonie).
- **Samo-przeładowanie** – po rozpakowaniu nowej paczki do folderu wtyczka przeładuje się sama w ciągu pół minuty.
- **„Coś nie działa? Zgłoś problem”** – formularz na GitHubie z wpisaną wersją, przeglądarką i włączonymi opcjami.

---

## 📦 Instalacja

1. Pobierz najnowszy plik **`kick-optimizer-vX.Y.zip`** z zakładki [**Releases**](https://github.com/Grayekk/kick-optimizer/releases/latest) i rozpakuj go do folderu.
2. Otwórz stronę rozszerzeń:
   - Brave: `brave://extensions`
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
3. Włącz **Tryb programisty** (prawy górny róg).
4. Kliknij **Załaduj rozpakowane** i wskaż rozpakowany folder.
5. Przypnij ikonę Kick Optimizer na pasku i odśwież otwarte karty Kicka (F5).

> 💡 Możesz też sklonować repozytorium (`git clone https://github.com/Grayekk/kick-optimizer.git`) i załadować folder bezpośrednio.

### Aktualizacja
1. Gdy wyjdzie nowa wersja, na ikonie pojawi się **NEW**, a w okienku pasek z przyciskiem **Pobierz**.
2. Rozpakuj pobraną paczkę **do tego samego folderu** i podmień pliki.
3. Wtyczka zauważy nowe pliki i **przeładuje się sama** w ciągu pół minuty. Ustawienia zostają zachowane, a otwarte karty Kicka trzeba odświeżyć (F5).

---

## 🐞 Coś przestało działać?

Kick często zmienia stronę, więc któraś opcja może z czasem przestać działać albo ukryć za dużo. Wyłącz główny przełącznik i sprawdź, czy problem znika. Potem wyłączaj opcje po kolei, aż znajdziesz winną, i kliknij **„Coś nie działa? Zgłoś problem”** na dole okienka.

Co się zmieniło w kolejnych wersjach – zobacz [**CHANGELOG.md**](CHANGELOG.md).

---

## 🔒 Prywatność

- Wtyczka **nie zbiera żadnych danych**. Działa tylko na `kick.com` i nie czyta czatu ani konta.
- Jedyne połączenie z internetem to pytanie GitHuba o numer najnowszej wersji (`api.github.com`, mniej więcej co 12 godzin).
- Ustawienia trzymane są w pamięci przeglądarki (`chrome.storage`).
- Uprawnienia: `storage` (ustawienia), `alarms` (sprawdzanie wersji i samo-przeładowanie), `declarativeNetRequest` (blokada analityki).

---

## 🗂️ Struktura projektu

| Plik | Rola |
|---|---|
| `manifest.json` | Opis wtyczki (Manifest V3) |
| `options.js` | Lista wszystkich opcji: nazwy, opisy, wartości domyślne |
| `optimize.css` | Reguły, które wyłączają efekty i ukrywają elementy |
| `content.js` | Na stronie: mówi, które reguły mają działać, i oznacza animacje po nazwie |
| `analytics-rules.json` | Reguła blokady analityki |
| `background.js` | Service worker: blokada analityki, sprawdzanie aktualizacji, samo-przeładowanie |
| `popup.html` / `popup.js` / `styles.css` | Okienko |
| `_locales/` | Opis wtyczki na stronie rozszerzeń |
| `test/` | Testy (`node --test`) |
| `.github/` | Automatyczne wydania (Actions) i szablony zgłoszeń |

**Nowa opcja** to wpis w `options.js` i reguła `html[data-ko~="nazwa"] …` w `optimize.css`. Przełącznik w okienku pojawi się sam, a test sprawdzi, czy jedno pasuje do drugiego.

---

## 🚀 Dla autora: publikowanie zmian

Uruchom testy (`node --test`), a potem kliknij dwukrotnie **`aktualizuj.bat`** – skrypt pokaże zmienione pliki, zapyta o krótki opis i wyśle wszystko na GitHub.

Gdy dodatkowo podbijesz `"version"` w `manifest.json`, GitHub Actions **samo uruchomi testy i utworzy nowe wydanie** z paczką `.zip`. Opis wydania jest brany z sekcji o tym numerze w [`CHANGELOG.md`](CHANGELOG.md).

---

<details>
<summary><b>🇬🇧 In English</b></summary>

<br>

**Kick Optimizer** is a lightweight extension for Brave, Chrome and Edge (Manifest V3) that makes kick.com easier on your computer. Every option is a single click, changes apply instantly, and animated emotes keep moving.

<img src="docs/screenshots/popup-en.png" width="280" alt="The extension popup in English">

**Measured on one live channel** (Brave, Windows 11, 1600×900 window): CPU use of the browser's GPU process dropped from about 55% to 11% of one core with Kick's ambient mode on, and from about 36% to 13% with it off. Your numbers will differ.

**On by default:** no ambient glow, no glass blur, no animations or transitions, still goal stripes, still leaderboard, no scroll fades, square player corners.

**Optional:** hide KICKs, rewards, gift buttons, the “Replay” banner, viewer count, leaderboard, recommended channels or the whole sidebar (it comes back while the mini player is in it); block player analytics (`platform.datazoom.io`).

**Install:** download `kick-optimizer-vX.Y.zip` from [Releases](https://github.com/Grayekk/kick-optimizer/releases/latest), unzip it, open `brave://extensions` / `chrome://extensions` / `edge://extensions`, turn on **Developer mode**, click **Load unpacked**, then refresh open Kick tabs.

**Update:** when the icon shows **NEW**, click **Download** in the popup and unzip the package into the same folder. The extension reloads itself within half a minute.

**Privacy:** nothing is collected. The only network request is a version check on GitHub about every 12 hours.

**Something broken?** Click **“Something broken? Report it”** in the popup or [open an issue](https://github.com/Grayekk/kick-optimizer/issues/new?template=bug_report.yml) – English is fine.

</details>

---

<div align="center">

Kick Optimizer nie jest powiązany z serwisem Kick. Licencja [MIT](LICENSE). Rodzeństwo wtyczek [TubeControl](https://github.com/Grayekk/tubecontrol) i [ClearLink](https://github.com/Grayekk/clearlink).

</div>
