<div align="center">

<img src="icons/icon128.png" width="96" alt="SiteTrim">

# SiteTrim

**Odchudza ciężkie strony. Na razie Kick i Twitch, kolejne w drodze.**

Wyłącza zbędne animacje i efekty, które obciążają komputer. Każda strona ma własne ustawienia na kliknięcie, a animowane emotki zostają.

[![Wersja](https://img.shields.io/github/v/release/Grayekk/sitetrim?label=wersja&color=ffb020)](https://github.com/Grayekk/sitetrim/releases/latest)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4)
![Przeglądarki](https://img.shields.io/badge/Brave%20%7C%20Chrome%20%7C%20Edge%20%7C%20Firefox-obsługiwane-2ea44f)
![Języki](https://img.shields.io/badge/języki-PL%20%7C%20EN-blueviolet)

[**⬇️ Pobierz najnowszą wersję**](https://github.com/Grayekk/sitetrim/releases/latest) · [Instalacja](#-instalacja) · [Lista zmian](CHANGELOG.md) · [Zgłoś problem](https://github.com/Grayekk/sitetrim/issues/new?template=bug_report.yml)

<br>

<table align="center">
  <tr>
    <td align="center" valign="top"><img src="docs/screenshots/kick-pl.png" width="280" alt="Okienko wtyczki z ustawieniami Kicka"></td>
    <td align="center" valign="top"><img src="docs/screenshots/twitch-pl.png" width="280" alt="Okienko wtyczki z ustawieniami Twitcha"></td>
  </tr>
  <tr>
    <td align="center"><sub>Na Kicku widzisz opcje Kicka…</sub></td>
    <td align="center"><sub>…a na Twitchu opcje Twitcha</sub></td>
  </tr>
</table>

</div>

> SiteTrim to dawny **Kick Optimizer**. Po aktualizacji ustawienia Kicka przenoszą się same.

---

## 🌍 Obsługiwane strony

| Strona | Co obciąża najbardziej | Co robi SiteTrim od razu po instalacji |
|---|---|---|
| **Kick** | poświata za odtwarzaczem i rozmycia nad filmem | wyłącza je, razem z animacjami i efektami przewijania |
| **Twitch** | szybki czat i animacje wydarzeń, np. hype train | wyłącza animacje, skraca czat i ukrywa nakładki na filmie |

Na innych stronach wtyczka **w ogóle się nie uruchamia**. Chcesz kolejną? [Zaproponuj ją](https://github.com/Grayekk/sitetrim/issues/new?template=feature_request.yml).

---

## ✨ Funkcje

### 🟢 Kick
- **Cisza na stronie głównej** (domyślnie włączona) – polecany stream nie odpala się sam i nic nie pobiera. Miniodtwarzacz działa dalej. Możesz też **usunąć całą karuzelę** osobną opcją.
- **Efekty i animacje** (domyślnie wyłączane): poświata (ambient mode), rozmycie „szkła”, animacje i przejścia, paski celu, przewijany ranking, efekty przewijania, zaokrąglone rogi odtwarzacza.
- **Do ukrycia**: KICKs, nagrody, prezenty, baner „Replay”, licznik widzów, ranking, polecane kanały, cały pasek boczny (wraca, gdy gra w nim miniodtwarzacz).
- **Do zablokowania**: analityka odtwarzacza (`platform.datazoom.io`).

### 🟣 Twitch
- **Cisza na stronie głównej** (domyślnie włączona) – polecany stream rusza dopiero po kliknięciu ▶. Możesz też **usunąć całą karuzelę** osobną opcją.
- **Efekty i animacje** (domyślnie wyłączane): animacje i przejścia, w tym hype train i konfetti, przewijany ranking prezentów, przelewające się tło prezentów.
- **Krótszy czat** (domyślnie włączony) – zostaje 60 ostatnich wiadomości zamiast ok. 150. Przewijając czat w górę, zobaczysz tylko te 60.
- **Nakładki na filmie** (domyślnie ukryte) – interaktywne dodatki streamera. Jeśli z nich korzystasz, wyłącz tę opcję.
- **Zwykłe kolory nicków** – bez animowanych „paints” z 7TV.
- **Do ukrycia**: wyróżnienia nad czatem, licznik widzów, oferty Prime, przyciski Bits, cały pasek boczny. Punkty kanału zostają.
- **Do zablokowania**: comScore i Amazon Ads.

> 💡 Na Twitchu warto ukryć **licznik widzów**. Przy każdej zmianie liczby strona przez 2–3 sekundy przelicza cały swój układ klatka po klatce.

### ⚙️ Okienko
- **Samo rozpoznaje stronę** z bieżącej karty i pokazuje jej opcje. Drugą stronę ustawisz, klikając jej nazwę.
- **Główny przełącznik osobno dla każdej strony** – wyłączysz Kicka bez ruszania Twitcha.
- Zmiany działają **od razu** na otwartych kartach, bez odświeżania.
- **Przywracanie domyślnych** dla wybranej strony, język polski i angielski.

### 🩺 Samokontrola i miniraport
- **Wtyczka sama zauważa, że strona się zmieniła.** Kilkanaście sekund po wejściu na stronę raz sprawdza, czy są na niej elementy, na których opierają się opcje.
- Gdy któregoś brakuje na kilku różnych stronach z rzędu, na ikonie pojawia się **!**, a w okienku lista opcji, które mogą nie działać.
- **Kopiuj raport / Zapisz plik** – gotowy opis do naprawy: czego brakuje, podobne nazwy na stronie, co ją teraz obciąża i dziennik zmian. Możesz go zrobić w każdej chwili.
- Nie wszystko da się sprawdzić samemu: reguły ogólne (animacje, rozmycie), blokady sieciowe i elementy pojawiające się rzadko nie wywołują alarmu.

### 😀 Czego wtyczka nie rusza
- **Emotek** – to animowane obrazki, których wyłączenie animacji strony nie zatrzymuje. Efekty emotek z 7TV są pominięte celowo.
- **Filmu i płatności** – odtwarzacz i suby działają jak zawsze.

### 🔄 Aktualizacje i zgłoszenia
- **Status wersji w nagłówku** – zielone **✓** albo czerwona kropka, gdy na GitHubie jest nowsza wersja (wtedy też **NEW** na ikonie).
- **Samo-przeładowanie** – po rozpakowaniu nowej paczki do folderu wtyczka przeładuje się sama w ciągu pół minuty.
- **„Coś nie działa? Zgłoś problem”** – formularz na GitHubie z wpisaną wersją, przeglądarką i włączonymi opcjami.

---

## 📉 Ile to daje

Zużycie procesora zmierzone na jednym komputerze (Windows 11, okno 1600×900), na przemian bez zmian i z wyłączonymi efektami. 100% oznacza jeden cały rdzeń.

| Sytuacja | Proces GPU przeglądarki | Karta ze stroną |
|---|---|---|
| **Kick**, poświata włączona na stronie | ok. 55% → **ok. 11%** | ok. 16% → **ok. 7%** |
| **Kick**, poświata wyłączona na stronie | ok. 36% → **ok. 13%** | bez wyraźnej różnicy |
| **Twitch**, szybki czat i hype train (same animacje wyłączone) | ok. 46% → **10–33%** | ok. 85% → **ok. 45%** |
| **Twitch**, spokojny czat | bez wyraźnej różnicy | bez wyraźnej różnicy |

„Krótszy czat” na Twitchu dodatkowo skraca układanie strony, średnio z ok. 31 do ok. 13 ms na sekundę. U Ciebie liczby będą inne. Na samo dekodowanie filmu wtyczka nie ma wpływu.

---

## 📦 Instalacja

### Brave, Chrome, Edge
1. Pobierz najnowszy plik **`sitetrim-vX.Y.zip`** z zakładki [**Releases**](https://github.com/Grayekk/sitetrim/releases/latest) i rozpakuj go do folderu.
2. Otwórz stronę rozszerzeń:
   - Brave: `brave://extensions`
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
3. Włącz **Tryb programisty** (prawy górny róg).
4. Kliknij **Załaduj rozpakowane** i wskaż rozpakowany folder.
5. Przypnij ikonę SiteTrim na pasku i odśwież otwarte karty Kicka i Twitcha (F5).

> 💡 Możesz też sklonować repozytorium (`git clone https://github.com/Grayekk/sitetrim.git`) i załadować folder bezpośrednio.

### Firefox (od wersji 140)
Z zakładki [**Releases**](https://github.com/Grayekk/sitetrim/releases/latest) pobierz plik dla Firefoksa:

- **`sitetrim-firefox-vX.Y.xpi`** – paczka podpisana przez Mozillę. Otwórz ją w Firefoksie i potwierdź instalację.
- **`sitetrim-firefox-vX.Y-unsigned.xpi`** – paczka bez podpisu, gdy podpisanej nie ma. Działa **do zamknięcia Firefoksa**: otwórz `about:debugging#/runtime/this-firefox`, kliknij **Tymczasowo wczytaj dodatek** i wskaż plik.

Potem odśwież otwarte karty Kicka i Twitcha (F5). Gdy wyjdzie nowa wersja, kliknij **Pobierz** w okienku i zainstaluj ją na poprzedniej. Ustawienia zostają.

### Aktualizacja w Brave, Chrome i Edge
1. Gdy wyjdzie nowa wersja, na ikonie pojawi się **NEW**, a w okienku pasek z przyciskiem **Pobierz**.
2. Rozpakuj pobraną paczkę **do tego samego folderu** i podmień pliki.
3. Wtyczka zauważy nowe pliki i **przeładuje się sama** w ciągu pół minuty. Ustawienia zostają zachowane, a otwarte karty trzeba odświeżyć (F5).

---

## 🐞 Coś przestało działać?

Jeśli na ikonie jest **!**, otwórz okienko, kliknij **Kopiuj raport** i wklej go do zgłoszenia.

Strony często się zmieniają, więc któraś opcja może z czasem przestać działać albo ukryć za dużo. Wyłącz główny przełącznik tej strony i sprawdź, czy problem znika. Potem wyłączaj opcje po kolei, aż znajdziesz winną, i kliknij **„Coś nie działa? Zgłoś problem”** na dole okienka.

Co się zmieniło w kolejnych wersjach – zobacz [**CHANGELOG.md**](CHANGELOG.md).

---

## 🔒 Prywatność

- Wtyczka **nie zbiera żadnych danych**. Działa tylko na `kick.com` i `twitch.tv`, nie czyta czatu ani konta.
- **Samokontrola** zapisuje tylko w przeglądarce, które elementy strony były widoczne i kiedy. Raport nie zawiera adresu, nazwy kanału, nicków ani treści czatu i **nigdzie nie wysyła się sam**. Obejrzyj go przed wklejeniem do publicznego zgłoszenia.
- Jedyne połączenie z internetem to pytanie GitHuba o numer najnowszej wersji (`api.github.com`, mniej więcej co 12 godzin).
- Ustawienia trzymane są w pamięci przeglądarki (`chrome.storage`).
- Uprawnienia: `storage` (ustawienia), `activeTab` (po kliknięciu ikony: która strona jest w karcie), `alarms` (sprawdzanie wersji i samo-przeładowanie), `declarativeNetRequest` (blokada analityki).

---

## ➕ Jak dodać stronę

1. Dopisz ją w [`sites.js`](sites.js): nazwa, domena, kolor i lista opcji. Okienko zbuduje się samo.
   Pole `check` mówi samokontroli, po czym poznać, że opcja ma jeszcze na czym działać.
2. Dodaj `sites/<strona>.css` z regułą `html[data-st~="nazwaOpcji"] …` dla każdej opcji.
3. Dopisz domenę w `content_scripts` w `manifest.json`. Jeśli strona ma opcję sieciową, dodaj też `rules/<strona>.json`.
4. W Firefoksie po aktualizacji trzeba zezwolić na nową stronę – okienko samo o to poprosi.
5. Uruchom `node --test` – test sprawdzi, czy wszystko do siebie pasuje.

---

## 🗂️ Struktura projektu

| Plik | Rola |
|---|---|
| `manifest.json` | Opis wtyczki (Manifest V3) i lista stron, na których działa |
| `sites.js` | Wszystkie strony i ich opcje: nazwy, opisy, wartości domyślne |
| `sites/*.css` | Reguły dla każdej strony |
| `rules/*.json` | Blokady analityki dla każdej strony |
| `content.js` | Na stronie: mówi, które reguły mają działać, i oznacza animacje po nazwie, wstrzymuje stream na głównej |
| `monitor.js` | Na stronie: samokontrola, dziennik zmian i miniraport |
| `background.js` | Tło (service worker): blokady, sprawdzanie aktualizacji, samo-przeładowanie |
| `popup.html` / `popup.js` / `styles.css` | Okienko |
| `_locales/` | Opis wtyczki na stronie rozszerzeń |
| `tools/firefox.js` | Składa wersję dla Firefoksa w `dist/firefox` |
| `test/` | Testy (`node --test`) |
| `.github/` | Automatyczne wydania (Actions) i szablony zgłoszeń |

---

## 🚀 Dla autora: publikowanie zmian

Uruchom testy (`node --test`), a potem kliknij dwukrotnie **`aktualizuj.bat`** – skrypt pokaże zmienione pliki, zapyta o krótki opis i wyśle wszystko na GitHub.

Gdy dodatkowo podbijesz `"version"` w `manifest.json`, GitHub Actions **samo uruchomi testy i utworzy nowe wydanie** z paczką `.zip`. Opis wydania jest brany z sekcji o tym numerze w [`CHANGELOG.md`](CHANGELOG.md).

**Firefox:** `node tools/firefox.js` składa wersję do wypróbowania w `dist/firefox` (w `about:debugging` wskaż jej `manifest.json`). Żeby wydania miały paczkę podpisaną, wygeneruj klucze na [addons.mozilla.org](https://addons.mozilla.org/developers/addon/api/key/) i zapisz je w ustawieniach repozytorium (*Settings → Secrets and variables → Actions*) jako `AMO_API_KEY` (JWT issuer) i `AMO_API_SECRET` (JWT secret).

---

<details>
<summary><b>🇬🇧 In English</b></summary>

<br>

**SiteTrim** (formerly Kick Optimizer) is a lightweight extension for Brave, Chrome, Edge and Firefox (Manifest V3) that makes heavy sites easier on your computer. It supports **Kick** and **Twitch** for now and does not run anywhere else. The popup detects the site in the current tab and shows its own set of one-click options. Animated emotes keep moving.

<img src="docs/screenshots/twitch-en.png" width="280" alt="The extension popup with Twitch options, in English">

**Kick, on by default:** no ambient glow, no glass blur, no animations, still goal stripes and leaderboard, no scroll fades, square player corners.

**Twitch, on by default:** no animations (including the hype train and confetti), still leaderboard and gift backgrounds, chat limited to the last 60 messages, no extension overlays on the video.

**Both sites, on by default:** the featured stream on the home page does not autoplay; the mini player still works. A separate option removes the whole carousel.

**Self-check:** when a site changes and an option may stop working, the icon shows **!** and the popup offers a ready report to copy or save. It contains no channel names or chat and is never sent automatically.

**Optional:** hide sidebars, viewer counts, highlights, gift, Bits and Prime buttons; plain 7TV name colours; block analytics.

**Measured on one computer:** the browser's GPU process dropped from about 55% to 11% of one CPU core on Kick with ambient mode on, and from about 46% to 10–33% on a busy Twitch channel during a hype train. On a calm Twitch channel there was no clear difference.

**Install (Brave, Chrome, Edge):** download `sitetrim-vX.Y.zip` from [Releases](https://github.com/Grayekk/sitetrim/releases/latest), unzip it, open `brave://extensions` / `chrome://extensions` / `edge://extensions`, turn on **Developer mode**, click **Load unpacked**, then refresh open Kick and Twitch tabs.

**Install (Firefox 140+):** open the signed `sitetrim-firefox-vX.Y.xpi` from [Releases](https://github.com/Grayekk/sitetrim/releases/latest) in Firefox. If only the `-unsigned` package is there, load it at `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on**; it lasts until Firefox closes.

**Update:** when the icon shows **NEW**, click **Download** in the popup and unzip the package into the same folder. The extension reloads itself within half a minute. In Firefox, install the new package over the old one.

**Privacy:** nothing is collected. The only network request is a version check on GitHub about every 12 hours.

**Something broken, or want another site?** Use the link in the popup or [open an issue](https://github.com/Grayekk/sitetrim/issues/new/choose) – English is fine.

</details>

---

<div align="center">

SiteTrim nie jest powiązany z serwisami Kick i Twitch. Licencja [MIT](LICENSE). Rodzeństwo wtyczek [TubeControl](https://github.com/Grayekk/tubecontrol) i [ClearLink](https://github.com/Grayekk/clearlink).

</div>
