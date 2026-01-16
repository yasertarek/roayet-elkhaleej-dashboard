<template>
  <div class="relative w-full overflow-hidden">
    <!-- Slides -->
    <div class="flex min-w-fit h-fit items-stretch transition-transform duration-700 ease-in-out"
      :style="{ transform: `translateX(calc(${currentIndex} * ${swipeWidth}))` }">
      <div v-for="(item, index) in ratings" :key="index"
        :class="['px-6', currentIndex === index ? '' : 'opacity-50']" :style="`width: ${swipeWidth};`">
        <div class="bg-white shadow-lg rounded-2xl p-6 max-w-xl border h-full">
          <div class="flex gap-x-2">
            <NImg :imgSrc="item.user.profile_picture || item.user.profilePicture" imgAlt="avatar" wrapperClass="w-auto"
              imgClass="w-16 h-16 rounded-full object-cover border" />
            <div>
              <h3 class="mt-3 font-semibold text-gray-900 text-xl">
                {{ item.user.name }}
              </h3>
              
              <span class="text-gray-500 text-sm">
                {{ new Date(item.createdAt || item.created_at).toLocaleDateString('ar', {
                  weekday: "long", year: "numeric", month: "long", day: "numeric"
                }) }}
              </span>
            </div>
            <rate-stars :rating="item.rating" class="mr-auto"/>
          </div>
          <p class="text-gray-700 text-lg leading-relaxed pr-11 mt-6">
            {{ item.comment }}
          </p>
        </div>
      </div>
    </div>

    <!-- Controls -->
    <button type="button" @click="prev"
      class="absolute top-1/2 -translate-y-1/2 left-4 bg-primary-50 text-primary shadow-md rounded-full flex items-center justify-center w-12 h-12 hover:scale-110 transition">
      <Icon name="material-symbols:arrow-back-ios-new" />
    </button>
    <button type="button" @click="next"
      class="absolute top-1/2 -translate-y-1/2 right-4 bg-primary-50 text-primary shadow-md rounded-full flex items-center justify-center w-12 h-12 hover:scale-110 transition">
      <Icon name="material-symbols:arrow-forward-ios" />
    </button>

    <!-- Indicators -->
    <div class="flex justify-center mt-6 gap-2 py-2">
      <span v-for="(item, index) in ratings" :key="index" @click="goTo(index)"
        class="cursor-pointer w-3 h-3 rounded-full shadow-[0_1px_1px_rgba(0,105,203,1)]"
        :class="index === currentIndex ? 'bg-primary-600' : 'bg-gray-50'"></span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { breakpointsTailwind, useBreakpoints } from '@vueuse/core'

const props = defineProps<{ ratings: Array<Rating> }>();
if (!props.ratings && process.client) {
  console.error('ratings not found !')
}

    // Initialize useBreakpoints with Tailwind's default breakpoints
    const breakpoints = useBreakpoints(breakpointsTailwind)

    // Reactive properties to check for specific breakpoints
    const isSmallScreen = breakpoints.smaller('sm') // True if screen width is less than 'sm' breakpoint
    const isMediumScreen = breakpoints.between('md', 'lg') // True if screen width is between 'md' and 'lg'
    const isLargeScreen = breakpoints.greaterOrEqual('lg') // True if screen width is greater than or equal to 'lg'

    const mdOrLGR = breakpoints.greaterOrEqual('md');

    // You can also get the currently active breakpoint name
    const currentBreakpoint = breakpoints.current() // Reactive ref holding the current breakpoint name (e.g., 'sm', 'md')

const currentIndex = ref(0)
let interval = null

const swipeWidth = ref("100vw");
onMounted(() => {
  swipeWidth.value = mdOrLGR.value ? "550px" : "100vw"
})

const next = () => {
  currentIndex.value =
    (currentIndex.value - 1 + props.ratings.length) % props.ratings.length
}

const prev = () => {
  currentIndex.value = (currentIndex.value + 1) % props.ratings.length
}

const goTo = (index) => {
  currentIndex.value = index
}

onMounted(() => {
  interval = setInterval(prev, 5000)
})

onBeforeUnmount(() => {
  clearInterval(interval)
})
</script>

<style scoped></style>
