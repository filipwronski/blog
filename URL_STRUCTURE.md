# Struktura URL - Dokumentacja

## Nowa struktura URL (SEO-friendly)

### Artykuły blogowe

Artykuły są teraz organizowane według kategorii w URL:

```
/blog/{kategoria}/{slug-artykulu}
```

**Przykłady:**
- `/blog/design/minimalistyczny-design`
- `/blog/programming/typescript-best-practices`
- `/blog/performance/nuxt-core-web-vitals`

### Strony archiwalne (listy artykułów)

**Lista wszystkich artykułów:**
```
/blog
```

**Lista artykułów z kategorii:**
```
/blog/category/{kategoria}
```

Przykłady:
- `/blog/category/design`
- `/blog/category/programming`
- `/blog/category/performance`

**Lista artykułów z tagu:**
```
/blog/tag/{tag}
```

Przykłady:
- `/blog/tag/typescript`
- `/blog/tag/vue`
- `/blog/tag/seo`

## Struktura folderów contentu

```
app/content/blog/
├── design/
│   ├── minimalistyczny-design.md
│   ├── figma-prototyping.md
│   └── ui-ux-trendy-2025.md
├── programming/
│   ├── typescript-best-practices.md
│   ├── react-vs-vue.md
│   └── pierwszy-post.md
└── performance/
    ├── nuxt-core-web-vitals.md
    ├── web-vitals-optimization.md
    └── lazy-loading-images.md
```

## Przekierowania (SEO)

Stare URL automatycznie przekierowują na nowe (301 redirect):

```
/blog/typescript-best-practices → /blog/programming/typescript-best-practices
/blog/minimalistyczny-design   → /blog/design/minimalistyczny-design
```

Middleware: `app/middleware/redirect-old-blog-urls.global.ts`

## Breadcrumbs

Nowa struktura breadcrumbs:

```
Home > Blog > {Kategoria} > {Tytuł artykułu}
```

Przykład:
```
Home > Blog > Design > Minimalizm w projektowaniu interfejsów
```

## Korzyści z nowej struktury

✅ **SEO-friendly** - kategoria w URL poprawia pozycjonowanie
✅ **Czytelne URL** - jasna hierarchia treści
✅ **Breadcrumbs** - łatwiejsza nawigacja
✅ **Organizacja** - lepsze zarządzanie contentem
✅ **Kanoniczne URL** - brak duplikacji treści

## Jak dodać nowy artykuł?

1. Określ kategorię artykułu (design, programming, performance)
2. Utwórz plik w odpowiednim folderze: `app/content/blog/{kategoria}/{slug}.md`
3. Dodaj frontmatter z metadanymi:

```yaml
---
title: Tytuł artykułu
description: Krótki opis artykułu
date: 2025-01-15
category: Programming  # Design, Programming, Performance
tags: ['TypeScript', 'Best Practices']
author: Filip Wroński
image: https://example.com/image.jpg
---
```

4. Artykuł będzie dostępny pod URL: `/blog/{kategoria}/{slug}`

## Testowanie

Sprawdź czy wszystkie URL działają poprawnie:

- ✅ `/blog` - lista wszystkich artykułów
- ✅ `/blog/design/minimalistyczny-design` - artykuł
- ✅ `/blog/category/design` - kategoria
- ✅ `/blog/tag/vue` - tag
- ✅ `/blog/typescript-best-practices` → przekierowanie 301 na `/blog/programming/typescript-best-practices`
