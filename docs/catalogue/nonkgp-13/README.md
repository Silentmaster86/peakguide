# nonkgp-13 · trasy i punkty startowe

| Szczyt | Wariant źródłowy | Dystans / podejście / czas | Źródło |
|---|---|---|---|
| kozi-wierch | Dolina Pięciu Stawów Polskich, pod Kozim Wierchem → Kozi Wierch | 1.5 km / 581 m / 105 min | [Mapa](https://mapa-turystyczna.pl/route/xdq3) · [GPX](https://mapa-turystyczna.pl/route/xdq3.gpx) |
| wielki-rogal | Obidza → Wielki Rogacz | 2.6 km / 229 m / 65 min | [Mapa](https://mapa-turystyczna.pl/route/kta) · [GPX](https://mapa-turystyczna.pl/route/kta.gpx) |
| lisa-gora | Nowa Słupia, Opatówka → Nowa Słupia, rozejście szlaków | 11.6 km / 415 m / 214 min | [Mapa](https://mapa-turystyczna.pl/route/36cfy) · [GPX](https://mapa-turystyczna.pl/route/36cfy.gpx) |
| wielki-szyszak | Rozdroże pod Wielkim Szyszakiem → Śnieżne Kotły | 1.8 km / 281 m / 55 min | [Mapa](https://mapa-turystyczna.pl/route/tqbt) · [GPX](https://mapa-turystyczna.pl/route/tqbt.gpx) |
| radunia | Droga przy Przełęczy Słupickiej → Przełęcz Słupicka | 14.1 km / 570 m / 272 min | [Mapa](https://mapa-turystyczna.pl/route/30tn4) · GPX wstrzymany do potwierdzenia odcinków w rezerwacie ([przegląd](../radunia-access/README.md)) |

Każda karta zawiera dane w czterech językach, odnośnik do mapy i pliku GPX u wydawcy. Punkt startowy pochodzi z pierwszej próbki tego GPX. Trasy zachowują kolejność i parametry wydawcy. Niektóre warianty omijają sam wierzchołek. Publikacja własnej kopii geometrii i profilu wymaga jeszcze ustalenia praw do wykorzystania śladu.

W Supabase SQL Editor uruchom verify.sql, apply.sql, verify.sql. Po instalacji każdy z pięciu wierszy powinien mieć trails=1, pois=1, mapped_trails=0, cztery tłumaczenia oraz obie flagi true. Rollback służy do osobnego wycofania tej partii.
