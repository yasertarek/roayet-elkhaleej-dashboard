<script setup lang="ts">
import { useRoute } from "vue-router";
import { computed } from "vue";

const route = useRoute();

const breadcrumbs = computed(() => {
  return route.matched.map((r, index) => {
    return {
      label: r.meta.title || r.name || r.path.split("/").pop(),
      link: r.path,
      isLast: index === route.matched.length - 1,
    };
  });
});

const props = defineProps({
  containerClass: {
    type: String,
    default: "",
  },
});
</script>

<template>
  <nav
    :class="['flex items-center space-x-2 text-sm text-gray-600', containerClass]"
    aria-label="Breadcrumb"
  >
    <NuxtLink to="/" class="hover:text-blue-600 transition">الرئيسية</NuxtLink>

    <template v-for="(crumb, index) in breadcrumbs" :key="index">
      <span class="text-gray-400">/</span>
      <span v-if="crumb.isLast" class="text-gray-900 font-medium">{{
        crumb.label
      }}</span>
      <NuxtLink v-else :to="crumb.link" class="hover:text-blue-600 transition">
        {{ crumb.label }}
      </NuxtLink>
    </template>
  </nav>
</template>
