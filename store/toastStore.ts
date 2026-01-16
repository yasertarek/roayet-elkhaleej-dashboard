// stores/toastStore.ts
import { defineStore } from 'pinia'

export const useToastStore = defineStore('toastStore', {
  state: () => ({
    toasts: [] as Array<{ id: number; message: string; type: string }>,
  }),
  actions: {
    addToast(message: string, type: string = 'info') {
      const id = Date.now()
      this.toasts.push({ id, message, type })
      setTimeout(() => this.removeToast(id), 3000) // Auto-remove after 3 seconds
    },
    removeToast(id: number) {
      this.toasts = this.toasts.filter((toast) => toast.id !== id)
    },
  },
})
