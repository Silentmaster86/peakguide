# Strona główna 2.0 — kierunek wizualny „D: Wędrówka na szczyt”

Zaakceptowany przez właściciela kierunek wyglądu i animacji strony głównej. Dokument jest wzorcem dla agentów frontendu; nie jest kodem produkcyjnym.

- `mockup-d.html` — makieta HTML/CSS/JS (otwórz lokalnie w przeglądarce; obrazy są brane z `peakguide_front/public/images`). Przełącznik motywu jest w nawigacji.
- `ciemny-komputer.jpg`, `ciemny-telefon.jpg`, `jasny-komputer.jpg`, `jasny-telefon.jpg` — zrzuty makiety.

Dane tras, pogody i postępu w makiecie są **przykładowe**. W implementacji używamy wyłącznie danych z katalogu (Supabase) — nie wymyślamy tras, czasów, GPX ani źródeł (`docs/handoff/NEXT-AGENT.md`).

## Styl

- Baza: wariant A „Kinowy nocny” — zdjęcie gór na cały ekran w hero (`/images/home/hero2.webp`), granat + turkus, czcionka Inter, duże zaokrąglenia (16–26 px), karty na ciemnej powierzchni.
- Tokeny ciemne: `--bg #070d18`, `--s1 #0f1829`, `--s2 #16223a`, `--line rgba(255,255,255,.09)`, `--tx #e8eef8`, `--mu #93a3bd`, `--ac #5eead4`.
- Tokeny jasne: `--bg #eef3f8`, `--s1 #ffffff`, `--s2 #e3ebf4`, `--line rgba(15,23,42,.10)`, `--tx #0f172a`, `--mu #53637a`, `--ac #0f9f8f` (ciemniejszy turkus dla kontrastu). Hero w jasnym motywie: to samo zdjęcie z jasnym gradientem z lewej.
- Oba motywy podpinamy pod istniejący przełącznik motywu (`DesktopThemeSwitcher`, zmienne w `src/index.css`), a nie pod nowy mechanizm.
- Bez pomarańczowego nieba i ilustrowanych warstw gór (to był wariant C, odrzucony).

## Animacje (lista z makiety)

| Efekt | Opis |
|---|---|
| Animowane logo | Kontur szczytu rysuje się (`stroke-dashoffset`), potem wschodzi słońce. Jednorazowo przy wejściu. |
| Hero | Powolny zoom zdjęcia, paralaksa zdjęcia przy przewijaniu, dryfujące chmury/mgła, słowa nagłówka wjeżdżają po kolei, wyszukiwarka i CTA z opóźnieniem. |
| Wędrówka na szczyt (scrollytelling) | Sekcja `position: sticky`; postęp przewijania rysuje szlak na profilu góry, przesuwa znacznik turysty, liczy wysokość, zapala punkty trasy, zmienia odcień nieba (granat → ciemny turkus); na szczycie wbija się flaga. Bez blokowania przewijania (no scroll-jacking). |
| Karty szczytów | Lekki przechył 3D i odblask za kursorem (tylko `pointer: fine`), zdjęcie przesuwa się głębiej. |
| Pogoda | Animowane ikony SVG: obracające się słońce, dryfująca chmura, deszcz, śnieg, błysk burzy. |
| Pojawianie się sekcji | Fade/slide przy wejściu w ekran (IntersectionObserver). |
| Profile wysokości tras | Linia profilu rysuje się po wejściu w ekran. |
| Zdobyty szczyt | Wbicie flagi, wypełnienie pierścienia postępu KGP, konfetti (etap 5). |
| Przejście karta → strona szczytu | View Transitions API, zdjęcie karty staje się nagłówkiem strony (etap 6, z fallbackiem). |

## Wymagania techniczne

- Najpierw CSS + SVG + IntersectionObserver/`requestAnimationFrame`. Nowa biblioteka animacji (np. Framer Motion) tylko z uzasadnieniem w opisie PR.
- `prefers-reduced-motion: reduce` wyłącza wszystkie animacje i pokazuje stan końcowy (sekcja wędrówki: pełny szlak).
- Animujemy tylko `transform`/`opacity`/`stroke-dashoffset`; bez skoków układu (CLS), obrazy z wymiarami, mobilne warianty obrazów (`*.mobile.webp`) zostają.
- Wszystkie nowe teksty UI w 4 językach (pl/en/ua/zh) przez istniejący mechanizm i18n.
- Dostępność: kontrast w obu motywach, obsługa klawiatury, sensowne `aria-label`, dekoracyjne SVG z `aria-hidden`.
- PR z wyglądem zawiera zrzuty: komputer + telefon, jasny + ciemny.

## Etapy

1. **Wygląd i animacje** — porządki w `HomePage.jsx` (rozbicie na komponenty, style do CSS), tokeny obu motywów, hero, logo, chmury, pojawianie się sekcji, karty, ikony pogody, sekcja „Wędrówka na szczyt”.
2. **Wyszukiwarka w hero** z podpowiedziami (szczyty, pasma, trasy) z danych katalogu.
3. **Mapa szczytów na stronie głównej** zamiast zapowiedzi „Wkrótce” (istniejący `PeakMap`/Leaflet).
4. **Filtry tras**: trudność, czas, przewyższenie (tylko pola dostępne w danych).
5. **Moje zdobyte szczyty i postęp KGP** — tabela + RLS (migracja przygotowana przez agenta, SQL uruchamia właściciel), UI na koncie i na stronie głównej dla zalogowanych, animacja flagi.
6. **Przejścia stron** (View Transitions) — opcjonalnie.
