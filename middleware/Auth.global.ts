// middleware/auth.global.ts
import { storeToRefs } from 'pinia'
import { useAuthStore } from '~/store/auth'

export default defineNuxtRouteMiddleware(async (to) => {
  const authStore = useAuthStore()
  const { authenticated, user } = storeToRefs(authStore)
  const token = useCookie("token");


  if (token.value) {
    authenticated.value = true

    // Fetch user if not already fetched
    if (!user.value) {
      try {
        await authStore.getUserData()
      } catch (error) {
        // console.error("Error fetching user data:", error);
        // console.log('#'.repeat(80));
        // console.error("Error fetching user data:", error.message);
        // Redirect to homepage
        // Redirect to login if not already there
        if (to.path !== '/login') {
          return navigateTo('/login')
        }
      }
    }
  }
})
