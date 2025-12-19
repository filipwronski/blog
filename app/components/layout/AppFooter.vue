<script setup lang="ts">
/**
 * Footer component with 3-column grid layout
 * Grid: 7fr 3fr 2fr (desktop), 1fr 1fr (mobile)
 * Min-height: 17rem
 *
 * @component AppFooter
 * @example
 * <AppFooter>
 *   <template #column-1>
 *     <p>Main footer content</p>
 *   </template>
 *   <template #column-2>
 *     <p>Social links</p>
 *   </template>
 *   <template #column-3>
 *     <p>Legal links</p>
 *   </template>
 * </AppFooter>
 */

interface AppFooterProps {
  /**
   * Maximum width of the footer container
   * @default '1200px'
   */
  maxWidth?: string

  /**
   * Custom CSS class
   */
  class?: string
}

const props = withDefaults(defineProps<AppFooterProps>(), {
  maxWidth: '1200px',
})

const computedClasses = computed(() => {
  const classes: string[] = ['app-footer']

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})
</script>

<template>
  <footer :class="computedClasses">
    <AppContainer :max-width="maxWidth">
      <AppGrid
        columns="7fr 3fr 2fr"
        mobile-columns="1fr 1fr"
        gap="2rem"
        class="app-footer__grid"
      >
        <!-- Column 1: Main content -->
        <div class="app-footer__column app-footer__column--1">
          <template v-if="$slots['column-1']">
            <slot name="column-1" />
          </template>
          <template v-else>
            <slot />
          </template>
        </div>

        <!-- Column 2: Secondary content (e.g., social links) -->
        <div class="app-footer__column app-footer__column--2">
          <slot name="column-2" />
        </div>

        <!-- Column 3: Tertiary content (e.g., legal links) -->
        <div class="app-footer__column app-footer__column--3">
          <slot name="column-3" />
        </div>
      </AppGrid>
    </AppContainer>
  </footer>
</template>

<style lang="scss" scoped>
.app-footer {
  background: $cream-01;
  margin-bottom: $spacing-footer-bottom;

  &__grid {
    min-height: $footer-min-height;
    align-items: start;

    @include mobile {
      gap: $gap-footer-mobile;
    }
  }

  &__column {
    display: flex;
    flex-direction: column;

    // Ensure links align to bottom of flex container
    a:last-child {
      margin-top: auto;
    }
  }
}
</style>
