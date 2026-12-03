# Moje zdobyte szczyty

1. Przed scaleniem frontendu otwórz Supabase SQL Editor dla PeakGuide i uruchom [verify.sql](verify.sql). Przed pierwszą instalacją wynik ma zero wierszy.
2. Wykonaj jednorazowo [migrację](../../../supabase/migrations/202612030015_personal_summits.sql). Tabela zaczyna jako pusta.
3. Powtórz [verify.sql](verify.sql). Oczekuj jednego wiersza, RLS włączonego, zasad mark_own, read_own i unmark_own, trzech uprawnień signed_in_read/mark/unmark ustawionych na true oraz dwóch ostatnich kolumn false.
4. Scal PR. Na koncie testowym oznacz szczyt KGP, odśwież kartę i sprawdź listę w panelu oraz licznik na stronie głównej. Oznacz też szczyt spoza KGP. Tylko pierwsze oznaczenie podnosi licznik. Na drugim koncie sprawdź osobną listę. Na pierwszym cofnij oba oznaczenia.
5. Jeżeli trzeba cofnąć wydanie, wycofaj frontend. Zachowaj tabelę wraz z wpisami użytkowników.
