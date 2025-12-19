<script setup lang="ts">
/**
 * Blockquote component with Cutmakers styling
 *
 * @component TypoQuote
 * @example
 * <TypoQuote>
 *   This is a profound quote from someone important.
 * </TypoQuote>
 *
 * <TypoQuote author="Albert Einstein" source="1955">
 *   Imagination is more important than knowledge.
 * </TypoQuote>
 */

interface TypoQuoteProps {
  /**
   * Quote author name
   */
  author?: string

  /**
   * Source or citation (year, book, etc.)
   */
  source?: string

  /**
   * Custom CSS class
   */
  class?: string
}

const props = defineProps<TypoQuoteProps>()

const computedClasses = computed(() => {
  const classes: string[] = ['typo-quote']

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

const hasFooter = computed(() => {
  return !!(props.author || props.source || slots.footer)
})

const slots = useSlots()
</script>

<template>
  <blockquote :class="computedClasses">
    <div class="typo-quote__content">
      <slot />
    </div>

    <footer
      v-if="hasFooter"
      class="typo-quote__footer"
    >
      <slot name="footer">
        <cite
          v-if="author"
          class="typo-quote__author"
        >{{ author }}</cite>
        <span
          v-if="author && source"
          class="typo-quote__separator"
        >—</span>
        <span
          v-if="source"
          class="typo-quote__source"
        >{{ source }}</span>
      </slot>
    </footer>
  </blockquote>
</template>

<style lang="scss" scoped>
.typo-quote {
  position: relative;
  margin: 2rem 0;
  padding: 1.5rem 1.5rem 1.5rem 2.5rem;
  border-left: 4px solid $green-01;
  background: rgba($light-01, 0.5);
  font-family: $font-serif;
  font-style: italic;
  color: $dark-01;

  @include mobile {
    margin: 1.5rem 0;
    padding: 1rem 1rem 1rem 1.5rem;
  }

  // Quote marks (pseudo-element)
  &::before {
    content: '"';
    position: absolute;
    top: 0.5rem;
    left: 0.75rem;
    font-family: $font-serif;
    font-size: 3rem;
    line-height: 1;
    color: $green-01;
    opacity: 0.3;

    @include mobile {
      font-size: 2rem;
      top: 0.25rem;
      left: 0.5rem;
    }
  }

  &__content {
    font-size: 1.125rem;
    line-height: 1.75;
    margin: 0;

    @include mobile {
      font-size: 1rem;
    }

    // Remove margin from first and last children
    > :first-child {
      margin-top: 0;
    }

    > :last-child {
      margin-bottom: 0;
    }

    // Style paragraphs inside quote
    p {
      margin: 0.75rem 0;

      &:first-child {
        margin-top: 0;
      }

      &:last-child {
        margin-bottom: 0;
      }
    }
  }

  &__footer {
    margin-top: 1rem;
    font-style: normal;
    font-family: $font-primary;
    font-size: 0.875rem;
    color: $dark-02;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  &__author {
    font-style: normal;
    font-weight: $font-weight-semibold;
    color: $dark-01;
  }

  &__separator {
    color: $dark-02;
  }

  &__source {
    color: $dark-02;
  }
}
</style>
