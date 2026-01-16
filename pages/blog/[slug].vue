<template>
  <div class="pt-32 pb-8">
    <div class="container">
      <header class="mb-16">
        <div class="flex items-center gap-4 mb-6">
          <div class="rounded-[50%] w-12 h-12 flex justify-center items-center shadow-sm">
            <MainLogo width="32" height="32" svg-class="fill-primary" />
          </div>
          <div class="flex flex-col" v-if="blogData">
            <span class="text-2xl">{{ blogData.blog.user.name }}</span>
            <span class="text-grey-700">{{
              new Date(blogData.blog.createdAt).toLocaleString("ar-us", {
                dateStyle: "full",
              })
            }}</span>
          </div>
        </div>
        <h1 class="text-5xl mb-16">
          {{ blogData ? blogData.blog.title : "" }}
        </h1>
        <div class="h-[27.25rem]">
          <n-img v-if="blogData" :img-src="blogData.blog.picture" wrapper-class="relative w-full h-full"
            imgAlt="الصورة الرئيسية للمقالة" />
        </div>
      </header>
      <main>
        <article class="mb-14" v-if="blogData" v-html="blogData.blog ? blogData.blog.content : ''"></article>
        <article class="mb-14" v-else>
          <h2 class="text-3xl mb-4">مقدمة</h2>
          <p class="text-base mb-12 text-grey-700">
            عزل الأسطح والخزانات هو أحد العناصر الأساسية في الحفاظ على سلامة
            البنية التحتية للمباني، خاصة في المملكة العربية السعودية، حيث تتعرض
            المباني لظروف مناخية قاسية وتغيرات جوية مفاجئة. يعد عزل المياه من
            الضروريات لحماية المباني من التسربات المائية والتلف الذي قد يحدث
            نتيجة عدم اتخاذ الإجراءات الوقائية المناسبة.
          </p>
          <h2 class="text-3xl mb-4">مفهوم عزل الأسطح</h2>
          <p class="text-base mb-12 text-grey-700">
            عزل الأسطح هو عملية تغليف سطح المبنى بمواد خاصة تمنع تسرب المياه
            والرطوبة إلى الداخل. تشمل هذه العملية استخدام مواد متنوعة مثل
            الأغشية المائية، والمواد العازلة الحرارية، والبولي يوريثين،
            والإيبوكسي، والتي تتميز بقدرتها الفائقة على منع تسرب المياه وصد
            الرطوبة.
          </p>
          <h2 class="text-3xl mb-4" id="ul-title-1">
            أهمية عزل الأسطح والخزانات
          </h2>
          <ul aria-labelledby="ul-title-1" class="pr-4 text-grey-700 list-decimal mb-12">
            <li class="mb-4">
              <h3 class="text-2xl mb-2 font-semibold" id="ul-title-2">
                حماية البنية التحتية:
              </h3>
              <ul aria-labelledby="ul-title-2" class="pr-4 list-disc">
                <li aria-labelledby="li-title-1" class="mb-2">
                  <h4 class="text-xl mb-1" id="li-title-1">
                    منع تسربات المياه:
                  </h4>
                  <p class="text-base">
                    من خلال عزل الأسطح والخزانات، يتم حماية المباني من تأثيرات
                    المياه والرطوبة التي قد تتسرب إلى الجدران والأرضيات، مسببة
                    تآكل الخرسانة وتلف الهياكل المعدنية.
                  </p>
                </li>
                <li aria-labelledby="li-title-2" class="mb-2">
                  <h4 class="text-xl mb-1" id="li-title-2">
                    تقليل التكلفة على المدى الطويل:
                  </h4>
                  <p class="text-base">
                    يسهم العزل الجيد في تقليل تكاليف الصيانة والإصلاحات
                    المستقبلية، حيث يمنع الضرر قبل وقوعه.
                  </p>
                </li>
              </ul>
            </li>
            <li class="mb-4">
              <h3 class="text-2xl mb-2 font-semibold" id="ul-title-3">
                تحسين جودة الحياة:
              </h3>
              <ul aria-labelledby="ul-title-3" class="pr-4 list-disc">
                <li aria-labelledby="li-title-3" class="mb-2">
                  <h4 class="text-xl mb-1" id="li-title-3">
                    منع العفن والرطوبة:
                  </h4>
                  <p class="text-base">
                    العزل يمنع تكوّن العفن والبكتيريا الناتجة عن الرطوبة، مما
                    يحسن من جودة الهواء الداخلي ويعزز صحة السكان.
                  </p>
                </li>
                <li aria-labelledby="li-title-4" class="mb-2">
                  <h4 class="text-xl mb-1" id="li-title-4">
                    الحفاظ على درجة حرارة مريحة:
                  </h4>
                  <p class="text-base">
                    يساعد العزل الحراري في الحفاظ على درجة حرارة مستقرة داخل
                    المبنى، مما يقلل من استهلاك الطاقة المستخدمة في التدفئة
                    والتبريد.
                  </p>
                </li>
              </ul>
            </li>
            <li class="mb-4">
              <h3 class="text-2xl mb-2 font-semibold" id="ul-title-3">
                زيادة قيمة العقار:
              </h3>
              <ul aria-labelledby="ul-title-3" class="pr-4 list-disc">
                <li aria-labelledby="li-title-3" class="mb-2">
                  <h4 class="text-xl mb-1" id="li-title-3">استثمار ذكي:</h4>
                  <p class="text-base">
                    يعتبر عزل الأسطح والخزانات استثمارًا ذكيًا يزيد من قيمة
                    العقار في السوق العقاري، حيث يُنظر إليه كإجراء ضروري لحماية
                    الممتلكات.
                  </p>
                </li>
              </ul>
            </li>
          </ul>
          <div class="mb-12">
            <h2 class="text-3xl mb-2" id="ul-title-3">كشف تسربات المياه</h2>
            <p class="text-base text-grey-700">
              تعد عملية كشف تسربات المياه جزءًا لا يتجزأ من العزل الناجح. تستخدم
              تقنيات حديثة مثل الكاميرات الحرارية وأجهزة الاستشعار لتحديد أماكن
              التسرب بدقة دون الحاجة إلى تكسير أو تخريب. يساعد الكشف المبكر على
              تجنب الأضرار الكبيرة وتقليل تكاليف الإصلاح.
            </p>
          </div>
          <div class="mb-12">
            <h2 class="text-3xl mb-2" id="ul-title-3">عزل الخزانات</h2>
            <p class="text-base text-grey-700">
              تإلى جانب عزل الأسطح، يعتبر عزل الخزانات من العمليات المهمة لضمان
              جودة المياه المخزنة ومنع تسربها. تتطلب هذه العملية استخدام مواد
              غير سامة ومقاومة للبكتيريا والطحالب، مما يضمن بقاء المياه نظيفة
              وصالحة للاستخدام لفترات طويلة.
            </p>
          </div>
          <div class="mb-12">
            <h2 class="text-3xl mb-2" id="ul-title-3">
              أهمية العزل في السعودية
            </h2>
            <p class="text-base text-grey-700">
              في المملكة العربية السعودية، حيث تشهد درجات الحرارة ارتفاعًا
              كبيرًا في فصل الصيف وتغيرات مفاجئة في الطقس، يصبح عزل الأسطح
              والخزانات أمرًا حيويًا. يسهم العزل في حماية المباني من التأثيرات
              الضارة للأمطار الغزيرة ودرجات الحرارة العالية، مما يطيل من عمر
              المبنى ويحافظ على سلامته.
            </p>
          </div>
          <div class="mb-12">
            <h2 class="text-3xl mb-2" id="ul-title-3">
              اختيار الشركة المناسبة للعزل
            </h2>
            <p class="text-base text-grey-700">
              عند اختيار شركة لتنفيذ خدمات كشف تسربات المياه وعزل الأسطح
              والخزانات، من المهم التأكد من الخبرة والمهنية التي تتمتع بها
              الشركة. شركة رؤية الخليج تقدم حلولًا متكاملة وشاملة لمشاكل
              التسرب والعزل، مستندة إلى خبرة طويلة في المجال واستخدام أحدث
              التقنيات لضمان أفضل النتائج.
            </p>
          </div>
          <div class="mb-12">
            <h2 class="text-3xl mb-2" id="ul-title-3">خاتمة</h2>
            <p class="text-base text-grey-700">
              عزل الأسطح والخزانات هو استثمار ضروري لحماية المباني من التسربات
              المائية والتلف، وضمان بيئة صحية ومستدامة للسكان. في المملكة
              العربية السعودية، يصبح هذا الإجراء أكثر أهمية نظرًا للظروف
              المناخية القاسية. اختيار الشركة المناسبة، مثل شركة رؤية الخليج
              للمقاولات، يضمن الحصول على خدمة عالية الجودة ونتائج فعالة تدوم
              طويلاً.
            </p>
          </div>
        </article>
        <section class="py-8">
          <div class="flex gap-x-6 justify-center" v-if="blogData">
            <div :class="[
              'flex flex-col items-center p-4 rounded justify-center gap-y-1',
              userReaction?.type === 'like' ? 'bg-primary-100' : '',
            ]">
              <button class="cursor-pointer">
                <icons-reactions-like width="64" height="64" @click="reactBlogHandler('like')" />
              </button>
              <p class="text-xl">
                {{
                  blogData
                    ? blogData.blog.reactions.filter(
                      (reactItem) => reactItem.type === "like"
                    ).length
                    : ""
                }}
              </p>
            </div>
            <div :class="[
              'flex flex-col items-center p-4 rounded justify-center gap-y-1',
              userReaction?.type === 'love' ? 'bg-primary-100' : '',
            ]">
              <button class="cursor-pointer">
                <icons-reactions-love width="64" height="64" @click="reactBlogHandler('love')" />
              </button>
              <p class="text-xl">
                {{
                  blogData
                    ? blogData.blog.reactions.filter(
                      (reactItem) => reactItem.type === "love"
                    ).length
                    : ""
                }}
              </p>
            </div>
            <div :class="[
              'flex flex-col items-center p-4 rounded justify-center gap-y-1',
              userReaction?.type === 'insightful' ? 'bg-primary-100' : '',
            ]">
              <button class="cursor-pointer">
                <icons-reactions-insightful width="64" height="64" @click="reactBlogHandler('insightful')" />
              </button>
              <p class="text-xl">
                {{
                  blogData
                    ? blogData.blog.reactions.filter(
                      (reactItem) => reactItem.type === "insightful"
                    ).length
                    : ""
                }}
              </p>
            </div>
            <div :class="[
              'flex flex-col items-center p-4 rounded justify-center gap-y-1',
              userReaction?.type === 'angry' ? 'bg-primary-100' : '',
            ]">
              <button class="cursor-pointer">
                <icons-reactions-angry width="64" height="64" @click="reactBlogHandler('angry')" />
              </button>
              <p class="text-xl">
                {{
                  blogData
                    ? blogData.blog.reactions.filter(
                      (reactItem) => reactItem.type === "angry"
                    ).length
                    : ""
                }}
              </p>
            </div>
          </div>
          <div class="mt-10 md:gap-x-8 flex" v-if="blogData">
            <div class="grow">
              <h4 class="text-3xl mb-4" ref="commmentsWrapperRef">
                التعليقات ({{ blogData.blog.comments.meta.total }})
              </h4>
              <div v-if="blogData.blog.comments.data.length > 0">
                <article v-for="(cItem, cIndex) in blogData.blog.comments.data" :key="`cIndex-${cIndex}`"
                  class="flex gap-x-2 py-2 my-2">
                  <div>
                    <n-img img-src="/imgs/avatar-1.jpg"
                      wrapperClass="w-[3rem] h-[3rem] rounded-full overflow-hidden relative" />
                  </div>
                  <div class="flex flex-col gap-y-px">
                    <h4 class="text-md">{{ cItem.user.name }}</h4>
                    <span class="text-grey-700 text-sm">منذ {{ timeSince(new Date(cItem.createdAt)) }}</span>
                    <p>{{ cItem.content }}</p>
                  </div>
                </article>
                <button class="text-primary text-md flex gap-x-1 items-center" v-if="
                  blogData.blog.comments.meta.total >
                  blogData.blog.comments.meta.per_page * commentsPage
                " @click="viewMoreComments">
                  عرض المزيد ({{
                    blogData.blog.comments.meta.total -
                    commentsPage * blogData.blog.comments.meta.per_page
                  }})
                  <div v-if="commentsPending">
                    <icons-spinner />
                  </div>
                </button>
              </div>
              <form class="mt-4 relative" @submit.prevent="addComment">
                <input type="text" v-model="newComment" placeholder="أكتب رأيك هنا"
                  class="w-full h-full py-2 px-2 shadow focus:outline-primary-50 rounded" />
                <button class="absolute left-0 top-1/2 translate-x-1/2 -translate-y-1/2">
                  <icons-paper-plane svg-class="fill-primary" />
                </button>
              </form>
            </div>
            <div>
              <h4 class="text-3xl mb-4">الوسوم</h4>
              <div class="flex flex-wrap gap-2">
                <nuxt-link v-for="(catItem, catIndex) in blogData.blog.cats" :key="`catIndex-${catIndex}`"
                  :to="{ name: 'blog', params: { cat: catItem.id } }"
                  class="cursor-pointer bg-primary-50 hover:text-primary-500 transition-all block rounded-full text-primary-800 text-sm font-medium px-3 py-1 dark:bg-primary-700 dark:text-primary-300">{{
                    catItem.name }}</nuxt-link>
              </div>
            </div>
          </div>
        </section>
        <section>
          <h2 class="text-3xl mb-8">مقالات قد تعجبك</h2>
          <div class="flex flex-col md:flex-row gap-12" v-if="blogData">
            <div class="md:basis-1/3" v-for="(
