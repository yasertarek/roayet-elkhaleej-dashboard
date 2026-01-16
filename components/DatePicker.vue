<template>
  <div class="relative">
    <!-- Date input field -->
    <button
      class="bg-grey-300 px-5 py-2 text-sm rounded text-grey-800 flex space-between items-center gap-x-3" @click="toggleCalendar"
    >
      <icons-calendar class="fill-grey-800" />
      <!-- <span>01 أكتوبر - 31 ديسمبر</span> -->
      <span>{{ formattedRange }}</span>
      <icons-angle-down width="12" height="12" class="fill-grey-800" />
    </button>

    <!-- Calendar popover -->
    <div
      v-if="isOpen"
      class="absolute left-0 z-10 mt-2 w-96 bg-white border rounded-md shadow-lg p-4"
    >
      <!-- Navigation for changing months -->
      <div class="flex justify-between items-center mb-4">
        <button @click="prevMonth" class="text-gray-500 hover:text-gray-700">
          <icons-angle-down svg-class="rotate-[270deg]" />
        </button>
        <span class="font-medium">
          {{ currentMonthName }} {{ currentYear }}
        </span>
        <button @click="nextMonth" class="text-gray-500 hover:text-gray-700">
          <icons-angle-down svg-class="rotate-90" />
        </button>
      </div>

      <!-- Calendar grid -->
      <div class="grid grid-cols-7 gap-2">
        <!-- Days of the week -->
        <span v-for="day in daysOfWeek" :key="day" class="text-center font-medium">
          {{ day }}
        </span>

        <!-- Previous month's dates -->
        <button
          v-for="prevDay in previousMonthDays"
          :key="'prev-' + prevDay"
          @click="selectDate(prevDay, true)"
          class="p-2 text-sm text-gray-400 rounded-lg hover:bg-gray-100 focus:outline-none"
        >
          {{ prevDay.getDate() }}
        </button>

        <!-- Days of the current month -->
        <button
          v-for="day in daysInMonth"
          :key="day.getDate()"
          :class="{
            'bg-indigo-500 text-white': isSelectedDay(day),
            'bg-indigo-100': isInRange(day),
            'hover:bg-indigo-50': !isSelectedDay(day) && !isInRange(day),
          }"
          @click="selectDate(day)"
          class="p-2 text-sm rounded-lg focus:outline-none"
        >
          {{ day.getDate() }}
        </button>

        <!-- Next month's dates -->
        <button
          v-for="nextDay in nextMonthDays"
          :key="'next-' + nextDay"
          @click="selectDate(nextDay, true)"
          class="p-2 text-sm text-gray-400 rounded-lg hover:bg-gray-100 focus:outline-none"
        >
          {{ nextDay.getDate() }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'

// Props to accept initial date range and emit change
const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({ start: null, end: null })
  }
})

const emit = defineEmits(['update:modelValue'])

// State management
const isOpen = ref(false)
const startDate = ref<Date | null>(props.modelValue.start)
const endDate = ref<Date | null>(props.modelValue.end)
const currentDate = ref(new Date())
const formattedRange = ref('')

// Days of the week and date-related data
const daysOfWeek = ['أحد', 'إثنين', 'ثلاث', 'أربع', 'خميس', 'جمعة', 'سبت']

// Toggles the visibility of the calendar
const toggleCalendar = () => {
  isOpen.value = !isOpen.value
}

// Watch for external changes to modelValue and update local state
watch(
  () => props.modelValue,
  (newValue) => {
    startDate.value = newValue.start
    endDate.value = newValue.end
    formattedRange.value = formatRange(newValue.start, newValue.end)
  }
)

// Date formatting helper
const formatDate = (date: Date) => {
  return date ? date.toISOString().slice(0, 10) : ''
}

// Formatting the selected date range
const formatRange = (start: Date | null, end: Date | null) => {
  if (start && end) {
    return `${formatDate(start)} - ${formatDate(end)}`
  } else if (start) {
    return formatDate(start)
  }
  return ''
}

