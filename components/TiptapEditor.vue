<template>
  <div>
    <div v-if="editor" class="flex gap-2 flex-wrap border border-grey-500 p-2">
      <button
        @click="editor.chain().focus().redo().run()"
        :disabled="!editor.can().chain().focus().redo().run()"
        class="px-2 py-1 rounded text-primary-700 bg-primary-50 disabled:text-grey-700 disabled:bg-grey flex items-center justify-center"
        type="button"
      >
        <Icon name="material-symbols:redo" size="21" />
      </button>
      <button
        @click="editor.chain().focus().undo().run()"
        :disabled="!editor.can().chain().focus().undo().run()"
        class="px-2 py-1 rounded text-primary-700 bg-primary-50 disabled:text-grey-700 disabled:bg-grey flex items-center justify-center"
        type="button"
      >
        <Icon name="material-symbols:undo" size="21" />
      </button>
      <div class="relative" ref="target">
        <button
          @click="paragraphMenu = !paragraphMenu"
          :class="[
            'flex items-center justify-center gap-x-px h-full py-1 transition px-2 rounded min-w-[107px]',
            paragraphMenu ? 'bg-primary-800 text-white' : 'bg-white',
          ]"
          type="button"
        >
          <span>{{ activeTxtState ?? "Paragraph" }}</span>
          <Icon
            name="material-symbols:keyboard-arrow-down"
            :class="['transition', paragraphMenu ? 'rotate-180' : '']"
          />
        </button>
        <ul
          :class="[
            'absolute left-0 top-full right-0 bg-white z-10 flex flex-col text-center transition origin-top shadow-lg',
            paragraphMenu
              ? 'scale-y-1 opacity-1 visible'
              : 'scale-y-50 opacity-0 invisible',
          ]"
        >
          <li>
            <button
              :class="[
                'block text-center w-full',
                editor.isActive('paragraph') ? 'bg-primary-100' : '',
                'px-2 py-1 text-black hover:bg-primary-50 transition',
              ]"
              @click="editor.chain().focus().setParagraph().run()"
              type="button"
            >
              paragraph
            </button>
          </li>
          <li>
            <button
              :class="[
                'block text-center w-full',
                editor.isActive('heading', { level: 3 })
                  ? 'bg-primary-100'
                  : '',
                'px-2 py-1 text-black hover:bg-primary-50 transition',
              ]"
              @click="editor.chain().focus().toggleHeading({ level: 3 }).run()"
              type="button"
            >
              h3
            </button>
          </li>
          <li>
            <button
              :class="[
                'block text-center w-full',
                editor.isActive('heading', { level: 4 })
                  ? 'bg-primary-100'
                  : '',
                'px-2 py-1 text-black hover:bg-primary-50 transition',
              ]"
              @click="editor.chain().focus().toggleHeading({ level: 4 }).run()"
              type="button"
            >
              h4
            </button>
          </li>
          <li>
            <button
              :class="[
                'block text-center w-full',
                editor.isActive('heading', { level: 5 })
                  ? 'bg-primary-100'
                  : '',
                'px-2 py-1 text-black hover:bg-primary-50 transition',
              ]"
              @click="editor.chain().focus().toggleHeading({ level: 5 }).run()"
              type="button"
            >
              h5
            </button>
          </li>
          <li>
            <button
              :class="[
                'block text-center w-full',
                editor.isActive('heading', { level: 6 })
                  ? 'bg-primary-100'
                  : '',
                'px-2 py-1 text-black hover:bg-primary-50 transition',
              ]"
              @click="editor.chain().focus().toggleHeading({ level: 6 }).run()"
              type="button"
            >
              h6
            </button>
          </li>
        </ul>
      </div>

      <!-- <button
        @click="editor.chain().focus().setTextAlign('left').run()"
        :class="[editor.isActive({ textAlign: 'left' }) ? 'bg-primary-100' : '']"
      >
        Left
      </button>
      <button
        @click="editor.chain().focus().setTextAlign('center').run()"
        :class="[editor.isActive({ textAlign: 'center' }) ? 'bg-primary-100' : '']"
      >
        Center
      </button>
      <button
        @click="editor.chain().focus().setTextAlign('right').run()"
        :class="[editor.isActive({ textAlign: 'right' }) ? 'bg-primary-100' : '']"
      >
        Right
      </button>
      <button
        @click="editor.chain().focus().setTextAlign('justify').run()"
        :class="[editor.isActive({ textAlign: 'justify' }) ? 'bg-primary-100' : '']"
      >
        Justify
      </button>
      <button @click="editor.chain().focus().unsetTextAlign().run()">
        Unset text align
      </button> -->

      <button
        @click="editor.chain().focus().toggleBold().run()"
        :disabled="!editor.can().chain().focus().toggleBold().run()"
        :class="[
          editor.isActive('bold')
            ? 'bg-primary text-white'
            : 'bg-grey-300 text-black',
          'px-2 py-1 rounded flex items-center justify-center',
        ]"
        type="button"
      >
        <Icon name="material-symbols:format-bold" size="21" />
      </button>
      <button
        @click="editor.chain().focus().toggleItalic().run()"
        :disabled="!editor.can().chain().focus().toggleItalic().run()"
        :class="[
          editor.isActive('italic')
            ? 'bg-primary text-white'
            : 'bg-grey-300 text-black',
          'px-2 py-1 rounded flex items-center justify-center',
        ]"
        type="button"
      >
        <Icon name="material-symbols:format-italic" size="21" />
      </button>
      <button
        @click="editor.chain().focus().toggleStrike().run()"
        :disabled="!editor.can().chain().focus().toggleStrike().run()"
        :class="[
          editor.isActive('strike')
            ? 'bg-primary text-white'
            : 'bg-grey-300 text-black',
          'px-2 py-1 rounded flex items-center justify-center',
        ]"
        type="button"
      >
        <Icon name="material-symbols:format-strikethrough" size="21" />
      </button>
      <button
        @click="editor.chain().focus().toggleCode().run()"
        :disabled="!editor.can().chain().focus().toggleCode().run()"
        :class="[
          editor.isActive('code')
            ? 'bg-primary text-white'
            : 'bg-grey-300 text-black',
          'px-2 py-1 rounded flex items-center justify-center',
        ]"
        type="button"
      >
        <Icon name="humbleicons:code" size="21" />
      </button>
      <button
        @click="editor.chain().focus().unsetAllMarks().run()"
        class="px-2 py-1 rounded text-primary-700 bg-primary-50 flex items-center justify-center"
        type="button"
      >
        <Icon name="proicons:text-clear-formatting" size="21" />
      </button>
      <button
        @click="editor.chain().focus().clearNodes().run()"
        class="px-2 py-1 rounded text-primary-700 bg-primary-50 flex items-center justify-center"
        type="button"
      >
        <Icon name="solar:eraser-linear" size="21" />
      </button>
      <button
        @click="editor.chain().focus().toggleBulletList().run()"
        :class="[
          editor.isActive('bulletList')
            ? 'bg-primary text-white'
            : 'bg-grey-300 text-black',
          'px-2 py-1 rounded flex items-center justify-center',
        ]"
        type="button"
      >
        <Icon name="material-symbols:format-list-bulleted" size="21" />
      </button>
      <button
        @click="editor.chain().focus().toggleOrderedList().run()"
        :class="[
          editor.isActive('orderedList')
            ? 'bg-primary text-white'
            : 'bg-grey-300 text-black',
          'px-2 py-1 rounded flex items-center justify-center',
        ]"
        type="button"
      >
        <Icon name="mdi:order-numeric-ascending" size="21" />
      </button>
      <button
        @click="editor.chain().focus().toggleCodeBlock().run()"
        :class="[
          editor.isActive('codeBlock')
            ? 'bg-primary text-white'
            : 'bg-grey-300 text-black',
          'px-2 py-1 rounded',
        ]"
        type="button"
      >
        فقرة كود
      </button>
      <button
        @click="editor.chain().focus().toggleBlockquote().run()"
        :class="[
          editor.isActive('blockquote')
            ? 'bg-primary text-white'
            : 'bg-grey-300 text-black',
          'px-2 py-1 rounded flex items-center justify-center',
        ]"
        type="button"
      >
        <Icon name="tabler:blockquote" size="21" />
      </button>
      <button
        @click="editor.chain().focus().setHorizontalRule().run()"
        class="px-2 py-1 rounded text-primary-700 bg-primary-50 flex items-center justify-center"
        type="button"
      >
        <Icon name="material-symbols:horizontal-rule" size="21" />
      </button>
      <button
        @click="editor.chain().focus().setHardBreak().run()"
        class="px-2 py-1 rounded text-primary-700 bg-primary-50"
        type="button"
      >
        سطر جديد
      </button>
    </div>
    <TiptapEditorContent :editor="editor" />
  </div>
