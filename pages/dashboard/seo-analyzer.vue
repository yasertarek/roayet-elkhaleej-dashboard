<template>
  <div>
    <div class="editor" style="padding-top: 250px">
      <div class="editor-area">
        <span class="text-lg">Content</span>
        <EditorContent :editor="editor" />
      </div>
      <div class="seo-inputs">
        <h3>SEO Inputs</h3>
        <input v-model="title" type="text" placeholder="Title" class="input" />
        <textarea
          v-model="metaDescription"
          placeholder="Meta Description"
          class="textarea"
        ></textarea>
        <input
          v-model="newKeyword"
          type="text"
          placeholder="Add Focus Keyword"
          @keyup.enter="addKeyword"
          class="input"
        />
        <ul>
          <li v-for="(keyword, index) in focusKeywords" :key="index">
            {{ keyword }}
            <button @click="removeKeyword(index)">Remove</button>
          </li>
        </ul>
      </div>
      <div class="seo-feedback">
        <h3>SEO Feedback</h3>
        <div v-for="result in seoFeedback" :key="result.keyword">
          <h4>Keyword: {{ result.keyword }}</h4>
          <p>
            <strong>Keyword in Title:</strong> {{ result.keyword_in_title }} /
            15
          </p>
          <p>
            <strong>Keyword in Meta Description:</strong>
            {{ result.keyword_in_meta_description }} / 15
          </p>
          <p>
            <strong>Keyword Density:</strong>
            {{ result.keyword_density.density }}% (Score:
            {{ result.keyword_density.score }} / 20)
          </p>
          <p>
            <strong>Readability:</strong>
            {{ result.readability_score.readability }} (Score:
            {{ result.readability_score.score }} / 20)
          </p>
          <p><strong>Total Score:</strong> {{ result.total_score }} / 100</p>
        </div>
      </div>
    </div>
    <div>
      <button @click="testSeo">Submit</button>
    </div>
  </div>
</template>

<script setup>
import { Editor, EditorContent } from "@tiptap/vue-3";
import StarterKit from "@tiptap/starter-kit";

const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl;

const editor = new Editor({
  extensions: [StarterKit],
  content: "",
});

const seoFeedback = ref([]);
const focusKeywords = ref([]);
const newKeyword = ref("");
const title = ref("");
const metaDescription = ref("");

const addKeyword = () => {
  if (
    newKeyword.value.trim() &&
    !focusKeywords.value.includes(newKeyword.value.trim())
  ) {
    focusKeywords.value.push(newKeyword.value.trim());
    newKeyword.value = "";
  }
};

const removeKeyword = (index) => {
  focusKeywords.value.splice(index, 1);
};

// const analyzeSEO = async () => {
//   try {
//     const { data } = await axios.post('http://your-laravel-backend/api/seo/analyze', {
//       content: editor.getHTML(),
//       title: title.value,
//       meta_description: metaDescription.value,
//       focus_keywords: focusKeywords.value,
//     });
//     seoFeedback.value = data;
//   } catch (error) {
//     console.error('Error analyzing SEO:', error);
//   }
// };

// const analyzeSEO = async () => {
//   try {
//     const response = await $fetch("seo/analyze", {
//       method: "POST",
//       baseURL: apiBaseUrl,
//       headers: {
//         "Language-Code": "ar",
//         Accept: "application/json",
//       },
//       body: {
//         content: editor.getHTML(),
//         title: title.value,
//         meta_description: metaDescription.value,
//         focus_keywords: focusKeywords.value,
//       },
//     });
//     console.log("response = ", response);
//     seoFeedback.value = response;
//   } catch (error) {
//     console.error("Error analyzing content:", error);
//   }
// };

// Normalize the text (strip unnecessary spaces, diacritics, etc.)
function normalizeText(text) {
  return text
    .replace(
      /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED\u200C\u200B]/gu,
      ""
    ) // Remove Arabic diacritics and zero-width spaces
    .replace(/[أإآ]/g, "ا") // Normalize Alef variations
    .replace(/ة/g, "ه") // Normalize taa marbuta
    .replace(/[ي]/g, "ي") // Normalize final 'y' to a standard 'ي'
    .replace(/\s+/g, " ") // Normalize multiple spaces
    .trim();
}

