<template>
  <nav :class="['right-0 left-0 h-20 z-40 transition-all ease-[linear(0,0.012_0.9%,0.05_2%,0.411_9.2%,0.517_11.8%,0.611_14.6%,0.694_17.7%,0.765_21.1%,0.824_24.8%,0.872_28.9%,0.91_33.4%,0.939_38.4%,0.977_50.9%,0.994_68.4%,1)] duration-[1500ms]', dynClasses.nav, wrapperClass]" ref="navRef">
    <div
      class="container flex justify-between items-center h-full relative z-10 w-full"
    >
      <nuxt-link :to="{ name: 'index' }" class="flex items-center gap-1">
        <main-logo :svg-class="dynClasses.logo" width="35" />
        <div>
          <p class="text-xl md:text-2xl text-nowrap">رؤية الخليج</p>
          <p class="text-[8px] ms-1">كشف تسربات المياه وعوازل الاسطح</p>
        </div>
      </nuxt-link>
      <Transition name="fade">
        <ul
          :class="[
            'flex gap-8 lg:h-20 bg-white flex-col justify-center items-center lg:flex-row lg:absolute bottom-0 lg:bottom-auto lg:top-0 transition lg:w-fit lg:mx-auto',
            dynClasses.links,
            menuState
              ? 'translate-x-0 opacity-100 z-40 fixed left-0 top-0 right-14'
              : '-translate-x-1/2 opacity-0 -z-10 invisible',
          ]"
          v-if="website.navbar"
        >
          <li
            v-for="(navItem, navIndex) in website.navbar"
            :key="`navIndex-${navIndex}`"
            :style="`order:${navItem.order}`"
          >
            <nuxt-link
              :class="[
                'relative after:content-[\'\'] after:absolute after:left-[50%] after:-bottom-2 after:border after:border-current after:-translate-x-[50%] after:scale-x-0 hover:after:scale-x-100 after:h-px after:w-full after:opacity-0 hover:after:opacity-100 after:transition after:duration-200',
                route.path === navItem.link
                  ? 'after:scale-x-100 after:opacity-100'
                  : '',
              ]"
              :to="navItem.link.replace(url.origin, '')"
              >{{ navItem.translations[0].title }}</nuxt-link
            >
          </li>
        </ul>
      </Transition>
      <span
        v-show="isMenuOpen"
        @click="isMenuOpen = !isMenuOpen"
        class="fixed top-0 right-0 bottom-0 left-0 bg-primary-800/50 block z-0"
      ></span>
      <div class="flex gap-4 items-center">
        <button aria-label="بحث" @click="searchDialog = true" class="hidden">
          <icons-search :svg-class="dynClasses.logo" width="20" height="20" />
        </button>
        <!-- <div class="relative">
          <button
            class="flex items-center gap-x-2"
            @click="isLangMenuOpen = !isLangMenuOpen"
          >
            <icons-globe :svg-class="dynClasses.logo" />
            {{ $t(locale) }}
            <icons-angle-down
              :svg-class="[
                dynClasses.logo,
                'transition-transform',
                isLangMenuOpen ? 'rotate-180' : '',
              ]"
              width="12"
              height="12"
            />
          </button>
          <ul
            :class="[
              'absolute right-0 min-w-full top-full bg-white text-primary-800 rounded transition origin-top',
              isLangMenuOpen ? 'scale-y-1' : 'scale-y-0',
            ]"
          >
            <li
              v-for="localeItem in locales"
              :key="localeItem.code"
              :class="[
                'px-3 py-2',
                localeItem.code === locale ? 'bg-primary text-white' : '',
              ]"
              @click="setLocale(locale.code)"
            >
                {{ $t(localeItem.code) }}
            </li>
          </ul>
        </div> -->
        <div class="relative" v-if="authenticated" ref="userMenuTarget">
          <button
            class="flex items-center gap-x-1"
            @click="isUserMenuOpen = !isUserMenuOpen"
            v-if="user"
          >
            <!-- <icons-user svg-class="fill-white" /> -->
            <div class="w-8 h-8 rounded-full overflow-hidden">
              <n-img :img-src="user.profilePicture" />
            </div>
            <p class="text-sm">{{ user.name }}</p>
          </button>
          <ul
            :class="[
              'shadow text-primary-800 border absolute rounded left-1/2 -bottom-2 translate-y-full -translate-x-1/2 bg-white text-nowrap py-1 text-center transition origin-top text-sm',
              isUserMenuOpen ? '' : 'scale-y-0 opacity-0',
            ]"
            @click="isUserMenuOpen = false"
          >
            <li>
              <nuxt-link
                :to="user?.role ? { name: 'dashboard' } : {name: 'user'}"
                class="flex items-center gap-x-1 py-2 px-5 block bg-grey-50 hover:bg-primary-50 cursor-pointer transition hover:translate-x-px w-full"
              >
                <icons-user svg-class="fill-primary-800" />
                الحساب
              </nuxt-link>
            </li>
            <li>
              <button
                class="flex items-center gap-x-1 py-2 px-5 bg-grey-50 hover:bg-primary-50 cursor-pointer transition hover:translate-x-px w-full"
                @click="logOut"
              >
                <icons-sign-out svg-class="fill-primary-800" />
                <span>خروج</span>
              </button>
            </li>
          </ul>
        </div>
        <nuxt-link
          :to="{ name: 'login' }"
          class="bg-primary text-white px-3 py-1 rounded gap-1 items-center flex items-center text-sm"
          v-else
        >
          <Icon name="material-symbols:login" />
          <span>
            <!-- {{ $t("Login") }} -->
            دخول
          </span>
          <!-- <icons-user :svg-class="dynClasses.logo" /> -->
        </nuxt-link>
        <button
          class="w-6 h-4 flex flex-col justify-between lg:hidden z-50 relative"
          @click="isMenuOpen = !isMenuOpen"
          aria-label="القائمة"
        >
          <span
            :class="[
              'border h-px w-full block transition duration-500',
              menuState
                ? 'border-error absolute top-1/2 left-0 origin-center rotate-45'
                : dynClasses.menuBtn,
            ]"
          ></span>
          <span
            :class="[
              'border h-px w-full block',
              menuState ? 'invisible' : dynClasses.menuBtn,
            ]"
          ></span>
          <span
            :class="[
              'border h-px w-full block transition duration-500',
              menuState
                ? 'border-error absolute top-1/2 left-0 origin-center -rotate-45'
                : dynClasses.menuBtn,
            ]"
          ></span>
        </button>
      </div>
    </div>
    <div
      :class="[
        'fixed left-0 top-0 right-0 bottom-0 -z-10 flex justify-center pt-24 transition',
        searchDialog
          ? 'translate-y-0 opacity-100 z-50 visible'
          : '-translate-y-20 opacity-0 invisible',
      ]"
    >
      <div
        class="absolute bg-black/25 left-0 right-0 bottom-0 top-0 z-0"
        @click="searchDialog = false"
      ></div>
      <div
        class="max-w-[52rem] rounded-lg w-full min-h-[32rem] max-h-[38rem] bg-white p-8 z-10"
      >
        <div class="flex gap-4 mb-4">
          <label
            for="search"
            class="shadow-sm relative bg-primary-50 block rounded grow"
          >
            <input
              id="search"
              placeholder="فيما تفكر ؟"
              class="focus:outline-0 w-full p-4 pr-[2.5rem] bg-transparent text-grey-700"
              v-model="blogSearch"
            />
            <div class="absolute top-[50%] -translate-y-[50%] right-[0.75rem]">
              <icons-search svgClass="fill-grey-700" height="18" width="18" />
            </div>
          </label>
          <button class="text-error" @click="searchDialog = false">
            إلغاء
          </button>
        </div>

        <div>
          <div class="grid grid-cols-3 gap-6" v-if="blogsLoading">
            <div
              v-for="cardSkel in cardSkelCount"
              :key="`cardSkel-${cardSkel}`"
            >
              <skeleton-card />
            </div>
          </div>
          <div v-else-if="blogsAPI" ref="sugBlgRef">
            <span class="text-xl text-primary-800 mb-4 block">نتائج البحث</span>
            <div
              v-if="blogsAPI.length === 0"
              class="text-black flex flex-col items-center text-center gap-y-4"
            >
              <icons-not-found />
              <div>
                <p>لا يوجد نتائج بحث مطابقة لـ "{{ blogSearch }}".</p>
                <p>
                  اذا كنت تريد اضافة مدونة لا توجد على المنصة، يمكنك التسجيل من
                  هنا
                  <nuxt-link
                    to="/"
                    class="bg-primary px-3 py-1 rounded text-sm text-white"
                    >إنشاء حساب</nuxt-link
                  >
                </p>
              </div>
            </div>
            <div
              class="overflow-x-auto scroll-smooth scrollbar-hidden"
              ref="sugBlgWrp"
              @scroll="scrollHandler"
              @scrollend="scrollEndHandler"
              v-else
            >
              <div class="flex gap-4 w-fit min-w-full">
                <div
                  class="basis-full shrink-0 md:basis-1/3"
                  v-for="(blogItem, sugBlgIndex) in blogsAPI"
                  :key="`sugBlgIndex-${sugBlgIndex}`"
                >
                  <blog-card
                    :blog-data="{
                      imgSrc: blogItem.imgSrc,
                      blogRoute: blogItem.blogRoute,
                      pubDate: blogItem.pubDate,
                      authorName: blogItem.authorName,
                      blogTitle: blogItem.blogTitle,
                    }"
                    size="small"
                  />
                </div>
              </div>
            </div>
          </div>
          <div class="relative" ref="sugBlgRef" v-else-if="website.recentBlogs">
            <span class="text-xl text-primary-800 mb-4 block">إقترحنا لك</span>
            <div
              class="overflow-x-auto scroll-smooth scrollbar-hidden"
              ref="sugBlgWrp"
              @scroll="scrollHandler"
              @scrollend="scrollEndHandler"
            >
              <div class="flex gap-4 w-fit min-w-full">
                <div
                  class="basis-full shrink-0 md:shrink lg:basis-1/3"
                  v-for="(recoBlogItem, sugBlgIndex) in website.recentBlogs"
                  :key="`sugBlgIndex-${sugBlgIndex}`"
                >
                  <blog-card
                    :blog-data="{
                      imgSrc: recoBlogItem.picture,
                      blogRoute: {
                        name: 'blog-slug',
                        params: { slug: recoBlogItem.slug },
                      },
                      pubDate: recoBlogItem.createdAt,
                      authorName: recoBlogItem.user.name,
                      blogTitle: recoBlogItem.title,
                    }"
                    size="small"
                  />
                </div>
              </div>
            </div>
            <button
              :disabled="sugBlgInx >= currentBlogsLength - 1"
              @click="slideToPR(1, null, sugBlgInx < currentBlogsLength - 1)"
              class="disabled:bg-grey-500 group disabled:opacity-80 md:hidden absolute left-0 top-[50%] text-primary text-2xl w-12 h-12 -translate-y-[50%] -translate-x-[50%] rounded-full bg-primary-50 flex items-center justify-center"
            >
              <icons-left-angle
                svg-class="group-disabled:stroke-grey-700 stroke-primary fill-transparent"
              />
            </button>
            <button
              :disabled="sugBlgInx < 1"
              @click="slideToPR(-1, null, sugBlgInx > 0)"
              class="disabled:bg-grey-500 group disabled:opacity-80 md:hidden absolute right-0 top-[50%] text-primary text-2xl w-12 h-12 -translate-y-[50%] translate-x-[50%] rounded-full bg-primary-50 flex items-center justify-center"
            >
              <icons-right-angle
                svg-class="group-disabled:stroke-grey-700 stroke-primary fill-transparent"
              />
            </button>
          </div>
        </div>
        <ul
          class="flex gap-4 justify-center items-center my-8 md:ho"
          v-if="currentBlogsLength > 3"
        >
          <li
            v-for="(sugBlgPagItem, sugBlgPagIndex) in currentBlogsLength"
            :key="`sugBlgPagIndex-${sugBlgPagIndex}`"
            :class="[
              'w-3 h-3 rounded-full relative cursor-pointer',
              sugBlgPagIndex === sugBlgInx
                ? 'bg-primary after:content-[\'\'] after:absolute after:-top-1 after:-right-1 after:-bottom-1 after:-left-1 after:rounded-full after:border after:border-solid after:border-primary'
                : 'bg-grey',
            ]"
            @click="slideToPR(null, sugBlgPagIndex, true)"
          ></li>
        </ul>
      </div>
    </div>
  </nav>
