<script setup lang="ts">
import type { ButtonVariant, ButtonSize, ButtonType } from '~/types/components'

/**
 * Button component with Cutmakers styling
 *
 * @component UiButton
 * @example
 * <UiButton variant="full">Click me</UiButton>
 * <UiButton variant="outline" icon-right="arrow-right" to="/about">Learn more</UiButton>
 */

interface UiButtonProps {
  /**
   * Button visual variant
   * @default 'full'
   */
  variant?: ButtonVariant

  /**
   * Button size
   * @default 'default'
   */
  size?: ButtonSize

  /**
   * Button HTML type attribute
   * @default 'button'
   */
  type?: ButtonType

  /**
   * Link destination (renders as NuxtLink if provided)
   */
  to?: string

  /**
   * External link (opens in new tab)
   */
  external?: boolean

  /**
   * Disabled state
   */
  disabled?: boolean

  /**
   * Loading state (shows spinner)
   */
  loading?: boolean

  /**
   * Icon component/name to show on the left
   */
  iconLeft?: string

  /**
   * Icon component/name to show on the right
   */
  iconRight?: string

  /**
   * Custom CSS class
   */
  class?: string
}

const props = withDefaults(defineProps<UiButtonProps>(), {
  variant: 'full',
  size: 'default',
  type: 'button',
  external: false,
  disabled: false,
  loading: false,
})

const emit = defineEmits<{
  /**
   * Emitted when button is clicked
   */
  click: [event: MouseEvent]
}>()

// Determine which component to render (button vs NuxtLink)
const componentTag = computed(() => {
  return props.to ? resolveComponent('NuxtLink') : 'button'
})

// Computed classes
const computedClasses = computed(() => {
  const classes = ['ui-button']

  // Variant
  classes.push(`ui-button--${props.variant}`)

  // Size
  if (props.size !== 'default') {
    classes.push(`ui-button--${props.size}`)
  }

  // States
  if (props.disabled || props.loading) {
    classes.push('ui-button--disabled')
  }

  if (props.loading) {
    classes.push('ui-button--loading')
  }

  // Custom class
  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

// Handle click
const handleClick = (event: MouseEvent) => {
  if (props.disabled || props.loading) {
    event.preventDefault()
    return
  }

  emit('click', event)
}

// Link props for NuxtLink
const linkProps = computed(() => {
  if (!props.to) return {}

  return {
    to: props.to,
    target: props.external ? '_blank' : undefined,
    rel: props.external ? 'noopener noreferrer' : undefined,
  }
})
</script>

<template>
  <component
    :is="componentTag"
    v-bind="to ? linkProps : {}"
    :type="to ? undefined : type"
    :disabled="disabled || loading"
    :class="computedClasses"
    @click="handleClick"
  >
    <!-- Left icon slot -->
    <span
      v-if="iconLeft || $slots.iconLeft"
      class="ui-button__icon ui-button__icon--left"
    >
      <slot name="iconLeft">
        {{ iconLeft }}
      </slot>
    </span>

    <!-- Main content -->
    <span
      v-if="$slots.default"
      class="ui-button__content"
    >
      <slot />
    </span>

    <!-- Right icon slot -->
    <span
      v-if="iconRight || $slots.iconRight"
      class="ui-button__icon ui-button__icon--right"
    >
      <slot name="iconRight">
        {{ iconRight }}
      </slot>
    </span>

    <!-- Loading spinner -->
    <span
      v-if="loading"
      class="ui-button__loader"
      aria-hidden="true"
    >
      <span class="ui-button__spinner" />
    </span>
  </component>
</template>

<style lang="scss" scoped>
.ui-button {
  @include button-base;

  // Variants
  &--full {
    background: $green-01;
    color: $on-accent;
    gap: $gap-button-icon;

    &:hover:not(.ui-button--disabled) {
      background: $green-02;
    }

    @include mobile {
      &.ui-button--header {
        max-height: $button-height-mobile-header;
      }
    }
  }

  &--outline {
    background: transparent;
    color: $dark-01;
    border: 1px solid var(--border-strong);

    &:hover:not(.ui-button--disabled) {
      border-color: $dark-01;
      background: transparent;
    }
  }

  // Sizes
  &--small {
    height: 2.5rem;
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
  }

  &--large {
    height: 3.5rem;
    padding: 1rem 2rem;
    font-size: 1.125rem;
  }

  // States
  &--disabled {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }

  &--loading {
    position: relative;

    .ui-button__content,
    .ui-button__icon {
      opacity: 0.5;
    }
  }

  // Icon styling
  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;

    &--left {
      margin-right: 0.25rem;
    }

    &--right {
      margin-left: 0.25rem;
    }
  }

  // Content wrapper
  &__content {
    display: flex;
    align-items: center;
  }

  // Loading spinner
  &__loader {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__spinner {
    width: 1rem;
    height: 1rem;
    border: 2px solid transparent;
    border-top-color: currentColor;
    border-radius: 50%;
    animation: spin 0.6s linear infinite;
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
