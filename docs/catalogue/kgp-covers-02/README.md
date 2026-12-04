# Okładki KGP · paczka 02

Dziewięć okładek uzupełnia 19 zdjęć z [paczki 01](../kgp-covers-01/README.md). Obie paczki obejmują łącznie 28 różnych aktywnych szczytów KGP.

## Wdrożenie

1. Po merge i wdrożeniu Netlify sprawdź [plik Lackowej na produkcji](https://peak-guide.netlify.app/images/peaks/kgp-02/lackowa.webp).
2. W Supabase SQL Editor uruchom [verify.sql](verify.sql). Przed pierwszym importem oczekiwane jest 9 × `ready`. Wynik `conflict` wymaga sprawdzenia wskazanego rekordu.
3. Uruchom [apply.sql](apply.sql), potem ponownie [verify.sql](verify.sql). Oczekiwane jest 9 × `applied`.
4. Dla pełnego pokrycia sprawdź też [verify.sql paczki 01](../kgp-covers-01/verify.sql). Powinno zwrócić 19 × `applied`. Po odświeżeniu strony obejrzyj okładkę i podpis autora na stronie szczytu.

[rollback.sql](rollback.sql) wycofuje tylko paczkę 02. Import i wycofanie działają w transakcji i chronią późniejsze zmiany redakcyjne. Każda paczka ma własny wpis w istniejącej tabeli potwierdzeń.

## Fotografie

Kliknij nazwę szczytu, aby zobaczyć lokalny plik WebP. Fotografie zostały pomniejszone i przekodowane. Interfejs kadruje je do ramki. Wersje pochodne są udostępniane na licencjach wskazanych poniżej.

| Szczyt | Autor | Źródło i licencja |
| --- | --- | --- |
| [Jagodna](../../../peakguide_front/public/images/peaks/kgp-02/jagodna.webp) | Jacek Halicki | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2025_Jagodna.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Kowadło](../../../peakguide_front/public/images/peaks/kgp-02/kowadlo.webp) | Jacek Halicki | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2016_Kowad%C5%82o,_G%C3%B3ry_Z%C5%82ote.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Lackowa](../../../peakguide_front/public/images/peaks/kgp-02/lackowa.webp) | Lucjan Baran | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lackowa_%28Beskid_Niski%29.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| [Lubomir](../../../peakguide_front/public/images/peaks/kgp-02/lubomir.webp) | Siański | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lubomir_obserwatorium_astronomiczne.JPG) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Rudawiec](../../../peakguide_front/public/images/peaks/kgp-02/rudawiec.webp) | Jaknowy | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Rudawiec.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Skalnik](../../../peakguide_front/public/images/peaks/kgp-02/skalnik.webp) | MOs810 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pick_of_Skalnik,_Rudawy_Janowickie_%281%29.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Skopiec](../../../peakguide_front/public/images/peaks/kgp-02/skopiec.webp) | Fallaner | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Skopiec_2016_P02.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Śnieżnik](../../../peakguide_front/public/images/peaks/kgp-02/snieznik.webp) | Marcin Dąbrowski | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Snieznik_Klodzki_mountain_%28southern_side%29.jpeg) · [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5) |
| [Waligóra](../../../peakguide_front/public/images/peaks/kgp-02/waligora.webp) | Mateusz Małkowski | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Szczyt_Walig%C3%B3ry_zim%C4%85.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |

Pliki SQL można odtworzyć poleceniem `python3 scripts/build_kgp_covers.py kgp-covers-02` na podstawie [records.json](records.json).
