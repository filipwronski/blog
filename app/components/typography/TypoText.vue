<script setup lang="ts">
import type { TypographyVariant, TextElement } from '~/types/components'

/**
 * Text component with Cutmakers typography styles
 *
 * @component TypoText
 * @example
 * <TypoText variant="text-1">Large text content</TypoText>
 * <TypoText variant="text-2">Regular body text</TypoText>
 * <TypoText variant="text-3" as="span">Small inline text</TypoText>
 */

interface TypoTextProps {
  /**
   * Typography variant from styleguide
   * @default 'text-2'
   */
  variant?: 'text-1' | 'text-2' | 'text-3'

  /**
   * HTML element to render as
   * @default 'p'
   */
  as?: TextElement

  /**
   * Custom CSS class
   */
  class?: string
}

const props = withDefaults(defineProps<TypoTextProps>(), {
  variant: 'text-2',
  as: 'p',
})

// Compute CSS classes
const computedClasses = computed(() => {
  const classes: string[] = [props.variant]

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
// Typography classes are defined in global.scss
// This component just applies them via class binding
</style>
