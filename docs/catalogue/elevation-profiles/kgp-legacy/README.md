# Pozostałe 27 profili KGP — bez SQL

Data przeglądu: 29 listopada 2026. Pakiet dodaje profile do 27 istniejących tras.
Łysica ma już profil z #56; łącznie po tym wdrożeniu będzie **60 profili / 11444
próbek**, w tym co najmniej jeden profil przy każdym z 28 szczytów KGP.
Na produkcji przed tym PR: **33 / 6849**. Nie doliczać nowych przed wdrożeniem.

Właściciel scala PR i sprawdza wdrożenie Netlify. **Nie wklejać żadnego SQL**,
nie ponawiać importów, nie zmieniać konfiguracji. Cofnięcie tego PR usuwa tylko
nowe zasoby interfejsu; baza pozostaje bez zmian.

## Pochodzenie i odtwarzanie

27 tras, 4595 wysokości, 26 różnych pierwotnych plików GPX. Każda pełna
uporządkowana linia współrzędnych zgadza się z aktualną publiczną geometrią.
[sources.json](sources.json) zawiera jawne, indeksowane wycinki źródłowe,
odwrócenia, historyczne odciski plików, obecne odciski i politykę czasu.
[public-binding.json](public-binding.json) to anonimowy odczyt produkcji bez
prywatnych danych, kluczy ani zapisu. Obejmuje również aktualne tłumaczenia
po wcześniejszej naprawie UTF-8; nie przywracamy tekstów starych importów.

Rodzice pozostają w `batch-02`, `batch-03`, `batch-04`, `gpx-completion`.
Generator wiąże 27 ustalonych tożsamości z tymi dokumentami, pełną geometrią,
adresami i osobnym przeglądem wysokości. Nie dopasowuje wysokości pojedynczych
punktów samą współrzędną. Wycinki mają indeksy od zera i oba końce włącznie.
Chełmiec zachowuje pochodzenie: 904/32/16–52, następnie 802/17–19;
równoważne współrzędne w innym pliku nie zastępują tego pochodzenia.

24 trasy korzystają ze źródeł o niezmienionych historycznych odciskach surowych.
Czupel, Skrzyczne i Skopiec mają nowy przegląd wersji wysokości. Nie twierdzimy,
że względem niedostępnych dawnych eksportów zmieniły się wyłącznie daty.
Pełne aktualne współrzędne i wybrane wysokości zostały sprawdzone ponownie.

Eksporty dwóch oficjalnych tras Śląskie Travel (`phpGPX/1.0RC5`) nadają wszystkim
punktom dokładnie czas eksportu z metadanych. Polityka `slaskie_export_times`
normalizuje wyłącznie tę potwierdzoną sytuację i odrzuca inny czas punktu lub
innego twórcę. Wszystkie współrzędne, wysokości, opisy i atrybucje zostają
w odcisku. Skopiec stosuje dotychczasową politykę względnych czasów eksportu
Mapa Turystyczna. Ponowne pobranie wszystkich źródeł przeszło kontrolę.

```sh
python scripts/build_elevation_profiles.py --check
python scripts/build_elevation_profiles.py --check --check-sources
python -m unittest discover -s scripts -p 'test_*.py'
```

## Granice tras pozostają bez zmian

- Orlica: cały zielony szlak, bez bocznego dojścia do wieży/szczytu.
- Jagodna i Radziejowa: pełne przejrzane szlaki, nie tylko wejście na szczyt.
- Turbacz: koniec przy schronisku, nie na wierzchołku.
- Wysoka w Pieninach: do Uroczyska Zaskalskiego; brak końcowego wejścia.
- Wysoka Kopa: znakowany odcinek pod chronionym wierzchołkiem, bez łącznika.
- Babia Góra: przez Bronę, nie przez Perć Akademików.
- Śnieżnik, Rudawiec, Kowadło i Skalnik: zachowane wybrane odcinki oryginałów.
- Rysy i Łackowa: odwrócone segmenty; Łackowa pozostaje trasą opisanego wariantu.

Nie dodajemy łączników, wygładzania, sztucznych wysokości ani wyliczonych
zamienników parametrów tras. Wykres pokazuje dystans próbek, który może się
różnić od opublikowanej długości. Wszystkie istniejące ostrzeżenia i zasady
dostępu pozostają w danych. GPX i wykres nie potwierdzają otwarcia szlaku.
33 dotychczasowe pliki profili są identyczne bajtowo.

## Sprawdzenie po merge

Zweryfikować nowe wykresy na produkcji: telefon/desktop, PL/EN/UA/ZH,
Light/Dark, źródło i datę, koniec suwaka klawiaturą, przerwy między segmentami.
Szczeliniec i Śnieżnik mają geometrię LineString; reszta MultiLineString.
Nie zmieniać parametrów ani ostrzeżeń przy tej kontroli.
