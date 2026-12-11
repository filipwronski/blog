/**
 * Jedno źródło prawdy o stronie: nazwa, opis, nawigacja i linki stopki.
 * Używane przez AppHeader, AppFooter i domyślne SEO (app.vue).
 */
export interface SiteLink {
  label: string
  to: string
}

export function useSiteConfig() {
  const config = useRuntimeConfig()

  return {
    name: 'FW Blog',
    shortName: 'fw/blog',
    tagline: 'Programowanie z AI, pokazane na żywo',
    description:
      'Osobisty blog o technologii i programowaniu z AI: praktyczne artykuły, eksperymenty z agentami, Nuxt, wydajność i design, z interaktywnymi demo obok kodu.',
    locale: 'pl_PL',
    siteUrl: config.public.siteUrl as string,

    // Nawigacja główna (CTA "Blog" jest osobnym przyciskiem w nagłówku)
    nav: [
      { label: 'Programowanie', to: '/blog/category/programming' },
      { label: 'Design', to: '/blog/category/design' },
      { label: 'Wydajność', to: '/blog/category/performance' },
    ] satisfies SiteLink[],

    footer: {
      blog: [
        { label: 'Wszystkie wpisy', to: '/blog' },
        { label: 'Programowanie', to: '/blog/category/programming' },
        { label: 'Design', to: '/blog/category/design' },
        { label: 'Wydajność', to: '/blog/category/performance' },
      ] satisfies SiteLink[],
      site: [
        { label: 'Strona główna', to: '/' },
        { label: 'Mapa strony (XML)', to: '/sitemap.xml' },
      ] satisfies SiteLink[],
    },
  }
}
