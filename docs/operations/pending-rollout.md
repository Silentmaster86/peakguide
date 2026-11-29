# Kolejka wdrożeń — merge i SQL osobno

Stan: 29 listopada 2026. **Brak zaległego SQL dla zakończonych partii 01–09.**
Nie oznacza to ukończenia całego katalogu ani przyszłych funkcji.

## Trzy profile legacy-01 — przygotowane, tylko merge

Łysica, Howerla i Krywań: 1369 źródłowych wysokości, trzy już istniejące trasy.
#55 jest scalony (`365140a`); dokumentacja zakończonego importu pozostaje aktualna.
Na produkcji nadal **30 profili / 5480 próbek**; po wdrożeniu i kontroli będzie
**33 / 6849**. Bez SQL, sekretów i konfiguracji. Ostrzeżenie Krywania pozostaje
bez zmian. [Źródła i zakres](../catalogue/elevation-profiles/legacy-01/README.md).

## Partie 07/08/09 — import zakończony

Właściciel przekazał pełne wyniki verify przed i po apply: **8/8 wierszy**.
Przed: zera, null języków, obie flagi false. Po: po trasie/POI/geometrii,
PL/EN/UA/ZH, review_matches/package_applied=true.
[Wynik właściciela](../catalogue/nonkgp-07-09/production-verification.json).

| Partia | Szczyty | Wynik |
| --- | --- | --- |
| 07 / #50 | Suchawa, Lesista Wielka | 2/2 zgodne |
| 08 / #51 | Wołek, Trzy Korony, Zamkowa Góra, Srebrna Kopa | 4/4 zgodne |
| 09 / #52 | Trojak, Ptasia Kopa | 2/2 zgodne |

Publiczny odczyt 29 listopada potwierdził pełne geometrie, wszystkie pola
przejrzanych tras/POI i 64 teksty: [raport](../catalogue/nonkgp-07-09/public-rollout-read.json).
Agent wykonywał wyłącznie publiczne odczyty, nie produkcyjne SQL ani odczyt
prywatnych rejestrów. Flagi pokwitowań pochodzą z wyniku właściciela.

**Nie ponawiać osobnych ani wspólnych apply 07/08/09/07–08/07–09.**
Starsze wspólne okno sześciu szczytów nie jest kolejnym zadaniem.
Pliki SQL pozostają narzędziami utrzymania; rollback nie jest następnym krokiem.
[Instrukcja zakończonego okna](../catalogue/nonkgp-07-09/README.md).

## #54 i profile — wdrożone

#54 scalony (`2a9d1d7`, 28 listopada 21:35 UTC), potwierdzenie właściciela i GitHub.
13 nowych profili już istniejących tras z nonkgp-02/03/04 oraz osiem profili
odblokowanych importem 07–09 daje **30 profili / 5480 próbek**.
Pełne geometrie, szczyty, slugi i adresy źródłowe wszystkich 30 są zgodne
z publicznymi rekordami. Nie ponawiać SQL nonkgp-02/03/04 ani merge #50–#54.
[Źródła 13 profili](../catalogue/elevation-profiles/nonkgp-02-04/README.md).
Publiczny interfejs przeszedł 93/93 scenariusze dla 30 wykresów i ośmiu nowych
par tras/POI w czterech językach. [Raport](../catalogue/elevation-profiles/production-rollout-54-07-09.json).
#46/#47/#48/#49 i komunikat Sokolika #53 również są zakończone.

## Bieżący katalog i następny etap

88 aktywnych szczytów, **64 trasy, 61 POI**. Poza KGP: **24 szczyty bez trasy,
27 bez POI**. To wynik po imporcie, nie prognoza. Dawne liczby 32/35 oraz
9 lub 22 profili są historyczne.
[Odczyt 29 listopada](../audit/2026-11-29/catalogue-coverage.json).

