# 13 profili istniejących tras nonkgp-02/03/04 — bez SQL

**#54 scalony jako `2a9d1d7` 28 listopada 2026.** Właściciel potwierdził merge;
publiczny odczyt 29 listopada potwierdził wszystkie 30 powiązań profili po
wykonaniu SQL 07–09. [Raport](../../nonkgp-07-09/public-rollout-read.json).
Nie ma zaległego merge ani SQL dla tych 13 profili.
Publiczne wykresy także sprawdzone: [raport 93/93 scenariuszy](../production-rollout-54-07-09.json).

Przegląd źródeł 28 listopada 2026. Trasy i POI partii 02/03/04 są już wdrożone
z #36/#37/#38. Dodajemy wykresy wysokości dla tych samych wariantów;
**nie powtarzać importów nonkgp-02/03/04**. Właściciel scala wyłącznie PR frontendu.

## Dane i źródła

| Szczyt | Przejrzany wariant | Punkty z wysokością | Segmenty | Zakres wysokości GPX |
| --- | --- | --- | --- | --- |
| Rotunda | [Źródło](https://mapa-turystyczna.pl/route/qjms) | 89 | 1 | 527–775 m |
| Niemcowa | [Źródło](https://malopolska.szlaki.pttk.pl/659-pttk-malopolska-piwniczna-zdroj-pkp-niemcowa) | 150 | 8 | 368.9–984.6 m |
| Barania Góra | [Źródło](https://mapa-turystyczna.pl/route/p540) | 295 | 1 | 566–1220 m |
| Klimczok | [Źródło](https://mapa-turystyczna.pl/route/3s6) | 271 | 1 | 514–1117 m |
| Ćwilin | [Źródło](https://mapa-turystyczna.pl/route/15kp3) | 136 | 1 | 676–1072 m |
| Łyżka (zachowany slug `lakowa-wyspowy`) | [Źródło](https://mapa-turystyczna.pl/route/3vfnn) | 175 | 1 | 421–800 m |
| Mała Babia Góra | [Źródło](https://mapa-turystyczna.pl/route/3bm9s) | 149 | 1 | 1188–1517 m |
| Polica | [Źródło](https://mapa-turystyczna.pl/route/my5) | 225 | 1 | 1012–1369 m |
| Halicz | [Źródło](https://mapa-turystyczna.pl/route/fz6f) | 518 | 1 | 727–1333 m |
| Krzemień | [Źródło](https://mapa-turystyczna.pl/route?q=49.0621450,22.6862450;49.0865370,22.7375980) | 339 | 1 | 737–1301 m |
| Jaworzyna Kamienicka | [Źródło](https://mapa-turystyczna.pl/route/3n28c) | 161 | 1 | 1196–1283 m |
| Kudłoń | [Źródło](https://mapa-turystyczna.pl/route?q=49.5937260,20.2245920;49.5725870,20.1762270) | 242 | 1 | 742–1274 m |
| Jelenia Kopa | [Źródło](https://mapa-turystyczna.pl/route?q=50.4313700,16.7649340;50.4478120,16.7578330) | 93 | 1 | 486–748 m |

Łącznie **2843 rzeczywiste próbki**, bez interpolowania, zerowania braków,
wygładzania, przycinania lub przedłużania śladu do pinezki. Osiem segmentów
Niemcowej zachowano osobno; ich granice mają zgodne współrzędne i wysokości.
Pozostałe 12 profili ma po jednym segmencie. Nie dodano dystansu między
segmentami. Wysokość końca GPX nie nadpisuje wysokości szczytu w bazie;
profil opisuje ślad źródłowy, nie nowy pomiar szczytu. Dotychczasowe
warianty, dystanse, podejścia, czasy i ostrzeżenia tras pozostają bez zmian.
Profil przypisany Krzemieniowi dotyczy istniejącego legalnego szlaku pod
wierzchołkiem, nie wejścia na sam szczyt. Zachowano też istniejące adresy
`lakowa-wyspowy` dla Łyżki i `maly-babia-gora` dla Małej Babiej Góry.

[Ponowny odczyt 13 źródeł](source-review.json) potwierdza zgodność pełnych
fingerprintów GPX z wcześniejszymi przeglądami, wszystkich współrzędnych oraz
kompletu wysokości. Eksporty Mapa Turystyczna porównuje się według istniejącej
polityki względnych czasów, PTTK bez tego wyjątku. Wszystkie adaptacje: `none`.

[Publiczny odczyt produkcji](production-binding.json) potwierdza 13 rekordów
tras id 43–55: zgodne id szczytu, slug, adresy GPX/źródła i każda współrzędna.
To odczyt, nie wykonanie SQL. Zapis źródłowych próbek jest w nadrzędnym
`review.json`; artefakty tworzy `scripts/build_elevation_profiles.py`.

## Zachowanie i wdrożenie

Wykres pobiera dane po rozwinięciu. Zachowano klawiaturę, opis punktu, tabelę
próbek, PL/EN/UA/ZH oraz Light/Dark. Pełna geometria i źródła bieżącej trasy
muszą zgadzać się z przeglądem; edycja rekordu powoduje ukrycie niezgodnego wykresu.

Przed #54 produkcja miała 9 profili / 1278 próbek. Samo #54 rozszerzyło to do
22 / 4121. Właściciel 29 listopada potwierdził wykonanie SQL 07–09; wszystkie
**30 profili / 5480 próbek** mają teraz dokładnie zgodne publiczne rekordy.

#53 scalony jako `aa06231` 28 listopada; komunikat Sokolika sprawdzono na
produkcji w czterech językach. [Raport](../../../access-notices/sokolik/production-rollout-53.json).
SQL 07/08/09 zakończony i zweryfikowany; pliki importów nie wymagają zmian.
Dotychczasowe 17 artefaktów profili pozostaje identyczne.

## Kontrole

```sh
python scripts/build_elevation_profiles.py --check
python -m unittest discover -s scripts -p 'test_*.py'
# Z peakguide_front:
npm run check
npx playwright test e2e/elevation-catalogue.spec.mjs
```

Testy przeglądarkowe kontrolują ładowanie po rozwinięciu, poprawny plik każdej
trasy, ostatni punkt suwaka i jego lokalizowany opis, źródło oraz brak przepełnienia.
Istniejące testy komponentu i geometrii chronią niezgodne rekordy, przerwy i
obsługę klawiatury. Zmiany wysokości wymagają nowego przeglądu źródła.
