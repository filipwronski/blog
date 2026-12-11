<script setup lang="ts">
/**
 * Max-width container wrapper with consistent padding
 * Based on Cutmakers styleguide container specs
 *
 * @component AppContainer
 * @example
 * <AppContainer>
 *   <TypoHeading :level="1">Content</TypoHeading>
 * </AppContainer>
 *
 * <AppContainer max-width="900px">
 *   <p>Narrower container</p>
 * </AppContainer>
 */

interface AppContainerProps {
  /**
   * Custom max-width override
   * @default '1200px' (from styleguide)
   */
  maxWidth?: string

  /**
   * Remove default horizontal padding
   * @default false
   */
  noPadding?: boolean

  /**
   * Custom CSS class
   */
  class?: string

  /**
   * Use as HTML tag
   * @default 'div'
   */
  as?: 'div' | 'section' | 'article' | 'main' | 'aside'
}

const props = withDefaults(defineProps<AppContainerProps>(), {
  maxWidth: undefined,
  noPadding: false,
  as: 'div',
})

const computedClasses = computed(() => {
  const classes: string[] = ['app-container']

  if (props.noPadding) {
    classes.push('app-container--no-padding')
  }

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

const computedStyles = computed(() => {
  const styles: Record<string, string> = {}

  if (props.maxWidth) {
    styles.maxWidth = props.maxWidth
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
.app-container {
  @include container;

  &--no-padding {
    padding: 0;
  }
}
</style>
