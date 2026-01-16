// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  ssr: true,
  modules: [// "@nuxt/content",
    // "@nuxtjs/i18n",
    "@pinia/nuxt", // "@nuxtjs/seo",
    "@nuxtjs/tailwindcss", "@nuxtjs/google-fonts", "@nuxt/image", "nuxt-viewport", "nuxt-gtag", "@vee-validate/nuxt", "nuxt-tiptap-editor", 'nuxt-security', 'nuxt-echarts', '@nuxt/icon', '@vueuse/nuxt', '@nuxtjs/color-mode','nuxt-schema-org', '@nuxtjs/robots'],

  icon: {
    serverBundle: {
      collections: ['material-symbols', 'mdi', 'tabler', 'humbleicons', 'solar', 'uil'] // <!--- this
    }
  },

  tiptap: {
    prefix: "Tiptap", //prefix for Tiptap imports, composables not included
  },

  colorMode: {
    preference: 'light', // default value of $colorMode.preference
    fallback: 'light', // fallback value if not system preference found
    hid: 'nuxt-color-mode-script',
    globalName: '__NUXT_COLOR_MODE__',
    componentName: 'ColorScheme',
    classPrefix: '',
    classSuffix: '-mode',
    storage: 'localStorage', // or 'sessionStorage' or 'cookie'
    storageKey: 'nuxt-color-mode'
  },

  security: {
    headers: {
      contentSecurityPolicy: {
        'img-src': ["'self'",
          'data:',
          'http://localhost:8000',
          "https://gvapi.tabreed-alkhaleej.com",
          'https://gvapi.tabreed-alkhaleej.com/storage',
          'http://roayet-elkhaleej.com/storage',
          'https://gulfvision.netlify.app/',
          'https://www.google.com',
          'https://www.googleadservices.com',
          'https://www.google.com.eg',],
      },
    },
  },

  echarts: {
    charts: ['BarChart', 'LineChart'],
    components: ['DatasetComponent', 'GridComponent', 'TooltipComponent'],
  },
  css: ['~/assets/css/main.css', '@/assets/css/ripple.css'],
  plugins: [
    '~/plugins/directives/ripple.ts'
  ],
  schemaOrg: {
    defaults: false
  },
  robots: {
    disallow: ['/**']
  },
  siteConfig: {
    url: 'https://roayet-elkhaleej.com',
    name: 'رؤية الخليج'
  },
  site: {
    url: 'https://roayet-elkhaleej.com',
    name: 'رؤية الخليج'
  },
  runtimeConfig: {
    public: {
      imgs: '/imgs/',
      apiBaseUrl: process.env.API_URL,
      storageBaseUrl: process.env.STORAGE_URL,
      webDomain: process.env.WEB_URL,
      // storageBaseUrl: 'https://gvapi.tabreed-alkhaleej.com/public/storage', // Default base URL
      // apiBaseUrl: 'https://gvapi.tabreed-alkhaleej.com/api', // Default base URL
      // webDomain: 'https://roayet-elkhaleej.com',
    }
  },
  nitro: {
    preset: 'node-server',
    prerender: {
      crawlLinks: true,
    },
  },
  app: {
    head: {
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      htmlAttrs: { lang: 'ar', dir: 'rtl' }, // Arabic
      // title: 'مدونتي',
      // meta: [
      //   { name: 'description', content: 'أفضل مدونة حول...' },
      //   { property: 'og:type', content: 'website' },
      //   { property: 'og:title', content: 'مدونتي' },
      //   { property: 'og:description', content: 'أفضل مدونة حول...' },
      //   { property: 'og:image', content: '/og-image.png' },
      // ],
      link: [{ rel: 'icon', type: 'image/ico', href: '/favicon.ico' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  gtag: {
    id: 'G-4W779CWC56',

  },

  googleFonts: {
    families: {
      Almarai: {
        wght: [300, 400, 700, 800],
      },
    },
    display: 'swap',
  },

  viewport: {
    breakpoints: {
      xs: 320,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
      '2xl': 1536,
    },

    defaultBreakpoints: {
      desktop: 'lg',
      mobile: 'xs',
      tablet: 'md',
    },

    fallbackBreakpoint: 'lg'
  },

  compatibilityDate: '2024-09-27',
})