</template>
<script setup lang="ts">
import { ref, computed, onMounted, watch, type Ref, type ComputedRef } from "vue";
import { storeToRefs } from "pinia";
import { onClickOutside } from "@vueuse/core";

import { useWebsiteStore } from "~/store/website";
import { useAuthStore } from "~/store/auth";

// --- Stores & reusable types ---
const authStore = useAuthStore();
const { logout } = authStore;
const { authenticated, user } = storeToRefs(authStore); // both are refs

const website = useWebsiteStore();

// --- Nuxt composables ---
const { $viewport } = useNuxtApp();
const route = useRoute();
const router = useRouter();
const url = useRequestURL();

// runtime config
const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl as string;

// --- Refs with explicit types ---
const navRef: Ref<HTMLElement | null> = ref(null);
const userMenuTarget: Ref<HTMLElement | null> = ref(null);

onClickOutside(userMenuTarget, () => {
  isUserMenuOpen.value = false;
});

// user/menu state
const isUserMenuOpen = ref<boolean>(false);
const isMenuOpen = ref<boolean>(false);
const isLangMenuOpen = ref<boolean>(false);

// search & blogs
const searchDialog = ref<boolean>(false);
const cardSkelCount = ref<number>(6);
const blogsAPI = ref<Array<any> | null>(null);
const blogsTotal = ref<number>(0);
const blogsPage = ref<number>(1);
const blogsPerPage = ref<number>(10);
const blogsLoading = ref<boolean>(false);
const blogSearch = ref<string | null>(null);
const blogSort = ref<string>("desc");
const blogError = ref<string | null>(null);

