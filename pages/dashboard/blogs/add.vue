<template lang="">
  <div class="container">
    <div class="flex gap-x-4">
      <div class="basis-full">
        <!-- md:basis-3/4 -->
        <form
          class="bg-white p-6 rounded grid grid-cols-4 gap-y-4 gap-x-6"
          @submit.prevent="submitForm"
          :disabled="submitBlogLoading"
        >
          <div class="col-span-4">
            <div class="flex items-center mb-1 ">
              <label
                for="title"
                :class="['block', titleValid.isValid ? '' : 'text-error']"
                >العنوان</label
              >
              <Transition name="fade">
                <span
                  v-if="!titleValid.isValid"
                  :class="['block relative -mt-5 mr-3 text-white text-xs p-2 bg-error rounded-full shadow after:content-[\'\'] after:absolute after:right-1.5 after:rotate-[75deg] after:translate-y-1/2 after:bottom-0 after:size-0 after:border-y-8 after:border-y-transparent after:border-l-8 after:border-l-error']"
                  >{{ titleValid.message }}</span
                >
              </Transition>
              <template v-if="formErrors">
                <Transition name="fade">
                  <span
                    v-if="formErrors['translations.0.title']"
                    :class="['block relative -mt-5 mr-3 text-white text-xs p-2 bg-error rounded-full shadow after:content-[\'\'] after:absolute after:right-1.5 after:rotate-[75deg] after:translate-y-1/2 after:bottom-0 after:size-0 after:border-y-8 after:border-y-transparent after:border-l-8 after:border-l-error']"
                    >{{ formErrors['translations.0.title'][0] }}</span
                  >
                </Transition>
              </template>
            </div>
            <input
              :class="[
                'bg-gray-50 disabled:opacity-50 border rounded-lg block w-full p-2.5 transition-all outline-3 focus:outline-primary outline-transparent outline-offset-2 outline-dashed',
                titleValid.isValid
                  ? 'text-gray-900 border-gray-300'
                  : 'text-error border-error',
              ]"
              type="text"
              @focusout="hasOutFocusTitle = false"
              v-model="blogForm.title"
            />
          </div>
          <div class="col-span-4">
            <div class="flex items-center mb-1 ">
              <label
                for="title"
              :class="['mb-1 block', subtitleValid.isValid ? '' : 'text-error']"
                >عنوان فرعي</label
              >
              <Transition name="fade">
                <span
                  v-if="!subtitleValid.isValid"
                  :class="['block relative -mt-5 mr-3 text-white text-xs p-2 bg-error rounded-full shadow after:content-[\'\'] after:absolute after:right-1.5 after:rotate-[75deg] after:translate-y-1/2 after:bottom-0 after:size-0 after:border-y-8 after:border-y-transparent after:border-l-8 after:border-l-error']"
                  >{{ subtitleValid.message }}</span
                >
              </Transition>
            </div>
            <input
              :class="[
                'bg-gray-50 disabled:opacity-50 border rounded-lg block w-full p-2.5 transition-all outline-3 focus:outline-primary outline-transparent outline-offset-2 outline-dashed',
                subtitleValid.isValid
                  ? 'text-gray-900 border-gray-300'
                  : 'text-error border-error',
              ]"
              type="text"
              @focusout="hasOutFocusSubtitle = false"
              v-model="blogForm.subtitle"
            />
          </div>
          <div
            :class="[
              'col-span-4 rounded',
              editorFocused
                ? 'outline-dashed outline-2 outline-primary outline-offset-2'
                : '',
            ]"
          >
            <label
              for="title"
              :class="['mb-1 block', blogDescValid.isValid ? '' : 'text-error']"
              >المحتوى</label
            >
            <!-- <textarea
              :class="[
                'bg-gray-50 disabled:opacity-50 border rounded-lg focus:ring-primary-300 focus:border-primary-600 block w-full p-2.5',
                titleValid.isValid
                  ? 'text-gray-900 border-gray-300'
                  : 'text-error border-error',
              ]"
              type="text"
              @focusout="hasOutFocusTitle = false"
            /> -->
            <tiptap-editor
              v-model="blogForm.blogDesc"
              @blur="editorBlurHandler"
              @update:textValue="blogDescText = $event"
              :height="800"
              @editorFocused="editorFocused = true"
            />
            <span
              :class="[
                'block mt-1 text-error text-xs transition-transform',
                blogDescValid.isValid
                  ? 'opacity-0 -translate-y-2/4'
                  : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
              ]"
              >{{ blogDescValid.message }}</span
            >
          </div>
          <div class="col-span-3">
            <form-select-field
              :options="cats"
              label="الوسوم"
              :placeholder="'اختر الوسوم'"
              :multiple="true"
              autocomplete
              :validation="{ required: true }"
              @validate="tagsValid = $event"
              ref="selectFieldRef"
              v-model="blogForm.cats"
              :defaultValue="blogForm.cats"
              v-if="cats"
            >
            </form-select-field>
          </div>
          <div class="col-span-1">
            <form-select-field
              label="اللغة"
              :options="languages"
              :placeholder="'اختر اللغة'"
              :multiple="false"
              autocomplete
              :validation="{ required: true }"
              @validate="tagsValid = $event"
              ref="selectFieldRef"
              v-model="blogForm.language"
              :defaultValue="blogForm.language"
            >
            </form-select-field>
          </div>
          <div class="col-span-4">
            <label
              for="title"
              :class="['mb-1 block', imgValid.isValid ? '' : 'text-error']"
              >صورة الغلاف</label
            >
            <div
              :class="[
                'h-[208px] border-2 border-dashed flex items-center justify-center gap-x-8',
                isDraggingGlobal ? 'border-primary' : '',
                imgValid.isValid ? 'border-gray-300' : 'border-error',
              ]"
              @dragover.prevent="handleDragOver"
              @dragleave="handleDragLeave"
              @drop.prevent="handleDrop"
              @click="triggerFileInput"
            >
              <div
                class="flex flex-col items-center text-sm"
                v-if="!files.length"
              >
                <Icon
                  name="material-symbols:add-photo-alternate-outline"
                  size="48"
                  class="text-grey-700"
                />
                <div>
                  <button class="text-primary" type="button">
                    اضغط لإختيار صورة</button
                  >&nbsp;أو اسحب والقي هنا
                </div>
                <span class="text-xs">PNG, JPG, GIF بحد أقصى 10MB</span>
              </div>
              <ul v-else>
                <li v-for="file in files" :key="file.name" class="text-sm">
                  {{ file.name }}
                </li>
                <button
                  type="button"
                  class="text-primary mt-2"
                  @click.prevent="files = []"
                >
                  مسح الملفات
                </button>
              </ul>
              <div>
                <div v-if="imagePreviews.length" class="flex gap-x-2">
                  <n-img
                    v-for="(imagePreview, index) in imagePreviews"
                    :key="`imagePreview-${index}`"
                    :img-src="imagePreview"
                    img-alt="Preview"
                    class="h-[192px] w-[308px] object-cover rounded"
                  />
                </div>
                <div
                  v-else
                  class="bg-grey-500 h-[192px] w-[308px] rounded flex items-center justify-center"
                >
                  <Icon name="ph:image" size="48" />
                </div>
              </div>
            </div>
            <!-- Hidden file input -->
            <input
              ref="fileInput"
              type="file"
              class="hidden"
              multiple
              @change="handleFileChange"
              :accept="allowedTypes.join(',')"
            />
            <span
              :class="[
                'block mt-1 text-error text-xs transition-transform',
                imgValid.isValid
                  ? 'opacity-0 -translate-y-2/4'
                  : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
              ]"
            >
              <template v-if="typeof imgValid.message === 'object'">
                <span
                  v-for="(msgItem, msgIndex) in imgValid.message"
                  :key="`msgIndex-${msgIndex}`"
                  >{{ msgItem }}</span
                >
              </template>
              <span v-else>{{ imgValid.message }}</span>
            </span>
          </div>
          <div class="flex justify-center col-span-4">
            <button
              class="bg-primary text-white flex items-center justify-center min-h-[42px] min-w-[150px] rounded"
              type="submit"
            >
              <Icon
                name="humbleicons:spinner-planet"
                class="animate-spin"
                size="20"
                v-if="submitBlogLoading"
              />
              <span v-else>حفظ</span>
            </button>
          </div>
        </form>
      </div>
      <!-- <div class="basis-full md:basis-1/4">
        <div class="bg-white rounded p-4 rounded">
          <form>
            <div class="mb-2">
              <label for="title" class="mb-1 block">الكلمات المفتاحية</label>
              <input
                :class="[
                  'bg-gray-50 disabled:opacity-50 border rounded-lg focus:ring-primary-300 focus:border-primary-600 block w-full p-2.5',
                  titleValid.isValid
                    ? 'text-gray-900 border-gray-300'
                    : 'text-error border-error',
                ]"
                type="text"
                @focusout="hasOutFocusKeywords = false"
              />
              <span
                :class="[
                  'block mt-1 text-error text-xs transition-transform',
                  titleValid.isValid
                    ? 'opacity-0 -translate-y-2/4'
                    : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
                ]"
                >{{ titleValid.message }}</span
              >
            </div>
          </form>
        </div>
      </div> -->
    </div>
    <BaseDialog :show="imgTypeAlert">
      <div
        :class="[
          'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-xl max-w-lg w-full rounded-2xl p-6 transition origin-top',
        ]"
        ref="imgTypeTarget"
      >
        <header class="text-center mb-2">
          <div
            class="text-center w-12 h-12 bg-error-100 rounded-full mx-auto mb-2 flex items-center justify-center"
          >
            <Icon name="ph:image-broken-fill" size="24" class="text-error" />
          </div>
          <span class="text-2xl text-error">خطأ في نوع الملف</span>
        </header>
        <div>
          <p class="text-grey-700 text-md">
            فقط صور JPG وPNG مسموحة. يرجى اختيار ملف آخر.
          </p>
          <button
            class="bg-error text-white px-3 py-1 w-full rounded mt-4"
            @click="imgTypeAlert = false"
            type="button"
          >
            فهمت
          </button>
        </div>
      </div>
    </BaseDialog>
  </div>
