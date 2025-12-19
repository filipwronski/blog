interface SEOInput {
  title: string
  description: string
  image?: string
  type?: 'website' | 'article'
  author?: string
  publishedTime?: string
  modifiedTime?: string
  tags?: string[]
  section?: string
}

export function useSEO(input: SEOInput, customPath?: string) {
  const route = useRoute()
  const config = useRuntimeConfig()
  const baseUrl = config.public.siteUrl

  // Canonical URL
  const path = customPath || route.path
  const canonicalUrl = `${baseUrl}${path}`

  // Default image fallback
  const ogImage = input.image || `${baseUrl}/og-default.jpg`

  // Build meta tags
  const meta: any[] = [
    { name: 'description', content: input.description },

    // Open Graph
    { property: 'og:title', content: input.title },
    { property: 'og:description', content: input.description },
    { property: 'og:image', content: ogImage },
    { property: 'og:url', content: canonicalUrl },
    { property: 'og:type', content: input.type || 'website' },
    { property: 'og:locale', content: 'pl_PL' },

    // Twitter Cards
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: input.title },
    { name: 'twitter:description', content: input.description },
    { name: 'twitter:image', content: ogImage },
  ]

  // Article-specific tags
  if (input.type === 'article') {
    if (input.publishedTime) {
      meta.push({ property: 'article:published_time', content: input.publishedTime })
    }
    if (input.modifiedTime) {
      meta.push({ property: 'article:modified_time', content: input.modifiedTime })
    }
    if (input.author) {
      meta.push({ property: 'article:author', content: input.author })
    }
    if (input.section) {
      meta.push({ property: 'article:section', content: input.section })
    }
    if (input.tags && input.tags.length > 0) {
      input.tags.forEach((tag) => {
        meta.push({ property: 'article:tag', content: tag })
      })
    }
  }

  useHead({
    title: input.title,
    meta,
    link: [
      { rel: 'canonical', href: canonicalUrl },
    ],
  })
}
