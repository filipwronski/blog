<script setup lang="ts">
import { IconCircleCheck } from '@tabler/icons-vue'
</script>

<template>
  <li class="prose-li">
    <div class="list-icon">
      <IconCircleCheck
        size="20"
        stroke="2"
      />
    </div>
    <div class="list-content">
      <TypoText
        variant="text-2"
        as="span"
      >
        <slot />
      </TypoText>
    </div>
  </li>
</template>

<style scoped lang="scss">
@use "@/assets/styles/_variables.scss" as *;
@use "@/assets/styles/_mixins.scss" as *;

.prose-li {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 1rem;
  align-items: flex-start;

  &:last-child {
    margin-bottom: 0;
  }

  .list-icon {
    flex-shrink: 0;
    margin-top: 0.25rem;
    color: $green-01;
  }

  .list-content {
    flex: 1;
    font-size: 1rem;
    line-height: 1.7;
    color: $dark-01;
  }
}
</style>
