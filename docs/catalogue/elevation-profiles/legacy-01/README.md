# Łysica, Howerla i Krywań — trzy profile istniejących tras

Przegląd źródeł 29 listopada 2026. **Przygotowane, jeszcze niewdrożone.**
Właściciel tylko scala PR; bez SQL, sekretów i konfiguracji. Import 07–09
jest zakończony i nie należy go powtarzać. #55 scalony jako `365140a`.

| Trasa | Próbki | Segmenty | Zakres wysokości GPX | Długość śladu |
| --- | --- | --- | --- | --- |
| Łysica, pętla ze Świętej Katarzyny | 178 | 13 | 311–609,5 m | 12,07 km |
| Howerla, istniejący wariant parku | 252 | 1 | 906,16–2051,84 m | 10,81 km |
| Krywań, pętla Tri studničky | 939 | 1 | 1140–2495 m | 14,90 km |

Łącznie **1369 źródłowych wysokości**. Zachowano wszystkie punkty i segmenty,
bez interpolowania, wygładzania lub łączników. Łysica ma przerwy między
segmentami; wykres pokazuje istniejącą uwagę PL/EN/UA/ZH, rozdziela linie i nie
dolicza łączników. Wysokości końców i maksima GPX nie nadpisują wysokości
szczytów. Parametry tras w bazie, ich rodzaje i ostrzeżenia pozostają bez zmian.
Długości w tabeli są obliczone z pełnych śladów, nie zastępują opublikowanych
dystansów. Pętla Łysicy obejmuje pełny wariant źródła, nie samo wejście na szczyt.

## Źródła i wiązanie

- [PTTK — Na Łysicę](https://swietokrzyskie.szlaki.pttk.pl/1364-swietokrzyskie-na-lysice),
  [GPX](https://swietokrzyskie.szlaki.pttk.pl/item/gpx/1364).
- [Karpacki Park Narodowy — Hoverla Mount](https://karpatskyi-park.in.ua/en/route/hoverla-mount/),
  [GPX](https://karpatskyi-park.in.ua/wp-content/uploads/2021/01/Na-horu-Hoverla-1.gpx).
- [Mapa Turystyczna — wariant 31p2a](https://mapa-turystyczna.pl/route/31p2a),
  [GPX](https://mapa-turystyczna.pl/route/31p2a.gpx).

[sources.json](sources.json) zapisuje odciski świeżych plików, pełne odciski
semantyczne i próbek oraz liczniki. Wysokości i kolejność współrzędnych porównano
z GPX, a wszystkie współrzędne z istniejącymi importami. Fingerprinty Howerli
i Krywania są identyczne z wcześniejszym `foreign-gpx-01`; dla eksportu Mapa
Turystyczna zachowano tę samą politykę względnych czasów, dla PTTK i parku `none`.
Nie kopiowano narracyjnych metadanych GPX ani nie deklarowano nowej licencji.

[public-binding.json](public-binding.json) zawiera anonimowy odczyt trzech
rekordów produkcyjnych, pełne geometrie i istniejące informacje praktyczne.
Generator akceptuje wyłącznie trzy konkretne tożsamości: Łysica id 28,
Howerla id 148, Krywań id 150. Czyta rodziców z `batch-01/records.json` oraz
`foreign-gpx-01/changes.json`; manifest profili nie może podmienić źródła,
polityki, przypisania lub starszego fingerprintu. Samo przeliczenie odcisku
zmienionych wysokości nie omija porównania z osobnym przeglądem źródłowym.

## Dostęp i wdrożenie

GPX i wykres nie potwierdzają dostępności szlaku. Obowiązujący w danych
komunikat sezonowego zamknięcia Krywania jest zachowany; testy sprawdzają jego
widoczność także po otwarciu profilu. Ten PR nie aktualizuje dat ani warunków
dostępu i nie przedstawia Krywania jako otwartego.

Produkcja ma przed tym merge **30 profili / 5480 próbek**. Po wdrożeniu
i publicznej kontroli będzie **33 / 6849**. Poprzednie 30 artefaktów pozostaje
identyczne. Wykresy nadal ładują się po rozwinięciu i wymagają dokładnej
zgodności aktualnej geometrii, szczytu i obu adresów źródłowych.

```sh
python scripts/build_elevation_profiles.py --check
python -m unittest discover -s scripts -p 'test_*.py'
# Z peakguide_front:
npm run check
npx playwright test e2e/elevation-legacy.spec.mjs
```
