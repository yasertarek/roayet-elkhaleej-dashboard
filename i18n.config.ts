export default defineI18nConfig(() => ({
    legacy: false,
    locale: 'ar',
    baseUrl: 'https://roayet-elkhaleej.com/',
    detectBrowserLanguage: false,
    messages: {
      en: {
        welcome: 'Welcome'
      },
      ar: {
        welcome: 'مرحبا'
      }
    }
  }))
  