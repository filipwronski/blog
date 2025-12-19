interface ArticleSchemaInput {
  title: string
  description: string
  image?: string
  author?: string
  datePublished: string
  dateModified?: string
  url: string
}

export function useArticleSchema(input: ArticleSchemaInput) {
  const config = useRuntimeConfig()
  const baseUrl = config.public.siteUrl

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    'headline': input.title,
    'description': input.description,
    'image': input.image || `${baseUrl}/og-default.jpg`,
    'url': input.url,
    'datePublished': input.datePublished,
    'dateModified': input.dateModified || input.datePublished,
    'author': {
      '@type': 'Person',
      'name': input.author || 'FW Blog',
    },
    'publisher': {
      '@type': 'Organization',
      'name': 'FW Blog',
      'logo': {
        '@type': 'ImageObject',
        'url': `${baseUrl}/logo.svg`,
      },
    },
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': input.url,
    },
  }

  useHead({
    script: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(schema),
      },
    ],
  })
}
