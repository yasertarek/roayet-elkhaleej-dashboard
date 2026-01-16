<template lang="">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 93.4 100" :width="width" :height="height">
  <g style="isolation: isolate">
    <g id="Layer_1" data-name="Layer 1">
      <g id="emojie">
        <g>
          <circle cx="49.9" cy="46.7" r="46.7" transform="translate(-21.6 48.9) rotate(-45)" style="fill: #ffcc4d"/>
          <path d="M93.8,30.8A46,46,0,0,1,3.2,45.5a42.5,42.5,0,0,0,.6,8.7,46.7,46.7,0,1,0,90-23.4Z" transform="translate(-3.2)" style="fill: #ffcc4d;opacity: 0.5;mix-blend-mode: multiply"/>
          <g>
            <g>
              <path d="M62.4,35.6c-.7-4.4,1.1-8.3,4.1-8.8s5.9,2.7,6.6,7.1S72,42.2,69,42.7,63.1,40,62.4,35.6Z" transform="translate(-3.2)" style="fill: #383838"/>
              <circle cx="64" cy="31.2" r="3.3" style="fill: #fff;opacity: 0.12"/>
            </g>
            <g>
              <path d="M41.4,39c-.7-4.4-3.7-7.5-6.6-7.1s-4.8,4.5-4.1,8.8,3.7,7.6,6.6,7.1S42.1,43.4,41.4,39Z" transform="translate(-3.2)" style="fill: #383838"/>
              <circle cx="32.3" cy="36.4" r="3.3" style="fill: #fff;opacity: 0.12"/>
            </g>
          </g>
          <path d="M44.9,56.3s7.2-6.4,13.4-7.4,8.5,3.8,8.5,3.8" transform="translate(-3.2)" style="fill: none;stroke: #383838;stroke-linecap: round;stroke-linejoin: round;stroke-width: 3px"/>
          <path d="M57.6,16.7s5.8-2.6,14.3,1.4" transform="translate(-3.2)" style="fill: none;stroke: #383838;stroke-linecap: round;stroke-linejoin: round;stroke-width: 3px"/>
          <path d="M41,28s-6.1-1.5-13.7,3.9" transform="translate(-3.2)" style="fill: none;stroke: #383838;stroke-linecap: round;stroke-linejoin: round;stroke-width: 3px"/>
        </g>
        <g>
          <path d="M83.6,64.1l-6-11.7a4.8,4.8,0,0,0-6.4-1.9,4.7,4.7,0,0,0-2,6.3c.2.3,1.5,2.9,2.8,5.6L62.9,62,42,60.2a4.7,4.7,0,0,0-1.2,9.3l18.5,1.6h0a4.7,4.7,0,0,0-.9,9.3,4.7,4.7,0,0,0-.1,9.3,4.7,4.7,0,0,0-4.6,4.4,4.6,4.6,0,0,0,4.1,4.9h.3l3.8.3h0a47.6,47.6,0,0,0,4.9.4h2c8.4-.1,21.8-2.5,23-16.7C92.7,72.4,88.7,66.9,83.6,64.1Z" transform="translate(-3.2)" style="fill: #ffcc4d"/>
          <path d="M90.4,71.6a14.8,14.8,0,0,0-6.8-7.5l-6-11.7a4.8,4.8,0,0,0-6.4-1.9,4.7,4.7,0,0,0-2,6.3c.2.3,1.5,2.9,2.8,5.6L62.9,62,42,60.2a4.7,4.7,0,0,0-1.2,9.3l18.5,1.6h0a4.7,4.7,0,0,0-.9,9.3,4.7,4.7,0,0,0-.1,9.3,4.7,4.7,0,0,0-4.6,4.4" transform="translate(-3.2)" style="fill: none;stroke: #383838;stroke-linecap: round;stroke-linejoin: round;stroke-width: 3px"/>
        </g>
      </g>
    </g>
  </g>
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
    default: '75',
  },
  height: {
    type: [String, Number],
    default: '91',
  },
  svgClass: {
    type: [String, Array],
    default: 'fill-white',
  },
});
</script>
<style lang="">
    
</style>