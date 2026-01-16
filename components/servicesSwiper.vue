<template>
  <div class="flex flex-col md:flex-row gap-8">
    <div class="basis-4/12 overflow-hidden" ref="textWrapper">
      <h2 class="text-3xl text-center mb-6 font-semibold">خدماتنا</h2>
      <div class="flex">
        <div
          v-for="(servTxtItem, servTxtIndex) in servicesData"
          :key="`servTxtIndex-${servTxtIndex}`"
          class="w-fit shrink-0 text-center flex items-center flex-col gap-y-5 transition"
          :style="`transform: translate(${textMoveAmount}px)`"
        >
          <div class="flex items-center px-8 gap-2 w-full">
            <span class="h-px bg-black grow"></span>
            <span class="text-xl">{{ servTxtIndex + 1 }}</span>
            <span class="h-px bg-black grow"></span>
          </div>
          <h3 class="text-4xl">
            {{ servTxtItem.title }}
          </h3>
          <p class="text-lg">{{ servTxtItem.description }}</p>
          <a
            class="text-xl bg-primary rounded px-12 py-4 text-white"
            aria-label="إتصل بنا"
            href="tel:+966507228651"
          >
            إتصل بنا
          </a>
        </div>
      </div>
    </div>
    <div class="basis-8/12 overflow-hidden">
      <div :class="['slides py-2 pr-6', divClass]" ref="slidesContainer">
        <div class="relative">
          <div
            :class="['slides__wrapper', isMoving ? '' : 'transition']"
            :style="`transform: translateX(${translateUnit}px);`"
            ref="slidesWrapper"
            @mousedown="dragMouseDown"
            @touchstart="dragMouseDown"
          >
            <div
              :class="[
                'slides__item relative rounded-2xl transition',
                currentSlideIndex === serIndex
                  ? 'slides__item--active scale-100'
                  : 'scale-95',
              ]"
              v-for="(serItem, serIndex) in servicesData"
              :key="`serIndex-${serIndex}`"
              :style="`z-index: ${
                currentSlideIndex === serIndex ? 15 : 10 - serIndex
              };`"
              @click="isMoving ? null : slideTo(false, 0, serIndex)"
              ref="slidesItems"
            >
              <div class="slides__img absolute top-0 right-0 bottom-0 left-0">
                <n-img :img-src="serItem.img" img-alt="صورة الخدمة" />
              </div>
              <nuxt-link
                class="slides__btn absolute bottom-1/4 right-1/4 cursor-pointer text-2xl bg-[#fff]/70 backdrop-blur-sm rounded-2xl px-7 py-4"
                aria-label="إعرف اكثر"
                :to="serItem.route"
              >
                إعرف اكثر
              </nuxt-link>
            </div>
          </div>
          <button
            :disabled="currentSlideIndex === servicesData.length - 1"
            @click="slideTo(currentSlideIndex > servicesData.length - 1, +1, null)"
            aria-label="Next"
            class="disabled:opacity-75 disabled:bg-grey-300 after:content-[''] after:absolute after:left-0 after:top-0 after:bottom-0 after:right-0 after:bg-primary after:transition after:-z-10 hover:after:scale-125 hover:after:opacity-0 after:rounded absolute left-2 bottom-2 z-30 bg-primary h-[3rem] w-[2.5rem] rounded flex justify-center items-center shadow shadow hover:shadow-priamry-400 shadow-primary-300 transition -translate-y-px hover:-translate-y-[3px] active:translate-y-0"
          >
            <icons-leftArrow
              :svgClass="
                currentSlideIndex === servicesData.length - 1
                  ? 'fill-grey-600'
                  : 'fill-primary'
              "
            />
          </button>
          <button
            :disabled="currentSlideIndex === 0"
            @click="slideTo(currentSlideIndex < 1, -1, null)"
            aria-label="prev"
            class="disabled:bg-grey-300 after:content-[''] after:absolute after:left-0 after:top-0 after:bottom-0 after:right-0 after:bg-white after:transition after:-z-10 hover:after:scale-125 hover:after:opacity-0 after:rounded-full w-[3rem] h-[3rem] rounded-full bg-white shadow hover:shadow-lg tranisiton flex items-center justify-center absolute top-1/2 right-0 translate-x-1/2 z-30 transition -translate-y-px hover:-translate-y-[3px] active:translate-y-0"
          >
            <icons-right-angle
              :svg-class="
                currentSlideIndex === 0 ? 'stroke-grey-600' : 'stroke-primary'
              "
            />
          </button>
        </div>
        <div class="flex gap-4 justify-center mt-6">
          <span
            :class="[
              'w-3 h-3 rounded-full relative cursor-pointer',
              pagSerIndex === currentSlideIndex
                ? 'bg-primary after:content-[\'\'] after:absolute after:-top-1 after:-right-1 after:-bottom-1 after:-left-1 after:rounded-full after:border after:border-solid after:border-primary'
                : 'bg-grey',
            ]"
            v-for="(pagSerItem, pagSerIndex) in servicesData"
            :key="`pagSerIndex-${pagSerIndex}`"
            @click="slideTo(false, 0, pagSerIndex)"
          ></span>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
const servicesData = [
  {
    img: "/imgs/leak-detect.webp",
    title: "كشف تسربات المياه بأحدث الاجهزه الالكترونيه بدون تكسير",
    description: "مع مرور الوقت، قد تواجه المباني والمنازل تحديات متعددة، ومن بين أهمها مشكلة تسربات المياه. في موقعنا، نقدم خدمة كشف تسربات المياه بدقة وفعالية للحفاظ على سلامة هياكل المباني وراحة العملاء. تتوفر العديد من خيارات عزل الأسطح والخزانات، بما في ذلك العزل الحراري، والعزل المائي، والعزل الصوتي، والعزل الكيميائي. تختلف المواد المستخدمة في العزل وفقاً لمتطلبات كل مشروع وتوجهاته المحددة، حيث تشمل هذه المواد البولي يوريثين، والبوليسترين، والزجاج الصخري، وألواح البولي إثيلين، بالإضافة إلى مواد خاصة مثل الرغوة البولي يوريثانية الرش.",
    route: '/services/كشف_تسربات_المياه_بالرياض_0507228651'
  },
  {
    img: "/imgs/ser-1.webp",
    title: 'عزل الأسطح والمباني',
    description: "تقدم شركة رؤية الخليج خدمة عزل الأسطح والمباني لضمان الحماية الكاملة من تأثيرات المياه والرطوبة، مما يحافظ على سلامة البنية التحتية ويطيل من عمر المبنى. باستخدام مواد عالية الجودة وتقنيات حديثة مثل الأغشية المائية والبولي يوريثين، ينفذ فريقنا المحترف عمليات العزل بأعلى مستوى من الدقة والاحترافية. توفر هذه الخدمة حماية ضد التآكل، وتحسن كفاءة الطاقة من خلال تقليل استهلاك التدفئة والتبريد، وتمنع نمو العفن والبكتيريا، مما يضمن بيئة صحية ومستدامة للسكان. بالإضافة إلى ذلك، فإن استخدام مواد صديقة للبيئة يضمن سلامة السكان والبيئة المحيطة. اختر رؤية الخليج لتأمين مبناك واستثمارك بشكل موثوق ومميز.",
    route: '/services/كشف_تسربات_المياه_بالرياض_0507228651'

  },
  {
    img: "/imgs/sec-4.webp",
    title: 'عزل الخزانات',
    description: 'تُعد خدمة عزل الخزانات من شركة رؤية الخليج الحل الأمثل لتحقيق نقاء المياه وضمان سلامتها، مع حماية متميزة لبنية الخزانات. باستخدام أحدث المواد العازلة والمقاومة للبكتيريا والطحالب، نضمن بقاء المياه نظيفة وصحية لفترات طويلة. يعتمد فريقنا المحترف على تقنيات عزل متقدمة لمنع تسرب المياه وضمان أداء ممتاز للخزانات. عند اختيارك لخدمة عزل الخزانات من شركة العامر، ستحظى بجودة مضمونة واستدامة، مما يعزز عمر الخزانات ويقلل من تكاليف الصيانة المستقبلية، ليكون استثمارك دائماً في أمان.',
    route: '/services/كشف_تسربات_المياه_بالرياض_0507228651'
  },
  {
    img: "/imgs/sec-4.webp",
    title: 'العزل الحراري للاسطح والمباني',
    description: "في ظل حرارة المملكة العربية السعودية الشديدة، تأتي خدمة العزل الحراري للأسطح والمباني من شركة رؤية الخليج كدرع حماية مبتكر. نحن نستخدم أحدث التقنيات ومواد العزل المتقدمة لضمان راحة مثالية في كل ركن من أركان المبنى. من خلال تقليل استهلاك الطاقة والحفاظ على درجة حرارة داخلية مستقرة، نقدم حلولًا ذكية تحمي البنية التحتية من التلف الناتج عن التغيرات المناخية. فريق رؤية الخليج المتخصص يلتزم بتنفيذ العزل بأعلى معايير الدقة والاحترافية، مما يعزز عمر المباني ويقلل تكاليف الصيانة. اختبر الفرق مع العامر، حيث نحقق لك توازناً مثالياً بين الجودة والاستدامة.",
    route: '/services/كشف_تسربات_المياه_بالرياض_0507228651'
  },
  {
    img: "/imgs/blog-1.webp",
    title: 'ترميمات المنازل وصيانتها',
    description: "في عالم يمزج بين الحداثة والتراث، تُعتبر خدمة ترميمات المنازل وصيانتها من شركة رؤية الخليج المفتاح لإعادة الحياة إلى منزلك. نقدم حلولاً شاملة لترميم المنازل، تعيد إليها رونقها وتجعلها تبدو كالجديدة. بفضل فريقنا المحترف واستخدامنا لأفضل المواد والتقنيات، نضمن أن تكون أعمال الترميم والصيانة دقيقة ومتكاملة، مع مراعاة الحفاظ على الطابع الأصلي للمبنى. سواء كنت تسعى لإصلاح أضرار أو تحديث ديكورات، نحن هنا لتحويل رؤيتك إلى واقع. اختر رؤية الخليج لتجربة متميزة في ترميم منزلك، تجمع بين الجودة والذوق الرفيع والالتزام الكامل بمواعيد التسليم.",
    route: '/services/كشف_تسربات_المياه_بالرياض_0507228651'
  },
];
const slidesWrapper = ref(null);
const slidesContainer = ref(null);
const slidesItems = ref(null);
const translateUnit = ref(0);
const textMoveAmount = ref(0);
const props = defineProps({
  divClass: {
    type: String,
    default: null,
  },
});
const currentSlideIndex = ref(0);
const invisibleWidth = ref(0);
const textWrapper = ref(null);

const wrapperWidth = ref(0);
const containerWidth = ref(0);
const textWrapperWidth = ref(0);
// const oldTranslate = parseFloat(
//   getComputedStyle(slidesWrapper.value || new HTMLElement()).transform.split(
//     ","
//   )[4]
// );

onMounted(() => {
    setSwiperData();
})

function setSwiperData() {
  if (process.client) {
    wrapperWidth.value = slidesWrapper.value
      ? slidesWrapper.value.getBoundingClientRect().width
      : 0;
    containerWidth.value = slidesContainer.value
      ? slidesContainer.value.getBoundingClientRect().width
      : 0;
    invisibleWidth.value = wrapperWidth.value - containerWidth.value;
    textWrapperWidth.value = textWrapper.value.getBoundingClientRect().width;
  }
}
const isSMAndDown = computed(() => {
  let finalValue = false;
  switch ($viewport.breakpoint.value) {
    case "xs":
      finalValue = true;
      break;
    case "sm":
      finalValue = true;
      break;
    case "md":
      finalValue = false;
      break;
    default:
      finalValue = false;
      break;
  }
  return finalValue;
});

// Make the DIV element draggable:
// dragElement(document.getElementById("mydiv"));

let pos1 = 0,
  pos3 = 0;
const isMoving = ref(false);

function dragMouseDown(e) {
  e = e || window.event;
  e.preventDefault();
  // get the mouse cursor position at startup:
  const fE = e.touches ? e.touches[0] : e;
  pos3 = fE.clientX;
  // pos4 = e.clientY;
  document.onmouseup = closeDragElement;
  e.currentTarget.ontouchend = closeDragElement;
  // call a function whenever the cursor moves:
  document.onmousemove = elementDrag;
  e.currentTarget.ontouchmove = elementDrag;
}

function elementDrag(e) {
  isMoving.value = true;
  e = e || window.event;
  e.preventDefault();
  // calculate the new cursor position:
  const fE = e.touches ? e.touches[0] : e;
  pos1 = pos3 - fE.clientX;
  // pos2 = pos4 - e.clientY;
  pos3 = fE.clientX;
  // pos4 = e.clientY;
  // set the element's new position:
  // elmnt.style.top = (elmnt.offsetTop - pos2) + "px";

  // elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";

  const movFct = isSMAndDown ? 425 : 220

  translateUnit.value = Math.min(
    Math.max(translateUnit.value - pos1, 0),
    invisibleWidth.value + (isSMAndDown ? 100 : 220)
  );
  currentSlideIndex.value = Math.ceil(translateUnit.value / movFct);
  textMoveAmount.value = currentSlideIndex.value * textWrapperWidth.value
}

function closeDragElement() {
  // stop moving when mouse button is released:
  setTimeout(() => {
    isMoving.value = false;
  }, 1);
  document.onmouseup = null;
  document.onmousemove = null;
}

function moveSlides() {}

function slideTo(cond: Boolean, mathOp: number, index: number|null) {
  if (cond) return null;
  // const realWrWArr = slidesItems.value.map(item=>{
  //   return item.getBoundingClientRect().width
  // })
  // const realWrW = realWrWArr.reduce((total, item)=>{
  //   return total + item
  // })
  currentSlideIndex.value =
    typeof index === "number" ? index : currentSlideIndex.value + mathOp;
  // translateUnit.value = currentSlideIndex.value > 2 ? (125 * currentSlideIndex.value) : 0;
  // translateUnit.value = ((invisibleWidth - oldTranslate) / 5) * currentSlideIndex.value
  // translateUnit.value =
  //   currentSlideIndex.value > 1
  //     ? Math.min(125 * currentSlideIndex.value, invisibleWidth + 190)
  //     : 0;
  const moveFactor = isSMAndDown ? 0 : 2;
  const easeFactor = isSMAndDown ? 355 : 200;

  const currMove =
    easeFactor * Math.max(currentSlideIndex.value - moveFactor, 0);
  // const currMove =
  //   currentSlideIndex.value / 

  translateUnit.value = Math.min(currMove, invisibleWidth.value + 220);
  
  const textWrapperWidth = textWrapper.value.getBoundingClientRect().width;
  
  textMoveAmount.value =
    typeof index === "number"
      ? textWrapperWidth * index
      : textMoveAmount.value + textWrapperWidth * mathOp;
}
</script>
<style scoped>
.slides__wrapper {
  display: flex;
  width: max-content;
}
.slides__item {
  width: 403px;
  flex-basis: 403px;
  height: 301px;
  margin-left: -50px;
  box-shadow: -24px 0px 12px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  user-select: none;
  cursor: pointer;
}

@media only screen and (min-width: 768px){
  .slides__item {
    margin-left: -200px;
    height: 501px;
  }
}

.slides__item .slides__img::after {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 40, 77, 0.7);
}
.slides__item--active .slides__img::after {
  opacity: 0;
}
</style>