// Update formattedRange with initial values
formattedRange.value = formatRange(startDate.value, endDate.value)

const currentMonth = ref(currentDate.value.getMonth())
const currentYear = ref(currentDate.value.getFullYear())

const currentMonthName = ref(currentDate.value.toLocaleString('ar', { month: 'long' }))

// Calculate the first day of the month (e.g., Monday, Tuesday)
const firstDayOfMonth = computed(() => {
  return new Date(currentYear.value, currentMonth.value, 1).getDay()
})

// Calculate days in the current month
const daysInMonth = computed(() => {
  const numDays = new Date(currentYear.value, currentMonth.value + 1, 0).getDate()
  const days = []
  for (let i = 1; i <= numDays; i++) {
    days.push(new Date(currentYear.value, currentMonth.value, i))
  }
  return days
})

// Previous month's dates to fill the grid
const previousMonthDays = computed(() => {
  const prevMonth = currentMonth.value === 0 ? 11 : currentMonth.value - 1
  const prevYear = currentMonth.value === 0 ? currentYear.value - 1 : currentYear.value
  const numDaysPrevMonth = new Date(prevYear, prevMonth + 1, 0).getDate()

  const days = []
  for (let i = numDaysPrevMonth - firstDayOfMonth.value + 1; i <= numDaysPrevMonth; i++) {
    days.push(new Date(prevYear, prevMonth, i))
  }

  return days
})

// Calculate next month's days to fill the remaining grid space
const nextMonthDays = computed(() => {
  const remainingSlots = 42 - (previousMonthDays.value.length + daysInMonth.value.length)
  const nextMonth = currentMonth.value === 11 ? 0 : currentMonth.value + 1
  const nextYear = currentMonth.value === 11 ? currentYear.value + 1 : currentYear.value

  const days = []
  for (let i = 1; i <= remainingSlots; i++) {
    days.push(new Date(nextYear, nextMonth, i))
  }

  return days
})

// Select a date (either start or end of the range)
const selectDate = (day: Date, isOtherMonth = false) => {
  const selectedDate = new Date(day)

  if (!startDate.value || (startDate.value && endDate.value)) {
    startDate.value = selectedDate
    endDate.value = null
  } else if (selectedDate < startDate.value) {
    endDate.value = startDate.value
    startDate.value = selectedDate
  } else {
    endDate.value = selectedDate
  }

  formattedRange.value = formatRange(startDate.value, endDate.value)

  // Emit the updated range to the parent
  emit('update:modelValue', { start: startDate.value, end: endDate.value })

  // Automatically close the calendar if both dates are selected
  if (startDate.value && endDate.value) {
    isOpen.value = false
  }

  // If the selected date is from a different month, update the calendar
  if (isOtherMonth) {
    currentMonth.value = selectedDate.getMonth()
    currentYear.value = selectedDate.getFullYear()
    currentMonthName.value = selectedDate.toLocaleString('ar', { month: 'long' })
  }
}

// Check if a specific day is the start or end of the selected range
const isSelectedDay = (day: Date) => {
  return (
    (startDate.value && startDate.value.getTime() === day.getTime()) ||
    (endDate.value && endDate.value.getTime() === day.getTime())
  )
}

// Check if a specific day is within the selected range
const isInRange = (day: Date) => {
  return (
    startDate.value &&
    endDate.value &&
    day > startDate.value &&
    day < endDate.value
  )
}

// Handle month navigation
const prevMonth = () => {
  currentMonth.value--
  if (currentMonth.value < 0) {
    currentMonth.value = 11
    currentYear.value--
  }
  currentMonthName.value = new Date(currentYear.value, currentMonth.value).toLocaleString('ar', { month: 'long'})
}

const nextMonth = () => {
  currentMonth.value++
  if (currentMonth.value > 11) {
    currentMonth.value = 0
    currentYear.value++
  }
  currentMonthName.value = new Date(currentYear.value, currentMonth.value).toLocaleString('ar', { month: 'long'})
}
</script>

<style scoped>
/* Optional custom styles */
</style>
