export const useWebsiteStore = defineStore('websiteStore', {
  state: (): WebsiteStoreState => ({
    name: '',
    description: '',
    recentBlogs: null,
    featBlogs: null,
    recentServices: null,
    featServices: null,
    navbar: null,
    dashboardPageName: '',
    languages: null,
    sections: null,
    cats: null,
    dashboardSidebar: true
  }),
  actions: {
    // since we rely on `this`, we cannot use an arrow function
    setHomeData(data: AppConfig) {
      this.navbar = data?.navbar;
      this.languages = data?.languages;
      this.phones = data?.phones || null;
      this.cats =
        data?.cats.data ? data?.cats.data?.map((catItem) => ({
          label: catItem.name,
          value: catItem.id,
        })) || null : null;
    },
    async fetchWebsiteData() {
      const token = useCookie("token");
      const config = useRuntimeConfig();
      try {
        const BASE_URL = config.public.apiBaseUrl;
        console.log('Fetching website data from:', config.public);
        const data = await $fetch('app-config', {
          method: 'get',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token.value}`},
          baseURL: BASE_URL,
        });
        // console.log('website data fetched:', data);
        const appConfig = data;
        this.setHomeData(appConfig);
        // this.setHomeData(data);
      } catch (error) {
        console.error('Error fetching website data:', error);
      }
    }
  },
})
