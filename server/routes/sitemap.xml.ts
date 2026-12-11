import { queryCollection } from '@nuxt/content/server'
import { slugify } from '~/utils/slug'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const baseUrl = config.public.siteUrl

  // Fetch all blog posts
  const posts = await queryCollection(event, 'content').where('path', 'LIKE', '/blog/%').all()

  // Extract unique categories and tags
  const categories = new Set<string>()
  const tags = new Set<string>()

  posts.forEach((post) => {
    if (post.category) {
      categories.add(post.category)
    }
    if (post.tags && Array.isArray(post.tags)) {
      post.tags.forEach((tag: string) => tags.add(tag))
    }
  })

  // Build URL entries
  const urls = [
    // Homepage
    {
      loc: baseUrl,
      lastmod: new Date().toISOString(),
      changefreq: 'daily',
      priority: '1.0',
    },
    // Blog index
    {
      loc: `${baseUrl}/blog`,
      lastmod: new Date().toISOString(),
      changefreq: 'daily',
      priority: '0.9',
    },
    // Blog posts
    ...posts.map(post => ({
      loc: `${baseUrl}${post.path}`,
      lastmod: post.date || new Date().toISOString(),
      changefreq: 'monthly',
      priority: '0.8',
    })),
    // Categories
    ...Array.from(categories).map(cat => ({
      loc: `${baseUrl}/blog/category/${slugify(cat)}`,
      lastmod: new Date().toISOString(),
      changefreq: 'weekly',
      priority: '0.6',
    })),
    // Tags
    ...Array.from(tags).map(tag => ({
      loc: `${baseUrl}/blog/tag/${slugify(tag)}`,
      lastmod: new Date().toISOString(),
      changefreq: 'weekly',
      priority: '0.5',
    })),
  ]

  // Generate XML
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`

  // Set headers
  event.node.res.setHeader('Content-Type', 'application/xml')

  return sitemap
})
