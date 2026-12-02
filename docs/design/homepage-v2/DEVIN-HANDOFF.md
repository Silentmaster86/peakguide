# Przekazanie dla Devina — integracja strony głównej 2.0

Stan z 1 grudnia 2026, według `main` w rewizji `8905233`. Celem pierwszego etapu jest wdrożenie makiety D w czterech językach, z danymi katalogowymi i obsługą ograniczonego ruchu. #69 i #70 można realizować równolegle. Właściciel scala najpierw PR komponentu z #69, potem PR integracyjny z #70. [Makieta D i zrzuty referencyjne](README.md) · [Kryteria etapu 1](https://github.com/Silentmaster86/peakguide/issues/68)

## Co może umknąć przy testowaniu na przykładowych danych

`HomePage` pobiera listę przez `fetchTrails({ lang })`. Rekord listy zawiera `gpx_url`, lecz brakuje w nim `geometry_source_url` i `route_geometry`. Pierwsze pole jest porównywane przez `reviewedProfile()`, a geometrię punkt po punkcie sprawdza `profileMatches()`. Nawet przy istniejącym profilu Rysów sam rekord listy nie wystarczy do wyświetlenia wykresu. Test z ręcznie uzupełnionym rekordem może ukryć ten problem. [Zapytania katalogowe](../../../peakguide_front/src/api/peakguide.js) · [Walidacja profilu](../../../peakguide_front/src/features/elevation/profile.js)

## Kolejność prac

1. **Komponent do #69.** Zachowaj interfejs `<HikeJourney lang={lang} trails={trails} />`. Szukaj trasy `rysy-palenica-czerwony-wejscie` w pełnej tablicy. `FeaturedTrails` wybiera trzy pierwsze rekordy, a Rysy mogą być dalej. Gdy profil jest zgodny, pokaż wysokość z próbek. W razie braku zgodnego profilu użyj wysokości ostatniego osiągniętego punktu (Morskie Oko 1395 m, Czarny Staw pod Rysami 1583 m, Rysy 2499 m). Czas i dystans pobierz z rekordu trasy. Gdy brakuje rekordu, link prowadzi do karty Rysów. Animację ikon włączaj w `WeatherTeaser` przez opcjonalny parametr. [Zakres #69](https://github.com/Silentmaster86/peakguide/issues/69)
2. **Dane i montaż w #70.** Proponowane rozwiązanie w obrębie strony głównej: dla Rysów oraz widocznych kart z wpisem w indeksie profili pobierz szczegóły przez istniejące `fetchPeakTrailsBySlug(lang, peak_slug)`. Argumentem jest slug **szczytu**. Grupuj odczyty według szczytu i języka. W odpowiedzi dobierz trasę po `slug` i `peak_id`, następnie uzupełnij pola geometrii w kopii rekordu listy. Przekaż tablicę do wędrówki i kart. Wywołuj `reviewedProfile`, `loadProfile` i `profileMatches` na odpowiednich etapach. Błąd szczegółów jednego szczytu powinien pozwolić wyświetlić pozostałe karty oraz podstawową treść trasy. Po scaleniu #69 zaktualizuj gałąź integracyjną i zamontuj komponent. [Zakres #70](https://github.com/Silentmaster86/peakguide/issues/70) · [Strona główna](../../../peakguide_front/src/pages/HomePage.jsx)
3. **Odbiór przed scaleniem #70.** Uruchom w `peakguide_front` kolejno `npm ci`, `npm run check` i `npm run test:e2e`. Do opisu PR dołącz cztery zrzuty całej strony (390 i 1440 px, motyw jasny i ciemny) i wyniki poniższych prób.

| Próba | Oczekiwany efekt |
| --- | --- |
| Rysy poza pierwszą trójką. Rekord listy i odpowiedź szczegółów mają pola jak w API. | Wędrówka znajduje trasę i pokazuje wysokość z poprawnie dopasowanego profilu. |
| Zmieniony punkt geometrii albo błąd pobrania szczegółów | Karta i link są dostępne. Wykres pojawia się tylko przy zgodnej geometrii, a wędrówka może korzystać z wysokości punktów trasy. |
| Kliknięcie odsyłacza do mapy po przewinięciu strony głównej | Po przejściu widoczna jest mapa u góry widoku. |
| Jasny motyw na telefonie i komputerze | Tekst FAQ i pomocy pozostaje czytelny na tle strony. |
| Przewijanie palcem, klawiatura i ograniczony ruch | Można opuścić sekcję wędrówki, fokus linków jest widoczny, a przy ograniczonym ruchu nagłówek, pełny szlak i flaga są widoczne bez oczekiwania na animację. |

Po odbiorze etapu 1 kolejność obejmuje wyszukiwarkę, mapę na stronie głównej, filtry tras i zapis zdobytych szczytów. Ta ostatnia funkcja ma własny etap z migracją wykonywaną przez właściciela. Weryfikacja katalogu dla Ostrzycy, Sokolicy i opisów Raduni jest zakończona. [Plan prac](https://github.com/Silentmaster86/peakguide/issues/67) · [Stan wdrożeń](../../handoff/NEXT-AGENT.md)