</template>

<script setup>
import { onClickOutside } from "@vueuse/core";

import TextAlign from "@tiptap/extension-text-align";

// import YoastSEO from "yoastseo";

const emit = defineEmits([
  "update:modelValue",
  "validate",
  "update:textValue",
  "blur",
  "editorFocused"
]);

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
  editorHeight: {
    type: Number,
    default: 600,
  },
});

// Watch for prop changes and update editor content
watch(
  () => props.modelValue,
  (newVal) => {
    if (editor.value && editor.value.getHTML() !== newVal) {
      editor.value.commands.setContent(newVal || "", false);
    }
  }
);

const keywordInpVal = ref(null);
const keywords = ref([]);
const keywordsContainer = ref(null);
const target = ref(null);
const keywordsInpPad = ref(16);

function keywordInpSub() {
  if (keywordInpVal.value) {
    keywords.value.push(keywordInpVal.value);
    keywordInpVal.value = null;
    setTimeout(() => {
      keywordsInpPad.value =
        keywordsContainer.value.getBoundingClientRect().width + 16;
    }, 0);
  }
}

onClickOutside(target, (event) => (paragraphMenu.value = false));

const editor = useEditor({
  content: props.modelValue,
  extensions: [
    TiptapStarterKit,
    TextAlign.configure({
      types: ["heading", "paragraph"],
    }),
  ],
  editorProps: {
    attributes: {
      class:
        "prose prose-sm sm:prose-base lg:prose-lg xl:prose-2xl p-2 focus:outline-none max-w-none border border-grey-500 min-h-[16rem] max-h-[32rem] overflow-y-auto w-full",
    },
  },
  height: props.editorHeight,
});

