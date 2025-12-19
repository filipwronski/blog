<template>
  <AppSection spacing="large">
    <AppContainer
      v-if="showBreadcrumbs"
      max-width="1400px"
    >
      <NavBreadcrumbs
        :items="breadcrumbs"
        show-home
        separator="/"
      />
    </AppContainer>

    <AppContainer max-width="1400px">
      <div class="blog-grid">
        <!-- Main Content -->
        <div class="blog-main">
          <slot />
        </div>

        <!-- Sidebar -->
        <BlogSidebar v-if="showSidebar">
          <slot name="sidebar" />
        </BlogSidebar>
      </div>
    </AppContainer>
  </AppSection>
</template>

<script setup lang="ts">
interface BreadcrumbItem {
  label: string
  path?: string
}

interface Props {
  breadcrumbs?: BreadcrumbItem[]
  showBreadcrumbs?: boolean
  showSidebar?: boolean
}

withDefaults(defineProps<Props>(), {
  showBreadcrumbs: true,
  showSidebar: true,
})
</script>

<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.blog-grid {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 4rem;

  @include tablet-down {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  @include large-desktop {
    grid-template-columns: 1fr 360px;
    gap: 5rem;
  }
}

.blog-main {
  background: $white;
  padding: 3rem;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);

  @include mobile {
    padding: 1.5rem;
    border-radius: 8px;
  }

  @include small-mobile {
    padding: 1rem;
  }
}
</style>
