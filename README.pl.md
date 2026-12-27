<div align="center">

# Serotonin

Asystent na rozmowy kwalifikacyjne i spotkania online. Słucha rozmowy, wychwytuje pytanie i pokazuje krótką odpowiedź opartą na Twoim CV.

<a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.zh.md">简体中文</a> · <b>Polski</b>

<img alt="Windows: 10 | 11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-ffb765?style=flat-square&amp;labelColor=141416"> <img alt="License: MIT" src="https://img.shields.io/badge/License-MIT-ffb765?style=flat-square&amp;labelColor=141416"> <img alt="Speech: local" src="https://img.shields.io/badge/Speech-local-a9bdf5?style=flat-square&amp;labelColor=141416">

<a href="https://github.com/DeathlyHallow5/serotonin/releases/latest/download/Serotonin-Setup.exe"><img alt="Pobierz dla Windows" src="https://img.shields.io/badge/Pobierz%20dla%20Windows-ffb765?style=for-the-badge"></a>

<img src="docs/screenshots/pl/home.png" alt="Serotonin" width="100%">

</div>

To fork projektu [Magerko/copilot](https://github.com/Magerko/copilot). Samą aplikację, pod nazwą Copilot, napisał autor oryginału, a zmiany dodane w tej wersji opisuje sekcja [Co nowego](#co-nowego).

Serotonin należy do tej samej serii co [Adrenaline](https://github.com/DeathlyHallow5/adrenaline), skaner podatności stron i API. Adrenalina jest do ataku, serotonina do zachowania spokoju.

## Jak to działa

1. Mowa jest rozpoznawana na Twoim komputerze przez whisper.cpp. Dźwięk nie jest nigdzie wysyłany ani zapisywany.
2. Aplikacja znajduje w rozmowie pytanie.
3. Wybrany przez Ciebie model pisze odpowiedź, którą można powiedzieć na głos, oraz najważniejsze punkty. Fakty o Tobie pochodzą wyłącznie z dodanych dokumentów.
4. Odpowiedź pojawia się w małym oknie nad innymi programami i nie przejmuje fokusu.

<img src="docs/screenshots/pl/live.png" alt="Niebieskie nitki to rozmówca, szare to Ty. Poruszają się zgodnie z rzeczywistą głośnością i łączą się w jedną linię, czyli odpowiedź." width="100%">

Niebieskie nitki to rozmówca, szare to Ty. Poruszają się zgodnie z rzeczywistą głośnością i łączą się w jedną linię, czyli odpowiedź.

<div align="center">
<img src="docs/screenshots/pl/answer.gif" alt="Okno z odpowiedzią nad innymi programami" width="520">
<br><sub>Okno z odpowiedzią nad innymi programami</sub>
</div>

Rozmowa i odpowiedzi na obrazkach są przykładowe.

## Przygotowanie

Wszystko to działa przed rozmową, z tym samym modelem i tymi samymi dokumentami.

### Próbna rozmowa

Aplikacja zadaje pytania na podstawie ogłoszenia i CV, słucha odpowiedzi i dopytuje, gdy odpowiedź jest niepełna. Może czytać pytania na głos. Nie ma podpowiedzi, analiza jest na końcu.

<img src="docs/screenshots/pl/practice.gif" alt="Próbna rozmowa" width="100%">

### Analiza ogłoszenia

O co najpewniej zapytają, których wymagań brakuje w CV, na czym się oprzeć i o co zapytać pracodawcę.

<img src="docs/screenshots/pl/brief.png" alt="Analiza ogłoszenia" width="100%">

### Fiszki

Powstają z pytań, na które odpowiedź była słaba, i wracają po 1, 3, 7, 16 i 35 dniach.

<img src="docs/screenshots/pl/cards.png" alt="Fiszki" width="100%">

### Postępy

Jak zmieniają się odpowiedzi z rozmowy na rozmowę i które tematy się powtarzają.

<img src="docs/screenshots/pl/progress.png" alt="Postępy" width="100%">

## Co nowego

- Cała sekcja [Przygotowanie](#przygotowanie): próbna rozmowa, analiza ogłoszenia, fiszki i postępy.
- Własne typy rozmów z własnymi terminami.
- Sprawdzenie przed rozmową jednym przyciskiem: dźwięk, mikrofon, rozpoznawanie mowy i model odpowiedzi.
- Aktualizacja z poziomu aplikacji: przed uruchomieniem instalatora porównywana jest jego suma kontrolna.
- Profil, stanowisko, CV i temat rozmowy na jednym ekranie przed startem oraz przewodnik ze strzałkami przy pierwszym uruchomieniu.
- Podsumowanie rozmowy: pytania, Twoje odpowiedzi, słabe punkty i to, nad czym popracować. Uruchamiasz je przyciskiem w historii; model w chmurze dostaje wtedy cały zapis sesji.
- Język polski: interfejs, rozpoznawanie mowy, wykrywanie pytań i odpowiedzi.
- Profil rozmowy Web Penetration Testing, w którym rozpoznawanie mowy dostaje podpowiedzi z terminami z zakresu bezpieczeństwa.
- Nowy wygląd głównego okna, konfiguracji, okna z odpowiedzią i wyboru obszaru ekranu, w ciemnym i jasnym motywie.

<img src="docs/screenshots/pl/guide.png" alt="Przewodnik pokazuje, gdzie co jest, i prowadzi do każdego miejsca strzałką" width="100%">

Przewodnik pokazuje, gdzie co jest, i prowadzi do każdego miejsca strzałką.

<img src="docs/screenshots/pl/recap.png" alt="Podsumowanie rozmowy: słabe punkty, nad czym popracować i omówienie każdej odpowiedzi" width="100%">

Podsumowanie rozmowy: słabe punkty, nad czym popracować i omówienie każdej odpowiedzi.

<img src="docs/screenshots/pl/light.png" alt="Serotonin" width="100%">

## Możliwości

- Dowolny model odpowiedzi: lokalny (Ollama, LM Studio) albo w chmurze z własnym kluczem (OpenAI, Anthropic, Gemini, dowolny serwer zgodny z OpenAI).
- Rozmowa po polsku, angielsku, rosyjsku lub ukraińsku. Interfejs po polsku, angielsku, rosyjsku, ukraińsku i chińsku.
- Rodzaje rozmów: HR, Backend, Frontend, DevOps / SRE, QA, Web Penetration Testing, System Design, zadania z kodowania, spotkanie służbowe i własne.
- Dokumenty PDF, DOCX, TXT i MD.
- Pytanie o zaznaczony obszar ekranu: przez model rozpoznający obrazy albo lokalne rozpoznawanie tekstu.
- Tryb ćwiczeń, historia sesji, limity wydatków i tryb offline, który blokuje połączenia zewnętrzne.

## Instalacja

1. Pobierz [instalator](https://github.com/DeathlyHallow5/serotonin/releases/latest/download/Serotonin-Setup.exe) (≈170 MB). Wszystkie wersje są na stronie [Releases](https://github.com/DeathlyHallow5/serotonin/releases).
2. Uruchom plik. Wydawcą jest RedTail, ale instalator nie ma płatnego certyfikatu, więc Windows może pokazać niebieskie okno o nieznanym wydawcy: „Więcej informacji” → „Uruchom mimo to”. Suma kontrolna pliku jest na stronie wydania.
3. Wybierz folder, skróty i uruchamianie razem z Windows.

Potrzebny jest Windows 10 lub 11 (64-bit), procesor z AVX oraz [Microsoft Visual C++ Redistributable 2015–2022 (x64)](https://aka.ms/vs/17/release/vc_redist.x64.exe). Model rozpoznawania mowy aplikacja pobierze sama, gdy go wybierzesz.

Przy pierwszym uruchomieniu kreator zapyta o język, urządzenia audio, model rozpoznawania mowy i model odpowiedzi. Oryginał ma też eksperymentalną wersję na macOS, ale ta wersja nie była sprawdzana na Macu.

<img src="docs/screenshots/pl/setup.png" alt="Instalacja" width="100%">

### Z kodu źródłowego

Potrzebny jest [Node.js 24](https://nodejs.org).

```powershell
git clone https://github.com/DeathlyHallow5/serotonin.git
cd serotonin
npm ci
npm run build
npm start
```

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
- Analiza ogłoszenia, próbna rozmowa, podsumowanie i porównanie rozmów wysyłają dokumenty i odpowiedzi tylko wtedy, gdy sam(a) je uruchomisz.
- Raz dziennie aplikacja pyta GitHub o numer najnowszej wersji. Nic o Tobie nie jest wysyłane, a sprawdzanie można wyłączyć.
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

`npm run bench:asr` mierzy rozpoznawanie mowy na zdaniach z rozmów kwalifikacyjnych po rosyjsku, polsku i angielsku: zobacz [bench](bench/README.md).

Notatki o architekturze z oryginalnego projektu są w [docs/pipeline](docs/pipeline) (po rosyjsku). Masz problem? Zgłoś [issue](https://github.com/DeathlyHallow5/serotonin/issues).

## Pochodzenie i licencja

Na podstawie [Copilot autorstwa Magerko](https://github.com/Magerko/copilot), licencja MIT. Tekst licencji i prawa autorskie oryginału zachowano w pliku [LICENSE](LICENSE). Czcionka Roboto Flex jest na licencji OFL 1.1, a ikony Lucide na ISC.
