<template>
  <div
    :class="wrapperClasses"
  >
    <slot name="prependInner" />

    <!-- Image Section -->
    <NuxtLink
      :to="blogData.blogRoute"
      :class="imageWrapperClasses"
      :style="imageHeight"
    >
      <n-img
        :img-src="blogData.imgSrc"
        imgClass="h-full w-full object-cover"
        imgAlt="الصورة الرئيسية للمقالة"
      />
    </NuxtLink>

    <!-- Content Section -->
    <div :class="contentWrapperClasses">
      <!-- Author + Date -->
      <div class="text-xs my-4 text-grey-700 flex justify-between">
        <div>بواسطة {{ blogData.authorName }}</div>

        <div>
          {{ formattedDate }}
        </div>
      </div>

      <!-- Title -->
      <h4 :class="['text-black', sizeConfig.titleSize]">
        <NuxtLink
          :to="blogData.blogRoute"
          class="hover:underline line-clamp-3"
        >
          {{ blogData.blogTitle }}
        </NuxtLink>
      </h4>

      <!-- Subtitle -->
      <p
        v-if="blogData.blogSubtitle"
        class="text-grey-700 text-sm my-3 line-clamp-2"
      >
        {{ blogData.blogSubtitle }}
      </p>

      <!-- Footer -->
      <div class="flex items-center justify-between">
        <NuxtLink
          :to="blogData.blogRoute"
          class="py-3 hover:underline text-primary font-bold rounded"
        >
          أكمل القراءة
        </NuxtLink>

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


<script setup>
/* ----------------------------------
   Props
---------------------------------- */
const props = defineProps({
  size: {
    type: String,
    default: "normal",
  },
  blogData: {
    type: Object,
    default: () => ({
      imgSrc: "/imgs/blog/blog-1.jpeg",
      pubDate: "25 أكتوبر 2023",
      authorName: "محمد",
      blogTitle:
        "مفهوم عزل الأسطح وأهميته في المحافظة على البنية التحتية للمباني وحمايتها من التسربات والتلف.",
      blogSubtitle:
        "تعتبر أهمية عزل الأسطح والخزانات لا تقتصر فقط على حماية المباني من التلف، بل تمتد أيضاً إلى توفير بيئة داخلية صحية ومريحة للمستخدمين.",
      blogRoute: {
        name: "blog-slug",
        params: { slug: "test" },
      },
    }),
  },
  variant: {
    type: String,
    default: "vertical", // horizontal | vertical
  },
});

const locale = ref("ar");

/* ----------------------------------
   Size Config
---------------------------------- */
const sizes = {
  small: {
    height: { vertical: "md:h-[464px]", horizontal: "md:h-[226px]" },
    imgHeight: { vertical: "100%", horizontal: "100%" },
    titleSize: "text-lg",
  },
  normal: {
    height: { vertical: "md:h-[464px]", horizontal: "md:h-[226px]" },
    imgHeight: { vertical: "100%", horizontal: "100%" },
    titleSize: "text-2xl",
  },
  large: {
    height: { vertical: "md:h-[464px]", horizontal: "md:h-[226px]" },
    imgHeight: { vertical: "100%", horizontal: "100%" },
    titleSize: "text-3xl",
  },
};

const sizeConfig = computed(() => sizes[props.size]);

/* ----------------------------------
   Computed Classes & Styles
---------------------------------- */
const wrapperClasses = computed(() => [
  "shadow rounded overflow-hidden flex flex-col justify-between",
  sizeConfig.value.height[props.variant],
  props.variant === "horizontal" ? "md:flex-row" : "",
]);

const imageWrapperClasses = computed(() => [
  "w-full block overflow-hidden",
  props.variant === "horizontal" ? "md:basis-1/3" : "",
]);

const contentWrapperClasses = computed(() => [
  "px-3",
  props.variant === "horizontal" ? "md:basis-2/3 flex flex-col justify-between" : "",
]);

// const cardHeight = computed(() => `${sizeConfig.value.height[props.variant]}`);

const imageHeight = computed(() => `max-height: ${sizeConfig.value.imgHeight[props.variant]}`);

/* ----------------------------------
   Formatted Date
---------------------------------- */
const formattedDate = computed(() =>
  new Date(props.blogData.pubDate).toLocaleString(`${locale.value}-us`, {
    dateStyle: "full",
  })
);
</script>