recoBlogItem, recoBlogIndex
              ) in blogData.recommended_blogs" :key="`recoBlogIndex-${recoBlogIndex}`">
              <blog-card :blog-data="{
                imgSrc: recoBlogItem.picture,
                blogRoute: {
                  name: 'blog-slug',
                  params: { slug: recoBlogItem.slug },
                },
                pubDate: recoBlogItem.createdAt,
                authorName: recoBlogItem.user.name,
                blogTitle: recoBlogItem.title,
                blogSubtitle: recoBlogItem.subtitle,
                reactionsCount: recoBlogItem.reactionsCount,
                commentsCount: recoBlogItem.commentsCount,
              }" />
            </div>
          </div>
        </section>
      </main>
    </div>
    <BaseDialog :show="authDialog">
      <div @click.self="hideAuthDialog">
        <div class="max-w-full px-6 py-4 bg-white rounded">
          <div class="flex items-start justify-between">
            <h5 class="text-2xl text-primary-800 mb-3">سجل الدخول أولا</h5>
            <button @click="hideAuthDialog">
              <icons-x-mark svg-class="fill-grey-700" width="18" height="18" />
            </button>
          </div>
          <p class="text-grey-700">
            يجب عليك
            <nuxt-link :to="{ name: 'login' }" class="text-primary">تسجيل الدخول</nuxt-link>
            أو
            <nuxt-link class="text-primary" :to="{ name: 'index' }">إنشاء حساب</nuxt-link>
            لتتمكن من اضافة تعبير للمقالة
          </p>
        </div>
      </div>
    </BaseDialog>
  </div>
