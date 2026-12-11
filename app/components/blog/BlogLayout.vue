<template>
  <div class="blog-layout-wrapper">
    <AppHeader />

    <!-- Main Content -->
    <div id="main">
      <slot />
    </div>

    <AppFooter />
  </div>
</template>


<style scoped lang="scss">
@use '@/assets/styles/_variables.scss' as *;
@use '@/assets/styles/_mixins.scss' as *;

.blog-layout-wrapper {
  background: $cream-01;
  min-height: 100vh;
  padding-top: 5rem;

  @include mobile {
    padding-top: 4rem;
  }
}

</style>
