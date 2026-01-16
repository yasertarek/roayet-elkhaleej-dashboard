<template>
  <div>
    <header
      :class="['h-[40vh] relative flex items-center justify-center']"
      :style="`background-image: url(${storageURL}/${pageImg}); background-size: cover;`"
    >
      <div
        class="z-0 absolute left-0 top-0 right-0 bottom-0 bg-hero-pattern"
      ></div>
      <div class="z-10 text-center">
        <!-- Breadcrumb -->
        <nav class="text-white text-xs mb-4">
          <ul class="flex align-center gap-2">
            <li itemscope>
              <a
                href="/"
                class="flex items-center gap-1 opacity-75 transition-opacity hover:opacity-100"
                itemprop="url"
              >
                <icons-home />
                <span itemprop="title">الرئيسية</span>
              </a>
            </li>
            /
            <li itemscope>
              <a href="/about" class="flex items-center gap-2" itemprop="url">
                <span itemprop="title">{{ pageBCTitle }}</span>
              </a>
            </li>
          </ul>
        </nav>
        <h1 class="text-3xl text-white">{{ pageTitle }}</h1>
      </div>
    </header>
  </div>
</template>
<script setup>
import { useRuntimeConfig } from 'nuxt/app';

const storageURL = useRuntimeConfig().public.storageBaseUrl;
const props = defineProps({
  pageBCTitle: {
    type: [String],
    default: 'pageBCTitle'
  },
  pageTitle: {
    type: [String],
    default: 'pageTitle'
  },
  pageImg: {
    type: [String],
    default: 'default/landing-head.webp'
  },
});
</script>
<style lang=""></style>
