// composables/useFetchData.js

export const useFetchData = async (url, options = {}) => {
  const config = useRuntimeConfig()
  const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
    'Language-Code': 'ar',
    ...options.headers,
    // Add default Authorization header if you have one
    // 'Authorization': `Bearer ${config.apiToken}`
  }

  const response = await fetch(`${config.public.apiBaseUrl}${url}`, {
    ...options,
    headers
  })

  if (!response.ok) {
    throw new Error(`An error occurred while fetching ${url}`)
  }

  return await response.json()
}
