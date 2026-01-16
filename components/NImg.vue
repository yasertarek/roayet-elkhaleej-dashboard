<template lang="">
    <div :class="wrapperClass">
        <nuxt-img :class="imgClass" :src="finalSrc" @load="isLoading = false" :alt="imgAlt" />
        <!-- <div class="absolute z-10 top-0 right-0 bottom-0 left-0 bg-primary-50/75 flex items-center height-center" v-if="isLoading">
            <icons-loading-cube />
        </div> -->
    </div>
</template>
<script setup>
const storageUrl = useRuntimeConfig().public.storageBaseUrl;
const isLoading = ref(true);
const props = defineProps({
    imgClass: {
        type: [String],
        default: 'w-full h-full object-cover'
    },
    wrapperClass: {
        type: [String],
        default: 'relative w-full h-full'
    },
    imgSrc: {
        type: [String],
        default: null
    },
    imgAlt: {
        type: [String],
        default: 'Image'
    },
    quality: {
        type: [String],
        default: '100'
    },
    appendBackendUrl: {
        type: [Boolean],
        default: true
    }
})

const finalSrc = computed(() => {
    return props.appendBackendUrl ? `${removeTrailingSlash(storageUrl)}/${props.imgSrc}` : props.imgSrc;
});

function removeTrailingSlash(str) {
  if (str.endsWith('/')) {
    return str.slice(0, -1); // Removes the last character
  }
  return str; // Returns the original string if no trailing slash
}
</script>
<style lang="">
    
</style>