</template>
<script setup>
import { storeToRefs } from "pinia"; // import storeToRefs helper hook from pinia
import { useAuthStore } from "~/store/auth"; // import the auth store we just created
const { authenticated, user } = storeToRefs(useAuthStore()); // use authenticated action from  auth store
import { authenticatedFetch } from "~/utils/request";

const authDialog = ref(false);
const route = useRoute();
const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl;
const storageUrl = config.public.storageBaseUrl;
const webDomain = config.public.webDomain;

const token = useCookie("token");

const blogLoading = ref(false);
const error = ref(null);

const reactData = ref(null);
const reactPending = ref(null);
const reactError = ref(null);

const newComment = ref(null);
const commentsPage = ref(1);
const commentsPending = ref(false);
const commmentsWrapperRef = ref(null);

const userReaction = ref(null);

const showAuthDialog = () => {
  if (process.client) {
    document.documentElement.style.overflow = "hidden";
    document.documentElement.style.paddingRight = "10px";
  }
  authDialog.value = true;
};

const hideAuthDialog = () => {
  if (process.client) {
    document.documentElement.style.overflow = "";
    document.documentElement.style.paddingRight = "";
  }
  authDialog.value = false;
};

const blogData = ref(null);

blogData.value = await $fetch(`blogs/${route.params.slug}`, {
  method: "GET",
  baseURL: apiBaseUrl,
  headers: {
    "Language-Code": "ar",
  },
});

