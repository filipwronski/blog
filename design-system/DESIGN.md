# Design system — fw-blog

Własny system inspirowany stylem motion.dev: ciemny, minimalny, mono-chipy, sprężysty ruch, kod obok demo. Bez kopiowania logo, grafik i tekstów.

Pliki: `tokens.css` (źródło prawdy), `index.html` (działające komponenty), ten dokument.
Oznaczenia: **[M]** = zmierzone na motion.dev (getComputedStyle, hero, grudzień 2026), **[Z]** = założenie.

## 1. Pomiary z motion.dev

| Obszar | Wartość |
|---|---|
| Tło strony | `rgb(8,8,8)` [M]; powierzchnie `rgb(20,18,20)` [M] |
| Tekst | nagłówki `oklch(.94 .008 96)`, body `rgb(237,237,236)`, muted `oklch(.69 .012 148)` [M] |
| Akcent | żółty `oklch(.88 .18 96)`, tekst na nim `rgb(8,8,8)`; zielony `oklch(.76 .15 155)` [M] |
| Obramowanie | biel-ciepła `/ .16` [M] |
| Font | TASA Orbiter (sans), Geist Mono (mono) [M] |
| h1/h2 | 40px / 44px, 700, tracking −1.4px (−0.035em) [M] |
| h3 | 30px / 33px, 700, −0.9px [M] |
| Chip / przycisk mono | 11px, uppercase, tracking +1.1px (0.1em), padding 8×10 [M] |
| Kod | 12–13px, tracking −0.03em [M] |
| Promienie | 3, 4, 6px, 12px (dymki), 50% [M] — prawie ostre |
| Cienie | `none` wszędzie [M] — głębia z obramowań i powierzchni |
| Przejścia CSS | tylko `opacity .15s ease` [M] |
| CTA główne | tło akcentu, padding 12px, promień 0 [M] |

**Nie zmierzono ([Z]):** parametry sprężyn (motion liczy je w JS, nie ma ich w CSS), skala odstępów, wygląd sekcji kodu, stopki i mobile. Przechwyciłem tylko hero i style komputowane z pierwszego ekranu; sekcje poniżej, zrzuty mobile i stopkę trzeba jeszcze zmierzyć, jeśli chcesz pełnej wierności.

## 2. Tokeny
Wszystko w `tokens.css`: kolor (`--bg`, `--surface-*`, `--text*`, `--accent`), typografia (`--fs-*`, `--ls-*`), odstępy 4px (`--sp-1…10`), promienie (`--r-*`), ruch (`--dur-*`, `--ease-spring`, `--spring-*`, `--scale-*`).

Wybory własne: akcent żółto-limonkowy `oklch(.89 .19 118)` (motion: żółty hue 96), fonty Geist + Geist Mono (motion: TASA Orbiter), tekst „faint” rozjaśniony do AA.

## 3. Komponenty

Każdy: stany **default / hover / active / focus-visible / disabled**, jeśli dotyczy.

| Komponent | Stany i mikrointerakcje |
|---|---|
| **Hero** (wyśrodkowany) | Tag mono, h1 `--fs-display`, lead, chip komendy + CTA. Tło: kropkowany dither z maską radialną. Chip: przycisk „kopiuj” → „skopiowano ✓” 1,6 s. |
| **Przycisk** primary / ghost | hover scale 1.04 + jaśniejszy akcent; press 0.97 (150 ms); focus: 2px ring akcentu; disabled: opacity .4. Ruch sprężyną (`--ease-spring`, 480 ms). |
| **Tag mono** | 11px uppercase. hover: jaśniejszy tekst i ramka. Jako filtr: `aria-pressed`, wciśnięty = tło akcentu. |
| **Karta posta** | Miniatura z ditherem. hover: −4px w górę (sprężyna), ramka mocniejsza, kropki gęstnieją; press 0.97. Cała karta jest linkiem. |
| **Blok kodu** | Nagłówek z nazwą pliku + „kopiuj” (stan „skopiowano ✓”, kolor success). Poziomy scroll, bez zawijania. |
| **Panel live demo** | Scena (kropki) + suwaki stiffness/damping + kod aktualizowany na żywo. Kulka: przeciąganie wskaźnikiem, strzałki/Home z klawiatury (`role=slider`). Przycisk „Odtwórz”. Symulacja to prawdziwa sprężyna, nie CSS. |
| **Układ artykułu** | Kolumna `--measure` 42rem, h3 30px, cytat z lewą linią akcentu, inline `code` w chipie, linki w kolorze akcentu z podkreśleniem. |
| **Nawigacja** | Sticky, blur, 56px. Aktywny link: dolna linia akcentu. Mobile (≤640px): przycisk Menu z `aria-expanded`, panel rozwijany. |
| **Sticky CTA (newsletter)** | Pojawia się po 500px scrolla (wjazd sprężyną od dołu), zamykalny (✕, Esc). Walidacja e-mail, po wysłaniu komunikat `role=status` i samoukrycie. |
| **Stopka** | Muted, ramka górna, linki zmieniają kolor na hover. |

