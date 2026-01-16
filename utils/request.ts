import { useAuthStore } from '~/store/auth'

export const authenticatedFetch = async (url, options = {}) => {
  const authStore = useAuthStore()
  
  if (!options.headers) {
    options.headers = {}
  }
  
  options.headers['Authorization'] = `Bearer ${authStore.token}`

  const response = await fetch(url, options)
  return response
}