userReaction.value =
  user.value && blogData.value
    ? blogData.value.blog.reactions.filter(
      (reactItem) => reactItem.user_id === user.value.id
    )[0]
    : null;

const jsonld = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: blogData.value.blog.title,
  image: [blogData.value.blog.picture],
  datePublished: blogData.value.blog.createdAt,
  dateModified: blogData.value.blog.updatedAt,
  author: [
    {
      "@type": "Person",
      name: blogData.value.blog.user.name,
    },
  ],
};

useSchemaOrg([
  defineWebPage({
    name: blogData.value.blog.title
  })
])

onBeforeRouteLeave(() => {
  if (authDialog.value) {
    hideAuthDialog();
  }
});

useHead({
  title: blogData.value.blog.title
});

useSeoMeta({
  title: blogData.value.blog.title,
  description: blogData.value.blog.description,

  ogTitle: blogData.value.blog.title,
  ogDescription: blogData.value.blog.description,
  ogImage: `${storageUrl}/${blogData.value.blog.picture}`,
  ogUrl: `${webDomain}${route.fullPath}`,

  twitterCard: 'summary_large_image',
  twitterTitle: blogData.value.blog.title,
  twitterDescription: blogData.value.blog.description,
  twitterImage: `${storageUrl}/${blogData.value.blog.picture}`,

  // canonical: `${config.siteUrl}${route.fullPath}`
})

