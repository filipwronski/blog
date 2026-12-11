<template>
  <TypoCode
    :language="language"
    :filename="filename"
  >
    <slot />
  </TypoCode>
</template>

<script setup lang="ts">
const props = defineProps<{
  code?: string
  language?: string
  filename?: string
  highlights?: number[]
  meta?: string
}>()
</script>
