<template>
  <svg
    :width="width"
    :height="height"
    viewBox="0 0 18 14"
    :fill="color"
    :class="svgClass"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M1.45532 7H16.4773M1.45532 7L6.46264 1M1.45532 7L6.46264 13"
      stroke="white"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>
<script setup>
const props = defineProps({
  color: {
    type: String,
    default: "#fff",
  },
  width: {
    type: [String, Number],
    default: 16,
  },
  height: {
    type: [String, Number],
    default: 16,
  },
  svgClass: {
    type: [String, Array],
    default: null,
  },
});
</script>
<style></style>
