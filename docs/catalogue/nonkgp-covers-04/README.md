# Okładki szczytów spoza KGP · paczka 04

Paczka uzupełnia okładkę Dzikowca Wielkiego. Pliki WebP zachowują proporcje fotografii. Zdjęcia pomniejszono i przekodowano, a tabela podaje autora oraz licencję lub oznaczenie domeny publicznej dla każdego pliku.

## Wdrożenie

1. Po merge poczekaj na wdrożenie Netlify i otwórz [zdjęcie Dzikowca Wielkiego](https://peak-guide.netlify.app/images/peaks/nonkgp-04/dzikowiec.webp).
2. Uruchom [verify.sql](verify.sql) w Supabase SQL Editor. Przed pierwszym importem oczekuj jednego wiersza `ready`. Przy `conflict` sprawdź wskazany rekord.
3. Uruchom [apply.sql](apply.sql), a potem jeszcze raz [verify.sql](verify.sql). Oczekiwany wynik to jeden wiersz `applied`.
4. Na karcie szczytu sprawdź zdjęcie i podpis. W razie potrzeby [rollback.sql](rollback.sql) wycofuje tę paczkę, o ile okładki odpowiadają zapisanemu importowi.

## Autorzy i licencje

| Szczyt i fotografia | Autor | Źródło i licencja |
| --- | --- | --- |
| [Dzikowiec Wielki](../../../peakguide_front/public/images/peaks/nonkgp-04/dzikowiec.webp) | Bonvol | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Dzikowiec_with_a_paraglider.JPG) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0) |

## Pozostałe osiem rekordów

W odczycie publicznego katalogu z 5 grudnia 2026 r. dziewięć rekordów miało puste okładki. Dla Dzikowca Wielkiego podpis autora identyfikuje wierzchołek o wysokości 836 m fotografowany z Boguszowa-Gorc. Współrzędne rekordu odpowiadają również lokalizacji wieży na szczycie. [Zdjęcie wieży z geolokalizacją](https://commons.wikimedia.org/wiki/File:Wie%C5%BCa_Dzikowiec_2024-10-12_(20).jpg).

| Rekord | Co trzeba rozstrzygnąć przed przypisaniem fotografii |
| --- | --- |
| Jelenia Kopa | Dostępne geotagowane kadry w pobliżu pokazują m.in. Kłodzką Górę i skrzyżowanie szlaków. Potrzebne jest zdjęcie z rozpoznawalną Jelenią Kopą i prawem publikacji. [Opis trasy](../nonkgp-04/README.md) |
| Zamkowa Góra | Sprawdzane zdjęcia z okolicy przedstawiają m.in. rezerwat Cicha Dolina. Potrzebne jest podpisane zdjęcie szczytu w Górach Opawskich. [Tożsamość trasy](../nonkgp-08/README.md) |
| Anielska Kopa | W materiałach gminy Anielska Kopa i Łomnicka Równia występują osobno. Potrzebne jest zdjęcie pierwszego wierzchołka z potwierdzonymi prawami. [Opracowanie gminy, s. 37](https://archiwum.bip.bystrzycaklodzka.pl/BIP_UG_/EKO_GM_B.PDF?id=45402&wer=1) |
| Srebrna Góra | Wcześniejszy przegląd wykazał niespójność między opisem, pasmem i pozycją. [Ustalenia](../nonkgp-04/README.md#srebrna-góra--osobna-blokada) |
| Jeleniec | Rekord wskazuje Góry Orlickie, a zdjęcia wokół zapisanej pozycji pokazują rejon Rogowca i Grzmiącej. Zweryfikować pasmo i współrzędne. |
| Średniak | Rekord wskazuje Góry Sowie, a w pobliżu zapisanej pozycji są geotagowane zdjęcia Gór Suchych i Sokołowska. Zweryfikować tożsamość szczytu. |
| Rudawiec (Złote) | Pinezka leży kilkanaście metrów od rekordu KGP Rudawiec. Porównać oba rekordy, ich źródła i powiązane treści przed wyborem zdjęcia. |
| Ostry Wierch | Rekord wskazuje Beskid Niski i 851 m. Przy pinezce znajdują się zdjęcia z Pienin, a odnaleziona panorama z Beskidu Niskiego opisuje Ostry Wierch o wysokości 938 m. Zweryfikować, którego wierzchołka dotyczy rekord. |