</template>
<script setup>
import { useWebsiteStore } from "~/store/website";
import { storeToRefs } from "pinia"; // import storeToRefs helper hook from pinia
import { useAuthStore } from "~/store/auth"; // import the auth store we just created
import { useToastStore } from "~/store/toastStore";

const { authenticated, user } = storeToRefs(useAuthStore()); // use authenticated action from  auth store

const toastStore = useToastStore();
const router = useRouter();

const website = useWebsiteStore();
website.dashboardPageName = "أضف مقال";

console.log("website = ", website);

const languages = Array.from(website.languages || []).map((lang) => ({
  value: lang.id,
  label: lang.name,
}));

const token = useCookie("token");

useHead({
  // or as a function
  title: "أضف مقال",
  // script: [
  //   {
  //     hid: "breadcrumbs-json-ld",
  //     type: "application/ld+json",
  //     textContent: JSON.stringify(jsonld),
  //   },
  // ],
});

const imgTypeAlert = ref(false);

const selectFieldRef = ref(null);

const blogForm = ref({
  title: "أفضل مواد عزل الأسطح والخزانات (دليل شامل)",
  subtitle: "دليل مواد عزل الأسطح والخزانات: بيتومين، إيبوكسي، بولي يوريثان، فوم وصوف صخري؛ المزايا والعيوب والاستخدام المثالي، مع نصائح لاختيار عزل مائي وحراري فعّال يقلل التسرب ويخفض الحرارة.",
  blogDesc: `
  المقدمة

اختيار مادة العزل المناسبة هو عامل حاسم لنجاح عملية العزل—سواء للأسطح أو للخزانات. كل مادة لها نقاط قوة وضعف وتناسب حالات معينة (سطوح معرضة لأشعة الشمس، خزانات مياه شرب، أسطح حركة مشاة، إلخ). في هذا الدليل نغطي المواد الشائعة، مميزاتها وعيوبها، وكيف تختار الأنسب لمشروعك.

أولاً: مواد العزل المائي — وصف، مميزات وعيوب
البيتومين (Bitumen)

الوصف: مادة تقليدية تُستخدم على شكل لفائف أو دهان سائل.

المميزات: تكلفة منخفضة نسبياً، سهلة التطبيق في المشاريع التقليدية، مقاومة جيدة للماء.

العيوب: حساسة للأشعة فوق البنفسجية إن لم تُغطى، قد تحتاج طبقة حماية، ليست الأنسب لمياه الشرب داخل الخزانات.

الإيبوكسي (Epoxy)

الوصف: طلاء صلب وقوي يُستخدم داخل الخزانات وفي أماكن تحتاج سطحاً محكم الغلق.

المميزات: آمن عند استخدام أنواع معتمدة لمياه الشرب، مقاوم كيميائياً، يغلّف الشقوق الصغيرة.

العيوب: أقل مرونة من بعض المواد السائلة، ويتطلب تطبيقاً دقيقاً وظروف طقس مناسبة أثناء الجفاف.

البولي يوريثان (Polyurethane)

الوصف: مادة سائلة تُرش أو تُدهن لتكوِّن طبقة متماسكة ومرنة.

المميزات: مرونة عالية، سد للفواصل والشقوق، يجمع خصائص عزل مائي وحراري في بعض الأنواع.

العيوب: تكلفة أعلى من البيتومين في العادة، ويتطلب تطبيق محترف.

ثانياً: مواد العزل الحراري — وصف، مميزات وعيوب
ألواح البوليسترين (EPS / XPS — Foam)

الوصف: ألواح صلبة خفيفة الوزن تستخدم تحت سطح السقف أو فوق البلاط لعزل حراري.

المميزات: عزل حراري جيد، سهلة التركيب، اقتصادية.

العيوب: تحتاج حماية من الرطوبة ودرجات الحرارة العالية في بعض الحالات.

الصوف الصخري (Rockwool)

الوصف: مادة طبيعية أو شبه طبيعية لعزل حراري وصوتي.

المميزات: مقاوم للحرارة ويعزل صوتياً جيداً.

العيوب: يحتاج غلافاً للحماية من الماء والرطوبة.

البولي يوريثان الحراري (Spray Foam)

الوصف: رغاوي تُرش لتملأ الفراغات وتكوّن طبقة عازلة متماسكة.

المميزات: أفضل نسبة عزل حراري بالنسبة لحجم المادة، يملأ التشققات، خفيف.

العيوب: تكلفته أعلى، يتطلب معدات وتطبيق متخصص.

نصائح لاختيار مادة العزل — متى تختار ماذا؟

إذا كان الهدف الأساسي منع تسرب المياه (وخاصة في الخزانات الداخلية): اختر إيبوكسي صحي أو بولي يوريثان داخلي معتمد لمياه الشرب.

إذا كانت التكلفة محدودة وتريد حل تقليدي للأسطح: البيتومين (لفائف أو دهان) خيار عملي.

إذا كنت تريد عزلًا حراريًا فعالًا وتقليل فاتورة التكييف: بولي يوريثان رشّ (spray foam) أو ألواح XPS/EPS مع طبقة عكسية.

لمناطق تتعرض لأشعة الشمس القوية: تأكد من وجود طبقة حماية UV أو طلاء عاكس فوق مادة العزل.

لمبانٍ بها حركة مشاة أو معدات على السطح: استخدم مواد قوية التحمل كاللفائف البيتومينية المغطاة أو ألواح محمية.

للمشاريع السريعة أو إصلاحات متكررة: مواد سائلة مثل البولي يوريثان تعطي نتيجة سريعة ومتماسكة.

مقارنة سريعة (مزايا أساسية لكل مادة)

بيتومين: اقتصادي، جيد للعزل الخارجي، يحتاج حماية UV.

إيبوكسي: ممتاز للخزانات الداخلة في تماس مع المياه، سطح صلب وغير منفذ.

بولي يوريثان (سائل): مرن، يملأ الشقوق، يجمع عزل مائي وحراري.

رغاوي البولي يوريثان (spray foam): أفضل عزل حراري بالنسبة للسماكة، مكلفة.

ألواح الفوم (XPS/EPS): حل اقتصادي للعزل الحراري مع الحاجة لحماية ضد الماء.

الصوف الصخري: عزل حراري وصوتي جيد، يحتاج حماية من الرطوبة.

كيفية التطبيق (نصائح عملية للتركيب)

تنظيف السطح جيداً: إزالة الأتربة، الزيوت، والطلاءات الضعيفة.

إصلاح الشقوق والتشققات أولاً: استخدام مواد حشو مناسبة قبل العزل.

استخدام برايمر (Primer) عند الحاجة: لتحسين الالتصاق بين السطح والمادة العازلة.

اتباع توصيات الصانع لعدد وسماكة الطبقات وفترات الجفاف.

اختبار تسرب بعد الانتهاء: إجراء اختبار تجمع مياه (pond test) أو فحص مرئي للتأكد من السد.

توفير التهوية ومعدات السلامة: خصوصاً عند تطبيق الإيبوكسي أو البولي يوريثان السائل.

الصيانة والمتابعة

فحص سنوي: تحقق من وجود تشققات، تقشّر أو نفاذية.

إصلاح فوري للصغير: معالجة الشقوق الصغيرة تمنع تفاقم المشكلة.

طلاء الحماية فوق العزل: قد تحتاج بعض المواد لطبقة حماية ضد الأشعة و التآكل (خاصة البيتومين).

إعادة العزل كلّياً أو جزئياً بعد انتهاء عمر المادة (معدل العمر عادة يتراوح بين 7–15 سنة حسب المادة والجودة).

تكلفة المواد (تقديرية، وتعتمد على الجودة والمناطق والأسواق)

ملاحظة: الأسعار تقريبية وتتغير حسب السوق والجودة وطريقة التطبيق. دائمًا اطلب عروض أسعار مكتوبة من شركات محلية.

بيتومين (مواد وتركيب): اقتصادي نسبياً — يتفاوت حسب النوع.

إيبوكسي للخزانات: تكلفة أعلى قليلاً لكن مع فوائد طويلة الأمد (آمن للمياه).

بولي يوريثان سائل / رش: أغلى من البيتومين، لكن يقدم أداء أفضل في سد الشقوق والعزل الحراري.

ألواح الفوم / الصوف الصخري: تكلفة متوسطة، تعتمد على السماكة ونوعية اللوح.

(يمكنني لاحقًا تجهيز جدول أسعار تقديرية مفصل لو وفرت المدينة/مساحة المشروع ونوع المادة المطلوبة.)

الأسئلة الشائعة (FAQ)

هل يمكنني تطبيق عزل على سطح مبلل؟
لا — السطح يجب أن يكون جافاً ونظيفاً لضمان التصاق المادة العازلة.

هل كل أنواع الإيبوكسي مناسبة لخزانات مياه الشرب؟
ليس كل الأنواع. استخدم إيبوكسي معتمداً وصحة/موافق عليه للاستخدام مع مياه الشرب.

هل العزل يقي تمامًا من تسربات المياه؟
العزل الجيد يقلل بشكل كبير من مخاطر التسرب، لكن النجاح يعتمد على جودة التطبيق وتحضير السطح وصيانة دورية.

كم تستمر طبقة العزل عادة؟
يتراوح العمر التشغيلي بين 7 و15 سنة أو أكثر حسب المادة وجودة التطبيق والصيانة.

هل أحتاج لمهندس أو يكفي عامل؟
للمشاريع الكبيرة أو عندما يتعلق الأمر بخزانات مياه الشرب أو أسطح معقدة، يفضل التعامل مع شركة أو مهندس متخصص للحصول على ضمان وجودة تنفيذ.

الخاتمة

اختيار مادة العزل المناسبة يعتمد على هدفك (مائي أم حراري)، ميزانيتك، ونوع السطح أو الخزان. البولي يوريثان يقدم حلًا مرنًا وشاملاً في كثير من الحالات، بينما الإيبوكسي هو الخيار الأمثل للخزانات الداخلية الصحيّة. البيتومين يظل خيارًا عمليًا واقتصاديًا للأسطح التقليدية. دائمًا نفّذ التحضيرات السليمة، اتبع توصيات الصانع، واطلب ضمانًا مكتوبًا من الجهة المنفذة.
  `,
  cats: [1,2],
  language: 1,
});

