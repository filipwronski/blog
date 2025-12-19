<script setup lang="ts">
// Load Google Fonts for Cutmakers styleguide
// Using font-display=optional for better CLS (no layout shift)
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
    // Rethink Sans (400, 600, 800) - using font-display=optional
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Rethink+Sans:wght@400;600;800&display=optional',
    },
    // Castoro (regular, italic) - using font-display=optional
    {
      rel: 'stylesheet',
      href: 'https://fonts.googleapis.com/css2?family=Castoro:ital@0;1&display=optional',
    },
  ],
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
