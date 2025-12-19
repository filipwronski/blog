<script setup lang="ts">
const route = useRoute()

// // Wykluczamy statyczne strony, które mają swoje własne pliki
// const excludedPaths = ['/blog-article', '/test']
// if (excludedPaths.includes(route.path)) {
//   throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
// }

const { data: page } = await useAsyncData('page-' + route.path, () => {
  return queryCollection('content').path(route.path).first()
})

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
</script>

<template>
  <ContentRenderer v-if="page" :value="page" />
</template>
