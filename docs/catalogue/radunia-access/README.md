# Radunia — opis dostępu

Odczyt 30 listopada 2026 potwierdził, że cztery opisy szczytu 81 przedstawiały podejście jako łatwą wycieczkę. Wierzchołek i część stoków obejmuje rezerwat. PTTK opisuje zakaz wejścia na szczyt, a serwis Sobótki przedstawia przebieg niebieskiego szlaku przy skraju rezerwatu. [Karta PTTK](https://dolnoslaskie.szlaki.pttk.pl/1640-dolnoslaskie-rezerwat-gora-radunia) · [Opis szlaków](https://www.sleza.sobotka.pl/szlaki-turystyczne/) · [Program ochrony przyrody Nadleśnictwa Miękinia](https://www.gov.pl/attachment/3a3bfb7f-d517-48d1-ad67-9ba8a4240182)

Po wdrożeniu frontendu karta pokazuje zasady dostępu oraz odsyłacze do obu opisów. Pole opisu szczytu pochodzi z Supabase. W kolejnym oknie SQL uruchom [verify.sql](verify.sql), [apply.sql](apply.sql) i ponownie [verify.sql](verify.sql). Oczekuj czterech wierszy z `matches_review=true`. [rollback.sql](rollback.sql) odtwarza wcześniejszy tekst, w tym mylącą sugestię wejścia na szczyt.

Kandydatem na osobną kartę trasy jest odcinek od przełęczy do przełęczy. Przed importem geometrii należy porównać GPX z udostępnionym przebiegiem i granicą rezerwatu, zwłaszcza w pobliżu dawnego odgałęzienia na wierzchołek. [Niebieski szlak PTTK](https://dolnoslaskie.szlaki.pttk.pl/510-dolnoslaskie-przelecz-tapadla-384-m-npm-przelecz-slupicka-320-m-npm)
