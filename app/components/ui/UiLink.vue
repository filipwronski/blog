<script setup lang="ts">
import type { LinkVariant } from '~/types/components'

/**
 * Styled link component with consistent hover states
 * Color: dark-02, hover opacity: 0.6, active: underline
 *
 * @component UiLink
 * @example
 * <UiLink to="/about">Learn More</UiLink>
 * <UiLink to="https://example.com" external>External Link</UiLink>
 * <UiLink variant="footer" to="/privacy">Privacy Policy</UiLink>
 */

interface UiLinkProps {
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
   * Link variant style
   * @default 'default'
   */
  variant?: LinkVariant

  /**
   * Custom CSS class
   */
  class?: string

  /**
   * Show external icon
   * @default false
   */
  showExternalIcon?: boolean
}

const props = withDefaults(defineProps<UiLinkProps>(), {
  external: false,
  variant: 'default',
  showExternalIcon: false,
})

const computedClasses = computed(() => {
  const classes: string[] = ['ui-link']

  classes.push(`ui-link--${props.variant}`)

  if (props.external) {
    classes.push('ui-link--external')
  }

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
    <span
      v-if="external && showExternalIcon"
      class="ui-link__external-icon"
      aria-hidden="true"
    >
      ↗
    </span>
  </component>
</template>

<style lang="scss" scoped>
.ui-link {
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  transition: $transition-link;

  // Default variant
  &--default {
    color: $dark-02;

    &:hover {
      opacity: $opacity-hover;
    }

    &:global(.router-link-active) {
      text-decoration: underline;
    }
  }

  // Navigation variant
  &--nav {
    color: $dark-01;
    font-weight: $font-weight-regular;

    &:hover {
      opacity: $opacity-hover;
    }

    &:global(.router-link-active) {
      text-decoration: underline;
      font-weight: $font-weight-semibold;
    }
  }

  // Footer variant
  &--footer {
    font-family: $font-serif;
    font-size: $font-size-footer-social;
    font-weight: $font-weight-regular;
    line-height: 1.5;
    color: $dark-01;
    margin-bottom: 1.5rem;
    margin-top: auto;

    &:hover {
      opacity: $opacity-hover;
    }
  }

  &__external-icon {
    font-size: 0.875em;
    opacity: 0.7;
  }
}
</style>
