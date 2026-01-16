<template>
  <footer
    class="relative min-h-32 pt-32 bg-primary flex-col md:flex-row justify-between text-white"
    itemscope
  >
  <waves-animation svgClass="fill-bgColor" />
    <div class="container flex flex-wrap justify-evenly md:justify-between py-6 gap-y-8">
      <div class="basis-full md:basis-[auto]" >
        <nuxt-link :to="{name: 'index'}" class="flex items-center gap-1 mb-4 justify-center md:justify-start">
          <main-logo />
          <div>
            <p class="text-2xl" itemprop="company">رؤية الخليج</p>
            <p class="text-[8px] ms-1">كشف تسربات المياه وعوازل الاسطح</p>
          </div>
        </nuxt-link>
        <ul class="flex gap-3 justify-center md:justify-start">
          <li>
            <a
              href="#"
              class="w-8 h-8 rounded-full bg-white flex items-center justify-center"
            >
              <icons-brands-fb svg-class="fill-primary" />
            </a>
          </li>
          <li>
            <a
              href="#"
              class="w-8 h-8 rounded-full bg-white flex items-center justify-center"
            >
              <icons-brands-x svg-class="fill-primary" />
            </a>
          </li>
          <li>
            <a
              href="#"
              class="w-8 h-8 rounded-full bg-white flex items-center justify-center"
            >
              <icons-brands-yb svg-class="fill-primary" />
            </a>
          </li>
          <li>
            <a
              href="#"
              class="w-8 h-8 rounded-full bg-white flex items-center justify-center"
            >
              <icons-brands-sc svg-class="fill-primary" />
            </a>
          </li>
          <li>
            <a
              href="https://wa.me/9660507228651"
              class="w-8 h-8 rounded-full bg-white flex items-center justify-center"
            >
              <icons-brands-wa svg-class="fill-primary" />
            </a>
          </li>
        </ul>
      </div>
      <div >
        <h3 class="text-2xl mb-3">روابط مفيدة</h3>
        <ul>
          <li><nuxt-link :to="{name: 'index'}">الرئيسية</nuxt-link></li>
          <li><nuxt-link :to="{name: 'blog'}">المقالات</nuxt-link></li>
          <li><nuxt-link :to="{name: 'services'}">خدماتنا</nuxt-link></li>
        </ul>
      </div>
      <div >
        <h3 class="text-2xl mb-3">روابط مفيدة</h3>
        <ul>
          <li><nuxt-link :to="{name: 'index'}">الرئيسية</nuxt-link></li>
          <li><nuxt-link :to="{name: 'blog'}">المقالات</nuxt-link></li>
          <li><nuxt-link :to="{name: 'services'}">خدماتنا</nuxt-link></li>
        </ul>
      </div>
      <div >
        <h3 class="text-2xl mb-3">تواصل معنا</h3>
        <ul>
          <li class="flex gap-2 items-center mb-2">
            <icons-phone :width="16" :height="16" color="#fff" />
            <a href="tel:+966507228651" class="phone" style="direction: ltr" itemprop="tel">+966 507228651</a>
          </li>
          <li class="flex gap-2 items-center mb-2">
            <icons-location />
            <nuxt-link href="/">السلي، الرياض، المملكة العربية السعودية</nuxt-link>
          </li>
        </ul>
      </div>
    </div>
  </footer>
</template>
<style scoped>
.waves {
position:absolute;
width: 100%;
height:15vh;
/* bottom: 100%; */
top: 0;
min-height:100px;
max-height:150px;
transform: rotate(180deg);
}
@media (max-width: 768px) {
.waves {
height:40px;
min-height:40px;
}
}
</style>

<script setup>
</script>