<script setup lang="ts">
/**
 * Call-to-action section with 2-column grid
 * Grid: 3fr 2fr (desktop), 1fr (mobile)
 * Padding: 40px 0
 *
 * @component ContentBookVisit
 * @example
 * <ContentBookVisit
 *   title="Ready to start?"
 *   description="Get in touch with us today"
 *   primary-button-text="Contact Us"
 *   primary-button-to="/contact"
 *   secondary-button-text="Learn More"
 *   secondary-button-to="/about"
 * />
 */

interface ContentBookVisitProps {
  /**
   * Section title
   */
  title: string

  /**
   * Section description
   */
  description?: string

  /**
   * Primary button text
   */
  primaryButtonText?: string

  /**
   * Primary button link
   */
  primaryButtonTo?: string

  /**
   * Secondary button text
   */
  secondaryButtonText?: string

  /**
   * Secondary button link
   */
  secondaryButtonTo?: string

  /**
   * Custom CSS class
   */
  class?: string
}

const props = defineProps<ContentBookVisitProps>()

const computedClasses = computed(() => {
  const classes: string[] = ['content-book-visit']

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

const hasButtons = computed(() => {
  return !!(props.primaryButtonText || props.secondaryButtonText)
})
</script>

<template>
  <section :class="computedClasses">
    <AppContainer>
      <AppGrid
        columns="3fr 2fr"
        mobile-columns="1fr"
        gap="2rem"
        class="content-book-visit__grid"
      >
        <!-- Text content -->
        <div class="content-book-visit__content">
          <TypoHeading
            :level="2"
            variant="title-2"
            class="content-book-visit__title"
          >
            {{ title }}
          </TypoHeading>
          <TypoText
            v-if="description"
            variant="text-2"
            class="content-book-visit__description"
          >
            {{ description }}
          </TypoText>
        </div>

        <!-- Action buttons -->
        <div
          v-if="hasButtons"
          class="content-book-visit__actions"
        >
          <UiButton
            v-if="primaryButtonText"
            variant="full"
            :to="primaryButtonTo"
            class="content-book-visit__button"
          >
            {{ primaryButtonText }}
          </UiButton>
          <UiButton
            v-if="secondaryButtonText"
            variant="outline"
            :to="secondaryButtonTo"
            class="content-book-visit__button"
          >
            {{ secondaryButtonText }}
          </UiButton>
        </div>

        <!-- Custom action slot (overrides button props) -->
        <div
          v-if="$slots.actions"
          class="content-book-visit__actions"
        >
          <slot name="actions" />
        </div>
      </AppGrid>
    </AppContainer>
  </section>
</template>

<style lang="scss" scoped>
.content-book-visit {
  padding: $spacing-book-visit;
  background: $light-01;

  @include book-visit-mobile {
    padding: 2rem 0;
  }

  &__grid {
    align-items: center;

    @include book-visit-mobile {
      gap: 1.5rem;
    }
  }

  &__content {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  &__title {
    margin: 0;
  }

  &__description {
    margin: 0;
  }

  &__actions {
    display: flex;
    flex-direction: column;
    gap: $gap-book-visit-buttons;
    align-items: flex-start;

    @include mobile {
      width: 100%;

      .content-book-visit__button {
        width: 100%;
      }
    }
  }

  &__button {
    min-width: 200px;

    @include mobile {
      min-width: auto;
    }
  }
}
</style>
