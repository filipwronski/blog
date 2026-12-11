import { slugify } from '~/utils/slug'

/**
 * Composable do pobierania metadanych bloga (kategorie, tagi, statystyki)
 */
export function useBlogMetadata() {
  const { data: allPosts } = useAsyncData('all-blog-posts', () => queryCollection('content').where('path', 'LIKE', '/blog/%').all())

  // Wszystkie kategorie z licznikami
  const categories = computed(() => {
    if (!allPosts.value) return []

    const categoryMap = new Map<string, number>()
    allPosts.value.forEach((post) => {
      if (post.category) {
        categoryMap.set(post.category, (categoryMap.get(post.category) || 0) + 1)
      }
    })

    return Array.from(categoryMap.entries())
      .map(([name, count]) => ({ name, count, slug: slugify(name) }))
      .sort((a, b) => b.count - a.count)
  })

  // Wszystkie tagi z licznikami
  const tags = computed(() => {
    if (!allPosts.value) return []

    const tagMap = new Map<string, number>()
    allPosts.value.forEach((post) => {
      if (post.tags && Array.isArray(post.tags)) {
        post.tags.forEach((tag: string) => {
          tagMap.set(tag, (tagMap.get(tag) || 0) + 1)
        })
      }
    })

    return Array.from(tagMap.entries())
      .map(([name, count]) => ({ name, count, slug: slugify(name) }))
      .sort((a, b) => b.count - a.count)
  })

  // Ostatnio dodane posty
  const recentPosts = computed(() => {
    if (!allPosts.value) return []
    return [...allPosts.value]
      .sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime())
      .slice(0, 5)
  })

  // Statystyki
  const stats = computed(() => ({
    totalPosts: allPosts.value?.length || 0,
    totalCategories: categories.value.length,
    totalTags: tags.value.length,
  }))

  return {
    allPosts,
    categories,
    tags,
    recentPosts,
    stats,
  }
}
