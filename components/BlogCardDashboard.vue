<template>
  <div class="shadow bg-white rounded overflow-hidden relative md:h-[410px]">
    <slot name="prependInner"> </slot>
    <div class="relative">
      <div
        class="h-16 absolute left-0 top-0 right-0 z-10 bg-gradient-to-b from-[#000000ad] to-[#00000000]"
      ></div>
      <div class="absolute right-1 top-2 z-10">
        <button class="block text-white" @click="blogOptMenu = !blogOptMenu">
          <Icon name="mdi:dots-vertical" size="21" />
        </button>
        <Transition name="fadeMenu">
          <div v-if="blogOptMenu">
            <div
              class="transition-all z-10 bg-white text-black flex rounded flex-col"
              ref="blogOptTarget"
            >
              <button
                class="px-3 py-2 flex items-center gap-1 hover:text-primary hover:bg-grey-300"
                @click="showEditPostDialog"
              >
                <Icon name="material-symbols:edit-square-outline" />
                <span>تعديل</span>
              </button>
              <button
                class="px-3 py-2 flex items-center gap-1 hover:text-error hover:bg-grey-300"
                @click="delBlogHandler()"
              >
                <Icon name="material-symbols:delete-outline" />
                <span>حذف</span>
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </div>
    <div class="relative">
      <nuxt-link
        :to="blogData.blogRoute"
        :class="['w-full block']"
        :style="`height: ${sizes[size].imgHeight}`"
      >
        <n-img :img-src="blogData.imgSrc" imgAlt="الصورة الرئيسية للمقالة" />
      </nuxt-link>
      <div
      v-if="blogData.active === 0"
      class="absolute backdrop-blur-[3px] left-0 top-0 bottom-0 right-0 bg-primary/45 text-white text-xs px-2 py-1 rounded flex flex-col justify-center items-center gap-1"
    >
      <div>
        <Icon name="material-symbols:hourglass-top" size="64" />
      </div>
      <div class="text-lg">قيد المراجعة</div>
      <div>
        <button
          class="py-1 px-2 bg-white text-primary flex items-center gap-1 justify-center text-md rounded hover:bg-grey-200 transition-colors"
          v-if="authenticated && user && user.role"
          @click="showEditPostDialog"
        >
          <Icon name="material-symbols:edit-outline" size="16" />
          <span> مراجعة المقالة </span>
        </button>
      </div>
    </div>
    </div>
    
    <div class="px-3">
      <div class="text-xs my-4 text-grey-700 flex justify-between">
        <!-- {{ $t("By author") }} {{ blogData.authorName }} | -->
        <div>بواسطة {{ blogData.authorName }}</div>
        <div>
          {{
            new Date(blogData.pubDate).toLocaleString(`${locale}-us`, {
              dateStyle: "full",
            })
          }}
        </div>
      </div>
      <h4 :class="`text-black ${sizes[size].titleSize}`">
        <nuxt-link
          class="hover:underline line-clamp-3"
          :to="blogData.blogRoute"
          v-if="blogData.active"
          >{{ blogData.blogTitle }}</nuxt-link
        >
        <span v-else class=" line-clamp-3">
          {{ blogData.blogTitle }}
        </span>
      </h4>
      <p
        class="text-grey-700 text-sm my-3 line-clamp-2"
        v-if="blogData.blogSubtitle"
      >
        {{ blogData.blogSubtitle }}
      </p>
      <slot name="footer"></slot>
      <div v-if="defaultFooter" class="flex items-cetner justify-between">
        <nuxt-link
          class="py-3 hover:underline text-primary font-bold rounded"
          :to="blogData.blogRoute"
          v-if="blogData.active"
          >أكمل القراءة</nuxt-link
        >
        <template v-else-if="authenticated && user">
          <button type="button"class=" py-3 hover:underline text-primary font-bold rounded" @click="showEditPostDialog">
            أكمل القراءة
          </button>

        </template>
        <div class="flex items-center gap-x-3">
          <div class="flex items-center gap-x-1 text-error">
            <icons-reactions-love width="16" height="15" />
            {{ blogData.reactionsCount }}
          </div>
          <div class="flex items-center gap-x-1 text-primary">
            <icons-comments width="16" height="15" />
            {{ blogData.commentsCount }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.fadeMenu-enter-active,
.fadeMenu-leave-active {
  transition: all 0.3s ease;
}
.fadeMenu-enter-from,
.fadeMenu-leave-to {
  opacity: 0;
  transform: translateY(-25%);
}
@keyframes dialog-enter {
  0% {
    transform: translateY(-25%);
    opacity: 0;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}
.animate-dialog-enter {
  animation: dialog-enter 0.3s ease-out forwards;
}
</style>
<script setup>
// import { useWebsiteStore } from "~/store/website";
import { useToastStore } from "~/store/toastStore";

import { onClickOutside } from "@vueuse/core";
import { storeToRefs } from "pinia"; // import storeToRefs helper hook from pinia
import { useAuthStore } from "~/store/auth"; // import the auth store we just created
const { authenticated, user } = storeToRefs(useAuthStore()); // use authenticated action from  auth store
const runtimeConfig = useRuntimeConfig();

const emits = defineEmits(["deleteBlog", "confDeleteBlog", "editClicked"]);

const delConfDialog = ref(false);
const blogOptMenu = ref(false);
const blogOptTarget = ref(null);
const editConfTarget = ref(null);
const editConfDialog = ref(false);

const confDialogState = ref(null); // review | edit

onClickOutside(blogOptTarget, (event) => (blogOptMenu.value = false));

const locale = ref("ar");

const props = defineProps({
  size: {
    type: [String],
    default: "normal",
  },
  blogData: {
    type: [Object],
    default: {
      imgSrc: "/imgs/blog/blog-1.jpeg",
      pubDate: "25 أكتوبر 2023",
      authorName: "محمد",
      blogTitle:
        "مفهوم عزل الأسطح وأهميته في المحافظة على البنية التحتية للمباني وحمايتها من التسربات والتلف.",
      blogSubtitle:
        "تعتبر أهمية عزل الأسطح والخزانات لا تقتصر فقط على حماية المباني من التلف، بل تمتد أيضاً إلى توفير بيئة داخلية صحية ومريحة للمستخدمين.",
      blogRoute: {
        name: "blog-slug",
        params: {
          slug: "test",
        },
      },
    },
  },
  delConfDialogProp: {
    type: [Boolean],
    default: false,
  },
  deleteBlogLoading: {
    type: [Boolean],
    default: false,
  },
  deleteBlogError: {
    type: [String, null],
    default: null,
  },
  defaultFooter: {
    type: Boolean,
    default: true
  }
});
const sizes = {
  small: {
    titleSize: "text-lg",
    imgHeight: "12.625rem",
  },
  normal: {
    titleSize: "text-2xl",
    imgHeight: "20.625rem",
  },
  large: {
    titleSize: "text-3xl",
    imgHeight: "24.625rem",
  },
};

watch(
  () => props.delConfDialogProp,
  (newVal) => {
    if (newVal) {
      delConfDialog.value = true;
    } else {
      delConfDialog.value = false;
    }
  }
);

const delBlogHandler = () => {
  //   activeBlogData.value = blogData;
  delConfDialog.value = true;
  emits("confDeleteBlog");
};
const showEditPostDialog = () => {
  // confDialogState.value = "edit";
  // editConfDialog.value = true;
  emits("editClicked")
};
/* 
****
***
M e t h o d s
**
*
*/
</script>
<style lang=""></style>
