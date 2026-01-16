<template>
  <div class="overflow-x-hidden ">
    <!-- <LoadingProg /> -->
    <LoadingScreen v-if="!isMounted" />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
    <Toast />
    <CookieBanner />
    <div class="">
      <div v-if="!isOnline"
        class="fixed left-[50%] -translate-x-[50%] bottom-8 z-9999 bg-error-50 text-error p-4 rounded-lg flex items-center justify-center gap-x-3">
        <span class="bg-error text-error-50 w-[32px] h-[32px] rounded-full flex items-center justify-center">
          <Icon name="material-symbols:signal-wifi-statusbar-not-connected" size="20" />
        </span>
        <div class="flex flex-col">
          <span class="text-lg">تعذر الإتصال بالإنترنت</span>
          <span class="text-xs text-error-300">يبدو ان هناك خطأ في الإتصال بالإنترنت، جاري محاولة إعادة الإتصال
            ...</span>
          <span class=""></span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useWebsiteStore } from "~/store/website"; // import the auth store we just created
import { storeToRefs } from "pinia"; // import storeToRefs helper hook from pinia
import { useAuthStore } from "~/store/auth"; // import the auth store we just created
import LoadingScreen from "./components/LoadingScreen.vue";
import { onMounted, ref } from "vue";

const token = useCookie("token");

onMounted(() => {
  isMounted.value = true;
});

const website = useWebsiteStore();
await website.fetchWebsiteData();
const { isOnline, reconnect } = useNetworkStatus();
const { authenticated, user } = storeToRefs(useAuthStore()); // use authenticated action from  auth store
const isMounted = ref(false);

watch(isOnline, (newVal) => {
  if (newVal) {
    reconnect()
  }
});

setTimeout(() => {
  isMounted.value = true;
}, 2000);

const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl;
const storageUrl = config.public.storageBaseUrl;

const userType = computed(() => {
  let final = 'guest';
  const adminRoles = ['moderator', 'supervisor']
  if (authenticated.value) {
    final = adminRoles.includes(user.value?.role.toLowerCase()) ? 'admin' : 'user'
  }
  return final
});
useSeoMeta({
  // or as a function
  titleTemplate: (productCategory) => {
    return productCategory
      ? `${productCategory} - رؤية الخليج`
      : website.sections?.meta.title || 'رؤية الخليج';
  },
  ogSiteName: 'رؤية الخليج',
  // script: [
  //   {
  //     hid: "breadcrumbs-json-ld",
  //     type: "application/ld+json",
  //     textContent: JSON.stringify(jsonld),
  //   },
  // ],
});
useSchemaOrg([
  defineLocalBusiness({
    '@type': 'HomeAndConstructionBusiness',

    // Basic Information
    name: 'رؤية الخليج',
    description: 'مؤسسة سعودية متخصصة في كشف تسربات المياه وعزل الأسطح والأسقف والخزانات باستخدام أحدث التقنيات الحرارية والحديثة داخل الرياض والمناطق المجاورة.',
    url: 'https://roayet-elkhaleej.com',

    // Logo (Optional but recommended)
    logo: storageUrl + '/default/logo-primary.png',

    // Contact
    telephone: '+966540000000',

    // Location
    address: {
      streetAddress: '2909 Street 151, Building 8128, Al Malqa District',
      addressLocality: 'Riyadh',
      addressRegion: 'Riyadh',
      postalCode: '12653',
      addressCountry: 'SA'
    },

    // Geo (Optional but boosts SEO)
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '24.797191',
      longitude: '46.594513'
    },

    // Opening Hours
    openingHours: [
      'Sa-Th 08:00-22:00',
      'Fr 16:00-22:00'
    ],

    // Same as (Optional)
    sameAs: [
      // 'https://maps.google.com',
      'https://www.facebook.com/roayetelkhaleej',
      'https://www.instagram.com/roayet_alkhaleej/',
      // 'https://www.youtube.com'
    ],

    // Service Area (Important)
    areaServed: {
      '@type': 'City',
      name: 'Riyadh'
    },

    // Services Offered
    makesOffer: [
      {
        '@type': 'Offer',
        name: 'كشف تسربات المياه',
        description: 'كشف تسربات المياه دون تكسير باستخدام أحدث أجهزة الفحص الحراري والصوتي.'
      },
      {
        '@type': 'Offer',
        name: 'عزل الأسطح',
        description: 'عزل أسطح مائي وحراري باستخدام أفضل المواد المعتمدة مثل البولي يوريثان والسيليكون فليكس.'
      },
      {
        '@type': 'Offer',
        name: 'عزل الخزانات',
        description: 'عزل الخزانات العلويّة والأرضية لمنع التسربات وتلف الهيكل الإنشائي.'
      },
      {
        '@type': 'Offer',
        name: 'عزل الحمامات والمطابخ',
        description: 'عزل كامل للمناطق الرطبة داخل المنازل لمنع تسرب المياه المستقبلية.'
      }
    ],
  }),
  defineWebSite({
    name: "رؤية الخليج",
    url: "https://roayet-elkhaleej.com",
  }),
  // Define the aggregate rating for the organization
  defineAggregateRating({
    ratingValue: '4.5', // The average rating
    reviewCount: '120', // The total number of reviews
  })
])
</script>


<style></style>