<template>
  <header
    class="relative z-1 h-[85vh] bg-cover flex items-center justify-center "
  >
    <div
      class="z-0 absolute left-0 top-0 right-0 bottom-0"
    >
    <n-img :img-src="props.headerData?.backgroundImage" img-alt="صورة صفحة الهبوط" />
  </div>
    <div
      class="z-0 absolute left-0 top-0 right-0 bottom-0 bg-hero-pattern"
    ></div>
    <div :class="['container z-10 overflow-hidden flex justify-center transition ease-[linear(0,0.012_0.9%,0.05_2%,0.411_9.2%,0.517_11.8%,0.611_14.6%,0.694_17.7%,0.765_21.1%,0.824_24.8%,0.872_28.9%,0.91_33.4%,0.939_38.4%,0.977_50.9%,0.994_68.4%,1)] duration-[1600ms]']">
      <div data-aos="fade-up" class="text-center">
        <h1 class="text-white text-3xl md:text-4xl leading-tight" v-html="props.headerData?.heading">
        </h1>
        <a
          class="after:content-[''] after:absolute after:left-0 after:top-0 after:bottom-0 after:right-0 after:bg-primary after:transition after:-z-10 hover:after:scale-125 hover:after:opacity-0 after:rounded-full shadow hover:shadow-lg transition -translate-y-px hover:-translate-y-[3px] active:translate-y-0 relative bg-primary text-white px-8 py-4 rounded-full text-2xl md:text-3xl mt-8 w-fit mx-auto flex items-center gap-2 group/cta"
          href="tel:+966507228651"
        >
          {{ props.headerData?.phoneText }} <span style="direction: ltr">
            {{ 
            
              props.headerData?.phoneNumber
              }}
          </span>
          <span class="block group-hover/cta:animate-wiggle">
            <icons-phone />
          </span>
        </a>
      </div>
      <!-- <div
        class="h-64 overflow-y-clip absolute left-10 bottom-1 hidden lg:block"
      >
        <ul
          :class="[
            'flex flex-col gap-4 servs',
            isServTransition ? 'transition-transform' : 'opacity-0',
          ]"
          :style="`transform: translateY(${servsT}px)`"
        >
          <li
            :class="[
              'flex items-center justify-center gap-1 bg-white px-6 py-2 rounded-full transition-opacity',
              servs.activeIndex - servIndex > 0 ||
              servs.activeIndex - servIndex < -1
                ? 'opacity-25'
                : 'opacity-100',
            ]"
            v-for="(servItem, servIndex) in servs.data"
            :key="`servIndex-${servIndex}`"
          >
            <div
              class="w-9 h-9 bg-primary rounded-full flex items-center justify-center"
            >
              <icons-worker />
            </div>
            <p class="text-black">{{ servItem.title }}</p>
          </li>
        </ul>
      </div> -->
    </div>
    <div class="absolute left-0 right-0 bottom-0">
      <waves-animation />
    </div>
    <!-- <div :class="['absolute left-0 top-0 bottom-0 right-0 bg-white transition-all ease-[linear(0,0.012_0.9%,0.05_2%,0.411_9.2%,0.517_11.8%,0.611_14.6%,0.694_17.7%,0.765_21.1%,0.824_24.8%,0.872_28.9%,0.91_33.4%,0.939_38.4%,0.977_50.9%,0.994_68.4%,1)] duration-[1500ms]', hasAppLoaded ? 'translate-y-[100%]' : 'translate-y-[0]' ]" >
    </div> -->
  </header>
</template>
<script setup>
import { useWebsiteStore } from "~/store/website"; // import the auth store we just created
const website = useWebsiteStore();

const props = defineProps({
  headerData: {
    type: Object,
    required: true,
  },
});

const hasAppLoaded = ref(false);
onBeforeMount(() => {
    hasAppLoaded.value = true;
});
const servsT = ref(68);
const isServTransition = ref(true);
const servs = ref({
  data: [
    {
      title: "عزل الاسطح والخزانات",
    },
    {
      title: "كشف وحل التسربات",
    },
    {
      title: "حل ارتفاع فاتورة المياه",
    },
    {
      title: "تشطيبات السباكة",
    },
    {
      title: "تشطيبات الكهرباء",
    },
    {
      title: "نقل العفش بالونش",
    },
    {
      title: "صيانة الاجهزة المنزلية",
    },
    {
      title: "تشطيبات الكهرباء",
    },
  ],
  activeIndex: 0,
});

if (process.client) {
  const servsInterval = setInterval(() => {
    if (servsT.value * -1 >= (servs.value.data.length - 3) * 68) {
      isServTransition.value = false;
      servsT.value = 68;
      servs.value.activeIndex = 0;
      isServTransition.value = true;
    } else {
      servsT.value -= 68;
      servs.value.activeIndex += 1;
    }
  }, 3000);
}

function handleOpacity() {}
</script>
<style>
.waves {
position:absolute;
width: 100%;
height:15vh;
bottom: 100%;
min-height:100px;
max-height:150px;
}
.content {
position:relative;
height:20vh;
text-align:center;
background-color: white;
}
/* Animation */
.parallax > use {
animation: move-forever 25s cubic-bezier(.55,.5,.45,.5) infinite;
}
.parallax > use:nth-child(1) {
animation-delay: -2s;
animation-duration: 7s;
}
.parallax > use:nth-child(2) {
animation-delay: -3s;
animation-duration: 10s;
}
.parallax > use:nth-child(3) {
animation-delay: -4s;
animation-duration: 13s;
}
.parallax > use:nth-child(4) {
animation-delay: -5s;
animation-duration: 20s;
}
@keyframes move-forever {
0% {
transform: translate3d(-90px,0,0);
}
100% {
transform: translate3d(85px,0,0);
}
}
/*Shrinking for mobile*/
@media (max-width: 768px) {
.waves {
height:40px;
min-height:40px;
}
.content {
height:30vh;
}
h1 {
font-size:24px;
}
}
.servs li:nth-child(2n) {
  transform: translateX(25%);
}
.main-header {
  height: 75vh;
  /* background-image: linear-gradient(50deg, rgba(0, 101, 198, 0.2), #003160), url('/imgs/ins-1.webp'); */
  background-size: cover;
}
</style>
