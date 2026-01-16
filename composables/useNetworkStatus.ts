import { ref, onMounted, onBeforeUnmount } from 'vue'

export function useNetworkStatus() {
  const isOnline = ref(true)
  const lastDisconnectedAt = ref<Date | null>(null)

  const updateStatus = () => {
    isOnline.value = navigator.onLine
    if (!navigator.onLine) {
      lastDisconnectedAt.value = new Date()
    }
  }

  const reconnect = () => {
    // You can retry API calls or trigger a refresh here
    // Example: refresh Nuxt data
    if (isOnline.value) {
      console.log('✅ Reconnected to the internet!')
      window.location.reload() // or use navigateTo('/some-route') if needed
    }
  }

  onMounted(() => {
    updateStatus()
    window.addEventListener('online', updateStatus)
    window.addEventListener('offline', updateStatus)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('online', updateStatus)
    window.removeEventListener('offline', updateStatus)
  })

  return { isOnline, lastDisconnectedAt, reconnect }
}