// suggestion slider refs
const isSlideScroll = ref<boolean>(false);
const sugBlgRef: Ref<HTMLElement | null> = ref(null);
const sugBlgWrp: Ref<HTMLElement | null> = ref(null);
const sugBlgInx = ref<number>(0);

// UI helpers
const hasNavScrolled = ref<boolean>(false);

// --- props ---
const props = withDefaults(defineProps<{
  navType?: string;
  wrapperClass?: string | null;
}>(), {
  navType: "default",
  wrapperClass: null,
});

// --- computed values ---
const isMdAndDown: ComputedRef<boolean> = computed(() => {
  const bp = $viewport?.breakpoint?.value;
  return bp === "xs" || bp === "sm" || bp === "md";
});

const mdAndUp: ComputedRef<boolean> = computed(() => {
  const bp = $viewport?.breakpoint?.value;
  return bp === "md" || bp === "lg" || bp === "xl" || bp === "xxl";
});

const menuState: ComputedRef<boolean> = computed(() => {
  let finalValue = false;
  if (isMdAndDown.value && isMenuOpen.value) {
    finalValue = true;
    if (process.client) {
      document.documentElement.style.overflow = "hidden";
    }
  } else if (!isMdAndDown.value) {
    finalValue = true;
  } else {
    finalValue = false;
    if (process.client) {
      document.documentElement.style.overflow = "";
    }
  }
  return finalValue;
});

