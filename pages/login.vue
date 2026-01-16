<template>
  <section class="bg-adminPattern">
    <div class="flex flex-col items-center justify-center px-6 pb-16 pt-28 mx-auto md:h-screen lg:py-0">
      <div class="w-full bg-white rounded-lg shadow border md:mt-0 sm:max-w-md xl:p-0 bg-primary-50 border-primary-50">
        <div class="p-6 space-y-4 md:space-y-6 sm:p-8">
          <!-- LOGO VERTICAL -->
          <NuxtLink v-if="false" to="/" class="mb-6 flex flex-col items-center gap-[13.333333px]">
            <MainLogo :width="81" :height="120" svgClass="fill-primary" />
            <span class="text-primary text-[37px] block leading-[44.4px]">رؤية الخليج</span>
          </NuxtLink>
          <!-- LOGO HORIZONTAL -->
          <NuxtLink v-else to="/" class="mb-6 flex items-center justify-center gap-[10px]">
            <MainLogo :width="41.2" :height="61" svgClass="fill-primary" />
            <span class="text-primary text-[48px] block leading-[61px]">رؤية الخليج</span>
          </NuxtLink>
          <form class="space-y-4 md:space-y-6" @submit.prevent="login" novalidate>
            <div>
              <label for="email" :class="[
                'block mb-2 text-sm font-medium',
                emailValid.isValid ? 'text-gray-900' : 'text-error',
              ]">
                البريد الإلكتروني
              </label>
              <input type="email" name="email" id="email" :class="[
                'bg-gray-50 disabled:opacity-50 border rounded-lg focus:ring-primary-300 focus:border-primary-600 block w-full p-2.5',
                emailValid.isValid
                  ? 'text-gray-900 border-gray-300'
                  : 'text-error border-error',
              ]" placeholder="name@company.com" :disabled="loginLoading" :required="true" v-model="userForm.email"
                @focusout="hasOutFocusEmail = false" />
              <Transition name="fade">
                <span v-if="!emailValid.isValid" :class="[
                  'block mt-1 text-error text-xs transition-transform',
                ]">{{ emailValid.message }}</span>
              </Transition>
            </div>
            <div>
              <label for="password" :class="[
                'block mb-2 text-sm font-medium',
                passValid.isValid ? 'text-gray-900' : 'text-error',
              ]">
                كلمة المرور
              </label>
              <div class="relative">
                <input :type="isPasVis ? 'text' : 'password'" name="password" id="password" :class="[
                  'bg-gray-50 border rounded-lg disabled:opacity-50 focus:ring-primary-300 focus:border-primary-600 block w-full p-2.5',
                  passValid.isValid
                    ? 'text-gray-900 border-gray-300'
                    : 'text-error border-error',
                ]" :required="true" v-model="userForm.password" @focusout="hasOutFocusPass = false"
                  :disabled="loginLoading" />
                <button type="button" :class="[
                  'absolute left-2 top-[50%] -translate-y-[50%]',
                  loginLoading ? 'cursor-loading' : '',
                ]" @click="isPasVis = !isPasVis">
                  <icons-eye :svg-class="[
                    'fill-grey-600 transition-opacity absolute left-0 top-[50%] -translate-y-[50%]',
                    isPasVis ? 'opacity-0' : '',
                  ]" />
                  <icons-eye-slash :svg-class="[
                    'fill-grey-700 transition-opacity absolute left-0 top-[50%] -translate-y-[50%]',
                    isPasVis ? '' : 'opacity-0',
                  ]" />
                </button>
              </div>
              <Transition name="fade">
                <span v-if="!passValid.isValid" :class="[
                  'mt-1 block text-error text-xs'
                ]">{{ passValid.message }}</span>
              </Transition>
            </div>
            <Errors v-if="loginErrors" :errors="loginErrors" />
            <div class="flex items-center justify-between">
              <div class="flex items-start gap-x-1">
                <div class="flex items-center h-5">
                  <input id="remember" aria-describedby="remember" type="checkbox"
                    class="w-4 h-4 border border-gray-300 rounded bg-gray-50 focus:ring-3 focus:ring-primary-300" />
                </div>
                <div class="ml-3 text-sm">
                  <label for="remember" class="text-gray-500">تذكرني</label>
                </div>
              </div>
              <a href="#" class="text-sm font-medium text-primary-600 hover:underline">نسيت كلمة السر ؟</a>
            </div>
            <button type="submit"
              class="w-full text-white bg-primary-600 hover:bg-primary-700 focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
              :disabled="loginLoading">
              <icons-spinner v-if="loginLoading" svgClass="stroke-white mx-auto" />
              <span v-else>تسجيل الدخول</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
<style>
.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}
</style>
<script lang="ts" setup>
import { useForm } from "vee-validate";
// Creates a form context
// This component now acts as a form
// Usually you will destruct the form context to get what you need
const { values } = useForm();

import { storeToRefs } from "pinia"; // import storeToRefs helper hook from pinia
import { useAuthStore } from "~/store/auth"; // import the auth store we just created
import { useWebsiteStore } from "~/store/website"; // import the auth store we just created
const { fetchWebsiteData } = useWebsiteStore();

definePageMeta({
  layout: "blank",
  title: "تسجيل الدخول لوحة التحكم",
  middleware: "guest-only", // apply auth middleware to this page
  robots: {
    noindex: true,
    nofollow: true
  }
});

const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl;

const { authenticateAdmin, getUserData } = useAuthStore(); // use authenticateUser action from  auth store

const { authenticated, user } = storeToRefs(useAuthStore()); // make authenticated state reactive with storeToRefs

const token = useCookie("token");

const userForm = ref<UserPayloadInterface>({
  email: null,
  password: null,
});
const loginErrors = ref<object | null>(null);
const loginLoading = ref(false);
const router = useRouter();
const isPasVis = ref(false);

const hasOutFocusEmail = ref(true);
const hasOutFocusPass = ref(true);

const emailValid = computed(() => {
  if (!userForm.value.email)
    return {
      isValid: false || hasOutFocusEmail.value,
      message: "هذا الحقل مطلوب",
    };
  const filter =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return {
    isValid:
      filter.test(String(userForm.value.email).toLowerCase()) ||
      hasOutFocusEmail.value,
    message: "هذا البريد غير صالح",
  };
});

const passValid = computed(() => {
  if (!userForm.value.password)
    return {
      isValid: false || hasOutFocusPass.value,
      message: "هذا الحقل مطلوب",
    };
  return {
    isValid: true,
  };
});

const login = async () => {
  hasOutFocusEmail.value = false;
  hasOutFocusPass.value = false;
  if (!emailValid.value.isValid || !passValid.value.isValid) {
    return;
  }
  loginLoading.value = true;
  loginErrors.value = null;
  try {
    await authenticateAdmin(userForm.value); // call authenticateUser and pass the userForm object
    await getUserData(); // call authenticateUser and pass the userForm object
    await fetchWebsiteData();
    // redirect to homepage if userForm is authenticated
    if (authenticated.value) {
      // console.log("user.value = ", user.value);
      // console.log("user.value.role = ", user.value.role);
      // const userType = user.value.role ? "admin" : "user";
      // const homeData = await $fetch("home", {
      //   method: "GET",
      //   baseURL: apiBaseUrl,
      //   headers: {
      //     "Language-Code": "ar",
      //     Authorization: `Bearer ${token.value}`,
      //   },
      // });

      // website.setHomeData(homeData);

      router.push("/dashboard");
    }
  } catch (error: any) {
    loginErrors.value = { "message": error.data.message };
  } finally {
    loginLoading.value = false;
  }
};
</script>
