export default defineEventHandler((event) => {
  const baseUrl = useRuntimeConfig().public.siteUrl
  setHeader(event, 'content-type', 'text/plain; charset=utf-8')

  return [
    'User-agent: *',
    'Allow: /',
    '',
    '# Strony robocze i zasoby techniczne',
    'Disallow: /api/',
    'Disallow: /_nuxt/',
    'Disallow: /test',
    'Disallow: /blog-article',
    '',
    `Sitemap: ${baseUrl}/sitemap.xml`,
    '',
  ].join('\n')
})
