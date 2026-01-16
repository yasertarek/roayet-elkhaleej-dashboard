<template>
<svg :width="width" :height="height" viewBox="0 0 11 16" :fill="color" :class="svgClass" xmlns="http://www.w3.org/2000/svg">
<path d="M9.61255 1L1.18311 8L9.61255 15" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

  </template>
  <script setup>
  const props = defineProps({
    color: {
      type: String,
      default: null,
    },
    width: {
      type: [String, Number],
      default: 11,
    },
    height: {
      type: [String, Number],
      default: 16,
    },
    svgClass: {
      type: [String],
      default: null,
    },
  });
  </script>
  <style></style>
  