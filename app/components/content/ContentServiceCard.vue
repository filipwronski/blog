<script setup lang="ts">
/**
 * Service card component with image and hover effects
 * Width: 360px (desktop), 90vw (mobile)
 * Border-radius (image): 0.75rem, hover opacity: 0.7
 *
 * @component ContentServiceCard
 * @example
 * <ContentServiceCard
 *   title="Web Development"
 *   description="Custom web applications"
 *   image-src="/services/web-dev.jpg"
 *   to="/services/web-development"
 * />
 */

interface ContentServiceCardProps {
  /**
   * Service title
   */
  title: string

  /**
   * Service description
   */
  description?: string

  /**
   * Image source
   */
  imageSrc: string

  /**
   * Image alt text
   */
  imageAlt?: string

  /**
   * Link destination
   */
  to?: string

  /**
   * Card width override
   */
  width?: string

  /**
   * Custom CSS class
   */
  class?: string
}

const props = defineProps<ContentServiceCardProps>()

const computedClasses = computed(() => {
  const classes: string[] = ['content-service-card']

  if (props.to) {
    classes.push('content-service-card--clickable')
  }

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

const computedStyles = computed(() => {
  const styles: Record<string, string> = {}

  if (props.width) {
    styles.width = props.width
  }

  return styles
})

const wrapperComponent = computed(() => {
  return props.to ? resolveComponent('NuxtLink') : 'div'
})
</script>

<template>
  <component
    :is="wrapperComponent"
    :to="to"
    :class="computedClasses"
    :style="computedStyles"
  >
    <!-- Image -->
    <div class="content-service-card__image-wrapper">
      <NuxtImg
        :src="imageSrc"
        :alt="imageAlt || title"
        class="content-service-card__image"
        format="webp"
        quality="80"
        loading="lazy"
      />
    </div>

    <!-- Content -->
    <div class="content-service-card__content">
      <h3 class="content-service-card__title title-3">
        {{ title }}
      </h3>
      <p
        v-if="description"
        class="content-service-card__description text-3"
      >
        {{ description }}
      </p>
    </div>
  </component>
</template>

<style lang="scss" scoped>
.content-service-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: $service-card-width-desktop;
  transition: $transition-service-card;
  text-decoration: none;
  color: inherit;

  @include mobile {
    max-width: $service-card-width-mobile;
  }

  &--clickable {
    cursor: pointer;

    &:hover {
      opacity: 0.7;

      .content-service-card__image {
        transform: scale(1.05);
      }
    }
  }

  &__image-wrapper {
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    border-radius: $border-radius-image;
    background: $light-01;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    transition: transform 0.3s ease;
  }

  &__content {
    padding: 1rem 0;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  &__title {
    margin: 0;
    color: $dark-01;
  }

  &__description {
    margin: 0;
    color: $dark-02;
  }
}
</style>
