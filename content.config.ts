import { defineContentConfig, defineCollection, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: '**',
      schema: z.object({
        date: z.string().optional(),
        category: z.string().optional(),
        tags: z.array(z.string()).optional(),
        author: z.string().optional(),
        reviewer: z.string().optional(),
        image: z.string().optional(),
        readingTime: z.union([z.string(), z.number()]).optional(),
        cta: z
          .object({
            title: z.string().optional(),
            description: z.string().optional(),
            button: z.string().optional(),
            link: z.string().optional(),
          })
          .optional(),
      }),
    }),
  },
})
