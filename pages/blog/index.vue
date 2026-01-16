<template lang="">
  <div class="pb-8">
    <pages-hero pageBCTitle="المدونة" pageTitle="المدونة" />
    <main>
      <div class="container">
        <div
          class="w-full bg-white rounded-lg md:rounded-full px-3 py-2 shadow flex flex-wrap -translate-y-[50%] relative z-20"
        >
          <label
            for="search"
            class="shadow-sm relative block rounded-lg md:rounded-full grow border border-primary-50"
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
          <div class="relative" @click="handleClick" ref="filterMenuWrapper">
            <button
              class="flex items-center gap-1 p-4 text-primary-700 tranisiton group"
              @click="filterMenu = !filterMenu"
            >
              <icons-filter
                svg-class="fill-primary-700 group-hover:fill-primary transition"
              />
              <ul v-if="selectedCats.length > 0" class="flex gap-1">
                <li
                  class="flex items-center gap-1 px-3 py-1 rounded-full bg-primary-50 text-xs hover:bg-primary-100"
                  v-for="(chsCatItem, chsCatIndex) in selectedCats.slice(
                    0,
                    maxVisCat
                  )"
                  :key="`chsCatIndex-${chsCatIndex}`"
                >
                  <span>{{ chsCatItem.title }}</span>
                  <span
                    class="block w-3 h-3 flex items-center justify-center group/tagDel"
                    @click.stop="removeCat(chsCatItem.id)"
                  >
                    <icons-times-circle
                      svg-class="fill-primary-700 group-hover/tagDel:fill-error"
                      width="12"
                      height="12"
                    />
                  </span>
                </li>
              </ul>
              <span class="text-base group-hover:text-primary" v-else
                >صنف حسب</span
              >
              <span
                v-if="selectedCatsIds.length > maxVisCat"
                class="text-[10px] w-4 h-4 flex justify-center items-center bg-primary-100 rounded-full"
              >
                +{{ selectedCatsIds.length - maxVisCat }}
              </span>
              <div
                :class="['transition', filterMenu ? 'rotate-180' : 'rotate-0']"
              >
                <icons-angle-down
                  svg-class="fill-primary-700 group-hover:fill-primary transition"
                  width="12"
                  height="12"
                />
              </div>
            </button>
            <ul
              :class="[
                'min-w-fit w-full bg-white absolute left-0 top-[100%] overflow-auto max-h-30 shadow rounded py-2 transition origin-top z-30',
                filterMenu
                  ? 'visible scale-y-100 opacity-100'
                  : 'scale-y-50 opacity-0 invisible',
                catFilterLoading ? 'pointer-events-none' : 'pointer-events-auto',
              ]"
            >
              <!-- <li class="py-1 px-6 cursor-pointer hover:bg-primary-400 transition hover:translate-x-1 bg-primary text-primary-50">تصنيف 1</li> -->
              <li
                :class="[
                  'text-sm py-1 px-6 cursor-pointer transition hover:translate-x-1',
                  selectedCatsIds.includes(catItem.id)
                    ? 'hover:bg-primary-400 bg-primary text-primary-50'
                    : 'hover:bg-primary-50',
                ]"
                v-for="(catItem, catIndex) in cats"
                :key="`catIndex-${catIndex}`"
                @click="onCatClick(catItem.id)"
              >
                {{ catItem.name }}
              </li>
            </ul>
          </div>
          <div class="relative" ref="sortMenuWrapper">
            <button
              class="flex items-center gap-1 p-4 text-primary-700 tranisiton group"
              @click="sortMenu = !sortMenu"
            >
              <icons-sort-amount-up
                svg-class="fill-primary-700 group-hover/tagDel:fill-error"
                width="16"
                height="16"
              />
              <span class="text-base group-hover:text-primary">رتب حسب</span>
              <div
                :class="['transition', sortMenu ? 'rotate-180' : 'rotate-0']"
              >
                <icons-angle-down
                  svg-class="fill-primary-700 group-hover:fill-primary transition"
                  width="12"
                  height="12"
                />
              </div>
            </button>
            <ul
              :class="[
                'min-w-fit w-full bg-white absolute left-0 top-[100%] overflow-auto max-h-30 shadow rounded py-2 transition origin-top',
                sortMenu
                  ? 'visible scale-y-100 opacity-100'
                  : 'scale-y-50 opacity-0 invisible',
              ]"
            >
              <li
                :class="[
                  'text-sm py-1 px-6 cursor-pointer transition hover:translate-x-1',
                  blogSort === 'desc'
                    ? 'hover:bg-primary-400 bg-primary text-primary-50'
                    : 'hover:bg-primary-50',
                ]"
                data-opt-val="desc"
                @click="blogSort = 'desc'"
              >
                الأحدث
              </li>
              <li
                :class="[
                  'text-sm py-1 px-6 cursor-pointer transition hover:translate-x-1',
                  blogSort === 'asc'
                    ? 'hover:bg-primary-400 bg-primary text-primary-50'
                    : 'hover:bg-primary-50',
                ]"
                data-opt-val="asc"
                @click="blogSort = 'asc'"
              >
                الأقدم
              </li>
            </ul>
          </div>
        </div>
        <span class="text-xl text-error">{{ error }}</span>
        <h3 class="text-3xl mb-6 mt-3">كل المقالات</h3>
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6" v-if="blogsLoading">
          <div v-for="cardSkel in cardSkelCount" :key="`cardSkel-${cardSkel}`">
            <skeleton-card />
          </div>
        </div>
        <template v-else-if="blogsAPI">
          <div v-if="blogsAPI.length === 0">
            <span>لا يوجد نتائج</span>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-6" v-else>
            <div v-for="(blogItem, blogIndex) in blogsAPI" :key="`blogIndex-${blogIndex}`">
              <blog-card :blogData="blogItem" />
            </div>
          </div>
        </template>
        <nav class="py-4 mt-8">
          <ol class="flex gap-4 justify-center items-end">
            <li
              v-for="(blogsPageNum, blogsPageIndex) in blogsPages"
              :class="[
                'transition text-base w-8 h-8 rounded cursor-pointer flex items-center justify-center',
                blogsPageNum === blogsPage
                  ? 'bg-primary text-white'
                  : 'bg-grey-400',
              ]"
              @click="paginateBlogs(blogsPageNum)"
            >
              {{ blogsPageNum }}
            </li>
          </ol>
        </nav>
      </div>
    </main>
  </div>