// Check for word boundaries and debug
function countKeywordMatches(content, keyword) {
  const normalizedContent = normalizeText(content).toLowerCase();
  const normalizedKeyword = normalizeText(keyword).toLowerCase();

  console.log("Normalized Content:", normalizedContent);
  console.log("Normalized Keyword:", normalizedKeyword);

  // Search for the keyword in the content without word boundaries
  const regex = new RegExp(normalizedKeyword, "g");
  console.log("Regex:", regex);
  const matches = (normalizedContent.match(regex) || []).length;

  console.log("Matches Found:", matches);
  return matches;
}

// Calculate keyword density and score
function calculateKeywordDensity(content, keyword) {
  const totalWords = normalizeText(content).split(/\s+/).filter(Boolean).length;
  const keywordCount = countKeywordMatches(content, keyword);

  console.log("Total Words:", totalWords);
  console.log("Keyword Count:", keywordCount);

  const density = totalWords > 0 ? (keywordCount / totalWords) * 100 : 0;

  // Calculate score based on density
  let score = 0;
  if (density > 0 && density <= 2) {
    score = 20; // Ideal range
  } else if (density > 2) {
    score = 10; // Penalty for overuse
  }

  return {
    density: parseFloat(density.toFixed(2)),
    score,
  };
}

// Calculate readability score
function calculateReadability(content) {
  const sentences = normalizeText(content).split(/[.!؟]/).filter(Boolean);
  const totalWords = normalizeText(content).split(/\s+/).filter(Boolean).length;

  const readability = sentences.length > 0 ? totalWords / sentences.length : 0;
  let score = 0;

  if (readability <= 20) {
    score = 20; // Easy readability
  } else if (readability > 20 && readability <= 30) {
    score = 10; // Moderate readability
  }

  return {
    readability: parseFloat(readability.toFixed(2)),
    score,
  };
}

// Main SEO analysis function
function analyzeSEO({ content, title, metaDescription, focusKeywords }) {
  if (!content || !title || !metaDescription || !Array.isArray(focusKeywords)) {
    throw new Error(
      "Invalid input: Ensure content, title, metaDescription, and focusKeywords are provided correctly."
    );
  }

  const results = focusKeywords.map((keyword) => {
    const normalizedTitle = normalizeText(title);
    const normalizedMetaDescription = normalizeText(metaDescription);
    const normalizedKeyword = normalizeText(keyword);

    // Check if keyword is in the title and meta description
    const keywordInTitle = normalizedTitle.includes(normalizedKeyword) ? 15 : 0;
    const keywordInMetaDescription = normalizedMetaDescription.includes(
      normalizedKeyword
    )
      ? 15
      : 0;

    // Calculate keyword density and readability score
    const keywordDensity = calculateKeywordDensity(content, keyword);
    const readabilityScore = calculateReadability(content);

    // Calculate total score
    const totalScore =
      keywordInTitle +
      keywordInMetaDescription +
      keywordDensity.score +
      readabilityScore.score;

    return {
      keyword,
      keyword_in_title: keywordInTitle,
      keyword_in_meta_description: keywordInMetaDescription,
      keyword_density: keywordDensity,
      readability_score: readabilityScore,
      total_score: totalScore,
    };
  });

  return results;
}

function testSeo() {
  const payload = {
    content:
      "عزل الاسطح مهم لحمايه المنازل من تسرب المياه والحراره. عزل الاسطح يقلل من الفواتير ويزيد من كفاءه الطاقه. عزل الاسطح يوفر حمايه من تسرب المياه.",
    title: "أفضل طرق عزل الاسطح",
    metaDescription: "تعرف على أفضل تقنيات عزل الاسطح لمنع تسرب المياه.",
    focusKeywords: ["عزل الاسطح", "تسرب المياه"],
  };

  try {
    const analysis = analyzeSEO(payload);
    console.log(JSON.stringify(analysis, null, 2));
  } catch (error) {
    console.error("Error:", error.message);
  }
}

// Reanalyze SEO when the editor content or inputs change
// watch([() => editor.getHTML(), focusKeywords, title, metaDescription], analyzeSEO, {
//   deep: true,
// });
</script>

<style>
.editor {
  display: flex;
}
.editor-area {
  width: 70%;
  border: 1px solid #ddd;
  padding: 1rem;
}
.seo-inputs {
  width: 30%;
  padding: 1rem;
  border-left: 1px solid #ddd;
  background: #f9f9f9;
}
.seo-feedback {
  margin-top: 1rem;
}
.input {
  width: 100%;
  margin-bottom: 10px;
  padding: 5px;
}
.textarea {
  width: 100%;
  margin-bottom: 10px;
  padding: 5px;
}
</style>
