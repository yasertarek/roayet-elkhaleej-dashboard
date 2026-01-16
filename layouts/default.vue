<template>
  <div class="min-h-full">
    <navbar :nav-type="navType" />
    <div>
      <slot />
    </div>
    <MainFooter />
    <div
      class="flex align-center justify-center flex-col fixed right-1 bottom-2 z-50"
    >
      <button
        @click="scrollToTop"
        :class="[
          'w-12 h-12 mx-auto flex justify-center items-center bg-white/75 rounded-full transition shadow',
          hasScrolled
            ? 'translate-y-[35%] opacity-100'
            : 'translate-y-[100%] opacity-0',
        ]"
      >
        <icons-angle-down
          svg-class="rotate-180 fill-primary"
          width="20"
          height="20"
        />
      </button>
      <a
        href="tel:+966507228651"
        :class="[
          'w-14 h-14 flex justify-center items-center bg-cta-fixed-btn rounded-full transition shadow',
          hasScrolled
            ? 'translate-y-0 opacity-100'
            : '-translate-y-[50%] opacity-0',
        ]"
      >
        <icons-phone width="20" height="20" />
      </a>
    </div>
  </div>
</template>

<script setup>
// const head = useLocaleHead({
//   addDirAttribute: true,      // Adds dir
//   addSeoAttributes: true,     // Adds lang
// })
// const htmlAttrs = computed(() => head.value.htmlAttrs)

const hasAppLoaded = ref(false);
useHead({
  htmlAttrs: {
    dir: 'rtl',
    lang: 'ar'
  }
})
onMounted(() => {
  requestAnimationFrame(() => {
    hasAppLoaded.value = true;
  });
  // requestAnimationFrame(() => {
  //   if(process.client){
  //     window.scrollTo(0, 0)
  //   }
  // });
});

function scrollToTop() {
  if(process.client){
    window.scrollTo(0, 0)
  }
}
const route = useRoute();
const hasScrolled = ref(false);
const landingRoutesName = [
  'index',
  'blog',
  'services',
]
const navType = computed(()=>{
  return landingRoutesName.includes(route.name) ? 'landing' : 'default'
})

if(process.client){
  window.addEventListener('scroll', (e)=>{
    if (window.scrollY > 100) {
      hasScrolled.value = true;
    } else {
      hasScrolled.value = false;
      // navRef.value.classList.remove("nav--scrolled");
    }
  })
}
</script>