// const app = new YoastSEO();

const paragraphMenu = ref(false);

const activeTxtState = computed(() => {
  if (editor.value.isActive("paragraph")) {
    return "Paragraph";
  } else if (editor.value.isActive("heading", { level: 1 })) {
    return "h1";
  } else if (editor.value.isActive("heading", { level: 2 })) {
    return "h2";
  } else if (editor.value.isActive("heading", { level: 3 })) {
    return "h3";
  } else if (editor.value.isActive("heading", { level: 4 })) {
    return "h4";
  } else if (editor.value.isActive("heading", { level: 5 })) {
    return "h5";
  } else if (editor.value.isActive("heading", { level: 6 })) {
    return "h6";
  }
});

onMounted(() => {
  if (editor.value) {
    // emit("update:modelValue", editor.getText());
    // Emit initial values as soon as the editor is ready
    emit("update:modelValue", editor.value.getHTML());
    emit("update:textValue", editor.value.getText());

    editor.value.on('focus', ({ editor, event }) => {
      // The editor is focused.
      console.log('Editor focused');
      console.log('event => ', event);
      console.log('editor => ', editor);
      emit("editorFocused"); // or any custom logic you want
      // You can also 

    });

    editor.value.on("update", ({ editor }) => {
      // The content has changed.
      // console.log("update ! and editor.getHTML() = ", editor.getText());
      console.log(calculateKeywordDensity(editor.getText(), "عزل الاسطح"));
      console.log("#".repeat(33));
      console.log(
        getUserReadableFeedback(analyzeArabicReadability(editor.getText()))
      );
      emit("update:modelValue", editor.getHTML());
      emit("update:textValue", editor.getText()); // <-- emit plain text too
    });
    editor.value.on("blur", ({ event }) => {
      // This runs when the editor loses focus
      emit("blur"); // or any custom logic you want
      // You can also emit a custom event, e.g. emit("blur")
      // Or call a method directly here
    });
  }
});

