<template>
  <ul
    :class="[
      'absolute right-0 min-w-full top-full bg-white text-primary-800 rounded transition origin-top',
      isLangMenuOpen ? 'scale-y-1' : 'scale-y-0',
    ]"
  >
    <li
      v-for="listItem in list"
      :key="listItem.code"
      :class="[
        'px-3 py-2',
        listItem.id === activeId ? 'bg-primary text-white' : '',
      ]"
      @click="setActiveItem()"
    >
      {{ $t(listItem.code) }}
    </li>
  </ul>
</template>
<script setup>
const props = defineProps({
    isLangMenuOpen: {
        type: [Boolean],
        default: false
    },
    list: {
        type: [Array],
        default: null
    },
    initActiveItemId: {
        type: [Number],
        default: null
    }
});
const emit = defineEmits (["itemClicked"]);

const activeId = ref(null);
if(initActiveItemId.value){
    activeId.value = initActiveItemId.value;
}
const setActiveItem = ()=>{
    
}
</script>
<style lang=""></style>
