# Ostrzyca

Pakiet dodaje wejście od strony Proboszczowa przez Rozdroże pod Ostrzycą i osobny punkt widokowy na bazaltowym wierzchołku. Po imporcie trasa wyświetli profil wszystkich 85 wysokości z GPX. Każdy wpis ma wersje PL, EN, UA i ZH.

Geopark wskazuje wariant w jedną stronę i publikuje współrzędne geopunktu w stopniach, minutach i sekundach. Znacznik POI pochodzi z tych współrzędnych. Ślad ma 85 punktów i kończy się w punkcie wskazanym przez autora trasy. [Opis Geoparku](https://www.gorykaczawskie.pl/ostrzyca/)

Mapa Turystyczna podaje dla tego wariantu 1,4 km, 185 m podejść i 38 minut. Geopark podaje orientacyjnie 45 minut. W danych trasy przyjęto czas przypisany do jej dokładnej geometrii. Nazwa regionu w opisie źródłowym to Pogórze Kaczawskie. Istniejący katalog grupuje szczyt w paśmie o identyfikatorze 14. [Trasa](https://mapa-turystyczna.pl/route/h4wf) · [GPX](https://mapa-turystyczna.pl/route/h4wf.gpx)

## Okno importu w Supabase

Pakiet można zostawić do wspólnego okna po merge. W SQL Editor, z aktualną kopią bazy:

1. Uruchom cały plik [verify.sql](verify.sql). Przed pierwszym importem oczekiwany jest wiersz Ostrzycy z zerową liczbą tras i POI oraz obiema flagami false. Przy innym stanie sprawdź istniejące rekordy.
2. Uruchom cały [apply.sql](apply.sql) jako jedno zapytanie.
3. Ponownie uruchom [verify.sql](verify.sql). Oczekiwane są po jednej trasie, geometrii i POI, cztery języki obu wpisów oraz obie flagi true.
4. W razie potrzeby [rollback.sql](rollback.sql) sprawdza zapisane rekordy i zależności przed usunięciem zawartości pakietu.

## Kolejne szczyty

**Sokolica** wymaga identyfikacji przed importem. Produkcyjny rekord 80 łączy pasmo Pieniny z wysokością 1367 m i położeniem 49.584340, 19.564250. Karta pienińskiej Sokolicy podaje położenie 49.417741, 20.440292. PTTK prowadzi też kartę drugiej Sokolicy w rejonie Babiej Góry. Należy sprawdzić opisy, zdjęcia i powiązania rekordu 80 przed decyzją o korekcie. [Sokolica w Pieninach](https://malopolska.szlaki.pttk.pl/2070-pttk-malopolska-sokolica) · [Sokolica w masywie Babiej Góry](https://malopolska.szlaki.pttk.pl/2072-pttk-malopolska-sokolica)

**Radunia** wymaga identyfikacji przebiegu udostępnionej trasy przy granicy rezerwatu i sprawdzenia jej względem aktualnego zarządzenia. PTTK opisuje obejście chronionego wierzchołka. [Rezerwat Góra Radunia](https://dolnoslaskie.szlaki.pttk.pl/1640-dolnoslaskie-rezerwat-gora-radunia)
