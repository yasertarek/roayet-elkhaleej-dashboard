<template>
  <section class="bg-white">
    <div
      class="flex flex-col items-center justify-center px-6 pb-16 pt-28 mx-auto md:h-screen lg:py-0"
    >
      <div
        class="w-full bg-white rounded-lg shadow border md:mt-0 sm:max-w-md xl:p-0 bg-primary-50 border-primary-50"
      >
        <div class="p-6 sm:p-8 flex flex-col items-center">
          <!-- LOGO VERTICAL -->
          <NuxtLink v-if="false" to="/" class="mb-6 flex flex-col items-center gap-[13.333333px]" >
              <MainLogo :width="81" :height="120" svgClass="fill-primary" />
              <span class="text-primary text-[37px] block leading-[44.4px]">رؤية الخليج</span>
            </NuxtLink>
          <!-- LOGO HORIZONTAL -->
        <NuxtLink v-else to="/" class="mb-6 flex items-center justify-center gap-[10px]" >
            <MainLogo :width="41.2" :height="61" svgClass="fill-primary" />
            <span class="text-primary text-[48px] block leading-[61px]">رؤية الخليج</span>
          </NuxtLink>
          <h1
            class="text-xl font-bold leading-tight tracking-tight text-primary-900 md:text-2xl mb-4"
          >
            <!-- {{ $t("Sign in to your account") }} -->
            سجل الدخول لحسابك
          </h1>
          <form class="w-full" @submit.prevent="login" novalidate>
            <div class="mb-2">
              <label
                for="email"
                :class="[
                  'block mb-2 text-sm font-medium',
                  emailValid.isValid ? 'text-gray-900' : 'text-error',
                ]"
              >
                البريد الإلكتروني
              </label>
              <input
                type="email"
                name="email"
                id="email"
                :class="[
                  'bg-gray-50 disabled:opacity-50 border rounded-lg focus:ring-primary-300 focus:border-primary-600 block w-full p-2.5',
                  emailValid.isValid
                    ? 'text-gray-900 border-gray-300'
                    : 'text-error border-error',
                ]"
                placeholder="name@company.com"
                :disabled="loginLoading"
                :required="true"
                v-model="user.email"
                @focusout="hasOutFocusEmail = false"
              />
              <span
                :class="[
                  'block mt-1 text-error text-xs transition-transform',
                  emailValid.isValid
                    ? 'opacity-0 -translate-y-2/4'
                    : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
                ]"
                >{{ emailValid.message }}</span
              >
            </div>
            <div class="mb-2">
              <label
                for="password"
                :class="[
                  'block mb-2 text-sm font-medium',
                  passValid.isValid ? 'text-gray-900' : 'text-error',
                ]"
              >
                كلمة المرور
              </label>
              <div class="relative">
                <input
                  :type="isPasVis ? 'text' : 'password'"
                  name="password"
                  id="password"
                  :class="[
                    'bg-gray-50 border rounded-lg disabled:opacity-50 focus:ring-primary-300 focus:border-primary-600 block w-full p-2.5',
                    passValid.isValid
                      ? 'text-gray-900 border-gray-300'
                      : 'text-error border-error',
                  ]"
                  :required="true"
                  v-model="user.password"
                  @focusout="hasOutFocusPass = false"
                  :disabled="loginLoading"
                />
                <button
                  type="button"
                  :class="[
                    'absolute left-2 top-[50%] -translate-y-[50%]',
                    loginLoading ? 'cursor-loading' : '',
                  ]"
                  @click="isPasVis = !isPasVis"
                >
                  <icons-eye
                    :svg-class="[
                      'fill-grey-600 transition-opacity absolute left-0 top-[50%] -translate-y-[50%]',
                      isPasVis ? 'opacity-0' : '',
                    ]"
                  />
                  <icons-eye-slash
                    :svg-class="[
                      'fill-grey-700 transition-opacity absolute left-0 top-[50%] -translate-y-[50%]',
                      isPasVis ? '' : 'opacity-0',
                    ]"
                  />
                </button>
              </div>
              <span
                :class="[
                  'mt-1 block text-error text-xs transition-transform',
                  passValid.isValid
                    ? 'opacity-0 -translate-y-2/4'
                    : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
                ]"
                >{{ passValid.message }}</span
              >
            </div>
            <Errors v-if="loginErrors" :errors="loginErrors" />
            <div class="flex items-center justify-between mb-4">
              <div class="flex items-start gap-x-1">
                <div class="flex items-center h-5">
                  <input
                    id="remember"
                    aria-describedby="remember"
                    type="checkbox"
                    class="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300"
                  />
                </div>
                <div class="ml-3 text-sm">
                  <label for="remember" class="text-gray-500">تذكرني</label>
                </div>
              </div>
              <a
                href="#"
                class="text-sm font-medium text-primary-600 hover:underline"
                >نسيت كلمة السر ؟</a
              >
            </div>
            <button
              type="submit"
              class="mb-2 w-full text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
              :disabled="loginLoading"
            >
              <icons-spinner
                v-if="loginLoading"
                svgClass="stroke-white mx-auto"
              />
              <span v-else>تسجيل الدخول</span>
            </button>
            <p class="text-sm font-light text-gray-500">
              ليس لديك حساب بعد ؟
              <a href="#" class="font-medium text-primary-600 hover:underline"
                >انشاء حساب</a
              >
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { useForm } from "vee-validate";
// Creates a form context
// This component now acts as a form
// Usually you will destruct the form context to get what you need
const { values } = useForm();

