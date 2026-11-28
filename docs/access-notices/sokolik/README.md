# Sokolik — datowany komunikat dostępu, bez SQL

Przegląd 28 listopada 2026. Publiczny opis szczytu id 44 / `sokolik-wielki`
zachęca do wycieczki widokowej, bez informacji o zamknięciu platformy. Cztery
opisy i puste pola tips zapisano w [public-before.json](public-before.json).
Nie edytowano ich w bazie; komunikat stanowi osobną, widoczną kartę przed zakładkami.

## Podstawa i granice

- [Nadleśnictwo Śnieżka, 2 listopada 2024](https://sniezka.wroclaw.lasy.gov.pl/aktualnosci/-/asset_publisher/awblERDC1Zrx/content/zamknieta-platforma-na-sokoliku-duzym):
  zamknięcie schodów i platformy do remontu.
- [Oficjalne PTTK, 6 listopada 2024](https://www.pttk-jg.pl/na-szlaku/szlaki/2606-zamkniecie-wejscia-na-platforme-na-sokolik-duzy.html)
  przekazuje decyzję nadleśnictwa.
- Świeży odczyt bezpośredniego wariantu Mapa Turystyczna nadal wskazywał
  zamknięcie czerwonego odcinka do odwołania. Nie traktowano samego GPX jako
  potwierdzenia dostępności. Źródła i obserwacja: [source-review.json](source-review.json).

Nie potwierdzono ponownego otwarcia podczas przeglądu. Komunikat nie obejmuje
całych Rudaw Janowickich ani każdego podejścia na Sokolik. Nie ustala daty
otwarcia na podstawie planowanego końca robót. Nie jest usługą statusu na żywo.

Karta PL/EN/UA/ZH osobno pokazuje **datę publikacji źródła 2.11.2024** i
**ostatnie sprawdzenie 28.11.2026** oraz link do aktualności nadleśnictwa.
Treść opisuje wynik ostatniej weryfikacji, nie dzisiejszy automatyczny odczyt.
Informacja jest widoczna w Opisie, Szlakach i POI, także gdy trasy i POI są puste.

## Wdrożenie

Właściciel tylko scala PR. **Bez Supabase, SQL, sekretów i dodatkowej konfiguracji.**
Karta pojawi się po wdrożeniu frontendu dla zgodnego id **i** sluga. Nazwa sama
nie wystarcza do przypisania ostrzeżenia. Zachowano dotychczasowy opis, pinezkę,
wysokość i pasmo; nie dopisano trasy przez zamknięty odcinek.

#52 jest scalony (`f9e9ed7`); właściciel potwierdził brak zmian w Supabase.
Importy 07/08/09 nadal czekają. Ta zmiana nie modyfikuje żadnego pliku ich
SQL ani oczekiwanego wyniku 8 wierszy w pakiecie `docs/catalogue/nonkgp-07-09/`.

## Utrzymanie

Źródło i teksty znajdują się w
`peakguide_front/src/features/access-notices/notices.js`. Po nowym oficjalnym
komunikacie ponownie sprawdzić dostęp, zaktualizować lub usunąć wpis w PR,
zachować prawdziwe daty i zapisać dowód w tym folderze. Nie zmieniać daty
publikacji na datę sprawdzenia. Nie usuwać komunikatu na podstawie samego
upływu czasu, istnienia GPX lub planowanego terminu remontu.

Jeśli późniejszy etap przeniesie komunikaty do bazy/usługi, usunąć ten wpis
w tym samym wdrożeniu, aby nie utrzymywać sprzecznych źródeł statusu.

## Weryfikacja

`npm run check` oraz `npx playwright test e2e/access-notice.spec.mjs` w
`peakguide_front`. Kontrole obejmują powiązanie id/slug, brak komunikatu dla
innego szczytu, cztery języki i fallback EN, odrębne daty, zewnętrzne linki,
widoczność w trzech zakładkach, Light/Dark, 320/1440 px i Axe.
