<script setup lang="ts">
import type { SpacingSize } from '~/types/components'

/**
 * Section wrapper with standardized vertical spacing
 * Based on Cutmakers styleguide section spacing (8rem desktop, 3rem mobile)
 *
 * @component AppSection
 * @example
 * <AppSection>
 *   <TypoHeading :level="2">Section Title</TypoHeading>
 * </AppSection>
 *
 * <AppSection spacing="large">
 *   <p>Section with more spacing</p>
 * </AppSection>
 */

interface AppSectionProps {
  /**
   * Vertical spacing size
   * @default 'default'
   */
  spacing?: SpacingSize

  /**
   * Custom CSS class
   */
  class?: string

  /**
   * HTML semantic tag to use
   * @default 'section'
   */
  as?: 'section' | 'div' | 'article' | 'aside'
}

const props = withDefaults(defineProps<AppSectionProps>(), {
  spacing: 'default',
  as: 'section',
})

const computedClasses = computed(() => {
  const classes: string[] = ['app-section']

  // Spacing variants
  classes.push(`app-section--spacing-${props.spacing}`)

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})
</script>

<template>
  <component
    :is="as"
    :class="computedClasses"
  >
    <slot />
  </component>
</template>

<style lang="scss" scoped>
.app-section {
  // Default spacing from styleguide
  &--spacing-default {
    @include section-spacing;
  }

  // No spacing
  &--spacing-none {
    margin: 0;
  }

  // Small spacing
  &--spacing-small {
    margin: 4rem 0;

    @include mobile {
      margin: 1.5rem 0;
    }
  }

  // Large spacing
  &--spacing-large {
    margin: 8rem 0;

    @include mobile {
      margin: 4.5rem 0;
    }
  }
}
</style>
