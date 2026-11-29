# Ostrzyca i Sokolica — wspólne okno SQL

Pakiet obejmuje Ostrzycę z #58 i Sokolicę w Pieninach. Po merge można wykonać go w jednym oknie Supabase SQL Editor, z aktualną kopią bazy.

1. Uruchom cały [verify.sql](verify.sql). Oczekuj dwóch wierszy. Przed pierwszym importem oba mają zero tras i POI oraz obie flagi false. Jeśli Ostrzyca była już importowana osobno, dla niej oczekuj obu flag true.
2. Uruchom cały [apply.sql](apply.sql). Jedna transakcja sprawdza oba rekordy, koryguje lokalizację Sokolicy i zapisuje brakującą zawartość.
3. Uruchom ponownie [verify.sql](verify.sql). Dla obu szczytów oczekuj jednej trasy z geometrią, jednego POI, języków en/pl/ua/zh w obu kolumnach i obu flag true. W przypadku Sokolicy porównanie obejmuje również wysokość, współrzędne i geometrię szczytu.

[rollback.sql](rollback.sql) wycofuje **oba** zaimportowane pakiety, również gdy Ostrzycę wgrano wcześniej osobno. Do cofnięcia wyłącznie Sokolicy służy [rollback partii 11](../nonkgp-11/rollback.sql). Sprawdź zgodność lokalizacji funkcji pogodowych po wycofaniu. [Źródła Ostrzycy](../nonkgp-10/README.md) · [Źródła Sokolicy](../nonkgp-11/README.md)
