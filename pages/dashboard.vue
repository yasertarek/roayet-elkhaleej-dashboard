<template lang="">
  <div class="py-[80px] bg-grey-300">
    <div :class="['relative min-h-screen', website.dashboardSidebar ? '' : '']" v-if="user">
      <div
        :class="[
          'z-[9999] w-[3rem] h-[3rem] bg-primary text-white rounded-full fixed right-0 translate-x-[25%] top-[102px] fixed flex items-center justify-center cursor-pointer transition-all hover:-translate-y-[2px] after:content-\'\' after:absolute after:left-0 after:right-0 after:bottom-0 after:top-0 after:bg-inherit after:-z-[1] after:rounded-full hover:after:scale-[1.6] after:transition-all hover:after:opacity-0 hover:translate-x-[2px]',
          website.dashboardSidebar ? 'right-[220px]' : '',
        ]"
        @click="website.dashboardSidebar = !website.dashboardSidebar"
      >
        <Icon name="material-symbols:close" size="1.6rem" v-if="website.dashboardSidebar" />
        <Icon name="material-symbols:space-dashboard-sharp" size="1.6rem" v-else />
      </div>
      <Transition name="fade">
        <div
          :class="[
            'fixed z-[999] shadow-lg h-screen bg-white pt-2 backdrop-blur-[3px]',
            website.dashboardSidebar ? 'translate-x-[0]' : 'translate-x-[100%]',
          ]"
          v-if="website.dashboardSidebar"
        >
          <div class="space-y-2">
            <!-- <div class="w-32 h-32 rounded-full overflow-hidden"></div> -->
            <div class="flex justify-center items-center">
              <n-img
                wrapper-class="w-32 h-32 rounded-full overflow-hidden relative shadow"
                :img-src="user.profilePicture"
              />
            </div>
            <span class="block text-center">{{ user.name }}</span>
          </div>
          <ul class="mt-8">
            <li
              v-for="(sidebarItem, sidebarIndex) in sidebarLinks.filter(
                (item) => item.auth.includes(user.role)
              )"
              :key="`sidebarIndex-${sidebarIndex}`"
              :class="[
                'overflow-hidden px-6 relative before:content-[\'\'] before:absolute before:top-0 before:bottom-0 before:rounded-l-2xl before:right-0 before:w-1 before:bg-primary before:transition-transform',
                route.name === sidebarItem.route.name
                  ? 'before:scale-y-1'
                  : 'before:scale-y-0',
              ]"
            >
              <nuxt-link
                :class="[
                  'text-primary-800 rounded-lg flex items-center gap-x-2 p-3 cursor-pointer transition hover:translate-x-px',
                  route.name === sidebarItem.route.name
                    ? 'bg-primary-400 text-white'
                    : 'hover:bg-gray-200',
                ]"
                :to="sidebarItem.route"
                @click="sidebarItem.listVisible = !sidebarItem.listVisible"
              >
                <Icon :name="sidebarItem.icon" size="18px" />
                <span class="whitespace-nowrap block">{{
                  sidebarItem.title
                }}</span>
                <Icon
                  v-if="sidebarItem.list"
                  name="material-symbols:keyboard-arrow-down"
                  size="21px"
                  :class="[
                    'mr-auto transition transition-transform',
                    sidebarItem.listVisible ? 'rotate-180' : '',
                  ]"
                />
              </nuxt-link>
              <ul
                v-if="sidebarItem.list"
                :class="[
                  'transition-all',
                  sidebarItem.listVisible
                    ? 'scale-y-1 h-[48px]'
                    : 'h-0 scale-y-0',
                ]"
              >
                <li
                  v-for="(subSideItem, subSideIndex) in sidebarItem.list"
                  :key="`subSideIndex-${subSideIndex}`"
                  :class="[
                    'overflow-hidden px-6 relative before:content-[\'\'] before:absolute before:top-0 before:bottom-0 before:rounded-l-2xl before:right-0 before:w-1 before:bg-primary before:transition-transform',
                    route.name === subSideItem.route.name
                      ? 'before:scale-y-1'
                      : 'before:scale-y-0',
                  ]"
                >
                  <nuxt-link
                    :class="[
                      'text-primary-800 rounded-lg flex items-center gap-x-2 p-3 cursor-pointer transition hover:translate-x-px',
                      route.name === subSideItem.route.name
                        ? 'bg-primary-400 text-white'
                        : 'hover:bg-gray-200',
                    ]"
                    :to="subSideItem.route"
                  >
                    <Icon :name="subSideItem.icon" size="18px" />
                    <span class="whitespace-nowrap">{{
                      subSideItem.title
                    }}</span>
                  </nuxt-link>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </Transition>
      <div :class="['pt-16', website.dashboardSidebar ? '' : '']" :style="[website.dashboardSidebar ? 'width: calc(100% - 210px); margin-right: auto; overflow: auto' : '']">
        <div class="container">
          <div class="flex items-center justify-between">
            <h1 class="text-3xl text-primary-700 mb-7 font-bold">
              {{ website.dashboardPageName }}
            </h1>
            <template v-if="addBtn">
              <nuxt-link :to="addBtn.route" class="px-4 py-2 bg-primary rounded-lg flex items-center justify-center gap-x-1 text-white">
                <Icon name="material-symbols:add-rounded" size="24" />
                <span>{{ addBtn.text }}</span>
              </nuxt-link>
            </template>
          </div>
        </div>
        <nuxt-page />
      </div>
    </div>
  </div>
