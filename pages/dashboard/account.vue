<template lang="">
    <div class="container">
        <h1>Hello</h1>
    </div>
</template>
<script setup>
import { useWebsiteStore } from "~/store/website";
const website = useWebsiteStore();
website.dashboardPageName = 'إعدادات الحساب';

</script>
<style lang="">
    
</style>