import type { ComputedRef as _ComputedRef } from "vue";
const dynClasses: _ComputedRef<{
  nav: string;
  logo: string;
  links: string;
  menuBtn: string;
}> = computed(() => {
  const finalValue = {
    nav: "",
    logo: "",
    links: "",
    menuBtn: "",
  };

  if (props.navType === "landing") {
    if (hasNavScrolled.value) {
      finalValue.nav = "fixed text-primary bg-white shadow";
      finalValue.logo = "fill-primary";
      finalValue.links = "text-primary lg:bg-transparent";
      finalValue.menuBtn = "border-primary";
    } else {
      finalValue.nav = "absolute text-white bg-transparent";
      finalValue.logo = "fill-white";
      finalValue.links = "text-primary lg:text-white lg:bg-transparent";
      finalValue.menuBtn = "border-white";
    }
  } else if (props.navType === "primary") {
    finalValue.nav = "fixed text-white bg-primary shadow";
    finalValue.logo = "fill-white";
    finalValue.links = "text-white lg:bg-transparent";
    finalValue.menuBtn = "border-white";
  } else {
    // default
    if (hasNavScrolled.value) {
      finalValue.nav = "fixed text-primary bg-white";
      finalValue.logo = "fill-primary";
      finalValue.menuBtn = "border-primary";
    } else {
      finalValue.nav = "fixed text-primary bg-white";
      finalValue.logo = "fill-primary";
      finalValue.menuBtn = "border-primary";
    }
  }

  return finalValue;
});

const userType = computed(() => {
  let final = "guest";
  if (authenticated.value) {
    final = user.value?.role === 'user' ? "user" : "admin";
  }
  return final;
});

