<template lang="">
  <div :class="['relative w-full', wrapperClass]" ref="containerWrapper">
    <div class="flex items-center gap-x-1">
      <label
        v-if="label"
        :class="[
          'block font-medium mb-1',
          errorMessage ? 'text-error-500' : 'text-gray-700',
        ]"
      >
        {{ label }}
      </label>
      <Transition name="fade">
        <span
          v-if="errorMessage"
          :class="[
            'block w-fit relative text-white text-xs p-2 bg-error rounded-full shadow z-10 after:content-[\'\'] after:absolute after:right-1.5 after:rotate-[75deg] after:translate-y-1/2 after:bottom-0 after:size-0 after:border-y-8 after:border-y-transparent after:border-l-8 after:border-l-error',
          ]"
          >{{ errorMessage }}</span
        >
      </Transition>
    </div>

    <div
      :class="['py-3 px-4 border rounded-lg disabled:opacity-50 disabled:pointer-events-none p-2 flex items-center relative', errorMessage ? 'border-error-500 focus:ring-error-500' : 'border-gray-300 focus:ring-blue-500', hasInputFocused ? 'ring-2 ring-primary rounded-lg' :'', inpContainerClass]"
      ref="ulWrapper"
      @click="toggleDropdown"
    >
      <span class="flex items-center" ref="ulElmnt">
        <template v-if="multiple">
          <ul v-if="visibleSelectedOptions" class="flex basis-2/3 gap-x-1">
            <li
              v-for="(item, itemIndex) in visibleSelectedOptions"
              :key="`itemIndex-${itemIndex}`"
              class="py-1 ps-3 pe-2 bg-primary-600 text-white rounded-full flex items-center gap-x-1 text-sm whitespace-nowrap"
            >
              <span class="block">{{ item.label }}</span>
              <button
                class="flex hover:scale-125 transition"
                @click="selectOption(item)"
              >
                <Icon name="material-symbols:cancel-outline" />
              </button>
            </li>
          </ul>
          <ul
            ref="measureEl"
            class="absolute invisible whitespace-nowrap left-0 top-0"
            style="visibility: hidden; pointer-events: none; height: 0"
          ></ul>
          <span
            v-if="hiddenSelectedValue.length"
            class="mx-2 bg-primary-600 text-white rounded-full w-[28px] h-[28px] flex items-center justify-center text-sm"
            >+{{ hiddenSelectedValue.length }}</span
          >
        </template>
        <template v-else>
          {{ selectedLabel }}
        </template>
      </span>
      <div v-if="autocomplete" class="relative basis-1/3">
        <div class="absolute right-[4px] top-1/2 text-sm text-gray-400 translate-y-[-50%]">
          <slot name="prependInner">
          </slot>
        </div>
        <input
          v-model="searchQuery"
          type="text"
          :placeholder="
            !selectedValue?.length && multiple
              ? placeholder
              : !selectedValue
              ? placeholder
              : ''
          "
          class="w-full bg-transparent outline-none mr-1"
          ref="inputEl"
          @keydown.down.prevent="navigate(1)"
          @keydown.up.prevent="navigate(-1)"
          @keydown.enter.prevent="selectHighlighted"
          @keydown.esc="closeDropdown"
          @focusout="focusOutHandler()"
          @focus="hasInputFocused = true"
        />
      </div>
      <span
        v-else-if="!selectedValue?.length && multiple"
        class="text-gray-400"
        >{{ placeholder }}</span
      >
      <span v-else-if="!selectedValue" class="text-gray-400">{{
        placeholder
      }}</span>
      <Icon
        name="material-symbols:keyboard-arrow-down"
        size="21"
        :class="[
          'transform transition-transform duration-300 absolute left-2',
          isOpen ? 'rotate-180' : '',
        ]"
      />
    </div>

    <Transition name="fadeMenu">
      <ul
        v-if="isOpen"
        class="absolute z-20 w-full bg-white border border-gray-300 rounded-md mt-1 shadow-md max-h-60 overflow-y-auto"
        ref="optionsTarget"
      >
        <!-- No Results Message -->
        <li
          v-if="filteredOptions.length === 0"
          class="p-2 text-gray-500 text-center"
        >
          لا يوجد نتائج مطابقة لـ "{{ searchQuery }}"
        </li>

        <li
          v-for="(option, index) in filteredOptions"
          :key="option.value"
          @click="selectOption(option)"
          class="p-2 flex justify-between items-center cursor-pointer hover:bg-gray-100"
          :class="{
            'bg-blue-100 border-l-4 border-blue-500': isSelected(option),
            'bg-gray-200': index === highlightedIndex,
          }"
        >
          {{ option.label }}
          <Icon
            class="text-primary-600"
            name="material-symbols:check-box-outline"
            v-if="multiple && isSelected(option)"
          />
          <Icon
            name="material-symbols:check-box-outline-blank"
            v-else-if="multiple"
          />
        </li>
      </ul>
    </Transition>
  </div>
