<script setup lang="ts">
import type { CardData } from '~/types/common'

/**
 * Reusable content card component for blog posts and services
 * Border-radius: 0.75rem, hover opacity: 0.7
 *
 * @component ContentCard
 * @example
 * <ContentCard
 *   title="Blog Post Title"
 *   description="Post excerpt..."
 *   image-src="/post-image.jpg"
 *   image-alt="Post image"
 *   to="/blog/post-slug"
 *   date="2024-01-15"
 *   :tags="['Vue', 'Nuxt']"
 * />
 */

interface ContentCardProps {
  /**
   * Card title
   */
  title: string

  /**
   * Card description/excerpt
   */
  description?: string

  /**
   * Image source URL
   */
  imageSrc?: string

  /**
   * Image alt text
   */
  imageAlt?: string

  /**
   * Link destination
   */
  to?: string

  /**
   * Post date (for blog cards)
   */
  date?: string | Date

  /**
   * Tags/categories
   */
  tags?: string[]

  /**
   * Custom CSS class
   */
  class?: string

  /**
   * Show read time (in minutes)
   */
  readTime?: number
}

const props = defineProps<ContentCardProps>()

const computedClasses = computed(() => {
  const classes: string[] = ['content-card']

  if (props.to) {
    classes.push('content-card--clickable')
  }

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

// Format date
const formattedDate = computed(() => {
  if (!props.date) return null

  const dateObj = typeof props.date === 'string' ? new Date(props.date) : props.date

  return dateObj.toLocaleDateString('pl-PL', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
})

// Card wrapper component (NuxtLink or div)
const wrapperComponent = computed(() => {
  return props.to ? resolveComponent('NuxtLink') : 'div'
})
</script>

<template>
  <component
    :is="wrapperComponent"
    :to="to"
    :class="computedClasses"
  >
    <!-- Image -->
    <div
      v-if="imageSrc"
      class="content-card__image-wrapper"
    >
      <NuxtImg
        :src="imageSrc"
        :alt="imageAlt || title"
        class="content-card__image"
        format="webp"
        quality="80"
        loading="lazy"
      />
    </div>

    <!-- Content -->
    <div class="content-card__content">
      <!-- Meta (date, read time) -->
      <div
        v-if="date || readTime"
        class="content-card__meta"
      >
        <time
          v-if="date"
          :datetime="typeof date === 'string' ? date : date.toISOString()"
        >
          {{ formattedDate }}
        </time>
        <span
          v-if="date && readTime"
          class="content-card__separator"
        >•</span>
        <span v-if="readTime">{{ readTime }} min czytania</span>
      </div>

      <!-- Title -->
      <h3 class="content-card__title title-3">
        {{ title }}
      </h3>

      <!-- Description -->
      <p
        v-if="description"
        class="content-card__description text-3"
      >
        {{ description }}
      </p>

      <!-- Tags -->
      <div
        v-if="tags && tags.length"
        class="content-card__tags"
      >
        <span
          v-for="tag in tags"
          :key="tag"
          class="content-card__tag"
        >
          {{ tag }}
        </span>
      </div>
    </div>
  </component>
</template>

<style lang="scss" scoped>
.content-card {
  display: flex;
  flex-direction: column;
  background: $white;
  border-radius: $border-radius-image;
  overflow: hidden;
  border: 1px solid var(--border);
  transition: transform var(--dur-slow) var(--ease-spring), border-color var(--dur-fast), background var(--dur-fast);
  text-decoration: none;
  color: inherit;

  &--clickable {
    cursor: pointer;

    &:hover {
      transform: translateY(-4px);
      border-color: var(--border-strong);
      background: $surface-2;
    }

    &:active {
      transform: scale(var(--scale-press));
    }
  }

  &__image-wrapper {
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: $light-01;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
  }

  &__content {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    flex: 1;
  }

  &__meta {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font: 400 var(--fs-mono-chip) / 1 $font-mono;
    letter-spacing: var(--ls-mono-chip);
    text-transform: uppercase;
    color: $text-faint;
  }

  &__separator {
    color: $dark-02;
  }

  &__title {
    margin: 0;
    color: $dark-01;
  }

  &__description {
    margin: 0;
    color: $dark-02;
    line-height: 1.6;
  }

  &__tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: auto;
  }

  &__tag {
    display: inline-block;
    padding: 0.25rem 0.75rem;
    border: 1px solid var(--border);
    color: $dark-02;
    font: 400 var(--fs-mono-chip) / 1 $font-mono;
    padding: 0.5rem 0.75rem;
    border-radius: var(--r-xs);
    text-transform: uppercase;
    letter-spacing: var(--ls-mono-chip);
  }
}
</style>
