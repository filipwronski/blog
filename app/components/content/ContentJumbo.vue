<script setup lang="ts">
/**
 * Hero/Jumbo section component for homepage
 * Margin-top: 10rem (desktop), 6.75rem (mobile)
 * Button gap: 1rem (mobile: flex-direction column)
 *
 * @component ContentJumbo
 * @example
 * <ContentJumbo>
 *   <template #default>
 *     <TypoHeading :level="1" variant="title-1">
 *       Welcome to the Blog
 *     </TypoHeading>
 *     <TypoText variant="text-1">
 *       Discover amazing content about web development
 *     </TypoText>
 *   </template>
 *   <template #actions>
 *     <UiButton variant="full" to="/blog">Read Blog</UiButton>
 *     <UiButton variant="outline" to="/about">Learn More</UiButton>
 *   </template>
 * </ContentJumbo>
 */

interface ContentJumboProps {
  /**
   * Background image source
   */
  backgroundImage?: string

  /**
   * Custom CSS class
   */
  class?: string

  /**
   * Center align content
   * @default false
   */
  centered?: boolean
}

const props = withDefaults(defineProps<ContentJumboProps>(), {
  centered: false,
})

const computedClasses = computed(() => {
  const classes: string[] = ['content-jumbo']

  if (props.centered) {
    classes.push('content-jumbo--centered')
  }

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

const computedStyles = computed(() => {
  const styles: Record<string, string> = {}

  if (props.backgroundImage) {
    styles.backgroundImage = `url(${props.backgroundImage})`
  }

  return styles
})
</script>

<template>
  <section
    :class="computedClasses"
    :style="computedStyles"
  >
    <AppContainer>
      <div class="content-jumbo__content">
        <!-- Main content slot -->
        <div class="content-jumbo__text">
          <slot />
        </div>

        <!-- Action buttons slot -->
        <div
          v-if="$slots.actions"
          class="content-jumbo__actions"
        >
          <slot name="actions" />
        </div>
      </div>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
.content-jumbo {
  margin-top: $spacing-jumbo-top-desktop;
  position: relative;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  @include mobile {
    margin-top: $spacing-jumbo-top-mobile;
  }

  // Overlay for background images
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(
      to bottom,
      rgba($cream-01, 0.9),
      rgba($cream-01, 0.7)
    );
    pointer-events: none;
  }

  &__content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 3rem 0;

    @include mobile {
      gap: 1.5rem;
      padding: 2rem 0;
    }
  }

  &__text {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;

    @include mobile {
      gap: 1rem;
    }

    // Remove margins from typography components inside
    :deep(h1),
    :deep(h2),
    :deep(p) {
      margin: 0;
    }
  }

  &__actions {
    display: flex;
    gap: $gap-jumbo-buttons;
    flex-wrap: wrap;

    @include mobile {
      flex-direction: column;
      gap: 1rem;
    }
  }

  // Centered variant
  &--centered {
    .content-jumbo__content {
      align-items: center;
      text-align: center;
    }

    .content-jumbo__actions {
      justify-content: center;

      @include mobile {
        width: 100%;
      }
    }
  }
}
</style>