// currentBlogsLength: website.recentBlogs may be array | undefined
const currentBlogsLength = computed(() => {
  if (blogsAPI.value) return blogsAPI.value.length;
  if (Array.isArray((website as any).recentBlogs)) return (website as any).recentBlogs.length;
  return 0;
});

// --- lifecycle & handlers ---
onMounted(() => {
  if (process.client) {
    window.addEventListener("scroll", navScrollHandler, { passive: true });
  }
});

function navScrollHandler(): void {
  if (!process.client) return;
  hasNavScrolled.value = window.scrollY > 100;
}

function slideToPR(opFct: number | null, index: number | null = null, condition = true) {
  isSlideScroll.value = true;
  slideTo(opFct, index, condition);
}

function slideTo(opFct: number | null, index: number | null = null, condition = true) {
  if (!process.client) return;
  if (!condition) {
    console.error("Slide not applied !");
    return;
  }
  const refEl = sugBlgRef.value;
  const wrpEl = sugBlgWrp.value;
  if (!refEl || !wrpEl) return;

  const slideAm = refEl.getBoundingClientRect().width;
  if (typeof index === "number") {
    sugBlgInx.value = index;
  } else if (typeof opFct === "number") {
    sugBlgInx.value = sugBlgInx.value + opFct;
  }
  const scrollVal =
    index !== null
      ? -(slideAm * index) - 16 * sugBlgInx.value
      : -(slideAm * sugBlgInx.value) - 16 * sugBlgInx.value;
  wrpEl.scrollTo({ left: scrollVal, behavior: "smooth" });
}

function scrollHandler(e: Event): void {
  const refEl = sugBlgRef.value;
  const wrpEl = sugBlgWrp.value;
  if (!refEl || !wrpEl) return;

  const slideAm = refEl.getBoundingClientRect().width;
  if (!isSlideScroll.value) {
    sugBlgInx.value = Math.abs(Math.round(wrpEl.scrollLeft / slideAm));
  }
}

function scrollEndHandler(e: Event): void {
  if (isSlideScroll.value) {
    isSlideScroll.value = false;
  } else {
    slideTo(null, sugBlgInx.value, true);
  }
}

// watch route change to close menus
watch(
  () => route.name,
  () => {
    isMenuOpen.value = false;
    searchDialog.value = false;
  }
);

// watch blogSearch to fetch blogs (debounce recommended but kept original behaviour)
// watch(
//   () => blogSearch.value,
//   () => {
//     getBlogs();
//   }
// );

// --- API / fetching ---
async function logOut(): Promise<void> {
  await logout();
  await website.fetchWebsiteData();
  // try {
  //   const { data: homeData } = await useFetch("/home", {
  //     method: "GET",
  //     baseURL: apiBaseUrl,
  //     headers: {
  //       "Language-Code": "ar",
  //     },
  //   });
  //   // call website action if exists
  //   if (typeof (website as any).setHomeData === "function") {
  //     (website as any).setHomeData(homeData.value);
  //   }
  //   await router.push("/");
  // } catch (err: unknown) {
  //   // swallow or log
  //   console.error("Logout: failed to re-fetch home data", err);
  //   await router.push("/");
  // }
}

async function getBlogs(): Promise<void> {
  blogsPage.value = 1;
  blogsLoading.value = true;
  try {
    const { data: blogsRes } = await useAsyncData("blogs", async () =>
      $fetch("blogs", {
        method: "GET",
        baseURL: apiBaseUrl,
        headers: {
          "Language-Code": "ar",
        },
        params: {
          page: blogsPage.value,
          search: blogSearch.value ?? undefined,
          sort: blogSort.value,
        },
      })
    );

    const res = blogsRes.value as any;
    if (res && res.data && Array.isArray(res.data)) {
      cardSkelCount.value = res.data.length;
      blogsTotal.value = res.meta?.total ?? 0;
      blogsAPI.value = res.data.map((item: any) => {
        return {
          imgSrc: item.profilePicture ?? item.imgSrc ?? "",
          pubDate: item.createdAt,
          authorName: item.user?.name ?? "Error",
          blogTitle: item.title,
          blogSubtitle: item.subtitle,
          blogRoute: { name: "blog-slug", params: { slug: item.slug } },
        };
      });
    } else {
      blogsAPI.value = [];
    }
  } catch (err: unknown) {
    const e = err as any;
    blogError.value = e?.message ?? String(err);
    blogsAPI.value = [];
  } finally {
    blogsLoading.value = false;
  }
}
</script>

<style lang=""></style>
