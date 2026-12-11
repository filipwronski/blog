<script setup lang="ts">
/**
 * Icon wrapper component for SVG icons
 * Supports icons from assets/icons/{name}.svg
 * Default icons: hamburger (24×24), arrow-right (48×48)
 *
 * @component UiIcon
 * @example
 * <UiIcon name="arrow-right" />
 * <UiIcon name="hamburger" size="32" />
 */

interface UiIconProps {
  /**
   * Icon name (maps to assets/icons/{name}.svg)
   */
  name: string

  /**
   * Icon size (width and height)
   * Can be number (px) or string with unit
   * @default undefined (uses icon's natural size)
   */
  size?: string | number

  /**
   * Custom color (uses currentColor by default)
   */
  color?: string

  /**
   * Custom CSS class
   */
  class?: string

  /**
   * Accessible label (for screen readers)
   */
  ariaLabel?: string
}

const props = defineProps<UiIconProps>()

const computedClasses = computed(() => {
  const classes: string[] = ['ui-icon', `ui-icon--${props.name}`]

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

const computedStyles = computed(() => {
  const styles: Record<string, string> = {}

  if (props.size) {
    const size = typeof props.size === 'number' ? `${props.size}px` : props.size
    styles.width = size
    styles.height = size
  }

  if (props.color) {
    styles.color = props.color
  }

  return styles
})

// Default icon sizes from styleguide
const iconSizes: Record<string, string> = {
  'hamburger': '24px',
  'arrow-right': '48px',
}

const defaultSize = computed(() => {
  return iconSizes[props.name] || '24px'
})
</script>

<template>
  <span
    :class="computedClasses"
    :style="computedStyles"
    :aria-label="ariaLabel"
    :aria-hidden="!ariaLabel"
    role="img"
  >
    <!-- Slot for custom SVG content -->
    <slot>
      <!-- Placeholder for icon (in real app, would use dynamic import or icon library) -->
      <svg
        :width="size || defaultSize"
        :height="size || defaultSize"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <!-- This is a placeholder - in production, would load actual SVG -->
        <circle
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="2"
        />
      </svg>
    </slot>
  </span>
</template>

<style lang="scss" scoped>
.ui-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  line-height: 0;

  svg {
    width: 100%;
    height: 100%;
    fill: currentColor;
  }
}
</style>
