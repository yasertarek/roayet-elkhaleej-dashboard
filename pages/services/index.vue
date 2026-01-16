<script lang="ts" setup>
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { useWebsiteStore } from '~/store/website';

/**
 * Variables
 */
const config = useRuntimeConfig();
const route = useRoute();
const query = route.query;

const storageUrl = config.public.storageBaseUrl;
const webDomain = config.public.webDomain;
const website = useWebsiteStore();
const phoneNumber = website.phones.filter(p => p.type === 'phone')[0]?.number;
const selectedCatsIds = ref([]);
const searchVal = ref(query.search ?? null);

const servicesLoading = ref<boolean>(true);
const services = ref<Array<Service> | null>(null);
const servicesError = ref(null);


const servicePage = ref<number>(query.page ?? 1);
const servicePerPage = ref<number>(query.per_page ?? 110);
const servicesPagesCount = ref<number>(0);


const serviceSort = ref("desc");
const sortMenu = ref(false);
const sortMenuWrapper = ref(null);

const pageData = ref<any>(null);


/** 
 * Main Execution
 */

await getPageData();

/**
 * Meta & SEO
 */

 useHead({
  // as a string,
  // where `%s` is replaced with the title
  title: pageData.value.title,
});
useSeoMeta({
  ogSiteName: 'رؤية الخليج',
  title: pageData.value.meta_title,
  description: pageData.value.meta_description,

  ogTitle: pageData.value.og.title,
  ogDescription: pageData.value.og.description,
  ogImage: `${storageUrl}${pageData.value.og.image}`,
  ogUrl: `${webDomain}${route.fullPath}`,

  twitterCard: 'summary_large_image',
  twitterTitle: pageData.value.meta_title,
  twitterDescription: pageData.value.meta_description,
  twitterImage: `${storageUrl}${pageData.value.og.image}`,

  canonical: `${webDomain}${route.fullPath}`
});

// Use the useSchemaOrg composable to add the ItemList to the page schema
useSchemaOrg([
  defineItemList({
    itemListElement: services.value.map((item, index) =>
      // Use defineListItem for each item to add position and context
      defineListItem({
        position: index + 1,
        name: item.title,
        url: `${webDomain}/services/${item.slug}`,
      })
    ),
    // Specify the list order if needed (defaults to 'ItemListOrderAscending')
    itemListOrder: 'ItemListOrderAscending', 
  }),
]);



/**
 * Methods
 * 
 */

async function getPageData () {
  // Fetch any data needed for the page
  servicesLoading.value = true;
  try {
    const pageDataRes: any = await $fetch('pages/services', {
      baseURL: config.public.apiBaseUrl,
    });
    pageData.value = pageDataRes;
    services.value = pageDataRes.services;
  } catch (error) {
    console.error('Error fetching page data:', error);
  } finally {
    servicesLoading.value = false;
  }
}
async function getServices() {
  servicesLoading.value = true;
  try {
    const servicesRes: { meta: any, data: Array<Service> } = await $fetch('services', {
      baseURL: config.public.apiBaseUrl,
      params: {
        page: servicePage.value,
        per_page: servicePerPage.value,
        search: searchVal.value,
      }
    })
    servicesPagesCount.value = servicesRes.meta.last_page;
    services.value = servicesRes.data;
    console.log('servicesRes = ', servicesRes)
  } catch (error: any) {
    servicesError.value = error;
  } finally {
    servicesLoading.value = false;
  }
}
async function serviceSortHandler(sort = "desc") {
  if (serviceSort.value === sort) {
    sortMenu.value = false;
    return;
  }
  serviceSort.value = sort;
  await getServices();
  sortMenu.value = false;
  return;
}

</script>

