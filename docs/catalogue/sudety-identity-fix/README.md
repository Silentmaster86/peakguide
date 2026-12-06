# Korekta pasm i widoczności trzech kart

| ID | Oczekiwany stan po imporcie |
| --- | --- |
| 37 Jeleniec | Aktywna karta w Górach Kamiennych, 902 m. Cztery opisy wskazują Góry Suche, część Gór Kamiennych. [Wykaz PTTK](https://pttk.wroclaw.pl/wp/wp-content/uploads/Regulamin-Odznaki-Znam-Sudety-Walbrzyskie.pdf) |
| 40 Średniak | Aktywna karta w Górach Kamiennych, 781 m. Opisy wskazują położenie na południe od Sokołowska. [Mapa](https://mikroprzygoda.com/wp-content/uploads/2021/03/Gory-Kamienne-Sokolowsko-Lekki-Start.pdf) · [Punkt szczytowy](https://www.dioblina.eu/Sredniak_Sokolowsko) |
| 54 Srebrna Góra | Karta ukryta do wyjaśnienia. Opis dotyczy atrakcji miejscowości, a pozycja pokrywa się dokładnie z kartą 57. [Poprzednie ustalenia](../nonkgp-04/unresolved.json) |
| 57 Srebrna Kopa | Aktywna karta w Górach Opawskich z dotychczasową trasą i POI. |

Dotychczasowe adresy i współrzędne Jeleńca i Średniaka pozwalają dalej korzystać z zapisanych linków i prognoz. Rekord Srebrnej Góry jest zachowany do dalszego opracowania. Wycofanie jej z publicznego katalogu obejmuje też mapę witryny i listę lokalizacji prognozy.

Po wdrożeniu Netlify uruchom w Supabase SQL Editor [verify.sql](verify.sql), [apply.sql](apply.sql) i ponownie [verify.sql](verify.sql). Sprawdź cztery wiersze według tabeli. Import sprawdza stan rekordów i tłumaczeń oraz powiązania na kartach 37, 40 i 54. W przypadku konfliktu przerwie transakcję.

W razie wycofania użyj [rollback.sql](rollback.sql) i przywróć poprzednią wersję aplikacji.
