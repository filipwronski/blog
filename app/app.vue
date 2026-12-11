<script setup lang="ts">
// Fonty z design system: Geist + Geist Mono
useHead({
  link: [
    // Preconnect to Google Fonts for faster DNS resolution
    {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com',
    },
    {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossorigin: 'anonymous',
    },
    // Geist + Geist Mono (design system)
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;700&family=Geist+Mono:wght@400;500&display=swap',
    },
  ],
})

// Domyślne SEO całej witryny (strony nadpisują je przez useSEO)
const site = useSiteConfig()

useHead({
  titleTemplate: title => (title && title !== site.name ? `${title} | ${site.name}` : `${site.name}: ${site.tagline}`),
  link: [
    { rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' },
  ],
  meta: [
    { property: 'og:site_name', content: site.name },
    { name: 'theme-color', content: '#080808' },
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Blog',
        'name': site.name,
        'description': site.description,
        'url': site.siteUrl,
        'inLanguage': 'pl-PL',
      }),
    },
  ],
})

useSeoMeta({
  description: site.description,
  ogType: 'website',
  ogLocale: site.locale,
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
