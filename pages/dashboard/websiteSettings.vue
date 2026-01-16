<template lang="">
    <div>
        <nuxt-page />
    </div>
</template>
<script setup>
definePageMeta({
  layout: "dashboard",
  middleware: ["supervisor-only"], // apply auth middleware to this page
});
</script>
<style lang="">
    
</style>