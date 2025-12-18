# Blog Implementation - Apple-Inspired Minimalist Design

Kompletna implementacja bloga z minimalistycznym designem inspirowanym stylem Apple, wykorzystująca komponenty z biblioteki Cutmakers.

## 📋 Przegląd

Implementacja składa się z:
- **Komponentów Prose** - custom komponenty dla Nuxt Content
- **Layoutów stron** - strona pojedynczego posta i lista postów
- **Stylów minimalistycznych** - Apple-inspired design system
- **Przykładowych postów** - demonstracja wszystkich możliwości

## 🎨 Charakterystyka designu

### Styl Apple
- **Generous whitespace** - hojnie użyta biała przestrzeń
- **Czysta typografia** - Rethink Sans i Castoro
- **Subtelne cienie** - delikatne box-shadows zamiast grubych ramek
- **Minimalne kolory** - paleta bazująca na #333, #666, #204420
- **Smooth transitions** - płynne przejścia i animacje
- **Centrowana treść** - maksymalna szerokość 800px dla czytelności

### Kluczowe zasady
1. Każdy element ma cel
2. Treść jest najważniejsza
3. Design wspiera, nie dominuje
4. Czytelność ponad wszystko

## 📁 Struktura plików

### Komponenty Prose (components/content/)
Komponenty używane przez Nuxt Content do renderowania Markdown:

```
components/content/
├── ProseH1.vue          # Nagłówek H1 (TypoHeading level 1)
├── ProseH2.vue          # Nagłówek H2 (TypoHeading level 2)
├── ProseH3.vue          # Nagłówek H3 (TypoHeading level 3)
├── ProseP.vue           # Paragraf (TypoText text-2)
├── ProseA.vue           # Link (UiLink z auto-detect external)
├── ProseCode.vue        # Inline code (TypoCode inline)
├── ProsePre.vue         # Code block (TypoCode z language)
├── ProseBlockquote.vue  # Cytat (TypoQuote)
├── ProseUl.vue          # Lista nieuporządkowana
├── ProseOl.vue          # Lista uporządkowana
├── ProseLi.vue          # Element listy
├── ProseStrong.vue      # Pogrubienie
├── ProseEm.vue          # Kursywa
└── ProseHr.vue          # Separator
```

### Layouty stron (pages/blog/)

#### [slug].vue - Pojedynczy post
```vue
<template>
  <div class="blog-post">
    <!-- Breadcrumbs -->
    <NavBreadcrumbs :items="breadcrumbItems" />

    <!-- Hero Header (centered, large title) -->
    <AppSection spacing="large">
      <TypoHeading :level="1" variant="title-1" sans-serif>
        {{ post.title }}
      </TypoHeading>
      <TypoText variant="text-1">
        {{ post.description }}
      </TypoText>
    </AppSection>

    <!-- Content (800px max-width) -->
    <AppSection>
      <ContentRenderer :value="post" />
    </AppSection>

    <!-- Footer Navigation -->
    <UiButton variant="outline" to="/blog">
      ← Wszystkie wpisy
    </UiButton>
  </div>
</template>
```

**Features:**
- Breadcrumb navigation
- Wyśrodkowany duży tytuł (title-1 sans-serif)
- Meta informacje (data publikacji)
- Lead paragraph (description)
- Treść w maksymalnej szerokości 800px
- Minimalistyczny footer z przyciskiem powrotu

#### index.vue - Lista postów
```vue
<template>
  <div class="blog-index">
    <!-- Hero Header -->
    <TypoHeading :level="1" variant="title-1">Blog</TypoHeading>

    <!-- Posts Grid -->
    <div class="posts-grid">
      <ContentCard
        v-for="post in posts"
        :title="post.title"
        :description="post.description"
        :to="post._path"
        :date="post.date"
      />
    </div>
  </div>
</template>
```

**Features:**
- Prosty, wyśrodkowany header
- Grid z pojedynczą kolumną (responsive)
- ContentCard z subtelnymi cieniami
- Sortowanie po dacie (najnowsze pierwsze)

### Style (assets/styles/)

#### _blog.scss - Blog-specific styles
```scss
// Content Card overrides - minimalistyczny styl
.content-card {
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
  border: 1px solid rgba(#333, 0.08);

  &--clickable:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }
}

// Apple-inspired spacing
.blog-content-spacing {
  h1, h2, h3 {
    margin-top: 2.5em;
    margin-bottom: 0.75em;
    letter-spacing: -0.015em;
  }

  p {
    line-height: 1.7;
  }

  a {
    color: $green-01;
    &:hover { opacity: 0.7; }
  }
}

// Clean focus states
*:focus-visible {
  outline: 2px solid $green-01;
  outline-offset: 3px;
}
```

## 🎯 Użycie

### Tworzenie nowego posta

1. Stwórz plik `.md` w `content/blog/`:

```markdown
---
title: Tytuł posta
description: Krótki opis (używany jako lead paragraph)
date: 2025-01-16
tags: ['Vue', 'Nuxt', 'Design']
---

# Tytuł posta

Treść posta z pełnym wsparciem Markdown...

## Podtytuł

- Lista
- Elementów

```code blocks```

> Cytaty

**Bold** i *italic*
```

