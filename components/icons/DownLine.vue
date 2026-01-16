<template>
  <svg
    :width="width"
    :height="height"
    :fill="color"
    :class="svgClass"
    viewBox="0 0 20 12"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 12L3.71 9.71L8.59 4.83L12.59 8.83L20 1.41L18.59 0L12.59 6L8.59 2L2.29 8.29L0 6V12H6Z"
      fill="#F93C65"
    />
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
    default: 20,
  },
  height: {
    type: [String, Number],
    default: 12,
  },
  svgClass: {
    type: [String, Array],
    default: null,
  },
});
</script>
<style></style>
