# Wspólne okno importu partii 07–09

**Przygotowane, SQL nadal odłożony.** #50 i #51 są scalone; właściciel nie
potwierdził importu 07/08. Partia 09 jest kolejnym przygotowanym pakietem.
Na razie tylko merge. Zamkniętych importów #37/#38/#40 nie ponawiamy.

| Partia | Szczyty | Trasy / POI | Tłumaczenia | Wysokości |
| --- | --- | --- | --- | --- |
| 07 | Suchawa, Lesista Wielka | 2 / 2 | 16 | 247 |
| 08 | Wołek, Trzy Korony, Zamkowa Góra, Srebrna Kopa | 4 / 4 | 32 | 842 |
| 09 | Trojak, Ptasia Kopa | 2 / 2 | 16 | 270 |
| Razem | 8 szczytów | 8 / 8 | 64 | 1359 |

To nowe trasy/POI. Bez edycji szczytów, pinezek, wysokości, pasm, uprawnień,
kont, poczty ani crona. Źródła i dokładne warianty: [07](../nonkgp-07/README.md),
[08](../nonkgp-08/README.md), [09](../nonkgp-09/README.md).

## Gdy ustalimy wspólne okno

1. Wszystkie trzy pakiety muszą być scalone. Na czystym lokalnym main wykonać
   `git pull --ff-only`.
2. Utworzyć aktualny backup według [instrukcji Windows](../../operations/windows-backup.md).
3. Supabase → SQL Editor → New query: wykonać **[verify.sql](verify.sql)**.
   Oczekujemy 8 wierszy. Bez wcześniejszego importu: po 0 tras/POI i
   `package_applied=false`. Niezgodnych istniejących danych nie usuwać w celu przejścia guarda.
4. W nowym zapytaniu uruchomić **cały [apply.sql](apply.sql)**.
   To **jedna transakcja** 07 → 08 → 09. Późny błąd w 09 cofa wszystkie trzy.
5. Ponownie wykonać **[verify.sql](verify.sql)**: 8 wierszy, `trails=1`, `pois=1`,
   `mapped_trails=1`, języki `[en,pl,ua,zh]`, `review_matches=true`, `package_applied=true`.
6. Publicznie sprawdzić osiem kart: mapy tras, GPX, POI i profile; telefon/komputer,
   Light/Dark oraz cztery języki. Dopiero ten wynik potwierdza wdrożenie.

PowerShell, z katalogu repo:

```powershell
Get-Content .\docs\catalogue\nonkgp-07-09\verify.sql -Encoding UTF8 -Raw | Set-Clipboard
# Po sprawdzeniu wyniku:
Get-Content .\docs\catalogue\nonkgp-07-09\apply.sql -Encoding UTF8 -Raw | Set-Clipboard
```

To aktualny wspólny pakiet, rozszerzający wcześniejszy 07–08. Nie wykonywać
równocześnie obu wspólnych okien ani osobnych partii jako nowych zadań.
Jeśli 07/08 zostały już poprawnie wgrane i pozostają niezmienione, wspólny plik
je zweryfikuje i dopisze tylko brakujące dane. Błąd lub późniejsze edycje wymagają przeglądu.

SQL jest ASCII-only z Unicode wewnątrz JSON. Nie wykonuje sieci ani wysyłki poczty.
Kod przygotowuje 17 profili; produkcja ma 9 do wykonania nowego importu.

## Awaryjne cofanie

[rollback.sql](rollback.sql) cofa 09 → 08 → 07 w jednej transakcji.
Odmawia po późniejszej edycji lub dodaniu zależności, także CASCADE/SET NULL.
Jeśli cofnięcie 07 jest zablokowane, usunięcie 09 i 08 także zostaje wycofane.
Nie uruchamiać profilaktycznie; nie przywraca starych pełnych rekordów szczytów.

Fixture potwierdza późny błąd w trzeciej partii oraz atomowe cofanie wszystkich
trzech. Nie jest odtworzeniem prywatnego backupu produkcyjnego.
