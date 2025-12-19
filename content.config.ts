import { defineContentConfig, defineCollection } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**',
    }),
  },

  // Prose configuration for better styling
  prose: {
    // Override default components with custom ones
    p: 'ProseP',
    h1: 'ProseH1',
    h2: 'ProseH2',
    h3: 'ProseH3',
    ul: 'ProseUl',
    ol: 'ProseOl',
    li: 'ProseLi',
    a: 'ProseA',
    blockquote: 'ProseBlockquote',
    code: 'ProseCode',
    pre: 'ProsePre',
    em: 'ProseEm',
    strong: 'ProseStrong',
    hr: 'ProseHr',
  },
})
