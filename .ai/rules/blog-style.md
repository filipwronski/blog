# Blog Style Guide

Reguły i wytyczne do tworzenia stron blogowych w projekcie fw-blog.

## Używanie Design System

**ZAWSZE** używaj komponentów z [Cutmakers Component Library](../../components/README.md). NIE twórz własnych komponentów, jeśli istnieje odpowiednik w bibliotece.

### Dostępne komponenty

#### Typography
- `<TypoHeading :level="1-6" variant="title-1|title-2|title-3">` - Nagłówki semantyczne
- `<TypoText variant="text-1|text-2|text-3">` - Teksty
- `<TypoCode inline language="..." filename="...">` - Bloki kodu
- `<TypoQuote author="..." source="...">` - Cytaty

#### Layout
- `<AppContainer max-width="1400px">` - Kontener główny
- `<AppSection spacing="large|default|small">` - Sekcje
- `<AppGrid columns="..." mobile-columns="...">` - Grid responsywny
- `<AppHeader>` - Header z nawigacją
- `<AppFooter>` - Footer 3-kolumnowy
- `<AppMobileMenu v-model="isOpen">` - Menu mobilne

#### Navigation
- `<NavBreadcrumbs :items="[]">` - Breadcrumbs
- `<NavLink to="...">` - Linki nawigacyjne
- `<NavMenu>` - Menu nawigacji

#### UI Components
- `<UiButton variant="full|outline" size="small|default|large">` - Przyciski
- `<UiLink variant="default|nav|footer">` - Linki
- `<UiBadge variant="default|green|dark" size="small|default">` - Badge/tagi
- `<UiIcon name="..." size="...">` - Ikony

#### Content
- `<ContentCard>` - Karty postów
- `<ContentServiceCard>` - Karty usług
- `<ContentJumbo>` - Hero section
- `<ContentBookVisit>` - CTA section

### Ikony z Tabler Icons

```vue
import { IconChevronRight, IconCircleCheck } from '@tabler/icons-vue'
```

## Struktura strony artykułu blogowego

Wzoruj się na: [pages/blog-article.vue](../../pages/blog-article.vue)

### 1. Header i nawigacja

```vue
<AppHeader logo-src="/logo.svg" logo-alt="FW Blog" logo-to="/" max-width="1400px">
  <template #nav>
    <NavMenu>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/blog">Blog</NavLink>
      <NavLink to="/about">About</NavLink>
    </NavMenu>
  </template>
  <template #mobile-cta>
    <UiButton variant="full" to="/contact">Contact</UiButton>
  </template>
</AppHeader>

<AppMobileMenu v-model="isMobileMenuOpen">
  <NavLink to="/">Home</NavLink>
  <NavLink to="/blog">Blog</NavLink>
  <NavLink to="/about">About</NavLink>
</AppMobileMenu>
```

### 2. Breadcrumbs

ZAWSZE dodawaj breadcrumbs na górze artykułu:

```vue
<AppContainer max-width="1400px">
  <NavBreadcrumbs
    :items="[
      { label: 'Home', path: '/' },
      { label: 'Category Name', path: '/category/slug' },
      { label: 'Article Title' }
    ]"
    show-home
    separator="/"
  />
</AppContainer>
```

### 3. Layout artykułu z sidebarrem

Użyj dwukolumnowego layoutu: treść główna + floating sidebar

```vue
<AppSection spacing="large">
  <AppContainer max-width="1400px">
    <div class="article-layout">
      <!-- Main Content -->
      <article class="article-content">
        <!-- Content here -->
      </article>

      <!-- Sidebar -->
      <aside class="floating-sidebar">
        <!-- Sidebar content -->
      </aside>
    </div>
  </AppContainer>
</AppSection>
```

**SCSS dla layoutu:**

```scss
.article-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 4rem;

  @include tablet {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

.article-content {
  background: $white;
  padding: 3rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  @include mobile {
    padding: 1.5rem;
  }
}
```

### 4. Elementy artykułu

#### Header artykułu

```vue
<!-- Category Badge -->
<div class="category-badge">
  <UiBadge variant="default" size="default">Category Name</UiBadge>
</div>

<!-- Title -->
<TypoHeading :level="1" class="article-title">
  Article Title
</TypoHeading>

<!-- Meta -->
<div class="article-meta">
  <span class="meta-item">Last Updated: March 4, 2025</span>
  <span class="meta-separator">by</span>
  <span class="meta-item">Author Name</span>
  <span class="meta-separator">|</span>
  <span class="meta-item">Reviewed by: Reviewer Name</span>
</div>

<!-- Featured Image -->
<div class="featured-image">
  <img src="..." alt="Article title">
</div>

<!-- Intro -->
<div class="article-intro">
  <p>Introduction paragraph 1...</p>
  <p>Introduction paragraph 2...</p>
</div>
```

#### Table of Contents

ZAWSZE dodaj spis treści w artykułach z wieloma sekcjami:

