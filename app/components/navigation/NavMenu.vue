<script setup lang="ts">
import type { NavItem } from '~/types/common'

/**
 * Desktop navigation menu container
 *
 * @component NavMenu
 * @example
 * <NavMenu :items="menuItems" />
 *
 * <!-- Or use slots for custom menu items -->
 * <NavMenu>
 *   <NavLink to="/">Home</NavLink>
 *   <NavLink to="/blog">Blog</NavLink>
 *   <NavLink to="/about">About</NavLink>
 * </NavMenu>
 */

interface NavMenuProps {
  /**
   * Navigation menu items (optional, can use slots instead)
   */
  items?: NavItem[]

  /**
   * Custom CSS class
   */
  class?: string

  /**
   * Horizontal or vertical layout
   * @default 'horizontal'
   */
  layout?: 'horizontal' | 'vertical'
}

const props = withDefaults(defineProps<NavMenuProps>(), {
  items: undefined,
  layout: 'horizontal',
})

const computedClasses = computed(() => {
  const classes: string[] = ['nav-menu']

  classes.push(`nav-menu--${props.layout}`)

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})
</script>

<template>
  <nav :class="computedClasses">
    <!-- Slot for custom menu items -->
    <slot>
      <!-- Default rendering from items prop -->
      <template v-if="items">
        <NavLink
          v-for="item in items"
          :key="item.path"
          :to="item.path"
          :external="item.external"
        >
          {{ item.label }}
        </NavLink>
      </template>
    </slot>
  </nav>
</template>

<style lang="scss" scoped>
.nav-menu {
  display: flex;
  align-items: center;

  &--horizontal {
    flex-direction: row;
    gap: $menu-item-padding-left;

    @include mobile {
      flex-direction: column;
      gap: $gap-menu-mobile;
      align-items: flex-start;
    }
  }

  &--vertical {
    flex-direction: column;
    gap: $gap-menu-mobile;
    align-items: flex-start;
  }
}
</style>
