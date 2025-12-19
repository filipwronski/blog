<template>
  <UiLink
    :to="href"
    :external="isExternal"
  >
    <slot />
  </UiLink>
</template>

<script setup lang="ts">
const props = defineProps<{
  href?: string
}>()

const isExternal = computed(() => {
  if (!props.href) return false
  return props.href.startsWith('http') || props.href.startsWith('//')
})
</script>
