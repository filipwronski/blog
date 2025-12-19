<script setup lang="ts">
/**
 * Fixed header component with Cutmakers styling
 * Grid: 250px 1fr (desktop), 1fr 105px 48px (mobile)
 * Logo: 216×24px (desktop), 144×16px (mobile)
 *
 * @component AppHeader
 * @example
 * <AppHeader logo-src="/logo.svg" logo-alt="Site Logo">
 *   <template #nav>
 *     <NavMenu />
 *   </template>
 * </AppHeader>
 */

interface AppHeaderProps {
  /**
   * Logo image source
   * @default '/logo.svg'
   */
  logoSrc?: string

  /**
   * Logo alt text
   * @default 'Logo'
   */
  logoAlt?: string

  /**
   * Logo link destination
   * @default '/'
   */
  logoTo?: string

  /**
   * Maximum width of the header container
   * @default '1200px'
   */
  maxWidth?: string

  /**
   * Custom CSS class
   */
  class?: string
}

const props = withDefaults(defineProps<AppHeaderProps>(), {
  logoSrc: '/logo.svg',
  logoAlt: 'Logo',
  logoTo: '/',
  maxWidth: '1200px',
})

// Mobile menu state
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

// Close menu when route changes
const route = useRoute()
watch(
  () => route.path,
  () => {
    closeMobileMenu()
  },
)

const computedClasses = computed(() => {
  const classes: string[] = ['app-header']

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})
</script>

<template>
  <header :class="computedClasses">
    <AppContainer
      :max-width="maxWidth"
      class="app-header__container"
    >
      <AppGrid
        columns="250px 1fr"
        mobile-columns="1fr 105px 48px"
        gap="0"
        class="app-header__grid"
      >
        <!-- Logo -->
        <a
          :href="logoTo"
          class="app-header__logo-link"
          @click="closeMobileMenu"
        >
          <img
            :src="logoSrc"
            :alt="logoAlt"
            class="app-header__logo"
          >
        </a>

        <!-- Desktop Navigation -->
        <nav class="app-header__nav app-header__nav--desktop">
          <slot name="nav" />
        </nav>

        <!-- Mobile CTA Button -->
        <div class="app-header__mobile-cta">
          <slot name="mobile-cta" />
        </div>

        <!-- Mobile Menu Toggle -->
        <button
          class="app-header__mobile-toggle"
          :aria-label="isMobileMenuOpen ? 'Close menu' : 'Open menu'"
          :aria-expanded="isMobileMenuOpen"
          @click="toggleMobileMenu"
        >
          <span class="app-header__hamburger">
            <span class="app-header__hamburger-line" />
            <span class="app-header__hamburger-line" />
            <span class="app-header__hamburger-line" />
          </span>
        </button>
      </AppGrid>
    </AppContainer>

    <!-- Mobile Menu -->
    <AppMobileMenu v-model="isMobileMenuOpen">
      <template v-if="$slots['mobile-nav']">
        <slot name="mobile-nav" />
      </template>
      <template v-else>
        <slot name="nav" />
      </template>
    </AppMobileMenu>
  </header>
</template>

<style lang="scss" scoped>
.app-header {
  position: fixed;
  top: 0;
  left: 0;
  z-index: $z-index-header;
  width: 100%;
  background: $cream-01;
  padding: 1.5rem 0;

  @include mobile {
    padding: 1rem 0;
  }

  &__container {
    padding: 0 1rem;
  }

  &__grid {
    align-items: center;
  }

  &__logo-link {
    display: flex;
    align-items: center;
    transition: opacity 0.3s ease;

    &:hover {
      opacity: 0.8;
    }
  }

  &__logo {
    width: $logo-width-desktop;
    height: $logo-height-desktop;
    object-fit: contain;

    @include mobile {
      width: $logo-width-mobile;
      height: $logo-height-mobile;
    }
  }

  &__nav {
    display: flex;
    align-items: center;
    justify-content: flex-end;

    &--desktop {
      @include mobile {
        display: none;
      }
    }
  }

  &__mobile-cta {
    display: none;

    @include mobile {
      display: flex;
      align-items: center;
      justify-content: flex-end;
    }
  }

  &__mobile-toggle {
    display: none;
    background: none;
    border: none;
    padding: 0;
    cursor: pointer;
    width: $icon-hamburger-size;
    height: $icon-hamburger-size;

    @include mobile {
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }

  &__hamburger {
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: $icon-hamburger-size;
    height: $icon-hamburger-size;
    justify-content: center;
  }

  &__hamburger-line {
    display: block;
    width: 100%;
    height: 2px;
    background: $dark-01;
    transition: all 0.3s ease;
  }

  // Hamburger animation when menu is open
  &__mobile-toggle[aria-expanded='true'] {
    .app-header__hamburger-line {
      &:nth-child(1) {
        transform: translateY(6px) rotate(45deg);
      }

      &:nth-child(2) {
        opacity: 0;
      }

      &:nth-child(3) {
        transform: translateY(-6px) rotate(-45deg);
      }
    }
  }
}
</style>
