<template>
  <div>
    <landing-header :headerData="homeData.sections?.header" />
    <section class="py-6 md:py-12 relative z-1">
      <div class="container">
        <h2 class="text-4xl mb-8 font-bold text-center grad-text">أهم خدماتنا</h2>
        <!-- <services-swiper div-class="basis-8/12 overflow-hidden" /> -->
        <div class="flex flex-col gap-y-8">
          <div v-for="(serItem, serIndex) in homeData.featuredServices" :key="`serIndex-${serIndex}`" :class="[
            'flex flex-col items-center md:h-[16rem] overflow-hidden gap-4 md:gap-8',
            serIndex % 2 > 0
              ? 'md:rounded-l-full md:rounded-r md:flex-row-reverse shadow-service-rev'
              : 'md:rounded-r-full md:rounded-l md:flex-row shadow-service',
          ]">
            <div :class="[
              'flex flex-col md:flex-row grow gap-x-6 items-center p-4 md:p-0 order-2 md:order-1',
              serIndex % 2 > 0 ? 'md:pl-12' : 'md:pr-12',
            ]">
              <!-- <span class="text-primary-100 text-6xl font-bold"
                >0{{ serIndex + 1 }}</span
              > -->
              <h3 :class="[serIndex % 2 > 0 ? 'md:order-1' : 'md:order-2']">
                <nuxt-link class="hover:underline text-primary text-4xl" :to="{
                  name: 'services-slug',
                  params: {
                    slug: serItem.slug,
                  },
                }">
                  {{ serItem.title }}
                </nuxt-link>
              </h3>
              <div :class="['flex flex-col items-center', serIndex % 2 > 0 ? 'md:order-2' : 'md:order-1']">
                <span class="text-primary-100 text-6xl font-bold">{{ Number(serItem.medianRating).toFixed(1) }}</span>
                <RateStars :rating="serItem.medianRating" />
                <span class="text-[16px] text-gray-400">{{ serItem.totalRating }}</span>
              </div>
            </div>

            <div class="order-3 md:order-2">
              <div class="flex items-center gap-x-2 mb-4">
                <div class="rounded-full w-[30px] h-[30px] flex items-center justify-center bg-primary-50">
                  <icons-location svg-class="fill-primary" />
                </div>
                <div class="text-primary-800 text-md">
                  <!-- <h4 class="font-bold">المكان:</h4> -->
                  <p>{{ serItem.address }}</p>
                </div>
              </div>
              <div class="flex items-center gap-x-2 mb-4">
                <div class="rounded-full w-[30px] h-[30px] flex items-center justify-center bg-primary-50">
                  <icons-users svg-class="fill-primary" />
                </div>
                <div class="text-primary-800 text-md">
                  <!-- <h4 class="font-bold">المكان:</h4> -->
                  <p>{{ serItem.ordersCount }}</p>
                </div>
              </div>
            </div>
            <div class="grow min-w-[35%] h-full order-1 md:order-3">
              <nuxt-link class="block w-full h-full" :to="{
                name: 'services-slug',
                params: {
                  slug: serItem.slug,
                },
              }">
                <n-img :class="[
                  'w-full h-full object-cover object-top',
                  serIndex % 2 > 0 ? 'rounded-r' : 'rounded-l',
                ]" :img-src="serItem.picture" />
              </nuxt-link>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section
      :style="`background-image: url('${homeData.sections?.cta?.backgroundImage ? storageUrl + '/' + homeData.sections?.cta?.backgroundImage : '/imgs/ins-1.webp'}')`"
      :class="['relative h-[26.125rem] bg-cover flex items-center justify-center bg-fixed z-[11]']">
      <div class="z-0 absolute left-0 top-0 right-0 bottom-0 bg-hero-pattern"></div>
      <div class="container relative z-1">
        <h2 class="text-5xl text-white mb-8 font-bold text-center">
          {{ homeData.sections?.cta?.title }}
        </h2>
        <div class="flex flex-col md:flex-row items-center justify-center gap-x-8 gap-y-4">
          <a :href="`tel:${homeData.sections?.cta?.phoneNumber}`"
            class="after:content-[''] after:absolute after:left-0 after:top-0 after:bottom-0 after:right-0 after:bg-primary after:transition after:-z-10 hover:after:scale-125 hover:after:opacity-0 after:rounded-full relative bg-primary text-white py-3 px-5 rounded-full flex items-center gap-2 shadow hover:shadow-lg transition -translate-y-px hover:-translate-y-[3px] active:translate-y-0">
            {{ homeData.sections?.cta?.phoneText }}
            <icons-phone :height="16" :width="16" />
          </a>
          <a :href="`https://wa.me/${homeData.sections?.cta?.whatsappNumber}`"
            class="after:content-[''] after:absolute after:left-0 after:top-0 after:bottom-0 after:right-0 after:bg-wa-pattern after:transition after:-z-10 hover:after:scale-125 hover:after:opacity-0 after:rounded-full relative bg-wa-pattern text-white py-3 px-5 rounded-full flex items-center gap-2 shadow hover:shadow-lg transition -translate-y-px hover:-translate-y-[3px] active:translate-y-0">
            {{ homeData.sections?.cta?.whatsappText }}
            <icons-brands-wa :height="18" :width="18" />
          </a>
        </div>
      </div>
    </section>
    <section class="py-6 md:py-12 z-10 relative bg-white">
      <!-- <h2 class="text-4xl mb-8 font-bold text-center grad-text">{{ homeData.sections?.testimonials.title }}</h2> -->
      <div
        class="flex flex-col md:flex-row relative after:content-[''] after:w-[806px] after:h-[806px] after:bg-primary-200 after:absolute after:-left-[42%] after:top-[50%] after:translate-x-[50%] after:-translate-y-[50%] after:rounded-[50%] after:z-1
              before:content-[''] before:w-[825px] before:h-[825px] before:bg-primary-50 before:absolute before:-left-[42%] before:top-[50%] before:translate-x-[50%] before:-translate-y-[50%] before:rounded-[50%] before:z-1
        ">
        <div class="text-center md:text-right md:basis-1/3 md:w-1/3 relative z-[12]">
          <div class="container h-full">
            <div class="flex flex-col justify-center h-full">
              <h2 class="text-sm text-primary font-bold">آراء العملاء</h2>
              <h3 class="text-4xl text-primary-800 font-bold">قصص نجاح العملاء</h3>
            </div>
          </div>
        </div>
        <div class="md:basis-2/3 md:w-2/3 relative z-10">
          <Testimonials :ratings="homeData.sections?.testimonials.rates" />
        </div>
      </div>
    </section>
    <section class="pb-6 md:pb-12 z-1 relative bg-white">
      <div class="container">
        <h3 class="text-4xl font-bold mb-8 grad-text">مشاركات مميزة</h3>
        <div class="flex flex-col md:flex-row gap-x-8 gap-y-12 relative z-[11]" v-if="homeData.recentBlogs">
          <div class="md:basis-1/2" data-aos="fade-up" v-if="homeData.recentBlogs[0]">
            <blog-card :blog-data="{
              imgSrc: homeData.recentBlogs[0].picture,
              blogRoute: {
                name: 'blog-slug',
                params: { slug: homeData.recentBlogs[0].slug },
              },
              pubDate: homeData.recentBlogs[0].createdAt,
              authorName: homeData.recentBlogs[0].user.name,
              blogTitle: homeData.recentBlogs[0].title,
              blogSubtitle: homeData.recentBlogs[0].subtitle,
            }" />
          </div>
          <div class="md:basis-1/2 flex flex-col">
            <div class="grow flex flex-col gap-4 backdrop-blur-sm relative z-[12] bg-white/50 rounded">
              <blog-card wrapperClasses="" v-for="(blogItem, blogIndex) in homeData.recentBlogs.slice(1, 3)" variant="horizontal"
                :key="`blogIndex-${blogIndex}`" :blog-data="{
                  imgSrc: blogItem.picture,
                  blogRoute: {
                    name: 'blog-slug',
                    params: { slug: blogItem.slug },
                  },
                  pubDate: blogItem.createdAt,
                  authorName: blogItem.user.name,
                  blogTitle: blogItem.title,
                  blogSubtitle: blogItem.subtitle,
                }" />
              <!-- <div v-for="(blogItem, blogIndex) in homeData.recentBlogs.slice(1, 3)" :key="`blogIndex-${blogIndex}`"
                data-aos="fade-down"
                class="grow flex flex-col md:flex-row items-center gap-4 shadow rounded overflow-hidden">
                <div class="md:basis-1/3 md:h-full">
                  <nuxt-link :to="{ name: 'blog-slug', params: { slug: blogItem.slug } }" class="block w-full h-full">
                    <n-img :img-src="blogItem.picture" />
                  </nuxt-link>
                </div>
                <div class="md:basis-2/3">
                  <div class="text-xs mb-2">
                    بواسطة أدمن {{ blogItem.user.name }} |
                    {{
                      new Date(blogItem.createdAt).toLocaleString(`ar-us`, {
                        dateStyle: "full",
                      })
                    }}
                  </div>
                  <nuxt-link class="hover:underline text-2xl mb-1"
                    :to="{ name: 'blog-slug', params: { slug: blogItem.slug } }">{{ blogItem.title
                    }}</nuxt-link>
                  <p class="text-grey-700 text-base">
                    {{ blogItem.subtitle }}
                  </p>
                  <nuxt-link class="py-3 block hover:underline text-primary font-bold rounded"
                    :to="{ name: 'blog-slug', params: { slug: blogItem.slug } }">أكمل القراءة</nuxt-link>
                </div>
              </div> -->
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="py-12">
      <div class="container">
        <div class="flex flex-col md:flex-row gap-8 bg-primary-50 p-5 md:p-20 relative">
          <div class="absolute left-0 bottom-full h-[1.4375rem] w-3/4 flex">
            <div class="h-full w-1/4 bg-primary" data-aos="zoom-out-right"></div>
            <div class="h-full w-3/4 bg-primary-800" data-aos="zoom-out-right"></div>
          </div>
          <div data-aos="zoom-in-left" v-for="secItem in homeData.sections?.about_article_1"
            :key="`secItem-${secItem.title}`" class="flex-1">
            <h3 class="text-base mb-6">{{ secItem.subtitle }}</h3>
            <h4 class="text-3xl mb-3">
              {{ secItem.title }}
            </h4>
            <p class="text-base text-grey-800 mb-4">
              {{ secItem.description }}
            </p>
            <nuxt-link v-if="secItem.link" :to="secItem.link" class="text-primary font-bold">إعرف المزيد ></nuxt-link>
          </div>
        </div>
      </div>
    </section>
    <section>
      <div class="container">
        <div class="relative md:h-[44rem] my-12">
          <div class="md:absolute md:right-0 md:left-1/4 md:top-0 md:bottom-0" data-aos="zoom-out-left">
            <n-img :img-src="homeData.sections?.about_article_2?.image" />
          </div>
          <div
            class="-mt-32 md:mt-0 z-10 relative md:absolute md:left-0 md:bottom-0 md:right-1/3 md:p-20 md:bg-white bg-sec-pattern p-4"
            data-aos="zoom-out-left">
            <h3 class="text-base mb-6">{{ homeData.sections?.about_article_2?.subtitle }}</h3>
            <h2 class="text-4xl mb-4">
              {{ homeData.sections?.about_article_2?.title }}
            </h2>
            <p class="text-base text-grey-800 mb-8">
              {{ homeData.sections?.about_article_2?.description }}
            </p>
            <nuxt-link :to="{ name: 'about' }" class="px-12 py-4 bg-primary text-white">إكتشف قصتنا</nuxt-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useWebsiteStore } from "~/store/website"; // import the auth store we just created

