<template lang="">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 94.1 94.1" :width="width" :height="height">
  <g id="Layer_2" data-name="Layer 2">
    <g id="OBJECTS">
      <g>
        <g>
          <path d="M53,80.7A43.8,43.8,0,0,1,19.1,9.2,47,47,0,1,0,93.6,53.3,43.7,43.7,0,0,1,53,80.7Z" style="fill: #cb1b11"/>
          <path d="M53,80.7A43.7,43.7,0,0,0,93.6,53.3a42.3,42.3,0,0,0,.5-6.3,47.1,47.1,0,0,0-75-37.8A43.8,43.8,0,0,0,53,80.7Z" style="fill: #f53119"/>
        </g>
        <g>
          <path d="M35.4,45.2c0-4.3-2.3-7.8-5.1-7.8s-5.2,3.5-5.2,7.8S27.4,53,30.3,53,35.4,49.5,35.4,45.2Z" style="fill: #604822"/>
          <path d="M13.6,27.1s-.9,2,2.6,3,13.4,0,20.8,12.1c0,0,.7,1.1,1.5.7s-1.7-5.6-4-8.5C28.7,27.1,15.2,23,13.6,27.1Z" style="fill: #604822"/>
          <path d="M58.7,45.2c0-4.3,2.3-7.8,5.1-7.8s5.1,3.5,5.1,7.8S66.6,53,63.8,53,58.7,49.5,58.7,45.2Z" style="fill: #604822"/>
          <path d="M80.5,27.1s.8,2-2.6,3S64.4,30.1,57,42.2c0,0-.6,1.1-1.4.7s1.6-5.6,3.9-8.5C65.3,27.1,78.8,23,80.5,27.1Z" style="fill: #604822"/>
        </g>
        <path d="M28.8,74.3h0a.9.9,0,0,0,.9.8h.4A56.9,56.9,0,0,1,47,72.7,60.6,60.6,0,0,1,63.9,75h.4a.9.9,0,0,0,.9-.8v-.2h0A18.4,18.4,0,0,0,28.9,74h0v.3Z" style="fill: #604822"/>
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
        default: '94',
      },
      height: {
        type: [String, Number],
        default: '94',
      },
      svgClass: {
        type: [String, Array],
        default: 'fill-white',
      },
    });
    </script>
    <style lang="">
        
    </style>