<template>
  <TypoText
    variant="text-2"
    as="p"
  >
    <slot />
  </TypoText>
</template>

<style scoped lang="scss">
p {
  margin-bottom: 1.5rem;
  line-height: 1.7;

  @include mobile {
    margin-bottom: 1.25rem;
  }
}
</style>
