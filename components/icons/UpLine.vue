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
      d="M6 0L3.71 2.29L8.59 7.17L12.59 3.17L20 10.59L18.59 12L12.59 6L8.59 10L2.29 3.71L0 6V0H6Z"
      fill="#00B69B"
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