const reactBlogHandler = async (reactType) => {
  if (!authenticated.value) {
    showAuthDialog();
    return null;
  }
  if (userReaction.value) {
    if (userReaction.value.type === reactType) {
      // Delete
      const {
        data: reqData,
        pending: reqPending,
        error: reqError,
      } = await useFetch(`blogs/${blogData.value.blog.id}/reactions/delete`, {
        method: "DELETE",
        baseURL: apiBaseUrl,
        headers: {
          "Language-Code": "ar",
          Authorization: `Bearer ${token.value}`,
          Accept: "application/json",
        },
      });
      const reactsIds = blogData.value.blog.reactions.map((item) => item.id);
      const reactIndex = reactsIds.indexOf(userReaction.value.id);
      blogData.value.blog.reactions.splice(reactIndex, 1);
      userReaction.value = null;
      reactData.value = reqData;
      reactPending.value = reqPending;
      reactError.value = reqError;
    } else {
      // Update
      const {
        data: reqData,
        pending: reqPending,
        error: reqError,
      } = await useFetch(`blogs/${blogData.value.blog.id}/reactions/update`, {
        method: "POST",
        baseURL: apiBaseUrl,
        headers: {
          "Language-Code": "ar",
          Authorization: `Bearer ${token.value}`,
          Accept: "application/json",
        },
        body: {
          type: reactType,
          _method: "PUT",
        },
      });
      const reactsIds = blogData.value.blog.reactions.map((item) => item.id);
      const reactIndex = reactsIds.indexOf(userReaction.value.id);
      if (blogData.value.blog.reactions[reactIndex]) {
        blogData.value.blog.reactions[reactIndex] = reqData.value.reaction;
      }
      userReaction.value = reqData.value.reaction;
      reactData.value = reqData;
      reactPending.value = reqPending;
      reactError.value = reqError;
    }
  } else {
    const {
      data: reqData,
      pending: reqPending,
      error: reqError,
    } = await useFetch(`blogs/${blogData.value.blog.id}/reactions`, {
      method: "POST",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
        Authorization: `Bearer ${token.value}`,
        Accept: "application/json",
      },
      params: {
        type: reactType,
      },
    });

    reactData.value = reqData;
    reactPending.value = reqPending;
    reactError.value = reqError;
    blogData.value.blog.reactions.push(reqData.value.reaction);
    userReaction.value = reqData.value.reaction;
  }
  // const fetchProtectedData = async () => {
  // const response = await authenticatedFetch(
  //   `blogs/${blogData.value.blog.id}/reactions`,
  //   {
  //     method: "POST",
  //     baseURL: apiBaseUrl,
  //     headers: {
  //       "Language-Code": "ar",
  //       Authorization: `Bearer ${token}`,
  //       Accept: "application/json",
  //     },
  //     params: {
  //       type: reactType,
  //     },
  //   }
  // );
  // if (response.ok) {
  //   data.value = await response.json();
  // } else {
  //   console.error("Failed to fetch protected data");
  // }
  // };
};

