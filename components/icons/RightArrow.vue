<template>
  <svg
    :width="width"
    :height="height"
    viewBox="0 0 18 14"
    :class="svgClass"
    :fill="color"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M16.4773 7H1.45533M16.4773 7L11.47 1M16.4773 7L11.47 13"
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
    default: 16,
  },
});
</script>
<style></style>
