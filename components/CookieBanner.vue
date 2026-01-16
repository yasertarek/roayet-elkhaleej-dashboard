<template>
  <div v-if="showBanner" class="fixed inset-x-0 bottom-0 z-50 p-4">
    <div
      class="mx-auto flex max-w-2xl flex-col items-center justify-between gap-4 rounded-lg bg-white p-4 text-white shadow-lg"
    >
      <div class="flex items-center gap-2 text-gray-900">
        <div><Icon name="material-symbols:cookie" size="26" class="text-primary" /></div>
        <p>
          هذا الموقع يستخدم ملفات تعريف الارتباط الخاصة للتأكد من سهولة الاستخدام وضمان تحسين تجربتك أثناء التصفح. من خلال الاستمرار في تصفح هذا الموقع، فإنك تقر بقبول استخدام ملفات تعريف الارتباط.
          <NuxtLink :to="{ name: 'CookiePolicy' }" class="underline text-primary"
            >سياسة الخصوصية</NuxtLink
          >
        </p>
      </div>

      <div class="flex gap-2">
        <button
          @click="acceptCookies"
          class="rounded-md bg-primary text-white px-4 py-2 font-semibold transition-colors hover:bg-primary-500"
          type="button"
        >
          قبول الكل
        </button>
        <button
          @click="acceptCookies"
          class="rounded-md bg-primary text-white px-4 py-2 font-semibold transition-colors hover:bg-primary-500"
          type="button"
        >
          قبول الضرورى
        </button>
        <button
          @click="acceptCookies"
          class="rounded-md border-primary border hover:bg-primary-50 text-primary px-4 py-2 font-semibold transition-colors"
          type="button"
        >
          تخصيص الاعدادات
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const { gtag, initialize } = useGtag();
const cookieName = "cookie_consent";
const consent = useCookie(cookieName, {
  maxAge: 60 * 60 * 24 * 365, // 1 year
  path: "/",
});

const showBanner = ref(false);

// We use onMounted to check for the cookie only on the client side,
// which avoids hydration mismatches since the cookie is not present on the server during the initial render.
onMounted(() => {
  if (consent.value === "accepted") {
    showBanner.value = false;
    initialize();
  } else {
    setTimeout(() =>
    showBanner.value = true
    , 900000); // show after 15 minutes
  }
});

function acceptCookies() {
  consent.value = "accepted";
  showBanner.value = false;
  initialize();
}
</script>