// async function getBlog() {
//   blogLoading.value = true;
//   try {
//     const { data: blogRes } = await useAsyncData("blog", async () =>
//       useFetch(`blogs/${route.params.slug}`, {
//         method: "GET",
//         baseURL: apiBaseUrl,
//         headers: {
//           "Language-Code": "ar",
//         },
//       })
//     );
//     blogData.value = blogRes.value.data;
//   } catch (err) {
//     error.value = err.message;
//     blogData.value = [];
//   } finally {
//     blogLoading.value = false;
//   }
// }
// getBlog();

function timeSince(date) {
  var seconds = Math.floor((new Date() - date) / 1000);

  var interval = seconds / 31536000;

  if (interval > 1) {
    return Math.floor(interval) + " سنة";
  }
  interval = seconds / 2592000;
  if (interval > 1) {
    return Math.floor(interval) + " شهر";
  }
  interval = seconds / 86400;
  if (interval > 1) {
    return Math.floor(interval) + " يوم";
  }
  interval = seconds / 3600;
  if (interval > 1) {
    if (interval === 1) {
      return "ساعة";
    } else if (interval === 2) {
      return "ساعتين";
    } else if (interval > 2 && interval < 11) {
      return Math.floor(interval) + " ساعات";
    }
    return Math.floor(interval) + " ساعة";
  }
  interval = seconds / 60;
  if (interval > 1) {
    return Math.floor(interval) + " دقيقة";
  }
  return Math.floor(seconds) + " ثانية";
}
async function addComment() {
  const {
    data: reqData,
    pending: reqPending,
    error: reqError,
  } = await useFetch(`blogs/${blogData.value.blog.id}/comments`, {
    method: "POST",
    baseURL: apiBaseUrl,
    headers: {
      "Language-Code": "ar",
      Authorization: `Bearer ${token.value}`,
      Accept: "application/json",
    },
    body: {
      content: newComment.value,
    },
  });
  blogData.value.blog.comments.data.unshift({ ...reqData.value.comment, user });
  newComment.value = null;
  const targetEl = commmentsWrapperRef.value.getBoundingClientRect();
  const docEl = document.documentElement;
  window.scrollTo(0, targetEl.top + docEl.scrollTop - targetEl.height - 81);
}
async function viewMoreComments() {
  commentsPage.value += 1;
  const {
    data: reqData,
    pending: reqPending,
    error: reqError,
  } = await useFetch(`blogs/${blogData.value.blog.id}/comments`, {
    method: "GET",
    baseURL: apiBaseUrl,
    headers: {
      "Language-Code": "ar",
      // Authorization: `Bearer ${token.value}`,
      Accept: "application/json",
    },
    params: {
      page: commentsPage.value,
    },
  });
  commentsPending.value = reqPending.value;
  blogData.value.blog.comments.data.push(...reqData.value.data);
}
</script>
<style></style>
