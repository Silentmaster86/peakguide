# Trzy punkty zagraniczne i dwa pełne ślady powrotne

| Szczyt | Dane do dodania | Źródło |
|---|---|---|
| Howerla | Punkt kontrolny Zavoie, początek wcześniej zweryfikowanego śladu parku | [Park](https://karpatskyi-park.in.ua/en/route/hoverla-mount/) |
| Krywań | Początek istniejącej pętli w Tri studničky. Na karcie pozostaje ostrzeżenie TANAP. | [Mapa Turystyczna](https://mapa-turystyczna.pl/route/31p2a) |
| Guangming Ding | Hotel 光明顶山庄 przy szczycie. Przybliżona pozycja budynku. Informacje o rezerwacji i dostępności wymagają kontaktu z obiektem. | [OpenStreetMap, obiekt 137554299](https://www.openstreetmap.org/way/137554299) · [© OpenStreetMap contributors, ODbL](https://www.openstreetmap.org/copyright) |
| Ben Nevis | Zewnętrzny GPX od Glen Nevis Visitor Centre na szczyt i z powrotem. 1908 próbek, około 16,34 km zmierzone po śladzie. | [Mark Xplore, zapis przejścia](https://markxplore.co.uk/downloads/) |
| Scafell Pike | Zewnętrzny GPX od Lake Head w Wasdale, przez Hollow Stones, ze szczytu z powrotem w rejon parkingu. 425 próbek, około 7,85 km po śladzie. | [UK Lake District](https://www.uklakedistrict.com/walks/scafell-pike/) |

Odległości w tej tabeli opisują kontrolę plików. SQL aktualizuje wyłącznie dwa adresy GPX i dodaje trzy POI z tłumaczeniami PL/EN/UA/ZH. Nie zmienia parametrów, geometrii ani profili istniejących tras. Pliki pobiera się od wydawców. Manifest przechowuje odnośniki i SHA-256 obu plików.

W Supabase wykonaj verify.sql → apply.sql → verify.sql. Po imporcie wszystkie pięć wierszy powinno mieć obie flagi true. Apply sprawdza tożsamość szczytu i trasy oraz istniejącą zawartość przed zapisem. Rollback osobno wycofuje zapisane rekordy, odmawiając usunięcia zmienionych lub powiązanych POI.

Yr Wyddfa pozostaje do uzupełnienia. Sprawdzony plik Britlens kończy się na szczycie po 351 próbkach, podczas gdy opis dotyczy także powrotu. Alternatywny ślad TRXO zawiera 13 punktów na całe przejście. Huangshan nadal wymaga rozdzielenia przejazdów, kolejek i przejścia pieszego. [Britlens](https://britlens.com/walks/llanberis-path-snowdon/) · [TRXO](https://trxo.co.uk/walks/snowdon-llanberis-path).
