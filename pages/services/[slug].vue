<script setup lang="ts">
interface ServiceData {
  data: {
    title: string;
    subtitle: string;
    picture: string;
    content: Array<{
      title: string;
      content: string;
    }>;
    meta_title: string;
    meta_description: string;
    active: boolean;
    address: string;
    createdAt: string | Date;
    description: string;
    id: number;
    medianRating: number;
    meta_keywords: string;
    ordersCount: number;
    ratingMetrics: number[];
    slug: string;
    totalRating: number;
    rates: Array<{
      id: number;
      name: string;
      rating: number;
      comment: string;
      createdAt: string | Date;
    }>;
  };
}
import { useWebsiteStore } from "~/store/website"; // import the auth store we just created

const route = useRoute();

const config = useRuntimeConfig()
const apiBaseUrl = config.public.apiBaseUrl;
const storageUrl = config.public.storageBaseUrl;
const webDomain = config.public.webDomain;

// const canonical = new URL(route.fullPath || '/seo-demo', webDomain).toString()
const website = useWebsiteStore();

const serviceData: ServiceData = await $fetch(`services/${route.params.slug}`, {
  method: "GET",
  baseURL: apiBaseUrl,
  headers: {
    "Language-Code": "ar",
    "Content-Type": "text/html; charset=UTF-8",
    "Accept": "application/json"
  },
});