import { storeToRefs } from "pinia"; // import storeToRefs helper hook from pinia
import { useAuthStore } from "~/store/auth"; // import the auth store we just created
import { useWebsiteStore } from "~/store/website";

const { authenticateUser, getUserData } = useAuthStore(); // use authenticateUser action from  auth store

const { authenticated } = storeToRefs(useAuthStore()); // make authenticated state reactive with storeToRefs

const token = useCookie("token");


const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl;


const website = useWebsiteStore();


const user = ref({
  email: null,
  password: null,
});
const loginErrors = ref(null);
const loginLoading = ref(false);
const router = useRouter();
const isPasVis = ref(false);

const hasOutFocusEmail = ref(true);
const hasOutFocusPass = ref(true);

definePageMeta({
  layout: "blank",
  title: "تسجيل الدخول",
  middleware: "guest-only", // apply auth middleware to this page
});

useHead({
  title: "تسجيل الدخول",
});

const emailValid = computed(() => {
  if (!user.value.email)
    return {
      isValid: false || hasOutFocusEmail.value,
      message: "هذا الحقل مطلوب",
    };
  const filter =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return {
    isValid:
      filter.test(String(user.value.email).toLowerCase()) ||
      hasOutFocusEmail.value,
    message: "هذا البريد غير صالح",
  };
});

const passValid = computed(() => {
  if (!user.value.password)
    return {
      isValid: false || hasOutFocusPass.value,
      message: "هذا الحقل مطلوب",
    };
  return {
    isValid: true,
  };
});

const login = async () => {
  return;
  hasOutFocusEmail.value = false;
  hasOutFocusPass.value = false;
  if (!emailValid.value.isValid || !passValid.value.isValid) {
    return;
  }
  loginLoading.value = true;
  loginErrors.value = null;
  try {
    await authenticateUser(user.value); // call authenticateUser and pass the user object
    await getUserData(); // call authenticateUser and pass the user object
    // redirect to homepage if user is authenticated
    if (authenticated.value) {
      // const { data: homeData }: { data: { value: homepageData } } =
      //   await useFetch("home", {
      //     method: "GET",
      //     baseURL: apiBaseUrl,
      //     headers: {
      //       "Language-Code": "ar",
      //       "Authorization": `Bearer ${token.value}`
      //     },
      //   });
      // website.setHomeData(homeData.value);
      await website.fetchWebsiteData();
      router.push("/");
    }
  } catch (error:any) {
    console.log("error.data = ", error.data);
    loginErrors.value = error.data;
  } finally {
    loginLoading.value = false;
  }
};
</script>