onBeforeUnmount(() => {
  unref(editor).destroy();
});
function preprocessArabic(content) {
  const diacriticsRegex = /[ًٌٍَُِّْ]/g;
  content = content.replace(diacriticsRegex, "");
  content = content.replace(/أ|إ|آ/g, "ا").replace(/ة/g, "ه");
  return content.toLowerCase();
}

function calculateKeywordDensity(content, keyword) {
  const preprocessedContent = preprocessArabic(content);
  const preprocessedKeyword = preprocessArabic(keyword);

  // Match words
  const words = preprocessedContent.match(/\S+/g); // Matches non-whitespace sequences
  const totalWords = words ? words.length : 0;

  // Match keyword occurrences
  const keywordCount = (
    preprocessedContent.match(
      new RegExp(`(^|\\s)${preprocessedKeyword}(\\s|$)`, "g")
    ) || []
  ).length;

  if (totalWords === 0) {
    return 0; // Avoid division by zero
  }

  return `${((keywordCount / totalWords) * 100).toFixed(2)}%`; // Return percentage
}

function analyzeArabicReadability(content) {
  if (!content || typeof content !== "string") {
    console.log("Error: Content is empty or not a string.");
    return "N/A";
  }

  // console.log("Original Content:", content);

  const preprocessedContent = preprocessArabic(content);
  // console.log("Preprocessed Content:", preprocessedContent);

  // Split content into sentences
  const sentences = preprocessedContent
    .split(/[\.\!\؟\?]/g)
    .filter((sentence) => sentence.trim() !== "");
  const totalSentences = sentences.length;

  console.log("Sentences Detected:", sentences);
  // console.log("Number of Sentences:", totalSentences);

  if (totalSentences === 0) {
    return "N/A"; // No sentences detected
  }

  let totalWords = 0;
  let totalCharacters = 0;

  sentences.forEach((sentence) => {
    const words = sentence.match(/\S+/g) || []; // Match non-whitespace sequences
    totalWords += words.length;

    // console.log("Words in Sentence:", words);

    // Count characters in words
    words.forEach((word) => {
      totalCharacters += word.length;
    });
  });

  // console.log("Total Words:", totalWords);
  // console.log("Total Characters:", totalCharacters);

  if (totalWords === 0) {
    return "N/A"; // No words detected
  }

  // Calculate averages
  const avgSentenceLength = totalWords / totalSentences;
  const avgWordLength = totalCharacters / totalWords;

  // console.log("Average Sentence Length:", avgSentenceLength);
  // console.log("Average Word Length:", avgWordLength);

  // Arabic readability formula (adjust coefficients as needed)
  const readabilityScore =
    206.835 - 1.015 * avgSentenceLength - 84.6 * avgWordLength;

  return readabilityScore.toFixed(2); // Return score with 2 decimals
}

function getReadabilityLabel(score) {
  if (score >= 90) return "سهل جدًا – مناسب للأطفال الصغار.";
  if (score >= 80) return "سهل – مناسب لمعظم الفئات.";
  if (score >= 70) return "متوسط الصعوبة – يحتاج إلى قليل من الجهد للفهم.";
  if (score >= 60) return "صعب – مناسب لجمهور ذو تعليم جيد.";
  return "معقد للغاية – يتطلب معرفة متقدمة.";
}

function getReadabilityFeedback(score) {
  if (score >= 90) return "رائع! المحتوى الخاص بك سهل جدًا للقراءة.";
  if (score >= 80) return "جيد! المحتوى الخاص بك سهل الفهم.";
  if (score >= 70) return "مقبول. حاول تبسيط الجمل لتحسين سهولة القراءة.";
  if (score >= 60)
    return "محتوى مُتَحَدٍ. حاول تقليل طول الجمل أو استخدام كلمات أبسط.";
  return "محتوى معقد جدًا. قم بتبسيط النصوص لتحسين سهولة القراءة.";
}

function getUserReadableFeedback(score) {
  const label = getReadabilityLabel(score);
  const feedback = getReadabilityFeedback(score);
  return `${label}. ${feedback}`;
}
</script>
