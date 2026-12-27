<div align="center">

# Serotonin

Asystent na rozmowy kwalifikacyjne i spotkania online. Słucha rozmowy, wychwytuje pytanie i pokazuje krótką odpowiedź opartą na Twoim CV.

<a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.zh.md">简体中文</a> · <b>Polski</b>

<img alt="Windows: 10 | 11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-ffb765?style=flat-square&amp;labelColor=141416"> <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-ffb765?style=flat-square&amp;labelColor=141416"> <img alt="Speech: local" src="https://img.shields.io/badge/Speech-local-a9bdf5?style=flat-square&amp;labelColor=141416">

<img src="docs/screenshots/en/home.png" alt="Serotonin" width="100%">

</div>

To fork projektu [Magerko/copilot](https://github.com/Magerko/copilot). Samą aplikację, pod nazwą Copilot, napisał autor oryginału, a zmiany dodane w tej wersji opisuje sekcja [Co nowego](#co-nowego).

Serotonin należy do tej samej serii co [Adrenaline](https://github.com/DeathlyHallow5/adrenaline), skaner podatności stron i API. Adrenalina jest do ataku, serotonina do zachowania spokoju.

## Jak to działa

1. Mowa jest rozpoznawana na Twoim komputerze przez whisper.cpp. Dźwięk nie jest nigdzie wysyłany ani zapisywany.
2. Aplikacja znajduje w rozmowie pytanie.
3. Wybrany przez Ciebie model pisze odpowiedź, którą można powiedzieć na głos, oraz najważniejsze punkty. Fakty o Tobie pochodzą wyłącznie z dodanych dokumentów.
4. Odpowiedź pojawia się w małym oknie nad innymi programami i nie przejmuje fokusu.

<img src="docs/screenshots/en/live.png" alt="Niebieskie nitki to rozmówca, szare to Ty. Poruszają się zgodnie z rzeczywistą głośnością i łączą się w jedną linię, czyli odpowiedź." width="100%">

Niebieskie nitki to rozmówca, szare to Ty. Poruszają się zgodnie z rzeczywistą głośnością i łączą się w jedną linię, czyli odpowiedź.

<div align="center">
<img src="docs/screenshots/en/overlay.png" alt="Okno z odpowiedzią nad innymi programami" width="460">
<br><sub>Okno z odpowiedzią nad innymi programami</sub>
</div>

Rozmowa i odpowiedzi na obrazkach są przykładowe. Interfejs nie ma jeszcze polskiej wersji, dlatego obrazki są po angielsku.

## Co nowego

- Przygotowanie przed startem (profil, stanowisko, CV, temat rozmowy) oraz przewodnik ze strzałkami przy pierwszym uruchomieniu.
- Podsumowanie rozmowy: pytania, Twoje odpowiedzi, słabe punkty i to, nad czym popracować. Uruchamiasz je przyciskiem w historii; model w chmurze dostaje wtedy cały zapis sesji.
- Język polski: rozpoznawanie mowy, wykrywanie pytań i odpowiedzi.
- Profil rozmowy Web Penetration Testing, w którym rozpoznawanie mowy dostaje podpowiedzi z terminami z zakresu bezpieczeństwa.
- Nowy wygląd głównego okna, konfiguracji, okna z odpowiedzią i wyboru obszaru ekranu, w ciemnym i jasnym motywie.

<img src="docs/screenshots/en/light.png" alt="Serotonin" width="100%">

## Możliwości

- Dowolny model odpowiedzi: lokalny (Ollama, LM Studio) albo w chmurze z własnym kluczem (OpenAI, Anthropic, Gemini, dowolny serwer zgodny z OpenAI).
- Rozmowa po polsku, angielsku, rosyjsku lub ukraińsku. Interfejs po angielsku, rosyjsku, ukraińsku i chińsku.
- Rodzaje rozmów: HR, Backend, Frontend, DevOps / SRE, QA, Web Penetration Testing, System Design, zadania z kodowania, spotkanie służbowe.
- Dokumenty PDF, DOCX, TXT i MD.
- Pytanie o zaznaczony obszar ekranu: przez model rozpoznający obrazy albo lokalne rozpoznawanie tekstu.
- Tryb ćwiczeń, historia sesji, limity wydatków i tryb offline, który blokuje połączenia zewnętrzne.

## Instalacja

Ta wersja nie ma jeszcze gotowego instalatora, więc uruchamia się ją z kodu źródłowego. Potrzebujesz Windows 10 lub 11 (64-bit), procesora z AVX, [Node.js 24](https://nodejs.org) oraz [Microsoft Visual C++ Redistributable 2015–2022 (x64)](https://aka.ms/vs/17/release/vc_redist.x64.exe).

```powershell
git clone https://github.com/DeathlyHallow5/serotonin.git
cd serotonin
npm ci
npm run build
npm start
```

Przy pierwszym uruchomieniu kreator zapyta o język, urządzenia audio, model rozpoznawania mowy i model odpowiedzi. Oryginał ma też eksperymentalną wersję na macOS, ale ta wersja nie była sprawdzana na Macu.

<img src="docs/screenshots/en/setup.png" alt="Instalacja" width="100%">

### Modele rozpoznawania mowy

| Wariant | Model | Pobieranie | Czas dla frazy 4 s |
|---|---|---|---|
| Szybki (procesor) | base | ≈160 MB | ≈0,6 s |
| Dokładniejszy (procesor) | small | ≈500 MB | ≈1,9 s |
| Maksymalny (karta NVIDIA) | large-v3-turbo | ≈1,3 GB | ≈0,1 s |

Pomiary autora oryginału na jednym komputerze. U Ciebie wyniki będą inne.

## Skróty klawiszowe

| | |
|---|---|
| Pokaż lub ukryj odpowiedź | `Ctrl+Alt+H` |
| Odpowiedz teraz | `Ctrl+Alt+Enter` |
| Pauza lub wznowienie | `Ctrl+Alt+L` |
| Pytanie o obszar ekranu | `Ctrl+Alt+S` |
| Szczegółowa odpowiedź | `Ctrl+Alt+E` |
| Zatrzymanie awaryjne | `Ctrl+Alt+Backspace` |

## Prywatność i uczciwość

- Do modelu odpowiedzi trafia tylko tekst: pytanie, ostatni fragment rozmowy i pasujące części dokumentów. Do modelu w chmurze jest wysyłany dopiero po Twojej zgodzie w ustawieniach.
- Klucze API szyfruje Windows na Twoim koncie.
- Aplikacja może poprosić Windows o ukrycie swoich okien przed przechwytywaniem ekranu. Nie wszystkie programy to respektują, więc nie licz na niewidoczność.
- Poinformuj uczestników o nagrywaniu i przetwarzaniu przez AI i używaj aplikacji tylko tam, gdzie pozwalają na to zasady.

## Rozwój

```powershell
npm run dev
npm run typecheck
npm test
npm run dist
```

Notatki o architekturze z oryginalnego projektu są w [docs/pipeline](docs/pipeline) (po rosyjsku). Masz problem? Zgłoś [issue](https://github.com/DeathlyHallow5/serotonin/issues).

## Pochodzenie i licencja

Na podstawie [Copilot autorstwa Magerko](https://github.com/Magerko/copilot), licencja MIT. Tekst licencji i prawa autorskie oryginału zachowano w pliku [LICENSE](LICENSE). Czcionka Roboto Flex jest na licencji OFL 1.1, a ikony Lucide na ISC.
