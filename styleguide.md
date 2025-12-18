# Styleguide - Cutmakers

## Spis treści
- [Kolory](#kolory)
- [Typografia](#typografia)
- [Spacing](#spacing)
- [Breakpointy](#breakpointy)
- [Komponenty](#komponenty)
- [Border Radius](#border-radius)
- [Transitions](#transitions)

---

## Kolory

### Kolory podstawowe

| Nazwa | Wartość | Zastosowanie |
|-------|---------|--------------|
| `$dark-01` | `rgba(51, 51, 51, 1)` / `#333333` | Główny kolor tekstu, nagłówki |
| `$dark-02` | `rgba(102, 102, 102, 1)` / `#666666` | Tekst pomocniczy, opisy |
| `$green-01` | `rgba(32, 68, 32, 1)` / `#204420` | Główny kolor przycisków (background) |
| `$green-02` | `rgba(40, 59, 39, 1)` / `#283B27` | Hover state przycisków, obramowania |
| `$cream-01` | `rgba(247, 246, 242, 1)` / `#F7F6F2` | Tło strony, tło headera |
| `$cream-01-transparent` | `rgba(247, 246, 242, 0)` | Gradienty (przezroczysta wersja cream-01) |
| `$light-01` | `rgb(234, 233, 230)` / `#EAE9E6` | Dodatkowy jasny kolor |
| `#fff` | Biały | Tekst na ciemnym tle (przyciski) |
| `#000` | Czarny | Tekst w breadcrumbs, niektóre elementy |

### Opacity
- `.7` (70%) - używane dla drugorzędnych tekstów (breadcrumbs)
- `.6` (60%) - używane dla hover state (opacity na linkach)

---

## Typografia

### Fonty

#### Rodziny fontów
- **Rethink Sans** (`'Rethink Sans', sans-serif`)
  - Główny font projektu
  - Wagi: 400, 600, 800
  - Source: Google Fonts

- **Castoro** (`'Castoro', serif`)
  - Font dla dużych tytułów (serif)
  - Warianty: regular, italic
  - Source: Google Fonts

### Klasy typograficzne

| Klasa | Font | Waga | Rozmiar Desktop | Rozmiar Mobile | Line Height | Inne |
|-------|------|------|-----------------|----------------|-------------|------|
| `.header-1` | Rethink Sans | 400 | 1rem | 1rem | 1.5 | text-transform: uppercase |
| `.title-1` | Castoro | 400 | 5rem | 2.5rem | 1 | - |
| `.title-1--sans-serif` | Rethink Sans | 600 | 5rem | 2.5rem | 1 | Modyfikator dla title-1 |
| `.title-2` | Rethink Sans | 600 | 4rem | 3rem | 1.2 | - |
| `.title-3` | Rethink Sans | 600 | 1.75rem | 1.75rem | 1.5 | margin: 0 |
| `.text-1` | Rethink Sans | 600 | 2.5rem | 1.5rem | 1.5 | - |
| `.text-2` | Rethink Sans | 400 | 1.25rem | 1rem | 1.75 | letter-spacing: -1% |
| `.text-3` | Rethink Sans | 400 | 1rem | 1rem | 1.5 | letter-spacing: -1% |

### Special Typography (komponenty)

#### Footer Social Links
- Font: Castoro (serif)
- Font-size: 1.5rem
- Font-weight: 400
- Line-height: 1.5
- Color: `$dark-01`
- Margin-bottom: 1.5rem

#### Breadcrumbs
- Font-size: 14px
- Font-weight: 500
- Color: #000
- Text-transform: uppercase
- Letter-spacing: 0.1rem

---

## Spacing

### Margins

| Zastosowanie | Desktop | Mobile |
|--------------|---------|--------|
| `.section-wrapper` | `8rem 0` | `3rem 0` |
| `.page-wrapper` | `margin-top: 10rem` | `margin-top: 8rem` |
| `.page-title` | `margin-bottom: 3rem` | - |
| `.jumbo` (strona główna) | `margin-top: 10rem` | `margin-top: 6.75rem` |
| `.about` | `margin: 100px auto` | `margin: 3rem 0` |
| `.footer` | `margin-bottom: 45px` | - |

### Padding

| Zastosowanie | Wartość |
|--------------|---------|
| `.container` | `0 1rem` |
| `.button-full` | `0.75rem 1.5rem` |
| `.button-outline` | `0.75rem 1.5rem` |
| `.header` (mobile) | `.75rem 0` |
| `.book-visit` | `40px 0` |
| Hamburger padding | `0` |

### Gaps

| Zastosowanie | Wartość |
|--------------|---------|
| `.button-full` (flex gap) | `.625rem` (10px) |
| `.jumbo__buttons` | `1rem` (mobile: flex-direction: column) |
| `.service__list` | `3rem` |
| `.book-visit__button-wrapper` | `1rem` |
| `.footer__wrapper` (mobile) | `2rem` |
| Menu items padding | `30px` (left) |

### Grid Template Columns

| Komponent | Desktop | Mobile |
|-----------|---------|--------|
| `.header__wrapper` | `250px 1fr` | `1fr 105px 48px` |
| `.footer__wrapper` | `7fr 3fr 2fr` | `1fr 1fr` |
| `.book-visit` | `3fr 2fr` | `1fr` |

---

## Breakpointy

### Zmienne breakpointów
```scss
$mobile-max: 768px;
$tablet-min: 769px;
$tablet-max: 1024px;
$desktop-min: 1025px;
```

### Mixiny

```scss
@include mobile { }        // max-width: 768px
@include tablet { }        // min-width: 769px AND max-width: 1024px
@include desktop { }       // min-width: 1025px
@include tablet-up { }     // min-width: 769px
@include mobile-down { }   // max-width: 768px
```

### Custom breakpointy w projekcie
- `@media only screen and (max-width: 1000px)` - używane w komponencie book-visit
- `@media screen and (max-width: 1600px)` - używane dla strzałek w service-list

---

## Komponenty

### Przyciski

#### `.button-full`
- Height: `3rem`
- Background: `$green-01`
- Color: `#fff`
- Padding: `0.75rem 1.5rem`
- Border-radius: `0.5rem`
- Font-weight: `600`
- Line-height: `1`
- Display: `flex`
- Justify-content: `center`
- Align-items: `center`
- Gap: `.625rem`

**Hover state:**
- Background: `$green-02`

**Mobile (header):**
- Max-height: `2.5rem`

#### `.button-outline`
- Height: `3rem`
- Color: `$dark-01`
- Padding: `0.75rem 1.5rem`
- Border: `1px solid $green-02`
- Border-radius: `0.5rem`
- Line-height: `1`
- Display: `flex`
- Justify-content: `center`
- Align-items: `center`

### Container

```scss
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}
```

### Header
- Position: `fixed`
- Top: `0`
- Left: `0`
- Z-index: `200`
- Width: `100%`
- Background: `$cream-01`

**Logo:**
- Desktop width: 216px × 24px
- Mobile width: 144px × 16px

### Footer
- Grid template: `7fr 3fr 2fr` (desktop), `1fr 1fr` (mobile)
- Min-height: `17rem`
- Mobile gap: `2rem`

### Service Cards
- Width: `360px` (desktop)
- Width: `90vw` (mobile)
- Border-radius (image): `.75rem`
- Transition: `.3 all`
- Hover opacity: `0.7`

### Menu (mobile)
- Background: `$cream-01`
- Height: `calc(100vh - 60px)`
- Position: `fixed`
- Bottom: `0`
- Width: `100%`
- Z-index: `20`
- Gap: `1.5rem`
- Font-size: `20px`

---

## Border Radius

| Element | Wartość |
|---------|---------|
| Przyciski (`.button-full`, `.button-outline`) | `0.5rem` (8px) |
| Obrazy w service cards | `.75rem` (12px) |
| Jumbo image | `.75rem` (12px) |
| Strzałki (arrows) w service-list | `50%` (koło) |
| Swipe hint | `12px` |

---

## Transitions

| Element | Wartość |
|---------|---------|
| Linki (hover) | `all .3s` |
| Service cards | `.3 all` |
| Service arrows | `all .3s ease` |
| Default links | `transition: all .3s` |

---

## Inne ważne style

### Reset
```scss
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: 'Rethink Sans', sans-serif;
  line-height: 1.6;
  color: $dark-01;
  background-color: $cream-01;
}

address {
  font-style: normal;
  text-decoration: none;
}

a {
  text-decoration: none;
  color: $dark-02;
  display: inline-block;
}
```

### Shadows
- Breadcrumbs: `box-shadow: 0px -9px 28px -28px rgb(0, 0, 0);`
- Swipe hint: `box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);`

### Gradient
```scss
background: linear-gradient(to left, $cream-01 0%, $cream-01-transparent 100%);
```
Używany w service-list container (prawy edge fade-out).

### Z-index hierarchy
- Header: `200`
- Menu (mobile): `20`
- Swipe hint: `10`
- Header menu (mobile): `-1`
- Service arrows: `1`

### Obrazy
- Logo: `/logo.svg`
- Hamburger icon: `@/assets/icons/hamburger.svg` (24×24px)
- Arrow right: `@/assets/icons/arrow-right.svg` (48×48px)
- Object-fit dla hero image: `cover`
- Object-position: `center`

---

## Link States

### Default links
```scss
a {
  text-decoration: none;
  transition: all .3s;

  &:hover {
    opacity: .6;
  }

  &.router-link-active {
    text-decoration: underline;
  }
}
```

### Menu links
- Color: `$dark-01`
- Active state: `text-decoration: underline`

### Footer links
- Margin-top: `auto` (pushed to bottom of flex container)

---

## Dodatkowe uwagi

1. **Google Fonts preload** - Fonty są ładowane asynchronicznie poprzez `rel="preload"` z `onload="this.rel='stylesheet'"`
2. **SCSS variables** - Wszystkie zmienne są zdefiniowane w `assets/css/global.scss`
3. **Scoped styles** - Komponenty często używają `<style lang="scss" scoped>` lub `<style lang="scss">`
4. **Responsive images** - Używane są atrybuty `width` i `height` dla lepszego performance
5. **Grid preferred** - Projekt preferuje CSS Grid nad Flexbox dla głównych layoutów
6. **Mobile-first approach** - Brak, projekt używa desktop-first z `@include mobile` dla responsive design
