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
      meta: [
        { name: 'robots', content: 'index, follow' },
      ],
    },
  },

  // Global CSS
  css: ['@/assets/styles/tokens.css', '@/assets/styles/global.scss'],

  // Content module configuration
  content: {
    build: {
      markdown: {
        highlight: {
          theme: 'github-dark',
          langs: ['javascript', 'typescript', 'vue', 'bash'],
        },
        toc: {
          depth: 3,
          searchDepth: 3,
        },
      },
    },
  },

  // Runtime configuration for SEO
  runtimeConfig: {
    public: {
      siteUrl: 'http://localhost:3000',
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
      routes: [
        '/',
        '/blog',
        '/sitemap.xml',
        '/robots.txt',
        '/blog/category/design',
        '/blog/category/programming',
        '/blog/category/performance',
      ],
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
      'Geist',
      'Geist Mono',
    ],
  },

  // Image optimization
  image: {
    format: ['webp', 'avif'],
    quality: 80,
  },
})
