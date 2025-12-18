<script setup lang="ts">
// Load Google Fonts for Cutmakers styleguide
useHead({
  link: [
    // Preconnect to Google Fonts
    {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com',
    },
    {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossorigin: 'anonymous',
    },
    // Rethink Sans (400, 600, 800)
    {
      rel: 'preload',
      as: 'style',
      onload: "this.rel='stylesheet'",
      href: 'https://fonts.googleapis.com/css2?family=Rethink+Sans:wght@400;600;800&display=swap',
    },
    // Castoro (regular, italic)
    {
      rel: 'preload',
      as: 'style',
      onload: "this.rel='stylesheet'",
      href: 'https://fonts.googleapis.com/css2?family=Castoro:ital@0;1&display=swap',
    },
  ],
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtPage />
</template>