const hasOutFocusTitle = ref(true);
const hasOutFocusSubtitle = ref(true);
const hasOutFocusBlogDesc = ref(true);
const hasOutFocusKeywords = ref(true);
const hasOutFocusImg = ref(true);

const tagsValid = ref(true);
const langsValid = ref(true);

const catsError = ref(null);
const submitError = ref(null);

const cats = ref(null);

const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];

const blogDescText = ref("");

const submitBlogLoading = ref(false);

const formErrors = ref(null);
const titleValid = computed(() => {
  if (!blogForm.value.title)
    return {
      isValid: false || hasOutFocusTitle.value,
      message: "هذا الحقل مطلوب",
    };
  return {
    isValid: true || hasOutFocusTitle.value,
    message: "",
  };
});

const subtitleValid = computed(() => {
  if (!blogForm.value.subtitle)
    return {
      isValid: false || hasOutFocusSubtitle.value,
      message: "هذا الحقل مطلوب",
    };
  return {
    isValid: true || hasOutFocusSubtitle.value,
    message: "",
  };
});

const imgValid = computed(() => {
  if (!files.value || files.value.length === 0)
    return {
      isValid: false || hasOutFocusImg.value,
      message: "هذا الحقل مطلوب",
    };
  return {
    isValid: true || hasOutFocusImg.value,
    message: "",
  };
});

