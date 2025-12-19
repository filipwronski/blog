# Cutmakers Component Library

Kompletna biblioteka komponentów dla bloga, bazująca na styleguide Cutmakers.

## 🎨 Design System

### Kolory
- **Dark-01** (#333) - Główny kolor tekstu, nagłówki
- **Dark-02** (#666) - Tekst pomocniczy, opisy
- **Green-01** (#204420) - Główny kolor przycisków
- **Green-02** (#283B27) - Hover state
- **Cream-01** (#F7F6F2) - Tło strony
- **Light-01** (#EAE9E6) - Dodatkowy jasny kolor

### Typografia
- **Rethink Sans** - Główny font (400, 600, 800)
- **Castoro** - Font serif dla dużych tytułów

### Breakpointy
- **Mobile**: ≤768px
- **Tablet**: 769-1024px
- **Desktop**: ≥1025px

## 📦 Komponenty

### Typography

#### `<TypoHeading>`
Semantyczne nagłówki z stylami z styleguide.

```vue
<TypoHeading :level="1" variant="title-1">
  Welcome to the Blog
</TypoHeading>

<TypoHeading :level="2">Subheading</TypoHeading>

<TypoHeading :level="1" variant="title-1" sans-serif>
  Sans Serif Title
</TypoHeading>
```

**Props:**
- `level` (1-6) - Poziom nagłówka (h1-h6)
- `variant` - Wariant typografii (title-1, title-2, title-3, text-1, text-2, text-3)
- `sansSerif` - Użyj sans-serif dla title-1

#### `<TypoText>`
Komponenty tekstowe z konsystentnym stylem.

```vue
<TypoText variant="text-1">Duży tekst</TypoText>
<TypoText variant="text-2">Normalny tekst</TypoText>
<TypoText variant="text-3" as="span">Mały tekst inline</TypoText>
```

**Props:**
- `variant` - text-1, text-2, text-3
- `as` - Element HTML (p, span, div)

#### `<TypoCode>`
Kod inline lub bloki kodu.

```vue
<TypoCode inline>const foo = 'bar'</TypoCode>

<TypoCode language="typescript" filename="example.ts">
function hello() {
  console.log('Hello!')
}
</TypoCode>
```

**Props:**
- `inline` - Kod inline vs blok
- `language` - Język dla syntax highlighting
- `filename` - Nazwa pliku do wyświetlenia

#### `<TypoQuote>`
Cytaty z autorami.

```vue
<TypoQuote author="Albert Einstein" source="1955">
  Imagination is more important than knowledge.
</TypoQuote>
```

**Props:**
- `author` - Autor cytatu
- `source` - Źródło (rok, książka, etc.)

---

### Layout

#### `<AppContainer>`
Kontener o maksymalnej szerokości z paddingiem.

```vue
<AppContainer>
  <TypoHeading :level="1">Content</TypoHeading>
</AppContainer>

<AppContainer max-width="900px" no-padding>
  <p>Custom container</p>
</AppContainer>
```

**Props:**
- `maxWidth` - Maksymalna szerokość (default: 1200px)
- `noPadding` - Usuń padding
- `as` - Element HTML (div, section, article, main, aside)

#### `<AppSection>`
Sekcja z standardowym spacingiem wertykalnym.

```vue
<AppSection>
  <TypoHeading :level="2">Section Title</TypoHeading>
</AppSection>

<AppSection spacing="large">
  <p>Sekcja z większym spacingiem</p>
</AppSection>
```

**Props:**
- `spacing` - none, small, default, large
- `as` - Element HTML (section, div, article, aside)

#### `<AppGrid>`
Responsywny CSS Grid wrapper.

```vue
<!-- Auto-fit grid -->
<AppGrid>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</AppGrid>

<!-- Footer grid: 7fr 3fr 2fr (desktop), 1fr 1fr (mobile) -->
<AppGrid columns="7fr 3fr 2fr" mobile-columns="1fr 1fr" gap="2rem">
  <div>Column 1</div>
  <div>Column 2</div>
  <div>Column 3</div>
</AppGrid>
```

**Props:**
- `columns` - Liczba kolumn lub grid-template-columns (desktop)
- `mobileColumns` - Grid dla mobile
- `gap` - Odstęp między elementami
- `rowGap`, `columnGap` - Osobne odstępy

#### `<AppHeader>`
Fixed header z logo i nawigacją.

```vue
<AppHeader logo-src="/logo.svg" logo-alt="Site Logo">
  <template #nav>
    <NavMenu>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/blog">Blog</NavLink>
    </NavMenu>
  </template>
  <template #mobile-cta>
    <UiButton variant="full" to="/contact">Contact</UiButton>
  </template>
</AppHeader>
```

**Props:**
- `logoSrc` - Ścieżka do logo
- `logoAlt` - Alt text logo
- `logoTo` - Link logo (default: /)

**Slots:**
- `nav` - Nawigacja desktop
- `mobile-nav` - Nawigacja mobile (domyślnie: slot nav)
- `mobile-cta` - Przycisk CTA mobile

#### `<AppFooter>`
Footer z 3-kolumnowym gridem.

```vue
<AppFooter>
  <template #column-1>
    <p>Main content</p>
  </template>
  <template #column-2>
    <UiLink variant="footer" to="/about">About</UiLink>
  </template>
  <template #column-3>
    <UiLink to="/privacy">Privacy</UiLink>
  </template>
</AppFooter>
```

**Slots:**
- `column-1` - Główna kolumna (7fr)
- `column-2` - Środkowa kolumna (3fr)
- `column-3` - Prawa kolumna (2fr)

#### `<AppMobileMenu>`
Mobilne menu overlay.

```vue
<AppMobileMenu v-model="isOpen">
  <NavLink to="/">Home</NavLink>
  <NavLink to="/about">About</NavLink>
</AppMobileMenu>
```

**Props:**
- `modelValue` - Stan otwarcia menu (v-model)

---

### Navigation

#### `<NavBreadcrumbs>`
Breadcrumb navigation z SEO structured data.

```vue
<NavBreadcrumbs :items="[
  { label: 'Home', path: '/' },
  { label: 'Blog', path: '/blog' },
  { label: 'Article Title' }
]" />
```

**Props:**
- `items` - Array breadcrumb items
- `showHome` - Pokaż ikonę home (default: true)
- `separator` - Separator (default: /)

#### `<NavLink>`
Stylowane linki nawigacyjne z active state.

```vue
<NavLink to="/">Home</NavLink>
<NavLink to="/about" external>External Link</NavLink>
```

**Props:**
- `to` - Destination
- `external` - Link zewnętrzny
- `exact` - Exact match dla active state

#### `<NavMenu>`
Kontener menu nawigacji.

```vue
<NavMenu :items="menuItems" />

<!-- Lub custom -->
<NavMenu>
  <NavLink to="/">Home</NavLink>
  <NavLink to="/blog">Blog</NavLink>
</NavMenu>
```

**Props:**
- `items` - Array NavItem
- `layout` - horizontal lub vertical

---

### UI Components

#### `<UiButton>`
Przycisk z wariantami full/outline.

```vue
<UiButton variant="full">Click me</UiButton>
<UiButton variant="outline" to="/about">Learn more</UiButton>
<UiButton variant="full" loading disabled>Loading...</UiButton>
<UiButton variant="full" icon-right="arrow-right">Next</UiButton>
```

**Props:**
- `variant` - full, outline
- `size` - small, default, large
- `type` - button, submit, reset
- `to` - Link (renderuje jako NuxtLink)
- `external` - Link zewnętrzny
- `disabled` - Stan disabled
- `loading` - Stan loading
- `iconLeft`, `iconRight` - Ikony

**Events:**
- `@click` - Kliknięcie przycisku

#### `<UiLink>`
Stylowany link z wariantami.

```vue
<UiLink to="/about">Learn More</UiLink>
<UiLink to="https://example.com" external show-external-icon>
  External Link
</UiLink>
<UiLink variant="footer" to="/privacy">Privacy Policy</UiLink>
```

**Props:**
- `to` - Destination
- `external` - Link zewnętrzny
- `variant` - default, nav, footer
- `showExternalIcon` - Pokaż ikonę zewnętrznego linka

#### `<UiBadge>`
Badge/tag dla kategorii.

```vue
<UiBadge>Featured</UiBadge>
<UiBadge variant="green" size="small">New</UiBadge>
<UiBadge clickable @click="handleClick">Click me</UiBadge>
```

**Props:**
- `label` - Tekst badge
- `variant` - default, green, dark
- `size` - small, default, large
- `clickable` - Czy badge jest klikalny

**Events:**
- `@click` - Kliknięcie (tylko gdy clickable)

#### `<UiIcon>`
Wrapper dla ikon SVG.

```vue
<UiIcon name="arrow-right" />
<UiIcon name="hamburger" size="32" />
<UiIcon name="custom" color="#204420" />
```

**Props:**
- `name` - Nazwa ikony (assets/icons/{name}.svg)
- `size` - Rozmiar (px lub string)
- `color` - Kolor (default: currentColor)
- `ariaLabel` - Label dla screen readers

---

### Content Components

#### `<ContentCard>`
Karta dla postów blogowych.

```vue
<ContentCard
  title="Blog Post Title"
  description="Post excerpt..."
  image-src="/post.jpg"
  image-alt="Post image"
  to="/blog/post-slug"
  date="2024-01-15"
  :tags="['Vue', 'Nuxt']"
  :read-time="5"
/>
```

**Props:**
- `title` - Tytuł karty
- `description` - Opis/excerpt
- `imageSrc`, `imageAlt` - Obraz
- `to` - Link
- `date` - Data posta
- `tags` - Array tagów
- `readTime` - Czas czytania (minuty)

#### `<ContentServiceCard>`
Karta usługi z obrazem.

```vue
<ContentServiceCard
  title="Web Development"
  description="Custom web applications"
  image-src="/services/web-dev.jpg"
  to="/services/web-development"
/>
```

**Props:**
- `title` - Tytuł
- `description` - Opis
- `imageSrc`, `imageAlt` - Obraz
- `to` - Link
- `width` - Szerokość (override)

#### `<ContentJumbo>`
Hero section dla homepage.

```vue
<ContentJumbo centered background-image="/hero.jpg">
  <TypoHeading :level="1" variant="title-1">
    Welcome to the Blog
  </TypoHeading>
  <TypoText variant="text-1">
    Discover amazing content
  </TypoText>

  <template #actions>
    <UiButton variant="full" to="/blog">Read Blog</UiButton>
    <UiButton variant="outline" to="/about">Learn More</UiButton>
  </template>
</ContentJumbo>
```

**Props:**
- `backgroundImage` - Tło obrazu
- `centered` - Wyśrodkuj treść

**Slots:**
- `default` - Główna treść
- `actions` - Przyciski akcji

#### `<ContentBookVisit>`
Sekcja CTA z 2-kolumnowym gridem.

```vue
<ContentBookVisit
  title="Ready to start?"
  description="Get in touch with us today"
  primary-button-text="Contact Us"
  primary-button-to="/contact"
  secondary-button-text="Learn More"
  secondary-button-to="/about"
/>
```

**Props:**
- `title` - Tytuł sekcji
- `description` - Opis
- `primaryButtonText`, `primaryButtonTo` - Główny przycisk
- `secondaryButtonText`, `secondaryButtonTo` - Drugi przycisk

**Slots:**
- `actions` - Custom przyciski (override props)

---

## 🎯 Composables

### `useBreakpoints()`
Reactive breakpoint detection.

```vue
<script setup>
const { isMobile, isDesktop, isTabletUp, currentBreakpoint } = useBreakpoints()
</script>

<template>
  <div v-if="isMobile">Mobile view</div>
  <div v-else>Desktop view</div>
</template>
```

**Returns:**
- `isMobile` - ≤768px
- `isTablet` - 769-1024px
- `isDesktop` - ≥1025px
- `isMobileDown` - ≤768px
- `isTabletUp` - ≥769px
- `currentBreakpoint` - 'mobile', 'tablet', 'desktop'

### `useTypography()`
Typography helper utilities.

```vue
<script setup>
const { getTypographyClass, getDefaultVariantForLevel, isSerifVariant } = useTypography()

const headingClass = getTypographyClass('title-1') // 'title-1'
const defaultVariant = getDefaultVariantForLevel(2) // 'title-2'
const isSerif = isSerifVariant('title-1') // true
</script>
```

---

## 🚀 Użycie

Wszystkie komponenty są auto-importowane przez Nuxt 3. Nie musisz ich ręcznie importować!

```vue
<template>
  <AppContainer>
    <TypoHeading :level="1">Hello World</TypoHeading>
    <UiButton variant="full" to="/about">Learn More</UiButton>
  </AppContainer>
</template>
```

---

## ♿ Accessibility

Wszystkie komponenty są zgodne z WCAG AA:
- Semantic HTML (h1-h6, nav, section, article)
- ARIA labels i attributes
- Focus states dla keyboard navigation
- Kontrast kolorów ≥4.5:1
- Screen reader support

---

## 📱 Responsive Design

Wszystkie komponenty są w pełni responsywne:
- Mobile-first approach
- Breakpointy: 768px, 1024px
- Flexible layouts (CSS Grid, Flexbox)
- Optimized typography scaling

---

## 🎨 Customization

### SCSS Variables
Wszystkie zmienne są dostępne globalnie:

```scss
// colors
$green-01, $cream-01, $dark-01, ...

// typography
$font-primary, $font-serif
$font-weight-regular, $font-weight-semibold

// spacing
$spacing-section-desktop, $spacing-section-mobile

// breakpoints
$mobile-max, $tablet-min, $desktop-min
```

### SCSS Mixins
```scss
@include mobile { /* mobile styles */ }
@include desktop { /* desktop styles */ }
@include container { /* container mixin */ }
@include button-base { /* button base styles */ }
```
