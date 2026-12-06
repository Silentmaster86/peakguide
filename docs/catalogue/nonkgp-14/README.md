# nonkgp-14 · trasy i punkty startowe

| Szczyt | Wariant | Dystans / podejście / czas | Źródło |
|---|---|---|---|
| dzikowiec | Schronisko PTTK Andrzejówka → Dzikowiec Wielki | 10.4 km / 386 m / 194 min | [Planer](https://mapa-turystyczna.pl/route?q=50.684909,16.278203;50.723889,16.205833) · [GPX](https://mapa-turystyczna.pl/route/export?q=50.684909,16.278203;50.723889,16.205833) |
| maly-snieznik | Międzygórze, ul. Pocztowa → Mały Śnieżnik | 8.9 km / 769 m / 215 min | [Planer](https://mapa-turystyczna.pl/route?q=50.22855,16.765037;50.1914,16.8153) · [GPX](https://mapa-turystyczna.pl/route/export?q=50.22855,16.765037;50.1914,16.8153) |

Obie trasy wyznaczono w planerze Mapa Turystyczna od punktu startowego do współrzędnych wierzchołka z katalogu. Ostatni punkt GPX z planera leży ok. 10 m (Dzikowiec Wielki) i ok. 60 m (Mały Śnieżnik) od tych współrzędnych. Dzikowiec Wielki prowadzi w całości znakowanymi szlakami. Na Mały Śnieżnik ostatnie ok. 100 m prowadzi ścieżką nieoznakowaną; karta trasy o tym informuje. `gpx_url` wskazuje eksport GPX tego samego wariantu (`/route/export?q=…`, przycisk „Pobierz GPX” w planerze). Punkt startowy to pierwszy punkt trasy w planerze.

Pozostałe szczyty bez trasy nie weszły do paczki:

| Szczyt | Powód |
|---|---|
| sokolik-wielki | Szlak na wierzchołek zamknięty do odwołania (remont platformy widokowej). |
| smogornia | Wariant zawiera odcinek zamknięty, a planer kończy ok. 400 m od wierzchołka. |
| skalniak | Planer kończy ok. 450 m od wierzchołka. |
| postawna | Ostatni ok. 1.2 km prowadzi ścieżkami nieoznakowanymi. |
| anielska-kopa, baraniec-kaczawskie, zielony-garb | Brak zweryfikowanego punktu startowego lub wariantu ze znakowanym dojściem. |
| mieguszowiecki-szczyt | Brak znakowanego szlaku na wierzchołek. |

W Supabase SQL Editor uruchom verify.sql, apply.sql, verify.sql. Przed importem oba wiersze mają `package_applied = false`. Po imporcie każdy wiersz powinien mieć trails=1, pois=1, mapped_trails=0, cztery tłumaczenia oraz obie flagi true. Rollback wycofuje tylko tę partię.