</template>
<script setup>
///import { useSchemaOrg } from "@unhead/schema-org";
import { useRuntimeConfig, useSeoMeta } from "nuxt/app";
import { useWebsiteStore } from "~/store/website";
/**
 * Variables
 */
const website = useWebsiteStore();
const webDomain = useRuntimeConfig().public.webDomain;
const storageUrl = useRuntimeConfig().public.storageBaseUrl;
const route = useRoute();
const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl;
const cardSkelCount = ref(6);
const blogsAPI = ref(null);
const blogsTotal = ref(0);
const blogsPage = ref(1);
const blogsPerPage = ref(10);
const blogsLoading = ref(false);
const blogSearch = ref(null);
const blogSort = ref('desc');
const error = ref(null);
const filterMenu = ref(false);
const sortMenu = ref(false);
const filterMenuWrapper = ref(null);
const sortMenuWrapper = ref(null);
const sortVal = ref("new");
const cats = ref([]);
const catFilterLoading = ref(false);
const selectedCatsIds = ref([]);
const maxVisCat = 2;
const pageData = ref(null);
/**
 * Computed properties
 */
const selectedCats = computed(() => {
  return cats.value.filter((catItem) =>
    selectedCatsIds.value.includes(catItem.id)
  );
});
const blogsPages = computed(() => {
  return Math.ceil(blogsTotal.value / blogsPerPage.value);
});
/**
 * Methods
 */
