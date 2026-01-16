<template>
  <nav v-if="totalPages > 1" class="flex items-center justify-center gap-2 mt-6 select-none">
    <!-- Previous button -->
    <button type="button" :disabled="currentPage === 1" @click="goToPage(currentPage - 1)"
      class="px-3 py-1.5 rounded-lg border text-sm font-medium transition-all" :class="currentPage === 1
        ? 'border-gray-300 text-gray-400 cursor-not-allowed'
        : 'border-gray-300 text-gray-700 hover:bg-gray-100'">
      ‹
    </button>

    <!-- Page numbers -->
    <template v-for="page in visiblePages" :key="page">
      <button type="button" v-if="page !== '...'" @click="goToPage(page)"
        class="w-9 h-9 rounded-lg border text-sm font-medium transition-all" :class="page === currentPage
          ? 'bg-blue-600 text-white border-blue-600'
          : 'border-gray-300 text-gray-700 hover:bg-gray-100'">
        {{ page }}
      </button>
      <span v-else class="px-2 text-gray-400">...</span>
    </template>

    <!-- Next button -->
    <button type="button" :disabled="currentPage === totalPages" @click="goToPage(currentPage + 1)"
      class="px-3 py-1.5 rounded-lg border text-sm font-medium transition-all" :class="currentPage === totalPages
        ? 'border-gray-300 text-gray-400 cursor-not-allowed'
        : 'border-gray-300 text-gray-700 hover:bg-gray-100'">
      ›
    </button>
  </nav>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  totalPages: number
  modelValue: number
  maxVisible?: number
}

const props = defineProps<Props>()
const emit = defineEmits(['update:modelValue', 'onChange'])

const currentPage = computed(() => props.modelValue)
const maxVisible = computed(() => props.maxVisible ?? 5)

const goToPage = (page: number) => {
  if (page < 1 || page > props.totalPages) return
  emit('update:modelValue', page);
  emit('onChange');
}

const visiblePages = computed(() => {
  const pages: (number | string)[] = []
  const total = props.totalPages
  const current = currentPage.value
  const max = maxVisible.value
  const half = Math.floor(max / 2)

  if (total <= max) {
    for (let i = 1; i <= total; i++) pages.push(i)
  } else if (current <= half + 1) {
    for (let i = 1; i <= max; i++) pages.push(i)
    pages.push('...')
    pages.push(total)
  } else if (current >= total - half) {
    pages.push(1)
    pages.push('...')
    for (let i = total - max + 1; i <= total; i++) pages.push(i)
  } else {
    pages.push(1)
    pages.push('...')
    for (let i = current - half + 1; i <= current + half - 1; i++) pages.push(i)
    pages.push('...')
    pages.push(total)
  }

  return pages
})
</script>
