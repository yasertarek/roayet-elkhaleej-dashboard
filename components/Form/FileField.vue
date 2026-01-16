<template>
  <div>
    <label for="title" :class="['mb-1 block', imgValid?.isValid ? '' : 'text-error']">{{ props.label }}</label>
    <div :class="[
      'h-[208px] border-2 border-dashed flex items-center justify-center gap-x-8',
      isDraggingGlobal ? 'border-primary' : '',
      imgValid?.isValid ? 'border-gray-300' : 'border-error',
    ]" @dragover.prevent="handleDragOver" @dragleave="handleDragLeave" @drop.prevent="handleDrop"
      @click="triggerFileInput">
      <div class="flex flex-col items-center text-sm" v-if="!modelValue?.length">
        <Icon name="material-symbols:add-photo-alternate-outline" size="48" class="text-grey-700" />
        <div>
          <button class="text-primary" type="button">
            اضغط لإختيار صورة</button>&nbsp;أو اسحب والقي هنا
        </div>
        <span class="text-xs">PNG, JPG, GIF بحد أقصى 10MB</span>
      </div>
      <ul v-else>
        <li v-for="file in modelValue" :key="file.name" class="text-sm">
          {{ file.name }}
        </li>
        <button type="button" class="text-primary mt-2" @click.prevent="clearValue">
          مسح الملفات
        </button>
      </ul>
      <div>
        <div v-if="imagePreviews.length" class="flex gap-x-2">
          <n-img v-for="(imagePreview, index) in imagePreviews" :key="`imagePreview-${index}`" :img-src="imagePreview"
            img-alt="Preview" imgClass="h-[192px] w-[308px] object-cover rounded" :appendBackendUrl="false" />
        </div>
        <div v-else class="bg-grey-500 h-[192px] w-[308px] rounded flex items-center justify-center">
          <Icon name="ph:image" size="48" />
        </div>
      </div>
    </div>
    <!-- Hidden file input -->
    <input ref="fileInput" type="file" class="hidden" :multiple="multiple" @change="handleFileChange"
      :accept="allowedTypes.join(',')" />
    <BaseDialog :show="imgTypeAlert">
      <div :class="[
        'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-xl max-w-lg w-full rounded-2xl p-6 transition origin-top',
      ]" ref="imgTypeTarget">
        <header class="text-center mb-2">
          <div class="text-center w-12 h-12 bg-error-100 rounded-full mx-auto mb-2 flex items-center justify-center">
            <Icon name="ph:image-broken-fill" size="24" class="text-error" />
          </div>
          <span class="text-2xl text-error">خطأ في نوع الملف</span>
        </header>
        <div>
          <p class="text-grey-700 text-md">
            فقط صور JPG وPNG مسموحة. يرجى اختيار ملف آخر.
          </p>
          <button class="bg-error text-white px-3 py-1 w-full rounded mt-4" @click="imgTypeAlert = false" type="button">
            فهمت
          </button>
        </div>
      </div>
    </BaseDialog>
  </div>
</template>

<script lang="ts" setup>
const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];

const props = defineProps({
  imgValid: {
    type: [Object, null],
    default: null
  },
  modelValue: {
    type: [Object, Array, null],
    default: null,
  },
  prevSrc: {
    type: [String, null],
    default: null,
  },
  label: {
    type: [String],
    default: 'صورة الغلاف',
  },
  multiple: {
    type: [Boolean],
    default: true,
  },
})

const emit = defineEmits(['update:modelValue', 'update:prevSrc']);

const imgTypeAlert = ref(false);

// const files = ref([]); // To store the selected files
const fileInput = ref(null);
const isDragging = ref(false); // To manage the drag state
const isDraggingGlobal = ref(false); // To manage the Global drag state
const imagePreviews = ref([]); // Array of data URLs
const handlePreviewChanges = (newFiles) => {
  if (!newFiles || !newFiles.length) {
    imagePreviews.value = [];
    return;
  };
  newFiles.forEach((file) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        imagePreviews.value.push(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  });
}
// watch(props.modelValue, (newFiles) => {
//   imagePreviews.value = [];

// });
const clearValue = () => {
  // files.value = [];
  emit('update:modelValue', []);
  emit('update:prevSrc', null);
  imagePreviews.value = [];
};  
const handleFileChange = (event) => {
  const selectedFiles = Array.from(event.target.files);
  // files.value = selectedFiles;
  emit('update:modelValue', selectedFiles);
  emit('update:prevSrc', selectedFiles);
  handlePreviewChanges(selectedFiles);
  // hasOutFocusImg.value = false; // Reset focus state
};

const handleDragOver = () => {
  isDragging.value = true;
};

const handleDragOverGlobal = () => {
  isDraggingGlobal.value = true;
};

const handleDragLeaveGlobal = () => {
  isDraggingGlobal.value = false;
};

const handleDragLeave = () => {
  isDragging.value = false;
};

const triggerFileInput = () => {
  fileInput.value.click();
};

const handleDrop = (event) => {
  const droppedFiles = Array.from(event.dataTransfer.files);
  // Filter only allowed file types
  const validFiles = droppedFiles.filter((file) =>
    allowedTypes.includes(file.type)
  );
  // files.value = validFiles;
  emit('update:modelValue', validFiles);
  emit('update:prevSrc', validFiles);
  handlePreviewChanges(validFiles);
  isDragging.value = false;
  // Optional: Show a message if some files were rejected
  if (validFiles.length < droppedFiles.length) {
    // alert("بعض الملفات غير مدعومة وتم تجاهلها. فقط صور JPG وPNG مسموحة.");
    imgTypeAlert.value = true;
  }
};


onMounted(async () => {
  // Initialize the file input element
  window.addEventListener("dragover", handleDragOverGlobal);
  window.addEventListener("dragleave", handleDragLeaveGlobal);
  window.addEventListener("drop", handleDragLeaveGlobal);
});

onBeforeUnmount(() => {
  // Clean up event listeners
  window.removeEventListener("dragover", handleDragOverGlobal);
  window.removeEventListener("dragleave", handleDragLeaveGlobal);
  window.removeEventListener("drop", handleDragLeaveGlobal);
});
</script>

<style></style>