async function onCatClick(catId) {
  catFilterLoading.value = true;
  const catIndex = selectedCatsIds.value.indexOf(catId);
  if (catIndex > -1) {
    selectedCatsIds.value.splice(catIndex, 1);
  } else {
    selectedCatsIds.value.push(catId);
  }
  await getBlogs();
}
function removeCat(catId) {
  const catIndex = selectedCatsIds.value.indexOf(catId);
  if (catIndex > -1) {
    selectedCatsIds.value.splice(catIndex, 1);
  }
}
function paginateBlogs(pageNum) {
  blogsPage.value = pageNum;
  getBlogs();
}
async function getCats() {
  try {
    const catsRes = await $fetch("cats", {
        method: "GET",
        baseURL: apiBaseUrl,
        headers: {
          "Language-Code": "ar",
        },
      })
    cats.value = catsRes.data;
  } catch (err) {
    error.value = err.message;
    cats.value = [];
  }
}
async function getBlogs() {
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
          search: blogSearch.value,
          sort: blogSort.value,
          cats: selectedCatsIds.value,
        },
      })
    );
    cardSkelCount.value = blogsRes.value.data.length;
    blogsTotal.value = blogsRes.value.meta.total;
    blogsAPI.value = blogsRes.value.data.map((item) => {
      return {
        imgSrc: item.picture,
        pubDate: item.createdAt,
        authorName: item.user ? item.user.name : 'Error',
        blogTitle: item.title,
        blogSubtitle: item.subtitle,
        commentsCount: item.commentsCount,
        reactionsCount: item.reactionsCount,
        blogRoute: { name: "blog-slug", params: { slug: item.slug } },
      };
    });
  } catch (err) {
    error.value = err.message;
    blogsAPI.value = [];
  } finally {
    catFilterLoading.value = false;
    blogsLoading.value = false;
  }
}
async function getPageData() {
  try {
    const pageDataRes = await $fetch("pages/blog", {
      method: "GET",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
      },
    });
    console.log('pageDataRes', pageDataRes);
    pageData.value = pageDataRes;
    blogsAPI.value = pageDataRes.blog.map((item) => {
      return {
        imgSrc: item.picture,
        pubDate: item.createdAt,
        authorName: item.user ? item.user.name : 'Error',
        blogTitle: item.title,
        blogSubtitle: item.subtitle,
        commentsCount: item.commentsCount,
        reactionsCount: item.reactionsCount,
        blogRoute: { name: "blog-slug", params: { slug: item.slug } },
      };
    });
  } catch (error) {
    console.log('error', error);
  }finally{

  }
}
/**
 * Main flow
 */
await getPageData();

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

useSchemaOrg([
  defineArticle({
    // Properties are automatically inferred from useHead/useSeoMeta where possible
    // You can explicitly set properties using data from your post object:
    headline: pageData.value.title,
    description: pageData.value.description,
    image: pageData.value.image ? `${useRuntimeConfig().public.site.url}${pageData.value.image}` : null,
    datePublished: new Date(pageData.value.publishedAt),
    dateModified: new Date(pageData.value.updatedAt || pageData.value.publishedAt),
    author: {
      '@type': 'Person',
      name: pageData.value.author || 'Your Name',
    },
    // Other properties like publisher are often inferred from site config
  })
]);

watch(
  () => [blogSearch.value, blogSort.value],
  () => {
    getBlogs();
  }
)

onMounted(async() => {
  document.addEventListener("click", (e) => {
    if (filterMenuWrapper.value && filterMenu.value) {
      if (
        e.target instanceof HTMLElement &&
        !filterMenuWrapper.value.contains(e.target)
      ) {
        filterMenu.value = false;
      }
    }
    if (sortMenuWrapper.value && sortMenu.value) {
      if (
        e.target instanceof HTMLElement &&
        !sortMenuWrapper.value.contains(e.target) &&
        sortMenu.value
      ) {
        sortMenu.value = false;
      }
    }
  });
  // await getCats();
  // await getBlogs();
});
</script>
<style lang=""></style>
