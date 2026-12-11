<script setup lang="ts">
/**
 * Responsive CSS Grid wrapper
 * Based on Cutmakers styleguide grid patterns
 *
 * @component AppGrid
 * @example
 * <!-- Auto-fit grid with min 300px columns -->
 * <AppGrid>
 *   <div>Item 1</div>
 *   <div>Item 2</div>
 *   <div>Item 3</div>
 * </AppGrid>
 *
 * <!-- Footer grid: 7fr 3fr 2fr (desktop), 1fr 1fr (mobile) -->
 * <AppGrid columns="7fr 3fr 2fr" mobile-columns="1fr 1fr" gap="2rem">
 *   <div>Column 1</div>
 *   <div>Column 2</div>
 *   <div>Column 3</div>
 * </AppGrid>
 *
 * <!-- Header grid: 250px 1fr (desktop), 1fr 105px 48px (mobile) -->
 * <AppGrid columns="250px 1fr" mobile-columns="1fr 105px 48px">
 *   <div>Logo</div>
 *   <div>Navigation</div>
 * </AppGrid>
 */

interface AppGridProps {
  /**
   * Number of columns or custom grid-template-columns value (desktop)
   * @default 'repeat(auto-fit, minmax(300px, 1fr))'
   */
  columns?: number | string

  /**
   * Number of columns or custom grid-template-columns value (mobile)
   * If not provided, grid becomes single column on mobile
   */
  mobileColumns?: number | string

  /**
   * Gap between grid items
   * @default '1rem'
   */
  gap?: string

  /**
   * Row gap (if different from column gap)
   */
  rowGap?: string

  /**
   * Column gap (if different from row gap)
   */
  columnGap?: string

  /**
   * Custom CSS class
   */
  class?: string

  /**
   * HTML tag to use
   * @default 'div'
   */
  as?: 'div' | 'section' | 'article' | 'ul' | 'ol'
}

const props = withDefaults(defineProps<AppGridProps>(), {
  columns: 'repeat(auto-fit, minmax(300px, 1fr))',
  mobileColumns: undefined,
  gap: '1rem',
  as: 'div',
})

const computedClasses = computed(() => {
  const classes: string[] = ['app-grid']

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

const computedStyles = computed(() => {
  const styles: Record<string, string> = {}

  // Desktop grid columns
  const desktopColumns
    = typeof props.columns === 'number' ? `repeat(${props.columns}, 1fr)` : props.columns

  styles['--grid-columns-desktop'] = desktopColumns

  // Mobile grid columns
  if (props.mobileColumns) {
    const mobileColumns
      = typeof props.mobileColumns === 'number'
        ? `repeat(${props.mobileColumns}, 1fr)`
        : props.mobileColumns

    styles['--grid-columns-mobile'] = mobileColumns
  }
  else {
    styles['--grid-columns-mobile'] = '1fr' // Single column on mobile
  }

  // Gap
  styles['--grid-gap'] = props.gap

  // Row and column gaps (if specified)
  if (props.rowGap) {
    styles['--grid-row-gap'] = props.rowGap
  }

  if (props.columnGap) {
    styles['--grid-column-gap'] = props.columnGap
  }

  return styles
})
</script>

<template>
  <component
    :is="as"
    :class="computedClasses"
    :style="computedStyles"
  >
    <slot />
  </component>
</template>

<style lang="scss" scoped>
.app-grid {
  display: grid;
  grid-template-columns: var(--grid-columns-desktop);
  gap: var(--grid-row-gap, var(--grid-gap)) var(--grid-column-gap, var(--grid-gap));

  @include mobile {
    grid-template-columns: var(--grid-columns-mobile);
  }
}
</style>
