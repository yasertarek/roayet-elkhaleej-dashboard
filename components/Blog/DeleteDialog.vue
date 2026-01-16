<!-- components/BaseDialog.vue -->
<template>
  <Transition name="fade" @after-leave="$emit('closed')">
    <div
      v-if="show"
      class="fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 backdrop-blur-sm"
    >
      <div
        class="transform transition-all scale-95 animate-dialog-enter"
        @click.self="$emit('close')"
      >
        <!-- slot for content -->
        <div
          :class="[
            'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-xl max-w-lg w-full rounded-2xl p-6 transition origin-top',
          ]"
          ref="delConfTarget"
        >
          <header class="mb-3 flex justify-center flex-col items-center gap-2">
            <div
              class="bg-error-100 rounded-full flex items-center justify-center w-[64px] h-[64px]"
            >
              <Icon
                class="text-error"
                name="uil:exclamation-triangle"
                size="40"
              />
            </div>
            <p class="text-lg font-bold">هل أنت متأكد من حذف هذه المقالة ؟</p>
          </header>
          <div>
            <p class="text-grey-700 text-md">
              هل أنت متأكد من حذف هذه المقالة، لا يمكنك استرجاع المقالات
              المحذوفة أبداً
            </p>
            <div class="flex flex-col gap-2 mt-4">
              <button
                v-ripple
                class="py-2 text-white bg-error hover:bg-error-500 rounded-md transition-colors"
                @click="deleteBlog"
              >
                <Icon
                  name="humbleicons:spinner-planet"
                  class="animate-spin"
                  size="20"
                  v-if="props.deleteBlogLoading"
                />
                <span class="flex items-center gap-1 justify-center" v-else>
                  <Icon name="material-symbols:delete-outline" size="18" />
                  <span>حذف المقالة</span>
                </span>
              </button>
              <button
                v-ripple
                class="py-2 text-error bg-grey-100 hover:bg-grey-300 rounded border transition-colors border-error"
                @click="cancelDelBlogHandler"
              >
                رجوع
              </button>
            </div>
            <div
              v-if="props.deleteBlogError"
              class="bg-error-100 text-error text-sm p-2 rounded mt-3 flex items-center gap-1"
            >
              <Icon name="material-symbols:error-outline" size="18" />
              {{ props.deleteBlogError }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { onClickOutside } from "@vueuse/core";

// const props = withDefaults(
//   defineProps<{
//   show: {
//     type: Boolean;
//   };
//   deleteBlogLoading: boolean;
//   deleteBlogError: string | null;
//   blogData: {
//     imgSrc: string | null;
//     pubDate: string | null;
//     authorName: string | null;
//     blogTitle: string | null;
//     blogSubtitle: string | null;
//     blogRoute: {
//       name: string;
//       params: {
//         slug: string;
//       };
//     };
//   }
//   }
// >(),
//   {
//   show: false,
//   deleteBlogLoading: false,
//   deleteBlogError: null,
//   blogData: {
//     imgSrc: null,
//     pubDate: null,
//     authorName: null,
//     blogTitle: null,
//     blogSubtitle: null,
//     blogRoute: {
//       name: "",
//       params: {
//         slug: ""
//       }
//     }
//   }
//   }
// );

const props = defineProps({
  showProp: {
    type: Boolean,
    default: false,
  },
  deleteBlogLoading: {
    type: Boolean,
    default: false,
  },
  deleteBlogError: {
    type: String,
    default: null,
  },
  blogData: {
    type: Object,
    default: () => ({
      imgSrc: null,
      pubDate: null,
      authorName: null,
      blogTitle: null,
      blogSubtitle: null,
      blogRoute: {
        name: "",
        params: {
          slug: "",
        },
      },
    }),
  },
});



const show = ref(false);


const delConfTarget = ref(null);


onClickOutside(delConfTarget, (event) => (show.value = false));

onMounted(() => {
  if (props.showProp) {
    show.value = true;
    document.body.classList.add("no-scroll");
  } else {
    show.value = false;
    document.body.classList.remove("no-scroll");
  }
});
const emits = defineEmits([
  "close",
  "closed",
  "deleteBlog",
  "cancelConfDialog",
]);

const deleteBlog = () => {
  console.log("deleteBlogEmits says: props.blogData = ", props.blogData);
  emits("deleteBlog", props.blogData.id);
};
watch(
  () => props.showProp,
  (val) => {
    console.log("watch showProp says: val = ", val);
    show.value = val;
    if (val) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
  }
);

const cancelDelBlogHandler = () => {
  //   activeBlogData.value = null;
  //   delConfDialog.value = false;
  // emits("cancelConfDialog", false);
  show.value = false;
};
</script>

<style>
.no-scroll {
  overflow: hidden; /* Hides the main page scrollbar */
}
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