```vue
<div class="table-of-contents">
  <h2>Table of contents</h2>
  <ul class="toc-list">
    <li>
      <IconChevronRight size="16" stroke="2" />
      <a href="#section-1">Section Title 1</a>
    </li>
    <li>
      <IconChevronRight size="16" stroke="2" />
      <a href="#section-2">Section Title 2</a>
    </li>
  </ul>
</div>
```

#### Sekcje treści

```vue
<section id="section-slug" class="article-section">
  <h2>Section Title</h2>
  <p>Paragraph text...</p>

  <!-- Icon list -->
  <ul class="icon-list">
    <li>
      <IconCircleCheck size="20" stroke="2" class="list-icon" />
      <div class="list-content">
        <strong>Point title:</strong> Description text
      </div>
    </li>
  </ul>

  <!-- Image -->
  <div class="content-image">
    <img src="..." alt="Description">
  </div>

  <!-- Quote -->
  <blockquote class="article-quote">
    "Quote text here"
    <cite>— Author or source</cite>
  </blockquote>
</section>
```

#### Footer artykułu

```vue
<!-- CTA -->
<div class="article-cta">
  <h3>Ready to take action?</h3>
  <p>Description text...</p>
  <UiButton variant="full" size="large">Call to Action</UiButton>
</div>

<!-- Tags & Share -->
<div class="article-footer">
  <div class="article-tags">
    <span class="tags-label">Tags:</span>
    <UiBadge variant="default">Tag 1</UiBadge>
    <UiBadge variant="default">Tag 2</UiBadge>
  </div>

  <div class="article-share">
    <span class="share-label">Share this article:</span>
    <div class="share-buttons">
      <UiButton variant="outline" size="small">Twitter</UiButton>
      <UiButton variant="outline" size="small">LinkedIn</UiButton>
      <UiButton variant="outline" size="small">Facebook</UiButton>
    </div>
  </div>
</div>
```

### 5. Floating Sidebar

Sidebar z rozwijanymi sekcjami (accordion):

```vue
<aside class="floating-sidebar">
  <div class="sidebar-sticky">
    <!-- On This Page -->
    <div class="sidebar-section" :class="{ 'is-open': openSection === 'on-this-page' }">
      <button class="sidebar-title" @click="toggleSection('on-this-page')">
        <span>On This Page</span>
        <IconChevronRight class="sidebar-icon" />
      </button>
      <div class="sidebar-content">
        <ul class="sidebar-links">
          <li><a href="#section-1">Section 1</a></li>
          <li><a href="#section-2">Section 2</a></li>
        </ul>
      </div>
    </div>

    <!-- Related Articles -->
    <div class="sidebar-section" :class="{ 'is-open': openSection === 'related' }">
      <button class="sidebar-title" @click="toggleSection('related')">
        <span>Related Articles</span>
        <IconChevronRight class="sidebar-icon" />
      </button>
      <div class="sidebar-content">
        <ul class="sidebar-articles">
          <li>
            <a href="#">
              <div class="sidebar-article-thumb">
                <img src="..." alt="">
              </div>
              <div class="sidebar-article-info">
                <span class="sidebar-article-title">Article Title</span>
                <span class="sidebar-article-date">Mar 1, 2025</span>
              </div>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <!-- Categories -->
    <div class="sidebar-section" :class="{ 'is-open': openSection === 'categories' }">
      <button class="sidebar-title" @click="toggleSection('categories')">
        <span>Categories</span>
        <IconChevronRight class="sidebar-icon" />
      </button>
      <div class="sidebar-content">
        <ul class="sidebar-categories">
          <li><a href="#">Category <span>(24)</span></a></li>
        </ul>
      </div>
    </div>

    <!-- Popular Tags -->
    <div class="sidebar-section" :class="{ 'is-open': openSection === 'tags' }">
      <button class="sidebar-title" @click="toggleSection('tags')">
        <span>Popular Tags</span>
        <IconChevronRight class="sidebar-icon" />
      </button>
      <div class="sidebar-content">
        <div class="sidebar-tags">
          <UiBadge variant="default" size="small" clickable>Tag 1</UiBadge>
          <UiBadge variant="default" size="small" clickable>Tag 2</UiBadge>
        </div>
      </div>
    </div>
  </div>
</aside>
```

**JavaScript dla sidebara:**

```vue
<script setup lang="ts">
const openSection = ref('on-this-page') // Domyślnie otwarta pierwsza sekcja

const toggleSection = (section: string) => {
  openSection.value = openSection.value === section ? '' : section
}
</script>
```

### 6. Footer

```vue
<AppFooter max-width="1400px">
  <template #column-1>
    <TypoHeading :level="3" variant="title-3">About</TypoHeading>
    <TypoText variant="text-3">Description...</TypoText>
  </template>

  <template #column-2>
    <TypoHeading :level="3" variant="title-3">Quick Links</TypoHeading>
    <div class="footer-links">
      <UiLink variant="footer" to="/">Home</UiLink>
      <UiLink variant="footer" to="/blog">Blog</UiLink>
    </div>
  </template>

  <template #column-3>
    <TypoHeading :level="3" variant="title-3">Categories</TypoHeading>
    <div class="footer-links">
      <UiLink variant="footer" to="/category/design">Design</UiLink>
    </div>
  </template>
</AppFooter>
```

