<template>
  <aside class="blog-sidebar">
    <div class="sidebar-sticky">
      <slot />
    </div>
  </aside>
</template>

<script setup lang="ts">
// Sidebar component for blog pages
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.blog-sidebar {
  @include tablet-down {
    display: none;
  }
}

.sidebar-sticky {
  position: sticky;
  top: 6rem;
  align-self: flex-start;

  @include large-desktop {
    top: 7rem;
  }
}
</style>
