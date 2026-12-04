# Okładki KGP · paczka 01

19 zdjęć na 28 aktywnych szczytów KGP. Publiczny odczyt z 4 grudnia 2026 r. wykazał pięć pustych pól zdjęcia we wszystkich 28 rekordach. W repozytorium są lokalne pliki WebP i dane o prawach do każdej fotografii.

## Wdrożenie w Supabase

1. Po merge poczekaj na wdrożenie produkcyjne Netlify. Sprawdź [plik Tarnicy na produkcji](https://peak-guide.netlify.app/images/peaks/kgp-01/tarnica.webp).
2. W SQL Editor uruchom [verify.sql](verify.sql). Przy pierwszym imporcie oczekiwane jest 19 wierszy z wynikiem `ready`. Przy `conflict` sprawdź rekord wskazany w wyniku.
3. Uruchom [apply.sql](apply.sql) i ponownie [verify.sql](verify.sql). Oczekiwany wynik to 19 × `applied`. Otwórz kartę szczytu, a następnie szczegóły ze zdjęciem i podpisem.
4. [inventory.sql](inventory.sql) pokazuje wszystkie aktywne rekordy z brakującym zdjęciem lub niepełnym podpisem. Sprawdzenie dostępności pliku i praw do zdjęcia wymaga osobnej kontroli.

[rollback.sql](rollback.sql) wycofuje tę paczkę w razie potrzeby. Import i wycofanie korzystają z istniejącej tabeli `peakguide_private.catalogue_batch_receipts`. Każda operacja działa w transakcji i sprawdza identyfikator, slug, pasmo, aktywność, przynależność do KGP oraz wszystkie pięć pól okładki. Powtórzenie importu jest bezpieczne. Edycja zdjęcia lub podpisu po imporcie wstrzymuje wycofanie całej paczki.

## Zdjęcia i licencje

Nazwa szczytu prowadzi do podglądu zdjęcia, a odnośnik „źródło” do strony pliku w Wikimedia Commons. Wersje WebP zostały pomniejszone i przekodowane. Interfejs kadruje obraz do ramki. Pochodne są udostępniane na licencji wskazanej przy danym zdjęciu.

| Szczyt i podgląd | Autor | Licencja |
| --- | --- | --- |
| [babia-gora](../../../peakguide_front/public/images/peaks/kgp-01/babia-gora.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Babia_Gora.jpg) | Rafał Kozubek | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [biskupia-kopa](../../../peakguide_front/public/images/peaks/kgp-01/biskupia-kopa.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Biskupia_Kopa,_Jarno%C5%82t%C3%B3wek_k._Prudnika_01.jpg) | Łukasz BURMa | [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| [chelmiec](../../../peakguide_front/public/images/peaks/kgp-01/chelmiec.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Che%C5%82miec_%28szczyt%29-widok.jpg) | Olidudlatdeysok at Polish Wikipedia | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [czupel](../../../peakguide_front/public/images/peaks/kgp-01/czupel.webp) · [źródło](https://commons.wikimedia.org/wiki/File:POLAND_BeskidMaly_Czupel_933m.jpg) | Michał Płachta (micio) | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5) |
| [klodzka-gora](../../../peakguide_front/public/images/peaks/kgp-01/klodzka-gora.webp) · [źródło](https://commons.wikimedia.org/wiki/File:2014_K%C5%82odzka_G%C3%B3ra_i_Ostra_G%C3%B3ra,_G%C3%B3ry_Bardzkie,_Sudety.jpg) | Jacek Halicki | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [lysica](../../../peakguide_front/public/images/peaks/kgp-01/lysica.webp) · [źródło](https://commons.wikimedia.org/wiki/File:%C5%81ysica_zach%C3%B3d.jpg) | Lvkephotos | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [mogielica](../../../peakguide_front/public/images/peaks/kgp-01/mogielica.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Mogielica_a12.jpg) | Jerzy Opioła | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [orlica](../../../peakguide_front/public/images/peaks/kgp-01/orlica.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Orlica.JPG) | Siapulka | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| [radziejowa](../../../peakguide_front/public/images/peaks/kgp-01/radziejowa.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Masyw_Radziejowej_a1.jpg) | Jerzy Opioła (Selso) | [CC BY 2.5](https://creativecommons.org/licenses/by/2.5) |
| [rysy](../../../peakguide_front/public/images/peaks/kgp-01/rysy.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Rysy,_szczyt.jpg) | Andrzej Makarczuk (Makarczuk at Polish Wikipedia) | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5) |
| [skrzyczne](../../../peakguide_front/public/images/peaks/kgp-01/skrzyczne.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Skrzyczne_B%C5%9A1_%282%29.jpg) | Jerzy Opioła | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [sleza](../../../peakguide_front/public/images/peaks/kgp-01/sleza.webp) · [źródło](https://commons.wikimedia.org/wiki/File:%C5%9Al%C4%99%C5%BCa_-_widok_z_Wie%C5%BCycy.jpg) | Adam Dziura | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [sniezka](../../../peakguide_front/public/images/peaks/kgp-01/sniezka.webp) · [źródło](https://commons.wikimedia.org/wiki/File:%C5%9Anie%C5%BCka_z_zachodu.jpg) | Derbeth | [CC BY 2.5](https://creativecommons.org/licenses/by/2.5) |
| [szczeliniec-wielki](../../../peakguide_front/public/images/peaks/kgp-01/szczeliniec-wielki.webp) · [źródło](https://commons.wikimedia.org/wiki/File:2015_Szczeliniec_Wielki_02.JPG) | Jacek Halicki | [CC BY-SA 3.0 pl](https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en) |
| [tarnica](../../../peakguide_front/public/images/peaks/kgp-01/tarnica.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Tarnica_%28HB1%29.jpg) | Henryk Bielamowicz | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [turbacz](../../../peakguide_front/public/images/peaks/kgp-01/turbacz.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Turbacz_%285%29.jpg) | Rafał M. Socha (Azymut) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [wielka-sowa](../../../peakguide_front/public/images/peaks/kgp-01/wielka-sowa.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Wielka_Sowa_od_strony_Ro%C5%9Bciszowa.jpg) | Piesz | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [wysoka-kopa](../../../peakguide_front/public/images/peaks/kgp-01/wysoka-kopa.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Wysoka_Kopa_mit.JPG) | Timaska | [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| [wysoka-pieniny](../../../peakguide_front/public/images/peaks/kgp-01/wysoka-pieniny.webp) · [źródło](https://commons.wikimedia.org/wiki/File:Widok_na_szczyt_Wysokiej_01.jpg) | Mariusz Rzepkowski (MariuszR) | [CC BY-SA 2.5](https://creativecommons.org/licenses/by-sa/2.5) |

Pozostałe szczyty KGP do następnej paczki: Jagodna, Kowadło, Lackowa, Lubomir, Rudawiec, Skalnik, Skopiec, Śnieżnik i Waligóra.

Pliki SQL można odtworzyć poleceniem `python3 scripts/build_kgp_covers.py` na podstawie [records.json](records.json).
