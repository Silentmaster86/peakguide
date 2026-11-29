# Poza KGP — partia 09: Trojak i Ptasia Kopa

Przegląd źródeł 28 listopada 2026. **Wdrożenie w pakiecie 07–09 potwierdzone 29 listopada.**
Właściciel potwierdził komplet 8/8 wierszy, w tym oba z partii 09.
[Potwierdzenie](../nonkgp-07-09/production-verification.json). Nie ponawiać SQL.
Dwie trasy/POI, 16 tekstów PL/EN/UA/ZH, 270 źródłowych wysokości i dwa profile.
Nie zmienia szczytów, współrzędnych, wysokości, pasm, uprawnień ani starszych importów.

## Dokładny zakres

| Szczyt | Pełny wariant w jedną stronę | Parametry źródła | GPX |
| --- | --- | --- | --- |
| Trojak, id 45 | Węzeł Lądek Zdrój → ul. Krótka → niebieski szlak → punkt Trojak | 3,6 km / 333 m / 85 min | [Karta](https://mapa-turystyczna.pl/route/32gv8), [160 punktów](https://mapa-turystyczna.pl/route/32gv8.gpx) |
| Ptasia Kopa, id 51 | Harcówka w Wałbrzychu → pełny zielony szlak PTTK → punkt końcowy Ptasia Kopa | 3,84 km / 346 m / 110 min | [Karta PTTK](https://dolnoslaskie.szlaki.pttk.pl/2872-dolnoslaskie-schr-harcowka-ptasia-kopa), [110 punktów w 9 segmentach](https://dolnoslaskie.szlaki.pttk.pl/item/gpx/2872) |

Początkowy odcinek Trojaka ma wspólne oznakowanie niebieskie/żółte. Dystans,
podejście i czas pochodzą z karty danego wariantu. Kolor nie oznacza trudności:
`difficulty=null`. Nie przycinano GPX, nie dodano powrotu ani linii do pinezek.

GPX PTTK zachowuje **wszystkie 9 segmentów**, w tym powtórzone punkty wspólnych
granic. Segmenty są połączone identycznymi współrzędnymi. Wszystkie 110 wartości
`ele` są źródłowe, bez interpolowania; zakres wysokości wynosi 412,7–579,8 m.
Opublikowane 346 m podejścia pozostaje parametrem PTTK, nie nowym obliczeniem
z próbek wykresu. Koniec nie jest przesuwany do istniejącej pinezki szczytu 590 m.
Na jednej wspólnej granicy źródło ma dwie wysokości: 481,7 i 487,2 m.
Zachowano obie. Wykres pokazuje informację o przerwach i nie wygładza tego skoku
ani nie dodaje dystansu między segmentami. Poprawiono wykrywanie takiej różnicy
wysokości na wspólnej współrzędnej; wcześniejsze 15 profili pozostaje identyczne.
Analogicznie maksimum GPX Trojaka 761 m nie nadpisuje istniejących 766 m szczytu.

Pełne fingerprinty, polityki czasów i granice śladów:
[geometry-review.json](geometry-review.json). GPX Mapa Turystyczna porównujemy
ze względnymi czasami eksportu; statyczny plik PTTK bez takiego wyjątku.

## POI

- **Trojak — skały i platforma widokowa**, `viewpoint`, 50.338593/16.911168.
  [PTTK](https://dolnoslaskie.szlaki.pttk.pl/2092-dolnoslaskie-trojak-skaly-platforma-widokowa)
  opisuje platformę uruchomioną w 2023 r. Lokalizacja pochodzi z opublikowanej
  karty, zaokrąglona do sześciu miejsc dziesiętnych widocznych dla użytkownika.
  To osobny znacznik, około 32 m od końca GPX; nie dorysowano dojścia.
  Karta PTTK ma 750 m w nagłówku i 766 m w opisie masywu; nie przenosimy tej
  rozbieżności do rekordu szczytu ani nie deklarujemy dostępności na żywo.
- **Harcówka — początek zielonego szlaku na Ptasią Kopę**, `trailhead`,
  50.771172/16.284189. To początek oficjalnego GPX PTTK, zaokrąglony z
  50.77117233/16.28418943 do precyzji pola POI. Nazwa w karcie źródłowej
  „SCHR. HARCÓWKA” nie jest obietnicą dostępnego schroniska, noclegów czy usług.

Oba POI mają `trail_id=null`. Teksty napisano osobno; bez kopiowania fotografii,
opłat, godzin, rozkładów ani rysowania dodatkowych ścieżek.

## Sokolik — poza importem

Wariant `/route/g463` jest długim objazdem, obejmującym też czasowe zamknięcia.
Bezpośredni wariant ze Szwajcarki zawiera zamknięty odcinek czerwony na Sokolik.
Oficjalne źródło opisuje zamknięcie platformy do remontu; nie znaleziono
potwierdzenia ponownego otwarcia. **Nie importujemy tej trasy ani rekomendacji
wejścia na platformę**. Źródła i dalsze zadanie: [unresolved.json](unresolved.json).
Planowanego terminu robót nie traktować jako potwierdzenia otwarcia szlaku.

## Stan wdrożenia

Historyczny odczyt [public-baseline.json](public-baseline.json) potwierdzał brak
widocznych aktywnych tras/POI dla obu szczytów. Nie widzi ukrytych szkiców;
SQL sprawdza je osobno i odmawia dopisywania duplikatów. Chroni przejrzane
tożsamości, pełne rekordy, tłumaczenia, późniejsze edycje i zależności FK.

**Wykonane okno:** [wspólny pakiet 07–09](../nonkgp-07-09/README.md).
Łącznie osiem par trasa/POI, jeden import i jeden wynik verify. Właściciel
potwierdził wykonanie SQL partii 07/08/09 wynikiem 8/8 zgodnych wierszy.
Nie ponawiać ukończonych #37/#38/#40.

Osobne [apply.sql](apply.sql), [verify.sql](verify.sql), [rollback.sql](rollback.sql)
pozostają narzędziami utrzymania, nie kolejnym importem. Potwierdzono 2 wiersze:
po trasie/POI/geometrii, cztery języki i obie flagi `true`.

W chwili przygotowania #52 kod obejmował 17 profili / 2637 próbek. Po #54
i imporcie 07–09 publiczne rekordy obsługują **30 / 5480**. Osiem nowych
profili ma dokładnie zgodne rekordy po SQL. Dotychczasowe
15 artefaktów pozostaje bez zmian. Wykres wymaga zgodności całej geometrii,
sluga, szczytu i obu adresów źródłowych.

## Sprawdzenia

```sh
python scripts/build_nonkgp_09.py --check --check-sources
python scripts/build_nonkgp_07_09.py --check
python scripts/build_elevation_profiles.py --check
python -m unittest discover -s scripts -p 'test_*.py'
# Wyłącznie dedykowana lokalna baza nonkgp_09_test:
python supabase/tests/nonkgp_09_test.py
# Z peakguide_front:
npm run check
npx playwright test e2e/nonkgp-catalogue-09.spec.mjs
```

Lokalna fixture sprawdza transakcje, powtórzenia, chronione cofanie, późne błędy,
szkice, późniejsze zmiany, FK oraz obie kolejności instalacji względem 07/08.
Nie zastępuje odtworzenia prywatnego backupu produkcyjnego.