Następnie: trzy profile z istniejących GPX (Łysica, Howerla, Krywań), dokładny
przegląd wysokości w źródłach 27 dalszych tras oraz źródła czterech zagranicznych
tras bez GPX. [Rozpoznanie](../catalogue/elevation-profiles/backlog-2026-11-28.json)
nie jest zatwierdzeniem nowych danych ani komunikatem dostępności na żywo.
Kolejne partie katalogu nadal zbieramy do nowych wspólnych okien; agent
przygotowuje źródła, kod i testy, właściciel scala oraz wykonuje nowe SQL.
Nie prosić o ponowienie #37/#38/#40 i ukończonych partii 07–09.

## Potwierdzone — nie ponawiać

- KGP: 28/28 ma trasę z geometrią/GPX i POI w 4 językach; karty dostępu 28/28,
  parkingi 25/28. To nie komplet wszystkich możliwych tras i usług.
- `twenty-peaks`, batch-04, gpx-completion, coordinate-review, lysica-review,
  utf8-repair: właściciel wykonał i zweryfikował wcześniejsze poprawki.
- `foreign-gpx-01`: Howerla i Krywań — geometria/GPX potwierdzone; ostrzeżenie
  sezonowe Krywania również potwierdzone osobno.
- `nonkgp-01` / #35: 4/4 wiersze zgodne, Śnieżnica ma pasmo Wyspowy.
- `nonkgp-02` / #36: 4/4 wiersze zgodne, komplet tras/POI/geometrii i 4 języków.
- `nonkgp-03` / #37: 5/5 wierszy zgodnych, właściciel przekazał verify 24 listopada.
- `nonkgp-04` / #38: 4/4 wiersze zgodne, właściciel przekazał verify 24 listopada.
- `nonkgp-05` + `nonkgp-06` / #40: właściciel potwierdził 25 listopada 5/5 zgodnych wierszy.
- #39: scalona poprawka formatowania czasu, nie wymaga SQL.
- #41/#42: navbar, przewijanie, kafelki mapy i spójne markery scalone; bez SQL.
- #43/#44: nowe karty pogody/słońca i poprawka zakładek scalone; bez SQL.
- #45: pełna strona /weather i backend scalone 25 listopada; publiczna prognoza działa.
- #46/#47: pierwsze cztery profile i poprawka grup markerów scalone; publiczny UI zweryfikowany.
- #33/#34: pogoda i światło dzienne zgłoszone przez właściciela jako działające.

## Przy następnej awarii lub odłożeniu wdrożenia

1. Zapisz numer PR i faktyczny stan merge, osobno stan SQL.
2. Podaj dokładne ścieżki/linki apply.sql i verify.sql oraz oczekiwany wynik.
3. Dopisz zależności i kolejność. Zależny kod przygotowuj na wyraźnie oznaczonej
   gałęzi; niezależne zmiany kontynuuj na aktualnym main.
4. Kontynuuj frontend, backend, źródła, lokalne testy i kolejne PR-y. Nie kończ
   pracy tylko dlatego, że właściciel chwilowo nie może wykonać SQL.
5. Po otrzymaniu verify zaktualizuj tę kolejkę i handoff; nie utożsamiaj merge
   ani testowej bazy z produkcyjnym wdrożeniem.

Nie proś o hasła ani dump bazy w czacie. Backup/restore:
[Windows](windows-backup.md), [izolowane odtwarzanie](remaining-work.md).
SQL nowych partii jest ASCII-only z Unicode JSON. Przy innych plikach zawierających
znaki narodowe i kopiowaniu z Windows używaj jawnego UTF-8:

```powershell
Get-Content .\SCIEZKA\PLIK.sql -Encoding UTF8 -Raw | Set-Clipboard
```

Dalsze zadania i źródła: [handoff](../handoff/NEXT-AGENT.md),
[plan wykonawczy](delivery-plan.md). Pełny restore prywatnego backupu nadal nie jest
potwierdzony; test na fixture i odczyt spisu archiwum go nie zastępują.
