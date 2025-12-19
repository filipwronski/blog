<script setup lang="ts">
/**
 * Mobile menu overlay component
 * Height: calc(100vh - 60px), position: fixed
 * Background: cream-01, z-index: 20
 *
 * @component AppMobileMenu
 * @example
 * <AppMobileMenu v-model="isOpen">
 *   <NavLink to="/">Home</NavLink>
 *   <NavLink to="/about">About</NavLink>
 * </AppMobileMenu>
 */

interface AppMobileMenuProps {
  /**
   * Menu open state (v-model)
   */
  modelValue: boolean
}

const props = defineProps<AppMobileMenuProps>()

const emit = defineEmits<{
  /**
   * Emitted when menu state changes
   */
  'update:modelValue': [value: boolean]
}>()

// Prevent body scroll when menu is open
watch(
  () => props.modelValue,
  (isOpen) => {
    if (typeof document === 'undefined') return

    if (isOpen) {
      document.body.style.overflow = 'hidden'
    }
    else {
      document.body.style.overflow = ''
    }
  },
)

// Cleanup on unmount
onUnmounted(() => {
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <Transition name="mobile-menu">
    <nav
      v-show="modelValue"
      class="app-mobile-menu"
      aria-label="Mobile navigation"
    >
      <div class="app-mobile-menu__content">
        <slot />
      </div>
    </nav>
  </Transition>
</template>

<style lang="scss" scoped>
.app-mobile-menu {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: $menu-mobile-height;
  background: $cream-01;
  z-index: $z-index-menu;
  overflow-y: auto;
  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.1);

  @include desktop {
    display: none;
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: $gap-menu-mobile;
    padding: 2rem 1rem;
    font-size: $menu-mobile-font-size;
  }
}

// Slide up/down transition
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: transform 0.3s ease-out, opacity 0.3s ease-out;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  transform: translateY(100%);
  opacity: 0;
}

.mobile-menu-enter-to,
.mobile-menu-leave-from {
  transform: translateY(0);
  opacity: 1;
}
</style>
