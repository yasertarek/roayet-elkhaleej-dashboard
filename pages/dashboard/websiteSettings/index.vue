<template lang="">
  <div class="container">
    <div class="bg-white rounded-lg p-8">
      <h2 class="text-2xl">شريط التنقل</h2>
      <div class="p-4" v-for="(pNavItem, pNavKey, pNavIndex) in websiteSettingsData.navbar" :key="`pNavIndex-${pNavIndex}`">
        <h3 class="text-xl mb-2">
          {{ 
            pNavKey === 'guest' ? 'زائر' : pNavKey === 'user' ? 'مستخدم' : 'مسئول/محرر'
            }}
        </h3>
        <div class="flex items-center gap-x-2 items-center">
          <ul class="h-[5rem] shadow p-4 flex items-center grow gap-x-8">
            <li>
              <span class="flex items-center gap-1 relative">
                <!-- <button class="absolute left-0 top-0 bg-white w-8 h-8 rounded-full flex items-center justify-center -translate-x-1/2 -translate-y-1/4 shadow"><Icon name="mdi-pencil" class="text-primary" /></button> -->
                <main-logo svg-class="fill-primary" width="35" />
                <div>
                  <p class="text-xl md:text-2xl text-nowrap text-primary">
                    رؤية الخليج
                  </p>
                  <p class="text-[8px] ms-1 text-primary">
                    كشف تسربات المياه وعوازل الاسطح
                  </p>
                </div>
              </span>
            </li>
            <li
              v-for="(navItem, navIndex) in pNavItem"
              :key="`navIndex-${navIndex}`"
              :style="`order: ${navItem.order}`"
            >
              {{ navItem.translations[0].title }}
            </li>
          </ul>
          <button
            class="w-8 h-8 bg-primary text-white rounded-full relative"
            @click="guestNavEditFormOpen[pNavKey] = !guestNavEditFormOpen[pNavKey]"
          >
            <Icon
              name="material-symbols:edit-square-outline"
              size="18"
              :class="[
                'block absolute left-1/2 top-1/2 transition-transform -translate-x-1/2',
                guestNavEditFormOpen[pNavKey] ? '-translate-y-[200%]' : '-translate-y-1/2',
              ]"
            />

            <Icon
              name="material-symbols:keyboard-arrow-up-rounded"
              size="24"
              :class="[
                'block absolute left-1/2 top-1/2 transition-transform -translate-x-1/2',
                guestNavEditFormOpen[pNavKey] ? '-translate-y-1/2' : 'translate-y-full',
              ]"
            />
          </button>
        </div>
        <form
          :class="[
            'transition-all origin-top overflow-auto',
            guestNavEditFormOpen[pNavKey] ? 'min-h-16 max-h-72' : 'min-h-0 max-h-0',
          ]"
        >
          <div :class="['table w-full']">
            <div class="table-header-group bg-grey-200">
              <div class="table-row">
                <div class="table-cell p-4 border-b">اسم الرابط</div>
                <div class="table-cell p-4 border-b">عنوان الرابط</div>
                <div class="table-cell p-4 border-b">الترتيب</div>
                <div class="table-cell p-4 border-b">حذف</div>
              </div>
            </div>
            <div :class="['table-row-group']">
              <div
                class="table-row"
                v-for="(navItem, navIndex) in pNavItem"
                :key="`navIndex-${navIndex}`"
              >
                <div class="table-cell p-2 border-b">
                  <input
                    v-model="navItem.translations[0].title"
                    class="w-full min-h-full p-2 focus:outline-primary-300/50"
                    placeholder="اكتب هنا اسم الرابط"
                  />
                </div>
                <div class="table-cell p-2 border-b">
                  <input
                    v-model="navItem.link"
                    class="w-full min-h-full p-2 focus:outline-primary-300/50"
                    placeholder="أدخل هنا عنوان الرابط"
                  />
                </div>
                <div class="table-cell p-2 border-b">
                  <input
                    v-model="navItem.order"
                    class="w-full min-h-full p-2 focus:outline-primary-300/50"
                    placeholder="أكتب هنا ترتيب الرابط"
                  />
                </div>
                <div class="table-cell p-2 border-b">
                  <button
                    type="button"
                    @click="deleteNavbar(navItem.id, navIndex, pNavKey)"
                  >
                    <icons-spinner v-if="deleteNavLoading[pNavKey][navItem.id]" />
                    <Icon
                      v-else
                      name="material-symbols:delete-outline"
                      class="text-error"
                      size="20"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div
            v-if="pNavItem.length === 0"
            class="bg-grey flex items-center gap-x-1 text-black w-full p-2"
          >
            <Icon name="material-symbols:error-outline" size="18" />
            لا توجد روابط
          </div>
          <Errors v-if="saveNavErrors[pNavKey]" :errors="saveNavErrors[pNavKey]" />
          <div class="bg-grey-200 p-2 flex items-center gap-x-6">
            <button
              class="flex items-center px-3 py-1 rounded font-bold underline underline-offset-2 text-primary"
              type="button"
              @click="
                pNavItem.push({
                  group: pNavKey,
                  translations: [{ language_id: 1 }],
                })
              "
            >
              <Icon name="mdi-plus" />
              أضف رابط جديد
            </button>
            <button
              class="flex items-center px-3 py-1 min-h-8 min-w-4 rounded bg-primary text-white"
              type="button"
              @click="saveNav(pNavKey)"
            >
              <icons-spinner
                v-if="saveNavLoading"
                svgClass="stroke-white mx-auto"
              />
              <span v-else>حفظ</span>
            </button>
          </div>
        </form>
        <!-- <button
          class="text-primary px-4 py-2 rounded flex items-center bg-primary-50"
          @click="navDialogOpen = true"
        >
          <Icon name="mdi-plus" />اضف رابط جديد
        </button> -->
      </div>
    </div>
    <!-- Add nav dialog -->
    <div
      :class="[
        'fixed left-0 top-0 bottom-0 right-0 z-50 flex items-center justify-center',
        navDialogOpen ? 'visible' : 'invisible',
      ]"
    >
      <!-- Overlay -->
      <div
        class="bg-black/50 absolute -z-1 bg-black/50 left-0 top-0 bottom-0 right-0"
        @click="navDialogOpen = false"
      ></div>
      <div
        :class="[
          'bg-white min-w-96 min-h-64 rounded p-4 relative transition',
          navDialogOpen ? 'scale-1' : 'scale-50',
        ]"
      >
        <header class="flex justify-between items-center">
          <h3 class="text-2xl">اضافة رابط جديد</h3>
          <button class="block h-[20px]" @click="navDialogOpen = false">
            <Icon name="mdi-times" size="20" />
          </button>
        </header>
        <form></form>
      </div>
    </div>
  </div>