2. Post automatycznie pojawi się na liście `/blog`
3. Będzie dostępny pod `/blog/nazwa-pliku`

### Dostępne elementy Markdown

#### Nagłówki
```markdown
# H1 - title-1 (używany tylko raz na górze)
## H2 - title-2 (główne sekcje)
### H3 - title-3 (podsekcje)
```

#### Tekst
```markdown
Zwykły paragraf - automatycznie TypoText variant="text-2"

**Pogrubienie** - font-weight: 600
*Kursywa* - italic
```

#### Listy
```markdown
- Lista
- Nieuporządkowana

1. Lista
2. Uporządkowana
```

#### Kod
```markdown
`inline code` - TypoCode inline

```javascript
// Code block z syntax highlighting
function hello() {
  console.log('Hello!')
}
```
```

#### Cytaty
```markdown
> Cytat - TypoQuote component
```

#### Linki
```markdown
[Internal link](/blog/post) - UiLink
[External link](https://example.com) - UiLink external
```

## 🎨 Customizacja

### Zmiana szerokości contentu
```vue
<!-- W [slug].vue -->
<AppContainer max-width="900px"> <!-- Zmień z 800px -->
```

### Zmiana kolorów
```scss
// W _variables.scss
$green-01: #204420; // Główny kolor akcentu
$dark-01: #333;     // Tekst główny
$dark-02: #666;     // Tekst pomocniczy
```

### Zmiana typografii
```scss
// W _variables.scss
$font-primary: 'Rethink Sans', sans-serif;
$font-serif: 'Castoro', serif;
```

## 📱 Responsive Design

### Breakpointy
- **Mobile**: ≤768px
- **Tablet**: 769-1024px
- **Desktop**: ≥1025px

### Zachowanie
- Padding kontenera zmniejsza się na mobile
- Font sizes skalują się (title-1: 5rem → 2.5rem)
- Grid pozostaje jednokolumnowy (optymalne dla czytelności)
- Spacing zmniejsza się proporcjonalnie

## ♿ Accessibility

### Semantic HTML
- `<article>` dla postów
- `<header>` dla nagłówków
- `<time>` dla dat
- `<nav>` dla breadcrumbs

### ARIA & Screen readers
- Alt texty dla obrazów
- Aria labels dla ikon
- Proper heading hierarchy (H1 → H2 → H3)

### Keyboard navigation
- Focus states dla wszystkich interaktywnych elementów
- Outline: 2px solid $green-01 z offset

## 🚀 Performance

### Optymalizacje
- Static Site Generation (SSG)
- Lazy loading obrazów (NuxtImg)
- CSS Code Splitting
- Minimal JavaScript
- Treść w Markdown (szybsze parsowanie)

### Core Web Vitals
- **LCP**: < 2.5s (minimalny CSS, SSG)
- **FID**: < 100ms (minimal JS)
- **CLS**: < 0.1 (brak dynamic content)

## 📚 Przykłady

### Prosty post
```markdown
---
title: Hello World
description: Mój pierwszy post
date: 2025-01-16
---

# Hello World

To jest mój pierwszy post!
```

### Post z kodem
```markdown
---
title: Vue 3 Composition API
description: Wprowadzenie do Composition API
date: 2025-01-16
tags: ['Vue', 'JavaScript']
---

## Setup function

```vue
<script setup>
import { ref } from 'vue'
const count = ref(0)
</script>
```
```

### Post z cytatami i listami
```markdown
---
title: Design Principles
description: Zasady dobrego designu
date: 2025-01-16
---

> Design is not just what it looks like.
> Design is how it works.
>
> — Steve Jobs

## Kluczowe zasady

1. Prostota
2. Czytelność
3. Funkcjonalność
```

## 🔄 Workflow

1. Napisz post w Markdown (`content/blog/`)
2. Nuxt Content automatycznie parsuje
3. Prose komponenty renderują content
4. Style z `_blog.scss` aplikują minimalistyczny design
5. Post dostępny pod `/blog/slug`

## 🎯 Best Practices

### Content
- Tytuł: 40-60 znaków
- Description: 120-160 znaków (SEO)
- Używaj H2 dla głównych sekcji
- Dodaj białą przestrzeń między sekcjami
- Jeden H1 na post (w frontmatter)

### Design
- Max 800px szerokości dla tekstu
- Line-height: 1.7 dla czytelności
- Margin-top: 2.5em dla nagłówków
- Padding: 2rem w kontenerach

### SEO
- Meta title i description w frontmatter
- Semantic HTML structure
- Breadcrumbs z structured data
- Dates w formacie ISO

## 📖 Źródła inspiracji

- [Apple Design Resources](https://developer.apple.com/design/)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- Swiss Design principles
- Minimalist web design

---

**Autor:** Claude Sonnet 4.5
**Data:** 2025-01-18
**Wersja:** 1.0
