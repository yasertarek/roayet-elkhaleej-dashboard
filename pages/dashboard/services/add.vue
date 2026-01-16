<template>
  <div class="container">
    <form class="flex flex-col gap-y-4">
      <div>
        <FormTextField v-model="serviceForm.title" label="العنوان"
          :rules="[{ rule: 'required', message: 'هذا الحقل مطلوب !' }]" />
      </div>
      <div>
        <FormTextField v-model="serviceForm.subtitle" label="نبذة مختصرة"
          :rules="[{ rule: 'required', message: 'هذا الحقل مطلوب !' }]" />
      </div>
      <div>
        <form-select-field autocomplete :options="cats" label="الوسوم" :placeholder="'اختر الوسوم'" :multiple="true"
          :validation="{ required: true }" @validate="tagsValid = $event" ref="selectFieldRef"
          v-model="serviceForm.cats" :defaultValue="serviceForm.cats" v-if="cats">
        </form-select-field>
      </div>
      <div>
        <FormFileField v-model="serviceForm.picture" :prevSrc="serviceForm.picturePreview" label="صورة الخدمة"
          :rules="[{ rule: 'required', message: 'هذا الحقل مطلوب !' }]" />
      </div>
      <div>
        <span>الفقرات</span>
        <button @click="addSection" type="button"
          class="py-2 pl-3 pr-1 flex items-center justify-center gap-x-1 bg-primary rounded-lg text-white disabled:opacity-50"
          :disabled="!isLastSecFull">
          <Icon name="material-symbols:add-rounded" size="24" />
          <span>أضف فقرة</span>
        </button>
        <!-- Sections  -->
        <div class="flex flex-col gap-y-3 mt-3">
          <div v-for="(secItem, secIndex) in serviceForm.sections" :key="secIndex"
            class="shadow-[0_1px_2px_1px_rgba(0,105,203,0.3)] rounded-lg">
            <header
              class="flex bg-primary-700 text-primary-50 rounded-t-lg justify-between items-center p-4 sticky top-0 left-0">
              <span class="p-4 rounded-t-lg px-6 block">
                فقرة {{ secIndex + 1 }}
              </span>
              <div class="flex items-center gap-x-2">
                <button v-if="secIndex > 0" type="button"
                  class="bg-primary-300/25 hover:bg-primary-300/50 shadow-[0_1px_2px_1px_rgba(0,105,203,0.3)] transition-all w-12 h-12 flex items-center justify-center rounded-full disabled:text-gray-300 disabled:opacity-50"
                  @click.prevent="serviceForm.sections.splice(secIndex, 1)" :disabled="secIndex === 0">
                  <Icon name="material-symbols:delete-outline-rounded" size="24" />
                </button>
                <button @click.prevent="activeSectionIndex = null" type="button" v-if="secIndex === activeSectionIndex"
                  :disabled="!isSecSet(secItem)"
                  class="bg-primary-300/25 hover:bg-primary-300/50 disabled:bg-gray-200/50 disabled:text-gray-100/50 shadow-[0_1px_2px_1px_rgba(0,105,203,0.3)] transition-all w-12 h-12 flex items-center justify-center rounded-full">
                  <Icon name="material-symbols:check-rounded" size="18" />
                </button>
                <button @click.prevent="activeSectionIndex = secIndex" type="button" v-else
                  class="bg-primary-300/25 hover:bg-primary-300/50 shadow-[0_1px_2px_1px_rgba(0,105,203,0.3)] transition-all w-12 h-12 flex items-center justify-center rounded-full">
                  <Icon name="material-symbols:edit-square-outline" size="18" />
                </button>
              </div>
            </header>
            <Expand :show="secIndex !== activeSectionIndex">
              <div class="flex items-center justify-center">
                <div class="lg:basis-2/3">
                  <span class="text-2xl">{{ secItem.title }}</span>
                  <span v-html="secItem.content"></span>
                </div>
                <div class="lg:basis-1/3">
                  <img />
                </div>
              </div>
            </Expand>
            <Expand :show="activeSectionIndex === secIndex">
              <form class="flex flex-col gap-y-2 p-4">
                <div>
                  <FormTextField v-model="secItem.title" :label="`عنوان الفقرة `"
                    :rules="[{ rule: 'required', message: 'هذا الحقل مطلوب !' }]" />
                </div>
                <div>
                  <FormFileField v-model="secItem.picture" :label="`صورة الفقرة `"
                    :rules="[{ rule: 'required', message: 'هذا الحقل مطلوب !' }]" />
                </div>
                <div>
                  <span class="mb-1 block">محتوى الفقرة</span>
                  <tiptap-editor v-model="secItem.content" @update:textValue="secItem.text = $event" :height="800" />
                </div>
              </form>
            </Expand>
          </div>
          <button @click="addSection" type="button"
            class="py-2 flex items-center justify-center gap-x-1 bg-primary rounded-lg text-white disabled:opacity-50"
            :disabled="!isLastSecFull">
            <Icon name="material-symbols:add-rounded" size="24" />
          </button>
        </div>
      </div>
    </form>
  </div>
</template>

<script lang="ts" setup>
import { useWebsiteStore } from "~/store/website"; // import the auth store we just created
import { ref, computed } from 'vue';

const website = useWebsiteStore();
website.dashboardPageName = "أضف خدمة";
const cats = website.cats;

const tagsValid = ref<boolean>(false);

const serviceForm = ref<Service>({
  title: '',
  subtitle: '',
  cats: [],
  sections: [
    {
      title: '',
      content: '',
      picture: null
    }
  ],
  picture: null,
  picturePreview: null,
});

const activeSectionIndex = ref<number | null>(0);

const isOpen = ref(false);


// Computed
const isLastSecFull = computed(() => {
  if (serviceForm.value.sections.length === 0) return true;
  const lastSection = serviceForm.value.sections[serviceForm.value.sections.length - 1];
  return lastSection.title !== '' && lastSection.content !== '';
});

// Methods
const addSection = () => {
  serviceForm.value.sections.push({
    title: '',
    content: '',
    picture: null
  });
  activeSectionIndex.value = serviceForm.value.sections.length - 1;
};

const isSecSet = (secItem: any) => {
  return secItem.title !== '' && secItem.text !== '';
};


</script>

<style></style>