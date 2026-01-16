// composables/useConsentCookie.ts
export function useConsentCookie<T = any>(name: string, options?: any) {
  const consent = useCookie('cookie_consent')
  
  if (consent.value !== 'accepted') {
    // If not consented → return a dummy reactive ref
    return ref(null) as Ref<T | null>
  }

  return useCookie<T>(name, options)
}
