<template>
  <div class="relative">
    <label
      :for="props.id"
      :class="[
        'block mb-1',
        inputValid.isValid ? 'text-gray-700' : 'text-error',
      ]"
      v-if="props.label"
      >{{ label }}</label
    >
    <Icon v-if="prependIcon" :name="prependIcon" :size="prependIconSize" :class="['absolute right-2 top-[50%] -translate-y-1/2', prependIconClass]"  />
    <input
      :class="[
        'py-3 px-4 block w-full bg-gray-50 border rounded-lg focus:border-primary-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600',
        inputValid.isValid
          ? 'text-gray-900 border-gray-300'
          : 'text-error border-error',
        prependIcon ? 'pr-8' : '',
        inputClass
      ]"
      :id="props.id"
      :type="props.type"
      @input="inputHandler($event)"
      :value="modelValue"
      :placeholder="placeholder"
      @focusout="hasOutFocusInput = false"
    />
    <slot name="append"></slot>
    <span
      :class="[
        'block mt-1 text-error text-xs transition-transform',
        inputValid.isValid
          ? 'opacity-0 -translate-y-2/4'
          : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
      ]"
      >{{ inputValid.message }}</span
    >
  </div>
</template>

<style scoped>
input {
  outline: none;
}
</style>

<script setup>
const props = defineProps({
  label: {
    type: String,
    required: false,
    default: null,
  },
  prependIcon: {
    type: [String, null],
    default: null
  },
  prependIconClass: {
    type: [String, null],
    default: null
  },
  prependIconSize: {
    type: [String, null],
    default: null
  },
  id: {
    type: String,
    required: false,
    default: null,
  },
  modelValue: {
    type: [String, null],
    required: true,
  },
  type: {
    type: String,
    default: "text",
  },
  placeholder: {
    type: String,
    default: null,
  },
  inputClass: {
    type: [String, null],
    default: null,
  },

  rules: {
    type: [Array, null],
    default: null,
  },
});
const emit = defineEmits(["update:modelValue", "input"]);

const hasOutFocusInput = ref(true);

const inputHandler = (e) => {
  // hasOutFocusInput.value = true;
  emit("input", e);
  emit("update:modelValue", e.target.value);
};

// const inputValid = {
//   isValid: true
// }

const inputValid = computed(() => {
  const finalValidation = {
    isValid: true,
  };
  // Check if there is no rules, then input is valid
  if (props.rules?.length === 0) return finalValidation;
  // Check if user has focused into input once or not
  if (hasOutFocusInput.value === true) return finalValidation;
  // Check if required rule is given, then validate it first
  const isReq = props.rules?.filter((item) => item.rule === "required");
  if (isReq.length > 0) {
    if (props.modelValue === null || props.modelValue === "") {
      return {
        isValid: false,
        message: isReq[0].message,
      };
    }
  }

  const parsedRules = props.rules?.filter((item) => item.rule !== "required");
  parsedRules.some((item) => {
    if (!item.rule.test(String(props.modelValue).toLowerCase())) {
      finalValidation.isValid = false;
      finalValidation.message = item.message;
      return;
    }
  });

  // All rules passed
  return finalValidation;
});

// console.log(props.modelValue);

// const inputValid = computed(() => {
//   const finalValidation = {
//     isValid: true,
//   };
//   if(!props.rules) return finalValidation;
//   const isReq = props.rules.filter((item) => item.rule === "required");
//   if (isReq.length > 0) {
//     if (!props.modelValue || !hasOutFocusInput.value)
//       return {
//         isValid: false,
//         message: "هذا الحقل مطلوب",
//       };
//   }
//   props.rules
//     .filter((item) => item.rule !== "required")
//     .some((item) => {
//       if (
//         !item.rule.test(String(props.modelValue).toLowerCase()) ||
//         !hasOutFocusInput.value
//       ) {
//         finalValidation.isValid = false;
//         finalValidation.message = item.message;
//         return;
//       }
//     });

//   return finalValidation;
// });
</script>
