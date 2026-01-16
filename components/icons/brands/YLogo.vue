<template>
  <svg
    :fill="color"
    :width="width"
    :height="height"
    viewBox="0 0 102 88"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M94.7734 0H6.83984L50.8071 25.3842L94.7734 0Z" />
    <path d="M0 11.8464L43.9672 88V37.2306L0 11.8464Z" />
    <path d="M57.646 37.2306V88L101.613 11.8464L57.646 37.2306Z" />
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
});
</script>
