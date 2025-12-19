<script setup lang="ts">
import type { HeadingLevel, TypographyVariant } from '~/types/components'

/**
 * Semantic heading component with Cutmakers typography styles
 *
 * @component TypoHeading
 * @example
 * <TypoHeading :level="1" variant="title-1">Welcome to the Blog</TypoHeading>
 * <TypoHeading :level="2">Subheading</TypoHeading>
 * <TypoHeading :level="1" variant="title-1" sans-serif>Sans Serif Title</TypoHeading>
 */

interface TypoHeadingProps {
  /**
   * Heading level (h1-h6)
   */
  level: HeadingLevel

  /**
   * Typography variant from styleguide
   * If not provided, defaults based on level
   */
  variant?: TypographyVariant

  /**
   * Use sans-serif font for title-1 (adds modifier class)
   */
  sansSerif?: boolean

  /**
   * Custom CSS class
   */
  class?: string
}

const props = withDefaults(defineProps<TypoHeadingProps>(), {
  variant: undefined,
  sansSerif: false,
})

const { getDefaultVariantForLevel } = useTypography()

// Determine the component tag (h1-h6)
const componentTag = computed(() => `h${props.level}`)

// Compute CSS classes
const computedClasses = computed(() => {
  const classes: string[] = []

  // Use provided variant or default based on level
  const variant = props.variant || getDefaultVariantForLevel(props.level)
  classes.push(variant)

  // Add sans-serif modifier for title-1
  if (variant === 'title-1' && props.sansSerif) {
    classes.push('title-1--sans-serif')
  }

  // Add custom class
  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})
</script>

<template>
  <component
    :is="componentTag"
    :class="computedClasses"
  >
    <slot />
  </component>
</template>

<style lang="scss" scoped>
// Typography classes are defined in global.scss
// This component just applies them via class binding
</style>
