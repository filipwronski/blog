<script setup lang="ts">
/**
 * Code block and inline code component
 * Integrates with Nuxt Content's syntax highlighting
 *
 * @component TypoCode
 * @example
 * <TypoCode inline>const foo = 'bar'</TypoCode>
 * <TypoCode language="typescript">
 *   function hello() {
 *     console.log('Hello!')
 *   }
 * </TypoCode>
 */

interface TypoCodeProps {
  /**
   * Render as inline code (uses <code> instead of <pre><code>)
   * @default false
   */
  inline?: boolean

  /**
   * Programming language for syntax highlighting
   * Used with Nuxt Content's highlighter
   */
  language?: string

  /**
   * Custom CSS class
   */
  class?: string

  /**
   * Filename to display (for code blocks)
   */
  filename?: string
}

const props = withDefaults(defineProps<TypoCodeProps>(), {
  inline: false,
})

const computedClasses = computed(() => {
  const classes: string[] = ['typo-code']

  if (props.inline) {
    classes.push('typo-code--inline')
  }
  else {
    classes.push('typo-code--block')
  }

  if (props.class) {
    classes.push(props.class)
  }

  return classes.join(' ')
})

const codeClasses = computed(() => {
  const classes: string[] = []

  if (props.language) {
    classes.push(`language-${props.language}`)
  }

  return classes.join(' ')
})
</script>

<template>
  <!-- Inline code -->
  <code
    v-if="inline"
    :class="computedClasses"
  >
    <slot />
  </code>

  <!-- Block code -->
  <div
    v-else
    class="typo-code-wrapper"
  >
    <!-- Optional filename header -->
    <div
      v-if="filename"
      class="typo-code__filename"
    >
      {{ filename }}
    </div>

    <pre :class="computedClasses"><code :class="codeClasses"><slot /></code></pre>
  </div>
</template>

<style lang="scss" scoped>
.typo-code-wrapper {
  position: relative;
  margin: 1.5rem 0;
}

.typo-code__filename {
  background: $white;
  color: $dark-02;
  border: 1px solid var(--border);
  border-bottom: 0;
  padding: 0.5rem 1rem;
  font-size: var(--fs-mono-chip);
  text-transform: uppercase;
  letter-spacing: var(--ls-mono-chip);
  font-family: $font-mono;
  font-weight: 400;
  border-top-left-radius: $border-radius-button;
  border-top-right-radius: $border-radius-button;
}

.typo-code {
  font-family: $font-mono;
  letter-spacing: var(--ls-code);

  // Inline code
  &--inline {
    background: $white;
    border: 1px solid var(--border);
    color: $dark-01;
    padding: 0.1em 0.35em;
    border-radius: var(--r-xs);
    font-size: 0.9em;
    font-weight: 400;
  }

  // Block code
  &--block {
    display: block;
    background: var(--surface-code);
    border: 1px solid var(--border);
    color: $dark-01;
    padding: 1.5rem;
    border-radius: $border-radius-button;
    overflow-x: auto;
    line-height: 1.6;
    font-size: 0.875rem;

    code {
      background: transparent;
      color: inherit;
      padding: 0;
      font-size: inherit;
      line-height: inherit;
    }
  }
}

// When filename is present, remove top border radius from pre
.typo-code__filename + pre {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  margin-top: 0;
}

// Scrollbar styling for code blocks
.typo-code--block {
  &::-webkit-scrollbar {
    height: 8px;
  }

  &::-webkit-scrollbar-track {
    background: rgba($dark-01, 0.1);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: rgba($dark-01, 0.3);
    border-radius: 4px;

    &:hover {
      background: rgba($dark-01, 0.5);
    }
  }
}
</style>
