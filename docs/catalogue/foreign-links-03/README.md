# Yr Wyddfa — zewnętrzny GPX ścieżki Llanberis

| Szczyt | Dane do dodania | Źródło |
|---|---|---|
| Yr Wyddfa | `gpx_url` istniejącej trasy `yr-wyddfa-llanberis-path` (id 6): Victoria Row, Llanberis → szczyt. 351 punktów track w 1 segmencie, ok. 7,05 km zmierzone po śladzie. Ostatni punkt leży ok. 29 m od pinezki szczytu. | [Britlens](https://britlens.com/walks/llanberis-path-snowdon/) · [GPX](https://britlens.com/walks/llanberis-path-snowdon.gpx) · dane © OpenStreetMap contributors, [ODbL](https://opendatacommons.org/licenses/odbl/1-0/) |

Trasa w katalogu jest typu `out-and-back`, a powrót prowadzi tą samą ścieżką. Plik opisuje odcinek w jedną stronę. 14,5 km w katalogu to dystans wejścia i powrotu, czyli ok. 2 × 7 km. Wcześniejszy przegląd ([foreign-links-02](../foreign-links-02/README.md)) odrzucił ten plik tylko dlatego, że kończy się na szczycie. Przy trasie tam i z powrotem jedną drogą to pełny przebieg.

SQL zmienia wyłącznie `gpx_url` tej jednej trasy. Nie zmienia parametrów, geometrii, tekstów ani POI. Plik pozostaje u wydawcy, a manifest przechowuje jego SHA-256 i liczbę punktów.

W Supabase wykonaj verify.sql → apply.sql → verify.sql. Przed importem wiersz ma `package_applied = false`, po imporcie obie flagi true. Rollback przywraca pusty `gpx_url`, o ile adres nie został w międzyczasie zmieniony.

Nadal otwarte:
- **Scafell Pike, Hollow Stones z Wasdale:** brak pliku, który wraca tą samą drogą co opis w katalogu. Poprzedni kandydat schodził inną drogą, nawet ok. 510 m od trasy wejścia.
- **Huangshan, South Gate → Guangming Ding:** wycieczka multimodalna (przejazdy i kolejki). Pojedynczy ślad pieszy jej nie opisuje.
