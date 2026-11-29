# Sokolica w Pieninach

Rekord 80 ma pasmo Pieniny i opisy widoku na przełom Dunajca we wszystkich czterech językach. Publiczny odczyt 29 listopada wykazał puste pola zdjęcia, zero aktywnych tras i POI. Dotychczasowa para współrzędnych oraz wysokość 1367 m występują dosłownie w archiwalnym skrypcie niezweryfikowanych współrzędnych. [Odczyt opisów i położenia](identity-review.json) · [Archiwum](../../../_archive/unverified-coordinate-imports/coords_update.sql.txt)

Położenie 49.417741 N, 20.440292 E pochodzi z karty PTTK pienińskiej Sokolicy. Nagłówek karty podaje 737 m. Jej opis i regionalny portal turystyczny zgodnie podają 747 m. Przyjęliśmy 747 m dla rekordu, prognozy i mapy. [PTTK](https://malopolska.szlaki.pttk.pl/2070-pttk-malopolska-sokolica) · [VisitMałopolska](https://visitmalopolska.pl/pl/obiekt/-/poi/sokolica)

Pakiet dodaje galerię widokową i jeden wariant wejścia od przeprawy pod Sokolicą. Parametry planera obejmują trasę w jedną stronę o długości 1,4 km, czasie 55 minut i sumie podejść 424 m. Cztery wersje językowe informują o sezonowej przeprawie łodzią. GPX zachowuje wszystkie 96 punktów wraz z wysokościami i kończy się w punkcie planera. Galeria ma osobny znacznik z karty PTTK. [Trasa i GPX](https://mapa-turystyczna.pl/route/mcs5)

Scalenie aktualizuje lokalizację używaną przez funkcje pogodowe. Import koryguje położenie, geometrię i wysokość rekordu w Supabase oraz dodaje trasę i POI w tej samej transakcji. Wycofanie SQL przywraca poprzednie położenie. W razie wycofania całego wydania należy również przywrócić poprzednią wersję funkcji pogodowych. [Wspólny pakiet i procedura](../nonkgp-10-11/README.md)