## 4. Zasady ruchu
- Sprężyna jako domyślny ruch przestrzenny (transform); do koloru/opacity zwykły `--dur-fast` 150 ms [M].
- Hover **1.02–1.1** (domyślnie 1.04, ikony 1.1), press **≈0.97**.
- Animuj tylko `transform` i `opacity`. Ruch przerwany zachowuje pęd (sprężyna, nie krzywa).
- Jedna animacja akcentowa na widok; reszta statyczna.
- `prefers-reduced-motion: reduce`: tokeny zerują czasy i skale, demo przeskakuje do stanu końcowego bez animacji.
- Docelowe parametry sprężyn [Z]: UI `stiffness 400 / damping 28`, panele `300 / 30`, zabawa w demo bez limitu.

## 5. Dostępność
- Kontrast (AA): tekst `#ededec` na `#080808` ≈ 17:1; muted ≈ 7:1; faint `#8a8987` ≈ 5,7:1 (oryginał motion ≈ 3,3:1 nie przechodzi AA, więc rozjaśniony); `#080808` na akcencie > 12:1. Wartości policzone szacunkowo, nie narzędziem — sprawdź w audycie.
- Focus: `:focus-visible` outline 2px w kolorze akcentu, offset 3px; nic nie ma `outline:none`.
- Klawiatura: link „Przejdź do treści”, wszystkie kontrolki natywne lub z rolami, kulka sterowana strzałkami, Esc zamyka CTA.
- Semantyka: `nav aria-label`, `aria-current`, `aria-pressed`, `aria-expanded`, `role=status` dla potwierdzeń, etykiety `sr-only` dla pól.
- Cele dotykowe: przyciski mono mają ~30px wysokości — na mobile podnieś padding do ≥44px przy wdrożeniu [do zrobienia].

## 6. Różnice względem motion.dev
1. **Hero wyśrodkowane** (zgodnie z tagiem stylu); motion ma hero wyrównane do lewej z 3D kulą z cząstek. Tu: statyczny dither CSS.
2. **Akcent** limonkowy zamiast żółtego, **fonty** Geist zamiast TASA Orbiter (licencja i odrębność).
3. **Kontrast** tekstu pomocniczego podniesiony do AA.
4. **Promień 4–6px** zamiast 0 na przyciskach CTA.
5. **Cienie:** jedyny wyjątek to poświata sticky CTA; motion nie używa żadnych.
6. Brak logo, grafik, kopii tekstów; treści i nazwy własne (PL).
7. Sprężyny to **założenia**, nie pomiar.
8. Nie odwzorowano: sekcji poniżej hero, stopki i mobile motion.dev (nie zmierzone).

## 7. Użycie w Nuxt (repo)
Repo używa Nuxt + SCSS z tokenami Cutmakers (`app/assets/styles/_variables.scss`). Żeby wdrożyć: skopiuj `tokens.css` do `app/assets/styles/`, zaimportuj w `nuxt.config.ts` (`css: [...]`), a komponenty z `index.html` przenieś do `app/components/`. Istniejące style zastępują się stopniowo, dlatego nic w `app/` nie zostało zmienione.
