<!-- components/Toast.vue -->
<template>
    <div class="fixed top-5 left-1/2 -translate-x-1/2 space-y-2 z-50">
      <transition-group name="toast" tag="div">
        <div
          v-for="toast in toastStore.toasts"
          :key="toast.id"
          :class="toastClasses(toast.type)"
          class="max-w-sm w-full p-4 rounded-lg gap-x-2 shadow-lg text-white flex items-center justify-between"
        >
          <span class="block">{{ toast.message }}</span>
          <button class="block w-4 h-4" @click="removeToast(toast.id)"><Icon name="material-symbols:cancel-outline" /></button>
        </div>
      </transition-group>
    </div>
  </template>
  
  <script setup lang="ts">
  import { useToastStore } from '~/store/toastStore'
  
  const toastStore = useToastStore()
  
  function removeToast(id: number) {
    toastStore.removeToast(id)
  }
  
  function toastClasses(type: string) {
    return {
      'bg-blue-500': type === 'info',
      'bg-green': type === 'success',
      'bg-yellow-500': type === 'warning',
      'bg-error': type === 'error',
    }
  }
  </script>
  
  <style scoped>
  .toast-enter-active, .toast-leave-active {
    transition: opacity 0.5s, transform 0.5s;
  }
  .toast-enter, .toast-leave-to {
    opacity: 0;
    transform: translateY(-10px);
  }
  </style>
  