## Kolory i zmienne SCSS

Używaj TYLKO zdefiniowanych kolorów z design system:

```scss
// Kolory
$green-01: #204420;  // Główny kolor przycisków
$green-02: #283B27;  // Hover state
$cream-01: #F7F6F2;  // Tło strony
$light-01: #EAE9E6;  // Dodatkowy jasny kolor
$dark-01: #333;      // Główny kolor tekstu
$dark-02: #666;      // Tekst pomocniczy
$white: #fff;

// Spacing
$spacing-section-desktop
$spacing-section-mobile

// Breakpoints - używaj mixinów
@include mobile { }
@include tablet { }
@include desktop { }
```

## Typografia

### Rozmiary tekstu w artykule

```scss
.article-title {
  font-size: 3rem;
  @include mobile { font-size: 2rem; }
}

.article-intro {
  font-size: 1.25rem;
  @include mobile { font-size: 1.1rem; }
}

.article-section {
  h2 {
    font-size: 2.25rem;
    @include mobile { font-size: 1.75rem; }
  }

  h3 {
    font-size: 1.75rem;
    @include mobile { font-size: 1.4rem; }
  }

  p {
    font-size: 1.125rem;
    line-height: 1.8;
    @include mobile { font-size: 1.05rem; }
  }
}
```

## SEO i Meta

ZAWSZE dodaj meta tags:

```vue
<script setup lang="ts">
useHead({
  title: 'Article Title - Site Name',
  meta: [
    { name: 'description', content: 'Article description...' }
  ]
})
</script>
```

## Responsywność

### Sidebar

Na mobile/tablet sidebar jest ukryty:

```scss
.floating-sidebar {
  @include tablet {
    display: none;
  }
}
```

### Grid layout

Na mniejszych ekranach grid przechodzi na 1 kolumnę:

```scss
.article-layout {
  grid-template-columns: 1fr 320px;

  @include tablet {
    grid-template-columns: 1fr;
  }
}
```

## Checklisty przed publikacją

- [ ] Używasz tylko komponentów z design system
- [ ] Dodano breadcrumbs
- [ ] Dodano table of contents (jeśli >3 sekcje)
- [ ] Wszystkie sekcje mają ID dla anchor linków
- [ ] Sidebar działa na desktop, ukryty na mobile
- [ ] Featured image dodany
- [ ] Meta information (autor, data, reviewer)
- [ ] Tags dodane w footer artykułu
- [ ] CTA section dodany
- [ ] Share buttons dodane
- [ ] Footer z linkami
- [ ] Meta tags (title, description) ustawione
- [ ] Wszystkie obrazy mają alt text
- [ ] Responsive na mobile/tablet/desktop
- [ ] Używasz kolorów z design system ($green-01, $cream-01, etc.)
- [ ] Używasz SCSS mixinów (@include mobile, @include tablet)

## Przykładowe bloki treści

### Numbered list z obrazami

```vue
<div class="blog-examples">
  <div class="blog-example">
    <div class="example-header">
      <div class="example-number">1</div>
      <h3>Example Title</h3>
    </div>
    <div class="example-image">
      <img src="..." alt="...">
    </div>
    <p>Description...</p>
    <ul class="icon-list small">
      <li>
        <IconCircleCheck size="16" stroke="2" class="list-icon" />
        <div class="list-content">Point 1</div>
      </li>
    </ul>
  </div>
</div>
```

### Quote block

```vue
<blockquote class="article-quote">
  "Quote text here that provides insight or perspective."
  <cite>— Author Name or Source</cite>
</blockquote>
```

### Large image z caption

```vue
<div class="content-image-large">
  <img src="..." alt="...">
  <div class="image-caption">
    Image caption or description here
  </div>
</div>
```

## Nie rób tego

❌ NIE twórz własnych komponentów dla przycisków, linków, nagłówków
❌ NIE używaj inline styles
❌ NIE używaj kolorów spoza design system
❌ NIE pomijaj accessibility (alt, aria-labels)
❌ NIE zapomnij o responsywności mobile
❌ NIE używaj `<div>` zamiast semantycznych tagów (`<article>`, `<section>`, `<aside>`)
❌ NIE twórz własnych grid/layout systemów - używaj AppGrid i AppContainer

## Robisz to dobrze

✅ Używaj komponentów z [components/README.md](../../components/README.md)
✅ Sprawdź [blog-article.vue](../../pages/blog-article.vue) jako referencję
✅ Używaj SCSS mixinów dla breakpoints
✅ Dodawaj semantic HTML
✅ Testuj na mobile/tablet/desktop
✅ Dodawaj accessibility attributes
✅ Używaj zmiennych SCSS dla kolorów
✅ Zachowuj konsystencję z istniejącymi stronami
