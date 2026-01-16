<template lang="">
  <div class="container">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
      <div
        v-for="(statItem, statIndex) in pageData.stats"
        :key="`statIndex-${statIndex}`"
        class="p-4 bg-white rounded-xl"
      >
        <div class="flex justify-between mb-4">
          <div>
            <h2 class="text-md font-semibold">{{ statItem.title }}</h2>
            <span class="text-[2.25rem] font-bold">{{ statItem.value }}</span>
          </div>
          <div
            class="w-14 h-14 rounded-2xl flex items-center justify-center rounded bg-primary-100"
          >
            <icons-hive
              width="24"
              height="24"
              class="fill-primary"
              v-if="statItem.icon === 'hive'"
            />
            <icons-line-chart
              width="24"
              height="24"
              class="fill-primary"
              v-else-if="statItem.icon === 'eye'"
            />
            <icons-reactions-love
              width="24"
              height="24"
              class="fill-primary"
              v-else-if="statItem.icon === 'love'"
            />
          </div>
        </div>
        <div
          :class="[
            'text-md items-center flex gap-2 font-semibold',
            statItem.rate.sign > 0 ? 'text-green' : 'text-red',
          ]"
        >
          <div class="flex gap-1 items-center">
            <icons-up-line class="fill-green" v-if="statItem.rate.sign > 0" />
            <icons-down-line class="fill-red" v-else />
            <span>{{ statItem.rate.value }}%</span>
          </div>
          <span>{{ statItem.rate.text }}</span>
        </div>
      </div>
    </div>
    <section style="min-height: 400px" class="bg-white mt-7 p-8 rounded-lg">
      <header class="flex justify-between">
        <h2 class="text-2xl">زيارات الموقع</h2>
        <date-picker v-model="dateRange" />
      </header>
      <VChart :option="option" :init-options="{ height: 400 }" />
    </section>
  </div>
</template>
<script setup>
import { useWebsiteStore } from "~/store/website";
const website = useWebsiteStore();
website.dashboardPageName = 'لوحة التحكم';

// definePageMeta({
//   title: "لوحة التحكم",
//   layout: "dashboard",
// });

// Helper function to calculate the last 3 months
const getLastThreeMonths = () => {
  const today = new Date()
  const end = new Date(today.getFullYear(), today.getMonth(), today.getDate())
  const start = new Date(today.getFullYear(), today.getMonth() - 3, today.getDate())
  
  return {
    start,
    end
  }
}

// Set initial value to the last 3 months
const dateRange = ref(getLastThreeMonths())

const option = ref({
  xAxis: {
    type: "category",
    data: ["أكتوبر 01", "15 أكتوبر", "31 أكتوبر", "15 نوفمبر", "30 نوفمبر", "15 ديسمبر", "31 ديسمبر"],
  },
  yAxis: {
    type: "value",
  },
  tooltip: {
    show: true,
  },
  series: [
    {
      data: [820, 934, 17000, 1330, 28000, 5000, 12500],
      type: "line",
      smooth: true,
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            {
              offset: 0,
              color: "rgba(26, 144, 255, 0.5)", // color at 0%
            },
            {
              offset: 1,
              color: "rgba(26, 144, 255, 0.1)", // color at 100%
            },
          ],
          global: false, // default is false
        },
        // shadowColor: 'rgba(0, 0, 0, 0.5)',
        // shadowBlur: 10
      },
    },
  ],
});
const pageData = ref({
  stats: [
    {
      title: "اجمالي المقالات",
      value: 50,
      icon: "hive",
      rate: {
        value: 5,
        sign: 1,
        text: "أكثر من الاسبوع الماضي",
      },
    },
    {
      title: "اجمالي العملاء",
      value: 23,
      icon: "eye",
      rate: {
        value: 2.5,
        sign: -1,
        text: "أقل من الشهر الماضي",
      },
    },
    {
      title: "اجمالي التفاعل",
      value: 50,
      icon: "love",
      rate: {
        value: 5,
        sign: 1,
        text: "أكثر من الاسبوع الماضي",
      },
    },
    {
      title: "اجمالي التفاعل",
      value: 50,
      icon: "love",
      rate: {
        value: 5,
        sign: 1,
        text: "أكثر من الاسبوع الماضي",
      },
    },
  ],
});
</script>
<style lang=""></style>
