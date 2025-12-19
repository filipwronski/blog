<template>
  <div class="blog-tag-list">
    <NuxtLink
      v-for="tag in tags"
      :key="tag"
      :to="`/blog/tag/${slugify(tag)}`"
    >
      <UiBadge
        variant="default"
        size="small"
        clickable
      >
        {{ tag }}
      </UiBadge>
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { slugify } from '~/utils/slug'

interface Props {
  tags: string[]
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.blog-tag-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;

  @include small-mobile {
    gap: 0.4rem;
  }
}
</style>
