# Korekta dwóch kart katalogu

Rudawiec KGP (4) pozostaje kartą główną. Dwa punkty dzieli około 8 m. Odczyt właściciela bazy wykazał dla duplikatu (46) zero tras, POI i oznaczeń zdobycia. Paczka ukrywa ten rekord i przekierowuje jego publiczny adres na kartę 4. Szerszy podział Gór Złotych obejmuje Góry Bialskie. [Przewodnik, s. 8](https://bezdroza.pl/pobierz-fragment/korona-polskich-gor-mountainbook-wydanie-3-praca-zbiorowa%2Cbekg3v/pdf#page=8)

Ostry Wierch (73) ma we wszystkich czterech opisach Beskid Niski. Współrzędne pochodzą z karty PTTK. Opis terenowy podaje punkt oddalony o około 3 m. Przyjęto 930 m zgodnie z wykazem PTTK i opisem terenowym. W innych opracowaniach występuje także 938 m. Zmiana obejmuje współrzędne w bazie i konfiguracji prognozy. [PTTK](https://malopolska.szlaki.pttk.pl/2311-pttk-malopolska-ostry-wierch) · [Wykaz odznaki PTTK, s. 3](https://pttk.pl/wp-content/uploads/2024/01/Regulamin_odznaki_Korona_Beskidu_Niskiego.pdf#page=3) · [Opis terenowy](https://hikingtrails.eu/ostry-wierch-ostry-wierch-mountain/) · [VisitMałopolska](https://visitmalopolska.pl/obiekt/-/poi/ostry-wierch-i-cerkiewki)

## Wdrożenie

1. Po wdrożeniu frontendu na Netlify uruchom w Supabase [verify.sql](verify.sql). Przed importem 46 jest aktywny, a 73 ma 851 m. Oczekiwane liczniki dla 46 i 73 wynoszą zero.
2. Uruchom [apply.sql](apply.sql) i ponownie [verify.sql](verify.sql). Wiersz 4 pozostaje aktywny z trasą i POI, 46 ma active=false, 73 ma 49.438424, 21.122965 i 930 m, a geometry_matches powinno być true. Błąd konfliktu wymaga ponownego przeglądu.
3. Sprawdź stary adres /peaks/rudawiec-zlote oraz mapę i pogodę na /peaks/ostry-wierch. Na czas między wdrożeniem Netlify a wykonaniem SQL dane pogody i mapy mogą się różnić.

W razie wycofania przywróć poprzednie wdrożenie aplikacji i użyj [rollback.sql](rollback.sql). Skrypt przywraca poprzednie współrzędne i widoczność, pod warunkiem zgodności stanu i braku nowych powiązań.
