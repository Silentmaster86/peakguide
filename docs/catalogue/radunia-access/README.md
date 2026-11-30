# Radunia — opis dostępu

Odczyt 30 listopada 2026 potwierdził, że cztery opisy szczytu 81 przedstawiały podejście jako łatwą wycieczkę. Wierzchołek i część stoków obejmuje rezerwat. PTTK opisuje zakaz wejścia na szczyt, a serwis Sobótki przedstawia przebieg niebieskiego szlaku przy skraju rezerwatu. [Karta PTTK](https://dolnoslaskie.szlaki.pttk.pl/1640-dolnoslaskie-rezerwat-gora-radunia) · [Opis szlaków](https://www.sleza.sobotka.pl/szlaki-turystyczne/) · [Program ochrony przyrody Nadleśnictwa Miękinia](https://www.gov.pl/attachment/3a3bfb7f-d517-48d1-ad67-9ba8a4240182)

Po wdrożeniu frontendu karta pokazuje zasady dostępu oraz odsyłacze do obu opisów. Pole opisu szczytu pochodzi z Supabase. W kolejnym oknie SQL uruchom [verify.sql](verify.sql), [apply.sql](apply.sql) i ponownie [verify.sql](verify.sql). Oczekuj czterech wierszy z `matches_review=true`. [rollback.sql](rollback.sql) odtwarza wcześniejszy tekst, w tym mylącą sugestię wejścia na szczyt.

## Przegląd śladu z 30 listopada 2026

Kandydatem jest niebieski szlak z Przełęczy Tąpadła na Przełęcz Słupicką. Lokalny serwis pokazuje na mapie obecne obejście od północnego wschodu i dawny przebieg przez szczyt. PTTK publikuje plik GPX dla odcinka między przełęczami. [Porównanie obu przebiegów](https://www.sleza.sobotka.pl/radunia/) · [Karta trasy PTTK](https://dolnoslaskie.szlaki.pttk.pl/510-dolnoslaskie-przelecz-tapadla-384-m-npm-przelecz-slupicka-320-m-npm) · [GPX PTTK](https://dolnoslaskie.szlaki.pttk.pl/item/gpx/510)

Ślad mija katalogową pozycję szczytu o 294 m. Cztery części jego linii znajdują się jednak wewnątrz wielokąta rezerwatu Góra Radunia. Znaczna część biegnie przy granicy. Po odsunięciu granicy o 20 m do wnętrza wielokąta wciąż pozostaje w nim około 90 m śladu.

| Odcinek | Odległość od początku GPX wzdłuż śladu |
| --- | --- |
| 1 | 1433–1959 m |
| 2 | 1994–2157 m |
| 3 | 2342–2387 m |
| 4 | 2394–2663 m |

**Decyzja redakcyjna.** Publikacja GPX w katalogu czeka na potwierdzenie udostępnionego przebiegu tych czterech odcinków w aktualnym materiale zarządcy lub RDOŚ. Ślad i granica pochodzą z różnych opracowań. Ich przecięcie wskazuje miejsca do sprawdzenia, a o dopuszczeniu ruchu rozstrzygają zasady udostępnienia szlaku. Ostrzeżenie o zakazie wejścia na wierzchołek obowiązuje niezależnie od tej analizy.

### Jak odtworzyć porównanie

1. Pobierz powyższy GPX PTTK. Suma SHA-256 sprawdzonego pliku to `2a226198c30c7ab5e3160c37b407d0dc6a5251b07c1a7b91ed59de3a280a30f7`. Dziesięć kolejnych segmentów ma wspólne końce. Po połączeniu sąsiednich końców linia ma 71 punktów.
2. Pobierz granice GDOŚ i wybierz obiekt o kodzie `PL.ZIPOP.1393.RP.1114` (Góra Radunia). Zapytanie zwraca także pobliski rezerwat Łąka Sulistrowicka. [Obiekty z usługi WFS GDOŚ](https://sdi.gdos.gov.pl/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=GDOS%3ARezerwaty&srsName=EPSG%3A4326&bbox=16.69%2C50.82%2C16.74%2C50.85%2CEPSG%3A4326&outputFormat=application%2Fjson)
3. Przelicz linię i wielokąt z WGS 84 na EPSG:2180. Długość linii w tym układzie wynosi 4949,9 m. Przetnij ją z wielokątem i zmierz łączną długość czterech części (1003,4 m). Położenie ich końców zrzutuj na linię, licząc od Przełęczy Tąpadła.
