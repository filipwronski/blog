<template>
  <ul class="prose-ul">
    <slot />
  </ul>
</template>

<style scoped lang="scss">
.prose-ul {
  margin: 1.5rem 0;
  padding-left: 1.5rem;

  @include mobile {
    margin: 1.25rem 0;
    padding-left: 1.25rem;
  }
}
</style>
