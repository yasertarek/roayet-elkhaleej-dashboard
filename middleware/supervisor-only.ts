import { storeToRefs } from 'pinia'
import { useAuthStore } from '~/store/auth'

export default defineNuxtRouteMiddleware(() => {
  const { user } = storeToRefs(useAuthStore())
  
  if (!user.value || user.value.role !== 'supervisor') {
    return navigateTo('/')
  }
})
