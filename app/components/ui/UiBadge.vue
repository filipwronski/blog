<script setup lang="ts">
import type { BadgeVariant, BadgeSize } from '~/types/components'

/**
 * Badge/Tag component for categories, labels
 *
 * @component UiBadge
 * @example
 * <UiBadge>Featured</UiBadge>
 * <UiBadge variant="green" size="small">New</UiBadge>
 * <UiBadge clickable @click="handleClick">Click me</UiBadge>
 */

interface UiBadgeProps {
  /**
   * Badge text/label
   */
  label?: string

  /**
   * Color variant
   * @default 'default'
   */
  variant?: BadgeVariant

  /**
   * Size variant
   * @default 'default'
   */
  size?: BadgeSize

  /**
   * Clickable badge (shows pointer cursor)
   * @default false
   */
  clickable?: boolean

  /**
   * Custom CSS class
   */
  class?: string
}

const props = withDefaults(defineProps<UiBadgeProps>(), {
  variant: 'default',
  size: 'default',
  clickable: false,
})

const emit = defineEmits<{
  /**
   * Emitted when badge is clicked (only if clickable=true)
   */
  click: [event: MouseEvent]
}>()

const computedClasses = computed(() => {
  const classes: string[] = ['ui-badge']

  classes.push(`ui-badge--${props.variant}`)
  classes.push(`ui-badge--${props.size}`)

  if (props.clickable) {
    classes.push('ui-badge--clickable')
  }

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

const handleClick = (event: MouseEvent) => {
  if (props.clickable) {
    emit('click', event)
  }
}
</script>

<template>
  <span
    :class="computedClasses"
    @click="handleClick"
  >
    <slot>{{ label }}</slot>
  </span>
</template>

<style lang="scss" scoped>
.ui-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.25rem 0.75rem;
  border-radius: var(--r-xs);
  font-family: $font-mono;
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: var(--ls-mono-chip);
  white-space: nowrap;
  transition: all 0.2s ease;

  // Variants
  &--default {
    background: transparent;
    border: 1px solid var(--border);
    color: $dark-02;
  }

  &--green {
    background: transparent;
    border: 1px solid $green-01;
    color: $green-01;
  }

  &--dark {
    background: $green-01;
    color: $on-accent;
  }

  // Sizes
  &--small {
    font-size: 0.625rem;
    padding: 0.125rem 0.5rem;
  }

  &--default {
    font-size: 0.75rem;
    padding: 0.25rem 0.75rem;
  }

  &--large {
    font-size: 0.875rem;
    padding: 0.375rem 1rem;
  }

  // Clickable state
  &--clickable {
    cursor: pointer;

    &:hover {
      transform: scale(var(--scale-hover));
      border-color: var(--border-strong);
    }

    &:active {
      transform: translateY(0);
    }
  }
}
</style>
