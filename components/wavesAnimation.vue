<template lang="">
  <svg
    :class="['waves', svgClass]"
    xmlns="http://www.w3.org/2000/svg"
    xmlns:xlink="http://www.w3.org/1999/xlink"
    viewBox="0 24 150 28"
    preserveAspectRatio="none"
    shape-rendering="auto"
  >
    <defs>
      <path
        id="gentle-wave"
        d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z"
      />
    </defs>
    <g class="parallax">
      <use xlink:href="#gentle-wave" x="48" y="0" class="fill-bgColor/70" />
      <use
        xlink:href="#gentle-wave"
        x="48"
        y="3"
        class="fill-bgColor/50"
      />
      <use
        xlink:href="#gentle-wave"
        x="48"
        y="5"
        class="fill-bgColor/30"
      />
      <use xlink:href="#gentle-wave" x="48" y="7" class="fill-bgColor" fill="#f9fafb" />
    </g>
  </svg>
</template>
<script setup>

const props = defineProps({
  svgClass: {
    type: [String, Array],
    default: '',
  },
});

</script>
<style lang=""></style>
