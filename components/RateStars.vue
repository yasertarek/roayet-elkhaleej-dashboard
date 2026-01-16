<template>
  <div class="flex items-center">
    <Icon
      v-for="n in 5"
      :key="n"
      class="text-yellow -m-[4px] scale-x-[-1]"
      size="2em"
      :name="getStarIcon(n)"
    />
  </div>
</template>

<script setup>
const props = defineProps({
  rating: {
    type: Number,
    required: true
  }
})

// Function to pick the right star icon for each position (1–5)
const getStarIcon = (index) => {
  const value = props.rating

  if (value >= index) {
    // Full star
    return 'material-symbols-light:star-rate-rounded'
  } else if (value >= index - 0.5) {
    // Half star
    return 'material-symbols-light:star-half-rounded'
  } else {
    // Empty star
    return 'material-symbols-light:star-outline-rounded'
  }
}
</script>
