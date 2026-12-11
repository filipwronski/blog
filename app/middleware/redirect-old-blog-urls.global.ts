/**
 * Middleware dla przekierowań starych URL na nowe (SEO-friendly)
 *
 * Stare URL: /blog/typescript-best-practices
 * Nowe URL: /blog/programming/typescript-best-practices
 */

export default defineNuxtRouteMiddleware((to) => {
  // Sprawdź czy to jest stary URL bloga (bez kategorii w ścieżce)
  const oldBlogPattern = /^\/blog\/([^\/]+)$/
  const match = to.path.match(oldBlogPattern)

  if (match) {
    const slug = match[1]

    // Mapowanie slug -> kategoria (w produkcji to powinno być dynamiczne z CMS/bazy)
    const slugToCategoryMap: Record<string, string> = {
      'typescript-best-practices': 'programming',
      'pierwszy-post': 'programming',
      'react-vs-vue': 'programming',
      'minimalistyczny-design': 'design',
      'figma-prototyping': 'design',
      'ui-ux-trendy-2025': 'design',
      'nuxt-core-web-vitals': 'performance',
      'web-vitals-optimization': 'performance',
      'lazy-loading-images': 'performance',
    }

    const category = slugToCategoryMap[slug]

    if (category) {
      // Przekieruj 301 (permanent) na nowy URL
      return navigateTo(`/blog/${category}/${slug}`, {
        redirectCode: 301,
      })
    }
  }
})
