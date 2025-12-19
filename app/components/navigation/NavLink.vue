<script setup lang="ts">
/**
 * Styled navigation link component with active state
 * Color: dark-01, active state: underline
 *
 * @component NavLink
 * @example
 * <NavLink to="/">Home</NavLink>
 * <NavLink to="/about" external>External Link</NavLink>
 */

interface NavLinkProps {
  /**
   * Link destination
   */
  to: string

  /**
   * External link (opens in new tab)
   * @default false
   */
  external?: boolean

  /**
   * Custom CSS class
   */
  class?: string

  /**
   * Exact match for active state
   * @default false
   */
  exact?: boolean
}

const props = withDefaults(defineProps<NavLinkProps>(), {
  external: false,
  exact: false,
})

const computedClasses = computed(() => {
  const classes: string[] = ['nav-link']

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

const linkProps = computed(() => {
  if (props.external) {
    return {
      href: props.to,
      target: '_blank',
      rel: 'noopener noreferrer',
    }
  }

  return {
    to: props.to,
  }
})

const componentTag = computed(() => {
  return props.external ? 'a' : resolveComponent('NuxtLink')
})
</script>

<template>
  <component
    :is="componentTag"
    v-bind="linkProps"
    :class="computedClasses"
  >
    <slot />
  </component>
</template>

<style lang="scss" scoped>
.nav-link {
  color: $dark-01;
  text-decoration: none;
  font-weight: $font-weight-regular;
  transition: $transition-link;
  display: inline-block;

  &:hover {
    opacity: $opacity-hover;
  }

  // Active state (router-link-active is added by NuxtLink)
  &:global(.router-link-active) {
    text-decoration: underline;
    font-weight: $font-weight-semibold;
  }

  // Exact active state
  &:global(.router-link-exact-active) {
    text-decoration: underline;
    font-weight: $font-weight-semibold;
  }
}
</style>
