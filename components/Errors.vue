<template lang="">
    <div class="transition-all">
        <div :class="['fixed left-1/2 top-10 px-4 py-2 bg-error text-white z-50 rounded -translate-x-1/2 transition', isToastVisible ? '' : '-translate-y-1/2 opacity-0']" v-if="Object.keys(errors).length === 1">
            {{ Object.values(errors)[0] }}
        </div>
        <div v-else-if="Object.keys(errors).length > 1">
            <div class="flex items-center gap-x-1 bg-error text-white px-3 py-2 rounded cursor-pointer" @click="isOpen = !isOpen">
                <Icon name="material-symbols:error-outline" size="20" />
                <span class="text-md">لقد حدثت بعض الأخطاء: </span>
                <Icon name="mdi:chevron-down" size="24" :class="['ms-auto transition', isOpen ? '' : 'rotate-180']"/>
            </div>
            <ul :class="['bg-grey-300 transition-all origin-top overflow-y-auto flex flex-col gap-y-2', isOpen ? 'min-h-0 max-h-0 invisible' : 'min-h-8 max-h-64']">
                <li v-for="(errorItem, errorIndex) in errors" :key="`errorIndex-${errorIndex}`" class="text-error bg-error-50 px-3 py-1 rounded">{{ Object.values(errorItem)[0] }}</li>
            </ul>
        </div>
    </div>
</template>
<script setup>
const props = defineProps({
    errors: {
        type: [Object],
        default: null
    }
});

const isToastVisible = ref(true);

const isOpen = ref(false);

onMounted(() => {
    setTimeout(() => {
        isToastVisible.value = false
    }, 3000);
});

watch(
  () => props.errors,
  () => {
    isToastVisible.value = true;
    setTimeout(() => {
        isToastVisible.value = false
    }, 3000);
  }
);
</script>
<style lang="">
    
</style>