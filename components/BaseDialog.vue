<!-- components/BaseDialog.vue -->
<template>
  <Transition
    name="fade"
    @after-leave="$emit('closed')"
  >
    <div
      v-if="show"
      class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 backdrop-blur-sm"
    >
      <div
        class="transform transition-all scale-95 animate-dialog-enter"
        @click.self="$emit('close')"
      >
        <!-- slot for content -->
        <slot />
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const props =  defineProps<{
  show: boolean
}>();

defineEmits(['close', 'closed']);

watch(() => props.show, (val) => {
  
  if (val) {
    document.body.classList.add('no-scroll');
  } else {
    document.body.classList.remove('no-scroll');
  }
});
</script>

<style>
.no-scroll {
  overflow: hidden; /* Hides the main page scrollbar */
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@keyframes dialog-enter {
  0% {
    transform: scale(0.95);
    opacity: 0;
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.animate-dialog-enter {
  animation: dialog-enter 0.3s ease-out forwards;
}
</style>
