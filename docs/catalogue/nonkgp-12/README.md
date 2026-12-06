# nonkgp-12 · trasy i punkty startowe

| Szczyt | Wariant źródłowy | Dystans / podejście / czas | Źródło |
|---|---|---|---|
| jeleniec-orlickie | Andrzejówka, parking → Skalna Brama | 3.6 km / 200 m / 74 min | [Mapa](https://mapa-turystyczna.pl/route/egi9) · [GPX](https://mapa-turystyczna.pl/route/egi9.gpx) |
| sredniak-sowie | Sokołowsko, poczta → Mieroszów | 23 km / 713 m / 418 min | [Mapa](https://mapa-turystyczna.pl/route/3u62t) · [GPX](https://mapa-turystyczna.pl/route/3u62t.gpx) |
| iwinka | Przełęcz Płoszczyna → Bielice, leśniczówka | 11.1 km / 359 m / 205 min | [Mapa](https://mapa-turystyczna.pl/route/1h2l) · [GPX](https://mapa-turystyczna.pl/route/1h2l.gpx) |
| naroza | Narożnik → Lisia Przełęcz, parking | 13.5 km / 286 m / 238 min | [Mapa](https://mapa-turystyczna.pl/route/3co2t) · [GPX](https://mapa-turystyczna.pl/route/3co2t.gpx) |
| ostry-wierch | Pod Ostrym Wierchem → Wysowa-Zdrój | 14.2 km / 318 m / 249 min | [Mapa](https://mapa-turystyczna.pl/route/vdqm) · [GPX](https://mapa-turystyczna.pl/route/vdqm.gpx) |

Każda karta zawiera dane w czterech językach, odnośnik do mapy i pliku GPX u wydawcy. Punkt startowy pochodzi z pierwszej próbki tego GPX. Trasy zachowują kolejność i parametry wydawcy. Niektóre warianty omijają sam wierzchołek. Publikacja własnej kopii geometrii i profilu wymaga jeszcze ustalenia praw do wykorzystania śladu.

W Supabase SQL Editor uruchom verify.sql, apply.sql, verify.sql. Po instalacji każdy z pięciu wierszy powinien mieć trails=1, pois=1, mapped_trails=0, cztery tłumaczenia oraz obie flagi true. Rollback służy do osobnego wycofania tej partii.
