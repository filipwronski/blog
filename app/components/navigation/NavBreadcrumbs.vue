<script setup lang="ts">
import type { BreadcrumbItem } from '~/types/common'
import { IconHome, IconChevronRight } from '@tabler/icons-vue'

/**
 * Breadcrumb navigation component with SEO structured data
 * Font-size: 14px, uppercase, letter-spacing: 0.1rem, opacity: 0.7
 *
 * @component NavBreadcrumbs
 * @example
 * <NavBreadcrumbs :items="[
 *   { label: 'Home', path: '/' },
 *   { label: 'Blog', path: '/blog' },
 *   { label: 'Article Title' }
 * ]" />
 */

interface NavBreadcrumbsProps {
  /**
   * Array of breadcrumb items
   */
  items: BreadcrumbItem[]

  /**
   * Show home icon for first item
   * @default true
   */
  showHome?: boolean

  /**
   * Separator between items
   * @default 'chevron' (icon) or custom string
   */
  separator?: string

  /**
   * Custom CSS class
   */
  class?: string
}

const props = withDefaults(defineProps<NavBreadcrumbsProps>(), {
  showHome: true,
  separator: 'chevron',
})

const computedClasses = computed(() => {
  const classes: string[] = ['nav-breadcrumbs']

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

// Generate structured data for SEO using useHead
const structuredData = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  'itemListElement': props.items.map((item, index) => ({
    '@type': 'ListItem',
    'position': index + 1,
    'name': item.label,
    ...(item.path && { item: item.path }),
  })),
}))

// Inject structured data into head
useHead({
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify(structuredData.value),
    },
  ],
})
</script>

<template>
  <nav
    :class="computedClasses"
    aria-label="Breadcrumb"
  >
    <ol class="nav-breadcrumbs__list">
      <li
        v-for="(item, index) in items"
        :key="index"
        class="nav-breadcrumbs__item"
        :class="{ 'nav-breadcrumbs__item--current': index === items.length - 1 }"
      >
        <!-- Link items -->
        <NuxtLink
          v-if="item.path"
          :to="item.path"
          class="nav-breadcrumbs__link"
        >
          <!-- Home icon for first item -->
          <IconHome
            v-if="index === 0 && showHome"
            class="nav-breadcrumbs__home-icon"
            :size="16"
            :stroke-width="2"
          />
          <span v-else>{{ item.label }}</span>
        </NuxtLink>

        <!-- Current page (no link) -->
        <span
          v-else
          class="nav-breadcrumbs__text"
          :aria-current="index === items.length - 1 ? 'page' : undefined"
        >
          {{ item.label }}
        </span>

        <!-- Separator (not after last item) -->
        <span
          v-if="index < items.length - 1"
          class="nav-breadcrumbs__separator"
          aria-hidden="true"
        >
          <IconChevronRight
            v-if="separator === 'chevron'"
            :size="14"
            :stroke-width="2"
          />
          <span v-else>{{ separator }}</span>
        </span>
      </li>
    </ol>
  </nav>
</template>

<style lang="scss" scoped>
.nav-breadcrumbs {
  padding: 1rem 0;
  box-shadow: $shadow-breadcrumbs;

  &__list {
    @include reset-list;
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: $font-size-breadcrumb;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.1rem;
  }

  &__link,
  &__text {
    display: flex;
    align-items: center;
    color: $black;
    opacity: $opacity-secondary-text;
    text-decoration: none;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 1;
    }
  }

  &__item--current &__text {
    opacity: 1;
    font-weight: $font-weight-semibold;
  }

  &__separator {
    color: $black;
    opacity: $opacity-secondary-text;
    user-select: none;
    display: flex;
    align-items: center;

    svg {
      display: block;
    }
  }

  &__home-icon {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
  }
}
</style>