</template>

<style scoped>
.fadeMenu-enter-active,
.fadeMenu-leave-active {
  transition: all 0.3s ease;
  animation: fadeIn 0.3s ease-out forwards;
}
.fadeMenu-enter-from,
.fadeMenu-leave-to {
  opacity: 0;
  transform: translateY(-25%);
}
.fadeMenu-enter-to,
.fadeMenu-leave-from {
  opacity: 1;
  transform: translateY(0);
}
@keyframes fadeIn {
  0% {
    opacity: 0;
    transform: translateY(-25%);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
.fadeMenu-leave-active {
  animation: fadeOut 0.3s ease-in forwards;
}
@keyframes fadeOut {
  0% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-25%);
  }
}
</style>

<script setup lang="ts">
import { onClickOutside } from "@vueuse/core";

interface Option {
  label: string;
  value: string;
}

interface ValidationRules {
  required?: boolean;
  min?: number;
  max?: number;
  regex?: RegExp;
  custom?: (selected: (string | null)[]) => true | string;
}

const emit = defineEmits(["update:modelValue", "validate", "inputTrig"]);

// Props
// const props = defineProps<{
//   label?: string;
//   options: Array<{ label: string; value: string }>;
//   multiple?: boolean;
//   placeholder?: string;
//   validation?: ValidationRules;
// }>();

const props = withDefaults(
  defineProps<{
    label?: string;
    options: Array<{ label: string; value: string }>;
    multiple?: boolean;
    placeholder?: string;
    validation?: ValidationRules;
    autocomplete?: boolean;
    defaultValue?: string | Array<string> | null;
    inpContainerClass?: string | null;
    wrapperClass?: string | null;
  }>(),
  {
    label: "",
    options: () => [],
    multiple: false,
    placeholder: "",
    validation: undefined,
    autocomplete: false,
    defaultValue: null,
    inpContainerClass: null,
    wrapperClass: null,
  }
);

const optionsTarget = ref(null);
const isOpen = ref(false);
const containerWrapper = ref<HTMLElement | null>(null);


const errorMessage = ref<string | null>(null);
const searchQuery = ref("");
const highlightedIndex = ref(-1);

const ulWrapper = ref<HTMLElement | null>(null);
const ulElmnt = ref<HTMLElement | null>(null);
const inputEl = ref<HTMLElement | null>(null);

const visibleSelectedValue = ref<Array<string>>([]);
const hiddenSelectedValue = ref<Array<string>>([]);

const overflowIndex = ref<number>(-1);

const hasInputFocused = ref(false);

onClickOutside(containerWrapper, (event) => (isOpen.value = false));

const overflowDetector = () => {
  if (ulElmnt.value && ulWrapper.value) {
    const ulWidth = ulElmnt.value.offsetWidth + 50; // 50px for padding
    const wrapperWidth = ulWrapper.value.offsetWidth / 2; // half width of wrapper
    console.log("ulWidth = ", ulWidth, "wrapperWidth = ", wrapperWidth);
    return ulWidth >= wrapperWidth;
  }
  return false;
};

const selectedValue = props.multiple
  ? ref<string[]>(
      Array.isArray(props.defaultValue) ? [...props.defaultValue] : []
    )
  : ref<string | null>((props.defaultValue as string | null) ?? null);
// Computed properties
const visibleSelectedOptions = computed(() => {
  return props.options.filter(
    (option) =>
      Array.isArray(visibleSelectedValue.value) &&
      visibleSelectedValue.value.includes(option.value)
  );
});

const selectHighlighted = () => {
  if (filteredOptions.value.length > 0) {
    selectOption(filteredOptions.value[highlightedIndex.value]);
  }
};
const selectedLabel = computed(() => {
  return (
    props.options.find((option) => option.value === selectedValue.value)
      ?.label || ""
  );
});

