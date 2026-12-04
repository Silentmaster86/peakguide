# Okładki szczytów spoza KGP · paczka 01

Paczka uzupełnia 18 pustych okładek aktywnych szczytów. Pliki WebP zachowują proporcje fotografii. Zdjęcia pomniejszono i przekodowano, a ich wersje pochodne są udostępniane na licencjach wymienionych poniżej.

## Wdrożenie

1. Po merge poczekaj na wdrożenie Netlify i otwórz [zdjęcie Trzech Koron](https://peak-guide.netlify.app/images/peaks/nonkgp-01/trzy-korony.webp).
2. Uruchom [verify.sql](verify.sql) w Supabase SQL Editor. Przed pierwszym importem oczekuj 18 wierszy `ready`. Przy `conflict` sprawdź wskazany rekord.
3. Uruchom [apply.sql](apply.sql), a potem jeszcze raz [verify.sql](verify.sql). Oczekiwany wynik to 18 wierszy `applied`.
4. Na karcie szczytu sprawdź zdjęcie i podpis. W razie potrzeby [rollback.sql](rollback.sql) wycofuje tę paczkę, o ile okładki odpowiadają zapisanemu importowi.

## Autorzy i licencje

| Szczyt i fotografia | Autor | Źródło i licencja |
| --- | --- | --- |
| [Barania Góra](../../../peakguide_front/public/images/peaks/nonkgp-01/barania-gora.webp) | Adrian Tync | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Barania_Gora_view_from_Rachowiec.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Ćwilin](../../../peakguide_front/public/images/peaks/nonkgp-01/cwilin.webp) | Jerzy Opioła | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Beskid_Wyspowy_a2.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Halicz](../../../peakguide_front/public/images/peaks/nonkgp-01/halicz.webp) | Henryk Bielamowicz | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Halicz_%28HB7%29.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Howerla](../../../peakguide_front/public/images/peaks/nonkgp-01/hoverla.webp) | EugeneB | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Goverla2013.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| [Klimczok](../../../peakguide_front/public/images/peaks/nonkgp-01/klimczok.webp) | Adrian Tync | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Klimczok_Beskid_Slaski.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Kozi Wierch](../../../peakguide_front/public/images/peaks/nonkgp-01/kozi-wierch.webp) | Opioła Jerzy | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kozi_Wierch_a1.jpg) · [CC BY 2.5](https://creativecommons.org/licenses/by/2.5) |
| [Krywań](../../../peakguide_front/public/images/peaks/nonkgp-01/krivan.webp) | Jerzy Opioła | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Krywa%C5%84_a4.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Krzemień](../../../peakguide_front/public/images/peaks/nonkgp-01/krzemien.webp) | Henryk Bielamowicz | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Krzemie%C5%84_%28HB1%29.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Kudłoń](../../../peakguide_front/public/images/peaks/nonkgp-01/kudlon.webp) | Krzysztof Dudzik-Górnicki (User:ToSter) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Turbacz,_Kudlon.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| [Lesista Wielka](../../../peakguide_front/public/images/peaks/nonkgp-01/lesista-wielka.webp) | MOs810 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Lesista_Wielka,_5.7.1993r.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Leskowiec](../../../peakguide_front/public/images/peaks/nonkgp-01/leskowiec.webp) | Pudelek (Marcin Szala) | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Leskowiec_-_wiata_i_krzy%C5%BC.JPG) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Mała Babia Góra](../../../peakguide_front/public/images/peaks/nonkgp-01/maly-babia-gora.webp) | Jerzy Opioła | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Cyl_BG2.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| [Mały Śnieżnik](../../../peakguide_front/public/images/peaks/nonkgp-01/maly-snieznik.webp) | Petr Filippov | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mal%C3%BD_Sn%C4%9B%C5%BEn%C3%ADk.JPG) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Polica](../../../peakguide_front/public/images/peaks/nonkgp-01/polica.webp) | Jerzy Opioła | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Polica_BM3.1.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Śnieżnica](../../../peakguide_front/public/images/peaks/nonkgp-01/snieznica.webp) | Jerzy Opioła | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%C5%9Anie%C5%BCnica_a9.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| [Sokolica](../../../peakguide_front/public/images/peaks/nonkgp-01/sokolica.webp) | Jerzy Opioła | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sokolica_a1.jpg) · [CC BY 2.5](https://creativecommons.org/licenses/by/2.5) |
| [Trzy Korony](../../../peakguide_front/public/images/peaks/nonkgp-01/trzy-korony.webp) | Jerzy Opioła | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Trzy_Korony_P37_%285%29.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Wielki Szyszak](../../../peakguide_front/public/images/peaks/nonkgp-01/wielki-szyszak.webp) | Jacek Halicki | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2015_Wielki_Szyszak,_Karkonosze,_Sudety_1.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
