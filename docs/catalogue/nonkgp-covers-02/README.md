# Okładki szczytów spoza KGP · paczka 02

Paczka uzupełnia 16 pustych okładek aktywnych szczytów. Pliki WebP zachowują proporcje fotografii. Zdjęcia pomniejszono i przekodowano, a tabela podaje autora oraz licencję lub oznaczenie domeny publicznej dla każdego pliku.

## Wdrożenie

1. Po merge poczekaj na wdrożenie Netlify i otwórz [zdjęcie Ostrzycy](https://peak-guide.netlify.app/images/peaks/nonkgp-02/ostrzyca.webp).
2. Uruchom [verify.sql](verify.sql) w Supabase SQL Editor. Przed pierwszym importem oczekuj 16 wierszy `ready`. Przy `conflict` sprawdź wskazany rekord.
3. Uruchom [apply.sql](apply.sql), a potem jeszcze raz [verify.sql](verify.sql). Oczekiwany wynik to 16 wierszy `applied`.
4. Na karcie szczytu sprawdź zdjęcie i podpis. W razie potrzeby [rollback.sql](rollback.sql) wycofuje tę paczkę, o ile okładki odpowiadają zapisanemu importowi.

## Autorzy i licencje

| Szczyt i fotografia | Autor | Źródło i licencja |
| --- | --- | --- |
| [Czarna Góra](../../../peakguide_front/public/images/peaks/nonkgp-02/czarna-gora.webp) | Jacek Halicki | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2026_Czarna_G%C3%B3ra_%282%29.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Góra Żar](../../../peakguide_front/public/images/peaks/nonkgp-02/gora-zar.webp) | Kamillaess | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:G%C3%B3ra_%C5%BBar_jesieni%C4%85.jpg) · [CC BY-SA 3.0 pl](https://creativecommons.org/licenses/by-sa/3.0/pl/deed.en) |
| [Iwinka](../../../peakguide_front/public/images/peaks/nonkgp-02/iwinka.webp) | Timaska | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Iwinka._mit.JPG) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| [Kalenica](../../../peakguide_front/public/images/peaks/nonkgp-02/kalenica.webp) | Togamek | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kalenica,_wie%C5%BCa1.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0) |
| [Mięguszowiecki Szczyt Wielki](../../../peakguide_front/public/images/peaks/nonkgp-02/mieguszowiecki-szczyt.webp) | Adam Opioła | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mi%C4%99guszowiecki_Szczyt_Wielki_MSP2020_%282%29.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Narożnik](../../../peakguide_front/public/images/peaks/nonkgp-02/naroza.webp) | Wisniowy | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Naro%C5%BCnik_01.jpg) · [Public domain](https://commons.wikimedia.org/wiki/File:Naro%C5%BCnik_01.jpg#Licensing) |
| [Ostrzyca Proboszczowicka](../../../peakguide_front/public/images/peaks/nonkgp-02/ostrzyca.webp) | Paweł Kuźniar (Jojo_1, Jojo | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ostrzyca_01.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Ptasia Kopa](../../../peakguide_front/public/images/peaks/nonkgp-02/ptasia-kopa.webp) | Radwa at Polish Wikipedia | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Ptasia_Kopa1.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Radunia](../../../peakguide_front/public/images/peaks/nonkgp-02/radunia.webp) | Agnieszka Kwiecień, Nova | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Radunia_2021-04-04_13.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Rotunda](../../../peakguide_front/public/images/peaks/nonkgp-02/rotunda.webp) | Tomasz Kuran aka Meteor2017 | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mountain_rotunda_cm01.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| [Smogornia](../../../peakguide_front/public/images/peaks/nonkgp-02/smogornia.webp) | Maoman | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Stribrny_hrbet.jpg) · [Public domain](https://commons.wikimedia.org/wiki/File:Stribrny_hrbet.jpg#Licensing) |
| [Srebrna Kopa](../../../peakguide_front/public/images/peaks/nonkgp-02/srebrna-kopa.webp) | Kynionowak | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Srebrna_Kopa.JPG) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
| [Suchawa](../../../peakguide_front/public/images/peaks/nonkgp-02/suchawa.webp) | Timaska | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Suchawa_mit.JPG) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/deed.en) |
| [Trojak](../../../peakguide_front/public/images/peaks/nonkgp-02/trojak-zlote.webp) | Jacek Halicki | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:2025_Trojak_%281%29.jpg) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0) |
| [Wołek](../../../peakguide_front/public/images/peaks/nonkgp-02/wolek.webp) | Siliesiac at Polish Wikipedia | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Wolek-krzyz_na_szczycie.jpg) · [Public domain](https://commons.wikimedia.org/wiki/File:Wolek-krzyz_na_szczycie.jpg#Licensing) |
| [Wysoki Kamień](../../../peakguide_front/public/images/peaks/nonkgp-02/wysoki-kamien.webp) | Stanisław Szewczyk | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:G%C3%B3ry_Izerskie_-_Wysoki_Kamie%C5%84_1058_m_n.p.m.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |
