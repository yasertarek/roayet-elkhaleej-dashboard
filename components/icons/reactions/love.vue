<template lang="">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 98 87.5" :width="width" :height="height" :class="svgClass">
  <path d="M99,27.7c-.1,7.8-3.1,15.5-7.3,22.1C80.2,67.9,53.5,86.4,50,88.7,46.5,86.4,19.7,67.9,8.2,49.8,4,43.2,1,35.5,1,27.7.9,13.6,14,.8,28.1,1.2c9,.3,17.3,5.9,21.9,13.7C54.5,7.1,62.8,1.5,71.9,1.2,86,.8,99,13.6,99,27.7Z" transform="translate(-0.9 -1.2)"/>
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
    default: '94',
  },
  height: {
    type: [String, Number],
    default: '94',
  },
  svgClass: {
    type: [String, Array],
    default: 'fill-[#d64141]',
  },
});
</script>
<style lang="">
    
</style>