useHead({
  // as a string,
  // where `%s` is replaced with the title
  title: serviceData.data.title,
});
useSeoMeta({
  ogSiteName: 'رؤية الخليج',
  title: serviceData.data.meta_title,
  description: serviceData.data.meta_description,

  ogTitle: serviceData.data.meta_title,
  ogDescription: serviceData.data.meta_description,
  ogImage: `${storageUrl}${serviceData.data.picture}`,
  ogUrl: `${webDomain}${route.fullPath}`,

  twitterCard: 'summary_large_image',
  twitterTitle: serviceData.data.meta_title,
  twitterDescription: serviceData.data.meta_description,
  twitterImage: `${storageUrl}${serviceData.data.picture}`,

  canonical: `${config.siteUrl}${route.fullPath}`
})
</script>
<template>
  <div class="pt-20">
    <div class="container">
      <header class="flex lg:px-24 items-center flex-wrap">
        <div class="basis-full lg:basis-1/2 lg:p-16 bg-white z-10" data-aos="zoom-in-left">
          <span class="text-base">خدماتنا</span>
          <h1 class="text-4xl font-bold">
            {{ serviceData ? serviceData.data.title : 'كشف تسربات المياه بالرياض - 0507228651' }}
          </h1>
          <a class="after:content-[''] after:absolute after:left-0 after:top-0 after:bottom-0 after:right-0 after:bg-primary after:transition after:-z-10 hover:after:scale-125 hover:after:opacity-0 after:rounded-full shadow hover:shadow-lg transition -translate-y-px hover:-translate-y-[3px] active:translate-y-0 relative bg-primary text-white px-8 py-4 rounded-full text-2xl md:text-3xl mt-8 w-fit flex items-center gap-2 group/cta"
            href="tel:+966507228651">
            اتصل بنا <span style="direction: ltr">+966 507228651</span>
            <span class="block group-hover/cta:animate-wiggle">
              <icons-phone svg-class="fill-white" />
            </span>
          </a>
        </div>
        <div class="basis-full lg:basis-1/2 px-4 lg:px-8" data-aos="zoom-in-left">
          <p class="text-base my-4 lg:my-auto">
            {{
              serviceData ? serviceData.data.subtitle : `مرحبًا بكم في مؤسسة رؤية الخليج، المؤسسة الرائدة في كشف تسربات
            المياه
            وعزل الأسطح وعزل الخزانات في المملكة العربية السعودية. منذ تأسيسنا،
            ونحن نعمل بجد لنكون الشركة المفضلة في هذا المجال، معتمدين على فريق
            متخصص من المهندسين والفنيين الذين يمتلكون خبرات واسعة ومعرفة عميقة
            في تقديم أفضل الخدمات لعملائنا.`
            }}
          </p>
        </div>
      </header>
      <main>
        <article>
          <!-- Stats -->
          <div class="h-[30rem] lg:h-[27.75rem] bg-cover mt-4 lg:-mt-16 relative z-0" data-aos="zoom-in-left">
            <n-img wrapper-class="w-full h-full absolute left-0 top-0 z-0"
              img-class="select-none w-full h-full object-cover object-[0%_20%]" :img-src="serviceData.data.picture"
              img-alt="صورة منزل" />

            <div
              class="absolute flex flex-col items-center justify-center left-0 right-0 md:right-auto md:left-20 top-0 md:top-auto bottom-[1.5rem] md:bg-primary-50/75 md:backdrop-blur-sm py-4 md:py-10 px-16 gap-y-2">
              <span class="text-6xl font-bold text-primary-800">{{ Number(serviceData.data.medianRating).toFixed(1)
              }}</span>
              <div class="flex items-center gap-x-1 justify-center">
                <span>({{ serviceData.data.totalRating }})</span>
                <RateStars :rating="serviceData.data.medianRating" />
              </div>
            </div>
            <div class="absolute left-0 lg:left-20 bottom-0 h-[1.5rem] w-full lg:w-[53.75rem] flex">
              <div class="h-full w-2/3 bg-primary-50/90"></div>
              <div class="h-full w-1/3 bg-primary-800/90"></div>
            </div>
          </div>
          <div class="py-4">
            <div class="my-6" v-for="(parItem, parIndex) in serviceData.data.content">
              <h2 class="text-2xl mb-2">{{ parItem.title }}</h2>
              <div v-html="parItem.content" class="editor-view"></div>
            </div>
          </div>
        </article>
      </main>
    </div>
    <section class="overflow-hidden py-16 container">
      <div class="flex flex-col lg:flex-row relative gap-y-4">
        <div class="lg:basis-1/2 lg:w-1/2">
          <div class="h-full">
            <div class="flex flex-col justify-center h-full text-center md:text-right">
              <h2 class="text-sm text-primary font-bold">آراء العملاء</h2>
              <h3 class="text-4xl text-primary-800 font-bold">قصص نجاح العملاء</h3>
              <div class="flex flex-col gap-y-1">
                  <!-- <div class="flex items-center gap-x-1 mb-1">
                    <Icon name="material-symbols:star-rate-rounded" size="16" class="text-primary-800" />
                    <span class="block">التقييمات</span>
                  </div> -->
                  <div class="grid grid-cols-1 md:grid-cols-2 items-center justify-center">
                    <div class="flex flex-col items-center">
                      <span class="text-6xl font-bold">{{ Number(serviceData.data.medianRating).toFixed(1) }}</span>
                      <RateStars :rating="serviceData.data.medianRating" />
                      <span class="text-[16px] text-gray-400">{{ serviceData.data.totalRating }}</span>
                    </div>
                    <div class="flex flex-col gap-y-1">
                      <div v-for="(rateCount, rateCountIndex) in serviceData.data.ratingMetrics"
                        class="flex items-center gap-x-2" :key="`rateCount-${rateCountIndex}`">
                        <span>{{ rateCount }}</span>
                        <span class="relative grow bg-gray-200 h-[10px] rounded-full">
                          <span class="absolute right-0 top-0 bottom-0 bg-primary rounded-full"
                            :style="[`width: ${(rateCount / serviceData.data.ratingMetrics.reduce((accumulator, currentValue) => accumulator + currentValue, 0) * 100)}%`]"></span>
                        </span>
                      </div>
                    </div>
                  </div>
              </div>
            </div>
          </div>
        </div>
        <div class="lg:basis-1/2 lg:w-1/2 relative z-10">
          <Testimonials :ratings="serviceData.data.rates" />
        </div>
      </div>
    </section>
  </div>
</template>
<style></style>