const filteredOptions = computed(() => {
  return props.options.filter((option) =>
    option?.label?.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

const isSelected = (option: { label: string; value: string }) => {
  return props.multiple
    ? Array.isArray(selectedValue.value) &&
        selectedValue.value.includes(option.value)
    : selectedValue.value === option.value;
};

const navigate = (direction: number) => {
  if (!isOpen.value) return;
  highlightedIndex.value =
    (highlightedIndex.value + direction + filteredOptions.value.length) %
    filteredOptions.value.length;
};

const closeDropdown = () => {
  isOpen.value = false;
  highlightedIndex.value = 0;
};
const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
  searchQuery.value = "";
};
const selectOption = (option: Option) => {
  if (props.multiple) {
    // Deselect if already selected
    if (
      Array.isArray(selectedValue.value) &&
      selectedValue.value.includes(option.value)
    ) {
      selectedValue.value = selectedValue.value.filter(
        (val) => val !== option.value
      );
      // Select option if not already selected
    } else if (Array.isArray(selectedValue.value)) {
      selectedValue.value.push(option.value);
    }
    emit("update:modelValue", selectedValue.value);
    emit('inputTrig');
  } else {
    selectedValue.value = option.value;
    emit("update:modelValue", option.value);
    emit('inputTrig');
    closeDropdown();
  }
  validateSelection();
};

const selectedOptions = computed(() => {
  return props.options.filter(
    (option) =>
      Array.isArray(selectedValue.value) &&
      selectedValue.value.includes(option.value)
  );
});

// Validation Logic
const validateSelection = () => {
  errorMessage.value = null; // Reset error

  if (!props.validation) return;

  const { required, min, max, regex, custom } = props.validation;
  const selected: (string | null)[] = props.multiple
    ? Array.isArray(selectedValue.value)
      ? selectedValue.value
      : []
    : ([selectedValue.value].filter((v) => v !== null && v !== undefined) as (
        | string
        | null
      )[]);

  if (required && selected.length === 0) {
    errorMessage.value = "هذا الحقل مطلوب.";
  }
  if (min && selected.length < min) {
    errorMessage.value = `اختر على الأقل ${min} اختيارات.`;
  }
  if (max && selected.length > max) {
    errorMessage.value = `اختر على الأكثر ${max} اختيارات.`;
  }
  if (regex && selected.some((val) => val !== null && !regex.test(val))) {
    errorMessage.value = "اختيار غير صالح.";
  }
  if (custom && typeof custom === "function") {
    console.log("selected = ", selected);
    const customError = custom(selected);
    if (customError !== true) {
      errorMessage.value = customError;
    }
  }

  emit("validate", errorMessage.value ? false : true);
};

const measureEl = ref<HTMLElement | null>(null);

const calculateVisibleHiddenOptions = () => {
  if (!measureEl.value || !ulWrapper.value) return;

  visibleSelectedValue.value = [];
  hiddenSelectedValue.value = [];

  const inputElWidth = inputEl.value?.clientWidth || 0;

  // const inputElWidth = inputEl.value
  //   ? inputEl.value.clientWidth / 2
  //   : ulWrapper.value.clientWidth * 0.2;

  measureEl.value.innerHTML = ""; // Reset
  const wrapperWidth =
    ulWrapper.value.clientWidth - 108; // keep margin for icon/input

  let totalWidth = 0;

  const selectedArray = Array.isArray(selectedValue.value)
    ? selectedValue.value
    : [];

  for (const val of selectedArray) {
    const option = props.options.find((opt) => opt.value === val);
    if (!option) continue;

    // Create a temporary list item
    const li = document.createElement("li");
    li.className =
      "inline-block py-1 ps-3 pe-2 bg-primary-600 text-white rounded-full text-sm me-1";
    li.innerText = option.label;
    measureEl.value.appendChild(li);

    const width = li.offsetWidth;
    totalWidth += width;

    if (totalWidth <= wrapperWidth) {
      visibleSelectedValue.value.push(val);
    } else {
      hiddenSelectedValue.value.push(val);
    }
  }
};

const focusOutHandler = () => {
  hasInputFocused.value = false;
  validateSelection();
};

watch(
  () => selectedValue.value,
  () => {
    nextTick(() => {
      calculateVisibleHiddenOptions();
    });
  },
  { immediate: true, deep: true }
);

defineExpose({
  validateSelection,
});
</script>