<template>
  <div>
    <header class="z-[2] relative min-h-screen overflow-hidden">
      <div class="absolute inset-0 opacity-10 z-[3]">
        <div class="absolute top-20 right-20 w-72 h-72 bg-primary-400 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute bottom-20 left-20 w-96 h-96 bg-primary-300 rounded-full blur-3xl animate-pulse delay-700">
        </div>
      </div>

      <div class="absolute top-0 left-0 w-full h-full z-[1]">
        <div class="absolute top-0 left-0 h-full w-full h-2/3 lg:h-full overflow-hidden">
          <n-img imgSrc="default/landing-cta-bg.webp" imgAlt="فني كشف تسربات" imgClass="w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-br from-transparent via-primary via-50% to-gray-900"></div>
          <div class="absolute inset-0 bg-gradient-to-l from-primary-900 via-primary-900/70 to-transparent"></div>
        </div>
      </div>

      <div class="relative z-[4]">
        <div class="min-h-screen container flex justify-center text-center items-center">

          <div class="order-2 lg:order-1 text-white">
            <div
              v-if="pageData.content.header.banner.state"
              class="inline-flex items-center gap-2 bg-primary-500/20 backdrop-blur-sm border border-primary-400/30 px-4 py-2 rounded-full mb-6">
              <!-- <Star class="w-4 h-4 text-yellow-400 fill-yellow-400" /> -->
              <Icon :name="pageData.content.header.banner.icon" size="24" class="text-yellow" />
              <span class="text-sm">{{ pageData.content.header.banner.title }}</span>
            </div>

            <h1 class="text-white mb-6 leading-relaxed text-4xl md:text-5xl lg:text-6xl">
              {{ pageData.content.header.title[0] }}
              <span
                class="block mt-2 bg-gradient-to-r from-primary-400 to-cyan-300 bg-clip-text text-transparent leading-relaxed">
                {{ pageData.content.header.title[1] }}
              </span>
            </h1>

            <p class="text-primary-100 text-lg md:text-xl mb-8 leading-relaxed">
              {{ pageData.content.header.description }}
            </p>

            <div class="flex flex-col justify-center sm:flex-row gap-4 mb-8">
              <a :href="`tel:${phoneNumber}`"
                class="inline-flex items-center justify-center gap-3 bg-primary-600 hover:bg-primary-500 active:translate-y-0 -translate-y-px hover:-translate-y-[3px] text-white px-8 py-4 rounded-xl transition-all duration-300 shadow-2xl hover:shadow-primary-500/50">
                <!-- <Phone class="w-6 h-6" /> -->
                <Icon name="material-symbols:call" size="24" class="text-white" />
                <span class="text-lg">{{ pageData.content.header.cta.text }}</span>
              </a>

              <a href="#services"
                class="inline-flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded-xl transition-all duration-300">
                <span class="text-lg">{{ pageData.content.header.servicesBtn.text }}</span>
              </a>
            </div>

            <!-- <div class="grid grid-cols-3 gap-4">
              <div class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
                <div class="text-2xl md:text-3xl text-white mb-1">+1000</div>
                <div class="text-primary-200 text-sm">عميل راضي</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
                <div class="text-2xl md:text-3xl text-white mb-1">10</div>
                <div class="text-primary-200 text-sm">سنوات خبرة</div>
              </div>
              <div class="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-4">
                <0div class="text-2xl md:text-3xl text-white mb-1">24/7</div>
                <div class="text-primary-200 text-sm">خدمة دائمة</div>
              </div>
            </div> -->
          </div>

          <!-- <div class="order-1 lg:order-2 relative hidden lg:block">
            <div class="relative h-[500px]">

              <div
                class="absolute top-0 right-0 bg-white rounded-2xl p-6 shadow-2xl w-72 transform hover:scale-105 transition-all duration-300 animate-float">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                     <Icon name="mdi:shield-check" size="24" class="text-primary" />
                  </div>
                  <div>
                    <h3 class="text-gray-900 mb-2">ضمان 10 سنوات</h3>
                    <p class="text-gray-600 text-sm">ضمان مكتوب على جميع الخدمات</p>
                  </div>
                </div>
              </div>

              <div
                class="absolute top-40 right-20 bg-white rounded-2xl p-6 shadow-2xl w-72 transform hover:scale-105 transition-all duration-300 animate-float-delayed">
                <div class="flex items-start gap-4">
                  <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                     <Icon name="material-symbols:auto-fix" size="24" class="text-primary" />
                  </div>
                  <div>
                    <h3 class="text-gray-900 mb-2">كشف بدون تكسير</h3>
                    <p class="text-gray-600 text-sm">أحدث الأجهزة الإلكترونية</p>
                  </div>
                </div>
              </div>

              <div
                class="absolute bottom-0 right-10 bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-6 shadow-2xl w-72 text-white transform hover:scale-105 transition-all duration-300 animate-float">
                <div class="flex items-start gap-4">
                  <div
                    class="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center flex-shrink-0">
                     <Icon name="material-symbols:delivery-truck-bolt" size="24" class="text-primary-50" />
                  </div>
                  <div>
                    <h3 class="text-white mb-2">استجابة سريعة</h3>
                    <p class="text-primary-100 text-sm">نصل إليك في أقل من ساعة</p>
                  </div>
                </div>
              </div>

            </div>
          </div> -->

        </div>
      </div>

      <div class="absolute -bottom-[1px] left-0 w-full z-[5]">
        <svg viewBox="0 0 1440 120" xmlns="http://www.w3.org/2000/svg" class="w-full fill-bgColor">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" />
        </svg>
      </div>
    </header>
    <main>
      <section id="services" class="lg:py-16 py-12 bg-bgColor">
        <div class="container space-y-8">
          <div>
            <span class="text-2xl block text-primary text-center">خدماتنا</span>
            <h2 class="text-4xl font-bold text-primary-200 text-center">استكشف جميع خدماتنا المتخصصة في الكشف والعزل
              والصيانة
            </h2>
          </div>
          <form class="grid md:grid-cols-12 gap-x-4" @submit.prevent="getServices">
            <div class="md:col-span-6">
              <form-text-field inputClass="bg-white" prependIconSize="20" prependIconClass="text-gray-500"
                prependIcon="material-symbols:search" type="text" v-model="searchVal"
                placeholder="اكتب هنا للبحث عن خدمة ...">
                <template #append>
                  <button type="submit"
                    class="absolute left-2 top-[50%] -translate-y-1/2 bg-primary-600 hover:bg-primary-500 text-white rounded-full w-8 h-8 flex items-center justify-center">
                    <icons-search svg-class="fill-white" width="16" height="16" />
                  </button>
                </template>
              </form-text-field>
            </div>
            <form-select-field :options="website.cats" :placeholder="'صنف حسب'" :multiple="true" autocomplete
              :validation="{}" ref="selectFieldRef"
              wrapperClass="md:col-span-5 bg-white border-gray hover:border-primary hover:border-1 hover:border-solid"
              v-model="selectedCatsIds" :default-value="selectedCatsIds" v-if="website" @inputTrig="getServices">
              <template #prependInner>
                <Icon name="material-symbols:category" size="20" />
              </template>
            </form-select-field>
            <div class="relative md:col-span-1" ref="sortMenuWrapper">
              <button class="flex items-center gap-1 p-4 text-primary-700 tranisiton group" type="button"
                @click="sortMenu = !sortMenu">
                <icons-sort-amount-up svg-class="fill-primary-700 group-hover/tagDel:fill-error" width="16"
                  height="16" />
                <span class="text-base group-hover:text-primary">
                  <template v-if="serviceSort === 'asc'"> الأقدم </template>
                  <template v-else-if="serviceSort === 'desc'"> الأحدث </template>
                  <template v-else> رتب حسب </template>
                </span>
                <div :class="['transition', sortMenu ? 'rotate-180' : 'rotate-0']">
                  <icons-angle-down svg-class="fill-primary-700 group-hover:fill-primary transition" width="12"
                    height="12" />
                </div>
              </button>
              <ul :class="[
                'min-w-fit w-full bg-white absolute left-0 top-[100%] overflow-hidden max-h-30 shadow rounded py-2 z-20 transition origin-top',
                sortMenu
                  ? 'visible scale-y-100 opacity-100'
                  : 'scale-y-50 opacity-0 invisible',
              ]">
                <li :class="[
                  'text-sm py-1 px-6 cursor-pointer transition hover:translate-x-1',
                  serviceSort === 'desc'
                    ? 'hover:bg-primary-400 bg-primary text-primary-50'
                    : 'hover:bg-primary-50',
                ]" data-opt-val="desc" @click="serviceSortHandler('desc')">
                  الأحدث
                </li>
                <li :class="[
                  'text-sm py-1 px-6 cursor-pointer transition hover:translate-x-1',
                  serviceSort === 'asc'
                    ? 'hover:bg-primary-400 bg-primary text-primary-50'
                    : 'hover:bg-primary-50',
                ]" data-opt-val="asc" @click="serviceSortHandler('asc')">
                  الأقدم
                </li>
              </ul>
            </div>
          </form>
          <!-- Services -->
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6" v-if="servicesLoading">
            <div v-for="n in 6" :key="n" class="p-4 border border-gray-200 rounded-lg shadow animate-pulse">
              <div class="w-full h-48 bg-gray-300 mb-4 rounded"></div>
              <div class="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
              <div class="h-4 bg-gray-300 rounded w-1/2"></div>
            </div>
          </div>
          <div v-else-if="services">
            <!-- Service Card -->
            <div v-if="services.length === 0"
              class="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800 flex items-center gap-x-2">
              <span
                class="w-10 h-10 bg-yellow text-yellow-50 border border-yellow-100 rounded-full flex items-center justify-center">
                <Icon name="material-symbols:exclamation" size="28" />
              </span>
              <p>لا توجد خدمات مطابقة للبحث.</p>
            </div>
            <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div
                class="bg-white rounded-lg overflow-hidden h-[555px] flex flex-col justify-between transition shadow-sm hover:shadow-xl hover:-translate-y-[2px]"
                v-for="(service, sIndex) in services" :key="`sIndex-${sIndex}`">
                <NuxtLink :to="{ name: 'services-slug', params: { slug: service.slug } }"
                  class="block h-48 overflow-hidden">
                  <n-img wrapperClass="w-full h-48" :imgSrc="service.picture" :imgAlt="service.title"
                    imgClass="object-cover w-full h-full" />
                </NuxtLink>
                <div class="p-4 grow flex flex-col">
                  <div class="flex flex-col grow justify-between">
                    <h3 class="text-xl font-semibold text-primary-700 mb-2">
                      <NuxtLink class="hover:underline" :to="{ name: 'services-slug', params: { slug: service.slug } }">
                        {{ service.title }}
                      </NuxtLink>
                    </h3>
                    <p class="text-gray-600 text-sm mb-4">
                      {{ service.subtitle }}
                    </p>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-x-2">
                        <RateStars :rating="Number(service.medianRating)" />
                        <span class="text-sm">{{ service.medianRating }}</span>
                      </div>
                      <button
                        class="px-5 py-2 flex items-center justify-center gap-x-2 rounded-lg text-primary hover:bg-primary-50 transition">
                        <Icon name="material-symbols:star" size="16" />
                        <span>قيم الخدمة</span>
                      </button>
                    </div>
                  </div>
                  <hr class="my-4" />
                  <div class="flex flex-col justify-between grow">
                    <span class="text-sm mb-4 block">{{ service.totalRating }} تقييم من العملاء</span>
                    <ul class="flex item-center gap-4 text-xs mb-2">
                      <li class="py-1 px-2 bg-primary-50 rounded-full text-primary"
                        v-for="(catItem, catIndex) in service.cats" :key="`catIndex-${catIndex}`">{{ catItem.name }}
                      </li>
                    </ul>

                    <a class="bg-primary text-white block rounded flex items-center justify-center px-6 py-3 gap-x-2 hover:bg-primary-600 transition"
                      :href="`tel:+96612345678`">
                      <span>اطلب الخدمة الآن</span>
                      <Icon name="material-symbols:call" size="20" />

                    </a>
                  </div>

                  <!-- <span
                       class="inline-block bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium">
                       تعرف على الخدمة
                     </span> -->
                </div>
              </div>
            </div>
          </div>
        </div>
        <template v-if="services">
          <Pagination v-if="services.length > 0" v-model="servicePage" :total-pages="servicesPagesCount"
            @onChange="(pageNumb) => getServices()" />
        </template>
      </section>
    </main>
  </div>
</template>

<style></style>