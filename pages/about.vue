<script setup lang="ts">
const runtimeConfig = useRuntimeConfig();
const route = useRoute();
const webDomain = runtimeConfig.public.webDomain;

const storageUrl = runtimeConfig.public.storageBaseUrl;

const pageData:PagesDataInterface = await $fetch('pages/about', {
  baseURL: runtimeConfig.public.apiBaseUrl,
})
definePageMeta({
  layout: "default",
});
useHead({
  // as a string,
  // where `%s` is replaced with the title
  title: "من نحن",
});
useSeoMeta({
  title: pageData.meta_title,
  description: pageData.meta_description,

  ogTitle: pageData.meta_title,
  ogDescription: pageData.meta_description,
  ogImage: `${storageUrl}/${pageData.content.sections['hero'].background_image}`,
  ogUrl: `${webDomain}${route.fullPath}`,

  twitterCard: 'summary_large_image',
  twitterTitle: pageData.meta_title,
  twitterDescription: pageData.meta_description,
  twitterImage: `${storageUrl}/${pageData.content.sections['hero'].background_image}`,

  // canonical: `${config.siteUrl}${route.fullPath}`
})
</script>

<template>
  <div class="pt-10 lg:pt-20">
    <div class="container">
      <header class="flex lg:px-24 items-center flex-wrap">
        <div class="basis-full lg:basis-1/2 p-4 lg:px-12 lg:py-8 bg-white z-10" data-aos="zoom-in-left">
          <h1 class="text-base">{{ pageData.content.sections['hero'].title }}</h1>
          <p class="text-4xl font-bold">
            {{ pageData.content.sections['hero'].subtitle }}
          </p>
        </div>
        <div class="basis-full lg:basis-1/2 px-4 lg:px-8 z-10" data-aos="zoom-in-left">
          <p class="text-base">
            {{ pageData.content.sections['hero'].description }}
          </p>
        </div>
      </header>
      <main>
        <!-- Stats -->
        <div
          class="h-[30rem] lg:h-[27.75rem] mt-4 lg:-mt-16 relative z-0"
          data-aos="zoom-in-left"
        >
        <n-img wrapper-class="w-full h-full absolute left-0 top-0 z-0" img-class="select-none w-full h-full object-cover" :img-src="pageData.content.sections['hero'].background_image" />

          <div class="absolute left-0 right-0 lg:right-auto lg:left-20 lg:bottom-[1.4375rem]">
            <ul
              class="flex flex-col lg:flex-row align-center text-primary-800 bg-primary-50/75 backdrop-blur-sm py-10 px-16 gap-20"
            >
              <li class="flex flex-col items-center">
                <span class="text-5xl">+{{ pageData.metrics.total_blogs }}</span>
                <span>مقالة</span>
              </li>
              <li class="flex flex-col items-center">
                <span class="text-5xl">+{{ pageData.metrics.total_visits }}</span>
                <span>زائر</span>
              </li>
              <li class="flex flex-col items-center">
                <span class="text-5xl">+{{ pageData.metrics.total_clients }}</span>
                <span>عميل</span>
              </li>
            </ul>
          </div>
          <div
            class="absolute left-0 lg:left-20 bottom-0 h-[1.4375rem] w-full lg:w-[53.75rem] flex"
          >
            <div class="h-full w-2/3 bg-primary-50/90"></div>
            <div class="h-full w-1/3 bg-primary-800/90"></div>
          </div>
        </div>
        <div class="flex flex-col lg:flex-row gap-8 bg-primary-50 p-20 pb-[13rem] relative">
          <div data-aos="zoom-in-left" v-for="secItem in pageData.content.sections.group.group" :key="`item-${secItem.title}`">
            <h3 class="text-base mb-6">{{ secItem.subtitle }}</h3>
            <h4 class="text-3xl mb-3">{{ secItem.title }}</h4>
            <p class="text-base text-grey-800 mb-4">{{ secItem.body }}</p>
          </div>
        </div>
        <section class="bg-cover -skew-y-6 py-[4rem] lg:py-[16rem] px-20 mb-[5rem] -mt-[5rem]" :style="`
        background-image: linear-gradient(to bottom, rgba(0, 105, 203, 0.8), rgba(0, 40, 70, 0.8)), url(${storageUrl}${pageData.content.sections['group-card'].background_image});
        `">
          <ul class="skew-y-6 flex flex-wrap lg:flex-nowrap gap-8 text-primary-800">
            <li class="p-[2.5rem] bg-primary-50 basis-full lg:basis-1/4 flex flex-col items-center gap-3 text-center rounded shadow-sm transition hover:shadow-lg hover:-translate-y-3" v-for="listItem in pageData.content.sections['group-card'].group">
               <Icon :name="listItem.icon" class="text-primary" size="64px" />
              <h3 class="text-xl">{{ listItem.title }}</h3>
              <p class="text-base">{{ listItem.content }}
              </p>
            </li>
          </ul>
        </section>
        <section class="pt-3 pb-8">
          <h2 class="text-4xl text-center mb-8 lg:mb-16">{{ pageData.content.sections.paragraph.title }}</h2>
          <div class="flex flex-wrap lg:flex-nowrap items-center">
            <ul class="basis-full lg:basis-2/3 flex flex-col gap-4">
              <li v-for="tItem in pageData.content.sections.paragraph.body" :key="`tItem-${tItem.title}`">
                  <h3 class="text-2xl font-semibold">{{ tItem.title }}</h3>
                  <p class="text-lg">{{ tItem.content }}</p>
              </li>
            </ul>
            <div class="basis-full lg:basis-1/3 relative min-h-[12.5rem] mt-12 lg:mt-0">
              <n-img :img-src="pageData.content.sections.paragraph.images[0]" wrapper-class="absolute w-[55%] h-[10.5rem] object-cover rounded shadow-xl z-10 transition hover:z-20 hover:scale-110 outline-primary outline-offset-8 outline-8 hover:outline left-0 lg:-top-4" img-alt="" />
              <n-img :img-src="pageData.content.sections.paragraph.images[1]" wrapper-class="absolute w-[55%] h-[10.5rem] object-cover rounded shadow-xl z-10 transition hover:z-20 hover:scale-110 outline-primary outline-offset-8 outline-8 hover:outline right-0 lg:top-6" img-alt="" />
              <n-img :img-src="pageData.content.sections.paragraph.images[2]" wrapper-class="absolute w-[55%] h-[10.5rem] object-cover rounded shadow-xl z-10 transition hover:z-20 hover:scale-110 outline-primary outline-offset-8 outline-8 hover:outline left-[20%] -top-4 lg:top-20" img-alt="" />
            </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<style></style>