const blogDescValid = computed(() => {
  if (!blogDescText.value || blogDescText.value.trim() === "")
    return {
      isValid: false || hasOutFocusBlogDesc.value,
      message: "هذا الحقل مطلوب",
    };
  return {
    isValid: true || hasOutFocusBlogDesc.value,
    message: "",
  };
});

const blogSubmitAPI = computed(() => {
  let final = null;
  if (authenticated.value) {
    final = user.value.role ? "admin/blogs" : "user/blogs";
  }
  return final;
});

const files = ref([]); // To store the selected files
const isDragging = ref(false); // To manage the drag state
const isDraggingGlobal = ref(false); // To manage the Global drag state

const fileInput = ref(null);

const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl;

// const imagePreview = ref(null);
const imagePreviews = ref([]); // Array of data URLs

const editorFocused = ref(false);

watch(files, (newFiles) => {
  imagePreviews.value = [];
  if (!newFiles || !newFiles.length) return;
  newFiles.forEach((file) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        imagePreviews.value.push(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  });
});

onMounted(async () => {
  // Initialize the file input element
  window.addEventListener("dragover", handleDragOverGlobal);
  window.addEventListener("dragleave", handleDragLeaveGlobal);
  window.addEventListener("drop", handleDragLeaveGlobal);
  await getCats();
});