// const { locale } = useI18n();
const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl;
const route = useRoute();

const storageUrl = useRuntimeConfig().public.storageBaseUrl;
const webDomain = useRuntimeConfig().public.webDomain;

const website = useWebsiteStore();


const homeData = await $fetch<HomepageData>("home", {
  method: "GET",
  baseURL: apiBaseUrl,
  headers: {
    "Language-Code": "ar",
  },
});

console.log('homeData', homeData);

// const { data: recentBlogs }: { data: { value: { data: Array<object> } } } =
//   await useAsyncData("recentBlogs", async () =>
//     $fetch("blogs/recommendations", {
//       method: "GET",
//       baseURL: apiBaseUrl,
//       headers: {
//         "Language-Code": "ar",
//       },
//     })
//   );
// homeData.setRecoBlogs(recentBlogs.value.data);
// useSeoMeta({
//   ogTitle: "رؤية الخليج",
//   description:
//     "كشف تسربات المياه بدون تكسير وعزل الاسطح والخزانات بأحدث الوسائل والأدوات",
//   ogDescription:
//     "كشف تسربات المياه بدون تكسير وعزل الاسطح والخزانات بأحدث الوسائل والأدوات",
//   ogImage: "https://roayet-elkhaleej.com//imgs/og-bg.png",
// });
useSeoMeta({
  // SEO
  titleTemplate: homeData.sections?.meta.title,
  // title: homeData.sections?.meta.title,
  description: homeData.sections?.meta.description,
  keywords: homeData.sections?.meta.keywords,
  robots: 'index, follow',

  // Canonical
  // canonical: 'https://example.com/page',

  // Open Graph
  ogTitle: homeData.sections?.meta.og.title,
  ogDescription: homeData.sections?.meta.og.description,
  ogType: 'website',
  ogUrl: `${webDomain}${route.fullPath}`,
  ogImage: `${storageUrl}/${homeData.sections?.meta.og.image}`,
  ogImageWidth: '1200',
  ogImageHeight: '630',
  ogImageAlt: 'صورة الصفحة الرئيسية',
  ogLocale: 'ar_SA',        // for Saudi specific
  ogSiteName: 'رؤية الخليج',

  // Twitter
  twitterCard: 'summary_large_image',
  twitterSite: '@roayetalkhaleej',
  twitterCreator: '@roayetalkhaleej',
  twitterTitle: homeData.sections?.meta.og.title,
  twitterDescription: homeData.sections?.meta.og.description,
  twitterImage:  `${storageUrl}/${homeData.sections?.meta.og.image}`,

  // Mobile & Browser
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#ffffff',

  // Icons
  // icon: '/favicon.ico',               // modern
  // appleTouchIcon: '/apple-touch.png',

  // Web App
  // manifest: '/site.webmanifest',
  // msapplicationTileColor: '#ffffff',

  // Structured Data (JSON-LD)
  // script: [
  //   {
  //     type: 'application/ld+json',
  //     children: JSON.stringify({
  //       "@context": "https://schema.org",
  //       "@type": "WebPage",
  //       name: "",
  //       description: "",
  //       url: "https://example.com/page"
  //     })
  //   }
  // ]
})

</script>
