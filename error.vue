<template>
  <div
   
  >
    <!-- <NuxtLoadingIndicator /> -->
    <!-- <Navbar /> -->
    <NuxtLayout name="default">
      <div class="grow pt-20">
        <div class="container">
          <div class="flex items-center">
            <div class="basis-1/2">
              <span class="text-4xl">خطأ !</span>
              <h1 class="text-6xl mb-8">الصفحة غير موجودة</h1>
              <p class="text-2xl">
                هذه الصفحة غير موجودة أو تم حذفها، نقترح عليك العودة للصفحة
                الرئيسية
              </p>
              <button
                @click="handleError"
                class="bg-primary text-white py-2 px-4 rounded flex items-center justify-center w-fit gap-2 mt-4"
              >
                <IconsLeftArrow svgClass="rotate-180" />
                العودة للصفحة الرئيسية
              </button>
            </div>
            <div class="basis-1/2"><NotFound /></div>
          </div>
        </div>
      </div>
    </NuxtLayout>
    <!-- <MainFooter /> -->
  </div>
</template>
<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps({
  error: Object as () => NuxtError,
});

const handleError = () => clearError({ redirect: "/" });
</script>
<style></style>
