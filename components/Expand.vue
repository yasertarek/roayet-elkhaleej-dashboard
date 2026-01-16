<script setup>
import { ref } from 'vue'

const props = defineProps({
  show: { type: Boolean, default: false }
})

const el = ref(null)

const onEnter = (el) => {
  el.style.height = '0px'
  el.style.opacity = 0

  requestAnimationFrame(() => {
    el.style.transition = 'height 0.35s ease, opacity 0.25s ease'
    el.style.height = el.scrollHeight + 'px'
    el.style.opacity = 1
  })
}

const onAfterEnter = (el) => {
  el.style.height = 'auto'
}

const onLeave = (el) => {
  el.style.height = el.scrollHeight + 'px'
  el.style.opacity = 1

  requestAnimationFrame(() => {
    el.style.transition = 'height 0.35s ease, opacity 0.25s ease'
    el.style.height = '0px'
    el.style.opacity = 0
  })
}
</script>

<template>
  <transition
    @enter="onEnter"
    @after-enter="onAfterEnter"
    @leave="onLeave"
  >
    <div v-show="show" ref="el" class="overflow-hidden">
      <slot />
    </div>
  </transition>
</template>
