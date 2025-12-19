<template>
  <li class="prose-li">
    <TypoText variant="text-2" as="span">
      <slot />
    </TypoText>
  </li>
</template>

<style scoped lang="scss">
.prose-li {
  margin-bottom: 0.5rem;
  line-height: 1.7;

  &:last-child {
    margin-bottom: 0;
  }
}
</style>
