# Cztery profile istniejących tras nonkgp-02 — bez SQL

Przegląd 28 listopada 2026. Rotunda, Niemcowa, Barania Góra i Klimczok mają już
wdrożone trasy i POI z #36. Dodajemy wykresy wysokości dla tych samych wariantów;
**nie powtarzać importu nonkgp-02**. Właściciel scala wyłącznie PR frontendu.

## Dane i źródła

| Szczyt | Źródło GPX | Punkty z wysokością | Segmenty | Zakres wysokości GPX |
| --- | --- | --- | --- | --- |
| Rotunda | [Mapa Turystyczna, qjms](https://mapa-turystyczna.pl/route/qjms) | 89 | 1 | 527–775 m |
| Niemcowa | [PTTK, Piwniczna-Zdrój PKP → Niemcowa](https://malopolska.szlaki.pttk.pl/659-pttk-malopolska-piwniczna-zdroj-pkp-niemcowa) | 150 | 8 | 368,9–984,6 m |
| Barania Góra | [Mapa Turystyczna, p540](https://mapa-turystyczna.pl/route/p540) | 295 | 1 | 566–1220 m |
| Klimczok | [Mapa Turystyczna, 3s6](https://mapa-turystyczna.pl/route/3s6) | 271 | 1 | 514–1117 m |

Łącznie **805 rzeczywistych próbek**, bez interpolowania, zerowania braków,
wygładzania, przycinania lub przedłużania śladu do pinezki. Osiem segmentów
Niemcowej zachowano osobno. Ich granice mają zgodne współrzędne i wysokości;
nie dodano dystansu między segmentami. Wysokość końca GPX nie nadpisuje
wysokości szczytu w bazie; profil opisuje ślad źródłowy, nie nowy pomiar szczytu.
Dotychczasowe dystanse, podejścia i czasy tras pozostają bez zmian.

[Ponowny odczyt czterech źródeł](source-review.json) potwierdza zgodność pełnych
fingerprintów GPX z wcześniejszymi przeglądami, wszystkich współrzędnych oraz
kompletu wysokości. Eksporty Mapa Turystyczna porównuje się według istniejącej
polityki względnych czasów, PTTK bez tego wyjątku. Wszystkie adaptacje: `none`.

[Publiczny odczyt produkcji](production-binding.json) potwierdza cztery rekordy
tras id 43–46: zgodne id szczytu, slug, adresy GPX/źródła i każda współrzędna.
To odczyt, nie wykonanie SQL. Zapis źródłowych próbek jest w nadrzędnym
`review.json`; artefakty tworzy `scripts/build_elevation_profiles.py`.

## Zachowanie i wdrożenie

Wykres pobiera dane po rozwinięciu. Zachowano klawiaturę, opis punktu, tabelę
próbek, PL/EN/UA/ZH oraz Light/Dark. Pełna geometria i źródła bieżącej trasy
muszą zgadzać się z przeglądem; edycja rekordu powoduje ukrycie niezgodnego wykresu.

Przed tym merge produkcja ma **9 profili / 1278 próbek**. Po wdrożeniu i
potwierdzeniu czterech nowych wykresów będzie **13 / 2083**. Kod przygotowuje
**21 / 3442**, ponieważ osiem profili z 1359 próbek nadal czeka na SQL 07–09.
To rozróżnienie obowiązuje do potwierdzenia faktycznego wdrożenia.

#53 scalony jako `aa06231` 28 listopada; komunikat Sokolika sprawdzono na
produkcji w czterech językach. [Raport](../../../access-notices/sokolik/production-rollout-53.json).
SQL 07/08/09 pozostaje odłożony; ten PR nie zmienia żadnego pliku tych pakietów.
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
