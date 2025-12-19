// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  modules: ['@nuxt/content', '@nuxt/image', '@nuxtjs/fontaine'],

  // Components configuration
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  devtools: { enabled: true },

  // SEO optimization
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: {
        lang: 'pl',
      },
      meta: [{ name: 'robots', content: 'noindex, nofollow' }],
    },
  },

  // Global CSS
  css: ['@/assets/styles/global.scss'],

  // Content module configuration
  content: {
    highlight: {
      theme: 'github-dark',
      preload: ['javascript', 'typescript', 'vue', 'bash'],
    },
    markdown: {
      toc: {
        depth: 3,
        searchDepth: 3,
      },
    },
  },

  // Określamy katalog źródłowy dla całej aplikacji
  srcDir: 'app/',

  // Performance optimizations
  experimental: {
    payloadExtraction: false,
  },
  compatibilityDate: '2024-11-01',

  // Optymalizacja dla Core Web Vitals
  nitro: {
    preset: 'static',
    compressPublicAssets: true,
    prerender: {
      autoSubfolderIndex: false,
    },
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "@/assets/styles/_variables.scss" as *;
            @use "@/assets/styles/_mixins.scss" as *;
          `,
        },
      },
    },
    build: {
      cssCodeSplit: true,
    },
  },

  // Fontaine configuration - generates font fallbacks to prevent layout shift
  // Note: Using Google Fonts, so fontaine will use fallback metrics only
  fontMetrics: {
    fonts: [
      'Rethink Sans',
      'Castoro',
    ],
  },

  // Image optimization
  image: {
    format: ['webp', 'avif'],
    quality: 80,
  },
})
