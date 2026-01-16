// stores/auth.ts
import { defineStore } from 'pinia'
import { useRuntimeConfig } from '#imports' // Correct import in Nuxt 3


interface User {
  id: number
  name: string
  email: string
  role: string | null
  emailVerfiedAt: string | null
  profilePicture: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    authenticated: false,
    loading: false,
    user: null as User | null,
    logoutLoading: false
  }),

  actions: {
    async authenticateUser(payload: UserPayloadInterface) {
      const BASE_URL = useRuntimeConfig().public.apiBaseUrl;
      const data: any = await $fetch('login', {
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        baseURL: BASE_URL,
      });
      if (data.token) {
        const token = useCookie("token");
; // useConsentCookie new hook in nuxt 3
        token.value = data?.token; // set token to cookie
        this.authenticated = true; // set authenticated  state value to true
      }
    },
    async authenticateAdmin({ email, password }: UserPayloadInterface) {
      const BASE_URL = useRuntimeConfig().public.apiBaseUrl;
      const data: any = await $fetch(`${BASE_URL}admin/login`, {
        method: 'post',
        headers: { 'Content-Type': 'application/json' },
        body: {
          email,
          password,
        },
      });
      if (data.token) {
        const token = useCookie("token");
; // useConsentCookie new hook in nuxt 3
        token.value = data?.token; // set token to cookie
        this.authenticated = true; // set authenticated  state value to true
      }
    },
    // Inside actions of your auth store
    async getUserData() {
      const config = useRuntimeConfig()
      const apiBaseUrl = config.public.apiBaseUrl
      const token = useCookie("token");
      const router = useRouter();
;

      this.loading = true

      try {
        const response = await $fetch<{ data: User }>('user', {
          method: 'GET',
          baseURL: apiBaseUrl,
          headers: {
            "Authorization": `Bearer ${token.value}`,
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          // optionally add headers if you’re using tokens
        })

        this.user = response.data
        this.authenticated = true
      } catch (error) {
        console.error('Failed to fetch user data:', error);
        this.authenticated = false;
        this.user = null;
        // redirect to login page if fetching user data fails
        token.value = null; // Clear the cookie
        // return navigateTo('/login');
        // throw showError({
        //   statusCode: 403,
        //   message: 'Access Forbidden',
        //   fatal: true
        // })
        router.replace('/login');
      } finally {
        this.loading = false
      }
    },

    async logout() {
      const config = useRuntimeConfig();
      const apiBaseUrl = config.public.apiBaseUrl;
      const token = useCookie("token");
      const router = useRouter();
      this.logoutLoading = true;
      try {
        const res = await $fetch('logout', {
          method: 'POST',
          baseURL: apiBaseUrl,
          headers: {
            "Authorization": `Bearer ${token.value}`
          }
        })
        this.authenticated = false
        this.user = null
        token.value = null; // Clear the cookie
        router.replace('/');
      } catch (error) {
        console.error('error during logout: ', error);
      } finally {
        this.logoutLoading = false;
      }
    },
    async logoutAdmin() {
      const config = useRuntimeConfig();
      const apiBaseUrl = config.public.apiBaseUrl;
      const token = useCookie("token");
;
      this.logoutLoading = true;
      try {
        const res = await $fetch('admin/logout', {
          method: 'POST',
          baseURL: apiBaseUrl,
          headers: {
            "Authorization": `Bearer ${token.value}`
          }
        })
        this.authenticated = false
        this.user = null
        token.value = null; // Clear the cookie
      } catch (error) {
        console.error('error during logout: ', error);
      } finally {
        this.logoutLoading = false;
      }
    },
  },
})