onBeforeUnmount(() => {
  // Clean up event listeners
  window.removeEventListener("dragover", handleDragOverGlobal);
  window.removeEventListener("dragleave", handleDragLeaveGlobal);
  window.removeEventListener("drop", handleDragLeaveGlobal);
});

/* 
****
***
M e t h o d s
**
*
*/

const submitForm = async () => {
  try {
    if (!validateForm()) {
      throw new Error("حدث خطأ في التحقق من البيانات");
    }
    submitBlogLoading.value = true;

    const formData = new FormData();
    formData.append("translations", []);
    formData.append("translations[0][title]", blogForm.value.title);
    formData.append("translations[0][subtitle]", blogForm.value.subtitle);
    formData.append("translations[0][content]", blogForm.value.blogDesc);
    formData.append("translations[0][language_id]", blogForm.value.language);
    formData.append("cats", []);
    blogForm.value.cats.forEach((catId, index) => {
      formData.append(`cats[${index}]`, catId);
    });
    formData.append("picture", files.value[0]); // Assuming you handle file upload separately
    // formData.append("files", files.value);

    const blogPostRes = await $fetch(blogSubmitAPI.value, {
      method: "POST",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
        "Accept": 'application/json',
        Authorization: `Bearer ${token.value}`,
      },
      body: formData,
    });
    console.log("Blog post created successfully:", blogPostRes);
    // Show success toast message and redirect
    toastStore.addToast("تم نشر المقال بنجاح !", "success");
    // redirect to the dashboard page
    router.push("/dashboard/blogs");
  } catch (error) {
    // console.log('error: ', error.data);
    if (typeof error.data === "object") {
      if (typeof error.data.message === "object") {
        submitError.value = error.data.message;
        if (error.data.message.picture) {
          imgValid.value.isValid = false;
          imgValid.value.message = error.data.message.picture;
        } else{
          formErrors.value = error.data.message;
        }
        Object.keys(error.data.message).forEach((key) => {
          console.log("key = ", key);
          if(typeof error.data.message[key] === "object"){
            toastStore.addToast(error.data.message[key][0], "error");
          }else{
            toastStore.addToast(error.data.message[key], "error");
          }
        });
      } else {
        toastStore.addToast(error.data.message, "error");
      }
    } else {
      toastStore.addToast(error.message, "error");
    }
  } finally {
    submitBlogLoading.value = false;
  }
};
async function getCats() {
  try {
    const catsRes = await $fetch("cats", {
      method: "GET",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
      },
    });
    cats.value = catsRes.data.map((cat) => ({
      value: cat.id,
      label: cat.name,
    }));
  } catch (err) {
    catsError.value = err.message;
    cats.value = [];
  }
}
const validateForm = () => {
  hasOutFocusTitle.value = false;
  hasOutFocusSubtitle.value = false;
  hasOutFocusBlogDesc.value = false;
  hasOutFocusImg.value = false;

  if (selectFieldRef.value) selectFieldRef.value.validateSelection();

  return (
    titleValid.value.isValid &&
    subtitleValid.value.isValid &&
    blogDescValid.value.isValid &&
    tagsValid.value &&
    langsValid.value &&
    imgValid.value.isValid
  );
};

const handleFileChange = (event) => {
  const selectedFiles = Array.from(event.target.files);
  files.value = selectedFiles;
  hasOutFocusImg.value = false; // Reset focus state
};

const handleDragOver = () => {
  isDragging.value = true;
};

const handleDragLeave = () => {
  isDragging.value = false;
};

const handleDragOverGlobal = () => {
  isDraggingGlobal.value = true;
};

const handleDragLeaveGlobal = () => {
  isDraggingGlobal.value = false;
};

const handleDrop = (event) => {
  const droppedFiles = Array.from(event.dataTransfer.files);
  // Filter only allowed file types
  const validFiles = droppedFiles.filter((file) =>
    allowedTypes.includes(file.type)
  );
  files.value = validFiles;
  isDragging.value = false;
  // Optional: Show a message if some files were rejected
  if (validFiles.length < droppedFiles.length) {
    // alert("بعض الملفات غير مدعومة وتم تجاهلها. فقط صور JPG وPNG مسموحة.");
    imgTypeAlert.value = true;
  }
};

const triggerFileInput = () => {
  fileInput.value.click();
};
const editorBlurHandler = () => {
  editorFocused.value = false;
  hasOutFocusBlogDesc.value = false;
};
</script>
<style lang="css" scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
