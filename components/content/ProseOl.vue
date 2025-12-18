<template>
  <ol class="prose-ol">
    <slot />
  </ol>
</template>

<style scoped lang="scss">
.prose-ol {
  margin: 1.5rem 0;
  padding-left: 1.5rem;

  @include mobile {
    margin: 1.25rem 0;
    padding-left: 1.25rem;
  }
}
</style>
