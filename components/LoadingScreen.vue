<template>
  <div
    class="fixed left-0 top-0 right-0 bottom-0 bg-gradient-to-br bg-[length:400%_400%] backdrop-blur-[6px] from-primary-50/90 via-primary to-primary-900/75 animate-gradient text-white z-[999999]">
    <div class="flex flex-col justify-center items-center gap-[13.333333px] h-full max-w-fit mx-auto">
      <MainLogo :width="81" :height="120" svgClass="fill-white" />
      <div class="flex flex-col justify-center items-center gap-y-2">
        <h1 class="text-[48px] block font-bold leading-[44.4px]">رؤيـة الخـلـيــج</h1>
        <!-- <span class="text-[37px] block font-bold leading-[44.4px]">رؤيـــة الــخلـيــــج</span> -->
        <p class="text-[16px] ms-1 mb-2">كشف تسربات المياه وعوازل الاسطح</p>
      </div>
      <div class="h-[2px] bg-primary-50/50 w-full relative overflow-hidden">
        <div class="absolute h-full w-[50%] bg-primary-50 top-0 bottom-0 left-50% animate-translatePing"></div>
      </div>

    </div>
  </div>
</template>

<script lang="ts" setup>

</script>

<style></style>