</template>
<script setup>
import { useWebsiteStore } from "~/store/website";

import { useToastStore } from '~/store/toastStore'

const toastStore = useToastStore()

const config = useRuntimeConfig();

const navDialogOpen = ref(false);

const apiBaseUrl = config.public.apiBaseUrl;

const website = useWebsiteStore();
website.dashboardPageName = "إعدادات الموقع";
const token = useCookie("token");

const navBrand = ref({
  title: "رؤية الخليج",
  subtitle: "كشف تسربات المياه وعوازل الأسطح",
});

const navLink = ref({
  title: "",
  link: "",
});

const saveNavLoading = ref(false);
const saveNavErrors = ref({
  guest: null,
  user: null,
  admin: null,
});

const deleteNavLoading = ref({
  guest: {},
  user: {},
  admin: {},
})

const deleteNavErrors = ref({
  guest: [],
  user: [],
  admin: [],
})

const guestNavEditFormOpen = ref({
  guest: false,
  user: false,
  admin: false,
});

const saveNav = async (key) => {
  saveNavLoading.value = true;
  saveNavErrors.value[key] = null;
  try {
    const { data, error } = await useFetch(`admin/add-navbar`, {
      method: "POST",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
        Authorization: `Bearer ${token.value}`,
        Accept: "application/json",
      },
      body: {
        nav: websiteSettingsData.value.navbar[key],
        _method: "POST",
      },
    });
    if (error.value) throw error.value;
    console.log('data = ', data);
    websiteSettingsData.value.navbar[key] = data.value;
    if(key === 'admin'){
      website.navbar = data.value;
    }
    toastStore.addToast('تم حفظ الإعدادات بنجاح !', 'success')
  } catch (error) {
    console.log("error.data = ", error.data);
    saveNavErrors.value[key] = error.data;
  } finally {
    saveNavLoading.value = false;
  }
};


const deleteNavbar = async (navId, navIndex, key) => {
  deleteNavLoading.value[key][navId] = true;
  // deleteNavErrors.value[key] = null;
  try {
    const { data, error } = await useFetch(`admin/delete-navbar/${navId}`, {
      method: "DELETE",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
        Authorization: `Bearer ${token.value}`,
        Accept: "application/json",
      },
    });
    if (error.value) throw error.value;
    console.log('data = ', data);
    websiteSettingsData.value.navbar[key].splice(navIndex, 1);
    if(key === 'admin'){
      website.navbar.splice(navIndex, 1);
    }
    toastStore.addToast(data.value.message, 'success')
  } catch (error) {
    console.log("error.data = ", error.data);
    // deleteNavErrors.value[key] = error.data;
  } finally {
    deleteNavLoading.value[key][navId] = false;
  }
}

const {
  data: websiteSettingsData,
  pending: websiteSettingsPending,
  error: websiteSettingsError,
} = await useAsyncData("websiteSettings", async () =>
  $fetch("admin/website-settings", {
    method: "GET",
    baseURL: apiBaseUrl,
    headers: {
      Authorization: `Bearer ${token.value}`,
      Accept: "application/json",
    },
  })
);
console.log(
  "websiteSettingsData.value.navbar = ",
  websiteSettingsData.value.navbar
);
</script>
<style lang=""></style>
