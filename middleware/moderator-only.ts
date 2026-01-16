import { storeToRefs } from 'pinia'
import { useAuthStore } from '~/store/auth'

export default defineNuxtRouteMiddleware(() => {
  const { user } = storeToRefs(useAuthStore())
  const allowed = ['moderator', 'supervisor']
  
  if (!user.value || !allowed.includes(user.value.role)) {
    return navigateTo('/')
  }
})