</template>
<script setup>
import { storeToRefs } from "pinia"; // import storeToRefs helper hook from pinia
import { useAuthStore } from "~/store/auth"; // import the auth store we just created
import { useWebsiteStore } from "~/store/website";
const { authenticated, user } = storeToRefs(useAuthStore()); // use authenticated action from  auth store
const route = useRoute();

const addBtn = computed(()=>{
  let final = null;
  switch (route.path) { 
    case '/dashboard/services':
      final = {
        text: 'أضف خدمة',
        route: {
          name: 'dashboard-services-add'
        }
      }
      break;  
    case '/dashboard/blogs':
      final = {
        text: 'أضف مقال',
        route: {
          name: 'dashboard-blogs-add'
        }
      }
      break;
    default:
      break;
  }
  return final;
})

definePageMeta({
  layout: "dashboard",
  middleware: ["moderator-only"], // apply auth middleware to this page
  robots: {
    noindex: true,
    nofollow: true
  }
});

const website = useWebsiteStore();
website.dashboardPageName = "لوحة التحكم";

// toggle dash menu on small screens

const sidebarLinks = ref([
  {
    title: "الرئيسية",
    icon: "material-symbols:home-outline",
    auth: [null, "supervisor", "moderator"],
    route: {
      name: "dashboard",
    },
  },
  {
    title: "الخدمات",
    icon: "material-symbols:home-repair-service-outline",
    auth: [null, "supervisor", "moderator"],
    route: {
      name: "dashboard-services",
    },
    listVisible: route.name.includes("dashboard-services"),
    list: [
      {
        title: "أضف خدمة",
        icon: "material-symbols:add-box-outline",
        route: {
          name: "dashboard-services-add",
        },
      },
    ],
  },
  {
    title: "المقالات",
    icon: "material-symbols:article-outline",
    auth: [null, "supervisor", "moderator"],
    route: {
      name: "dashboard-blogs",
    },
    listVisible: route.name.includes("dashboard-blogs"),
    list: [
      {
        title: "أضف مقال",
        icon: "material-symbols:add-box-outline",
        route: {
          name: "dashboard-blogs-add",
        },
      },
    ],
  },
  {
    title: "إعدادات الموقع",
    icon: "icon-park-outline:setting-web",
    auth: ["supervisor"],
    route: {
      name: "dashboard-websiteSettings",
    },
    listVisible: route.name.includes("dashboard-websiteSettings"),
    list: [
      {
        title: "الصفحات",
        icon: "material-symbols:add-box-outline",
        route: {
          name: "dashboard-websiteSettings-pages",
        },
      },
    ],
  },
  {
    title: "إعدادات الحساب",
    icon: "hugeicons:account-setting-01",
    auth: [null, "supervisor", "moderator"],
    route: {
      name: "dashboard-account",
    },
  },
]);

watch(
  () => route.name,
  () => {
    sidebarLinks.value.forEach((linkItem, linkIndex) => {
      if (linkItem.list) {
        linkItem.list.forEach((linkListItem) => {
          if (
            route.name === linkItem.route.name ||
            route.name === linkListItem.route.name
          ) {
            sidebarLinks.value[linkIndex].listVisible = true;
          } else {
            sidebarLinks.value[linkIndex].listVisible = false;
          }
        });
      }
    });
  }
);
</script>
<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@keyframes dialog-enter {
  0% {
    transform: scale(0.95);
    opacity: 0;
  }

  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.animate-dialog-enter {
  animation: dialog-enter 0.3s ease-out forwards;
}
</style>
