<template>

  <div class="container">

    <div class="grid grid-cols-12 gap-4 items-center basis-full md:basis-2/3 md:justify-end mb-6">
      <div class="col-span-12 md:col-span-6">
        <div class="relative">
          <span class="text-grey-800 absolute right-1 top-[50%] -translate-y-[50%] flex items-center justify-center">
            <Icon name="material-symbols:search" size="20" />
          </span>
          <input v-model="serviceSearch" @input="searchServices" type="text" placeholder="ابحث عن خدمةة"
            class="text-gray-900 grow border-gray-300 w-full outline-primary py-3 pl-4 pr-7 block bg-gray-50 border rounded-lg focus:border-primary-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
            ref="serviceMenuRefs" :rules="[]" />
        </div>
      </div>

      <div class="relative col-span-12 md:col-span-2" ref="sortMenuWrapper">
        <button class="flex items-center gap-1 p-4 text-primary-700 tranisiton group" @click="sortMenu = !sortMenu">
          <icons-sort-amount-up svg-class="fill-primary-700 group-hover/tagDel:fill-error" width="16" height="16" />
          <span class="text-base group-hover:text-primary">
            <template v-if="serviceSort === 'asc'"> الأقدم </template>
            <template v-else-if="serviceSort === 'desc'"> الأحدث </template>
            <template v-else> رتب حسب </template>
          </span>
          <div :class="['transition', sortMenu ? 'rotate-180' : 'rotate-0']">
            <icons-angle-down svg-class="fill-primary-700 group-hover:fill-primary transition" width="12" height="12" />
          </div>
        </button>
        <ul :class="[
          'min-w-fit w-full bg-white absolute left-0 top-[100%] overflow-hidden max-h-30 shadow rounded py-2 z-20 transition origin-top',
          sortMenu
            ? 'visible scale-y-100 opacity-100'
            : 'scale-y-50 opacity-0 invisible',
        ]">
          <li :class="[
            'text-sm py-1 px-6 cursor-pointer transition hover:translate-x-1',
            serviceSort === 'desc'
              ? 'hover:bg-primary-400 bg-primary text-primary-50'
              : 'hover:bg-primary-50',
          ]" data-opt-val="desc" @click="serviceSortHandler('desc')">
            الأحدث
          </li>
          <li :class="[
            'text-sm py-1 px-6 cursor-pointer transition hover:translate-x-1',
            serviceSort === 'asc'
              ? 'hover:bg-primary-400 bg-primary text-primary-50'
              : 'hover:bg-primary-50',
          ]" data-opt-val="asc" @click="serviceSortHandler('asc')">
            الأقدم
          </li>
        </ul>
      </div>
      <div class="col-span-6 md:col-span-2 relative z-[11]">
        <div @click="serviceStateMenu = !serviceStateMenu" class="cursor-pointer">
          <span class="text-xs text-gray-800"> حالة الخدمة </span>
          <div>
            <span class="flex justify-between items-center">
              <span class="text-xs text-gray-500 whitespace-nowrap">{{
                serviceStateParam === "active"
                  ? "منشور"
                  : serviceStateParam === "inactive"
                    ? "قيد المراجعة"
                    : "صنف حسب حالة الخدمة"
              }}</span>
              <span>
                <Icon name="material-symbols:keyboard-arrow-down" size="14" />
              </span>
            </span>
          </div>
        </div>
        <Transition enter-active-class="transition duration-500 ease-out" enter-from-class="opacity-0 translate-y-4"
          enter-to-class="opacity-100 translate-y-0" leave-active-class="transition duration-500 ease-in"
          leave-from-class="opacity-100 translate-y-0" leave-to-class="opacity-0 -translate-y-4">
          <ul class="absolute min-w-full right-0 shadow" v-if="serviceStateMenu">
            <li @click="serviceStateParamHandler('active')" :class="[
              'cursor-pointer text-xs py-3 px-2 flex justify-center bg-gray-100 text-gray-800 hover:bg-primary-50 hover:text-primary-500 items-center gap-1 transition-all',
              serviceStateParam === 'active'
                ? 'bg-primary-50 text-primary-500'
                : '',
            ]">
              <Icon name="material-symbols:check-circle" size="14" />
              <span>منشور</span>
            </li>
            <li @click="serviceStateParamHandler('inactive')" :class="[
              'cursor-pointer text-xs py-3 px-2 flex justify-center bg-gray-100 text-gray-800 hover:bg-yellow-50 hover:text-yellow-800 items-center gap-1 transition-all',
              serviceStateParam === 'inactive'
                ? 'bg-yellow-50 text-yellow-800'
                : '',
            ]">
              <Icon name="material-symbols:hourglass-bottom" size="14" />
              <span>قيد المراجعة</span>
            </li>
          </ul>
        </Transition>
      </div>
      <div class="col-span-6 md:col-span-2">
        <h6 class="text-xs mb-1">طريقة العرض</h6>
        <div class="flex gap-0">
          <button @click="viewType = 'card'" :class="[
            'w-[40px] h-[35px] rounded-lg rounded-l-none flex items-center justify-center transition-color',
            viewType === 'card'
              ? 'bg-primary text-white'
              : 'bg-grey text-grey-800',
          ]" type="button">
            <Icon name="material-symbols:grid-view" size="18" />
          </button>
          <button @click="viewType = 'table'" :class="[
            'w-[40px] h-[35px] rounded-lg rounded-r-none flex items-center justify-center transition-color',
            viewType === 'table'
              ? 'bg-primary text-white'
              : 'bg-grey text-grey-800',
          ]" type="button">
            <Icon name="material-symbols:grid-on-sharp" size="18" />
          </button>
        </div>
      </div>
    </div>

    <div v-if="servicesLoading">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <skeleton-card v-for="i in skeletonCardCount" :key="`cardSkeleton-${i}`" />
      </div>
    </div>

    <template v-else-if="servicesAPI">
      <div v-if="servicesAPI.length === 0">
        <span>لا يوجد نتائج</span>
      </div>
      <template v-else>
        <Transition mode="out-in" enter-active-class="transition transform duration-500 ease-out"
          enter-from-class="translate-x-10 opacity-0" enter-to-class="translate-x-0 opacity-100"
          leave-active-class="transition transform duration-500 ease-in" leave-from-class="translate-x-0 opacity-100"
          leave-to-class="-translate-x-10 opacity-0">
          <div v-if="viewType === 'table'">
            <table class="w-full text-sm text-right text-gray-500 dark:text-gray-400">
              <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                  <th scope="col" class="relative">
                    <label for="selectAllInp"
                      class="h-full w-full block absolute z-1 left-0 top-0 right-0 bottom-0 flex items-center justify-center cursor-pointer">
                      <Icon v-if="allSelected" name="material-symbols:check-box-outline"
                        class="text-primary whitespace-nowrap dark:text-white" size="18" />
                      <Icon v-else name="material-symbols:square-outline-rounded"
                        class="text-gray-900 whitespace-nowrap dark:text-white" size="18" />
                      <input @input="selectAllHandler" type="checkbox" name="checkbox" class="cursor-pointer invisible"
                        id="selectAllInp" />
                    </label>
                  </th>
                  <th scope="col" class="px-6 py-3">العنوان</th>
                  <th scope="col" class="px-6 py-3">الكاتب</th>
                  <!-- <th scope="col" class="px-6 py-3">التصنيفات</th> -->
                  <th scope="col" class="px-6 py-3">التقييمات</th>
                  <!-- <th scope="col" class="px-6 py-3">التفاعلات</th> -->
                  <th scope="col" class="px-6 py-3">الحالة</th>
                  <th scope="col" class="px-6 py-3">التاريخ</th>
                  <th scope="col" class="px-6 py-3">الاجراءات</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(serviceItem, serviceIndex) in servicesAPI" :key="`serviceIndex-${serviceIndex}`" :class="[
                  'border-b dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-600',
                  serviceItem.isSelected
                    ? 'border-primary-200 bg-primary-100 hover:bg-primary-50'
                    : 'bg-white hover:bg-gray-50',
                ]">
                  <!-- Checkbox cell -->
                  <td scope="row" :class="['h-full w-full text-center relative']">
                    <label :for="`serviceItem-${serviceIndex}`"
                      class="h-full w-full block absolute z-1 left-0 top-0 right-0 bottom-0 flex items-center justify-center cursor-pointer">
                      <Icon v-if="serviceItem.isSelected" name="material-symbols:check-box-outline"
                        class="text-primary whitespace-nowrap dark:text-white" size="18" />
                      <Icon v-else name="material-symbols:square-outline-rounded"
                        class="text-gray-900 whitespace-nowrap dark:text-white" size="18" />
                      <input v-model="serviceItem.isSelected"
                        @input="serviceSelectHandler($event, serviceItem, serviceIndex)" type="checkbox" name="checkbox"
                        class="cursor-pointer invisible" :id="`serviceItem-${serviceIndex}`" />
                    </label>
                  </td>
                  <!-- Title cell -->
                  <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    {{ serviceItem.serviceTitle }}
                  </th>
                  <!-- Author cell -->
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="bg-primary/10 px-2 py-1 rounded-full flex items-center justify-center gap-1">
                      <span>
                        <n-img :imgSrc="serviceItem.authorImgSrc"
                          wrapperClass="w-[24px] h-[24px] rounded-full overflow-hidden relative"
                          img-alt="صورة الكاتب" />
                      </span>
                      <span class="text-primary text-xs">
                        {{ serviceItem.authorName }}
                      </span>
                    </div>
                  </td>
                  <!-- Rating cell -->
                  <td class="px-6 py-4 flex items-center font-bold text-[18px]">
                    <div class="flex">
                      <Icon class="text-yellow" size="2em" v-if="Number(serviceItem.medianRating) === 0"
                        name="material-symbols:star-outline-rounded" />
                      <Icon class="text-yellow" size="2em" v-else-if="Number(serviceItem.medianRating) <= 2.5"
                        name="material-symbols:star-half-rounded" />
                      <Icon class="text-yellow" size="2em" v-else-if="Number(serviceItem.medianRating) > 2.5"
                        name="material-symbols:star-rate-rounded" />
                    </div>
                    <p class="font-bold">{{ serviceItem.medianRating }}</p>
                  </td>
                  <td class="px-6 py-4">
                    <div :class="[
                      'px-2 py-1 text-xs rounded-full whitespace-nowrap flex items-center justify-center gap-1',
                      serviceItem.active
                        ? 'text-primary bg-primary/10'
                        : 'text-yellow-700 bg-yellow/10',
                    ]">
                      <Icon name="material-symbols:check-circle" v-if="serviceItem.active" />
                      <Icon name="material-symbols:hourglass-bottom" v-else class="text-yellow-700" />
                      <span>
                        {{ serviceItem.active ? "منشور" : "قيد المراجعة" }}
                      </span>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-xs">
                    {{
                      new Date(serviceItem.pubDate).toLocaleDateString("ar-EG", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    }}
                  </td>
                  <td class="px-6 py-4">
                    <div class="flex gap-1 justify-center items-center">
                      <button
                        class="transition-all hover:bg-primary-100 hover:-translate-y-[2px] hover:text-primary shadow-sm w-[1.5rem] h-[1.5rem] flex items-center justify-center bg-grey-300 rounded font-medium text-gray-600 dark:text-blue-500 hover:underline"
                        type="button" @click="showEditDialog(serviceItem, serviceIndex)">
                        <Icon name="material-symbols:edit" size="16" />
                      </button>

                      <button @click="showConfDeleteService(serviceItem)" type="button"
                        class="transition-all hover:bg-error-100 hover:-translate-y-[2px] hover:text-error shadow-sm w-[1.5rem] h-[1.5rem] flex items-center justify-center bg-grey-300 rounded font-medium text-red-600 dark:text-red-500 hover:underline">
                        <Icon name="material-symbols:delete" size="16" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" v-else-if="viewType === 'card'">
            <div v-for="(recoServiceItem, recoServiceIndex) in servicesAPI"
              :key="`recoServiceIndex-${recoServiceIndex}`">
              <blog-card-dashboard :blog-data="{
                imgSrc: recoServiceItem.imgSrc,
                blogRoute: recoServiceItem.serviceRoute,
                pubDate: recoServiceItem.pubDate,
                blogDesc: recoServiceItem.serviceDesc,
                authorName: recoServiceItem.authorName,
                authorImgSrc: recoServiceItem.authorImgSrc,
                blogTitle: recoServiceItem.serviceTitle,
                blogSubtitle: recoServiceItem.serviceSubtitle,
                id: recoServiceItem.id,
                active: recoServiceItem.active,
              }" size="small" @deleteService="deleteService"
                @editClicked="showEditDialog(recoServiceItem, recoServiceIndex)"
                :delConfDialogProp.sync="delConfDialogProp" :deleteServiceLoading.sync="deleteServiceLoading"
                :deleteBlogError.sync="deleteServiceError" @confDeleteBlog="showConfDeleteService(recoServiceItem)"
                :default-footer="false">
                <template #footer>
                  <div class="pb-4 flex items-center justify-between">
                    <div>
                      <nuxt-link class="py-3 hover:underline text-primary font-bold rounded"
                        :to="recoServiceItem.serviceRoute" v-if="recoServiceItem.active">أكمل القراءة</nuxt-link>
                      <template v-else-if="authenticated && user">
                        <button type="button" class=" py-3 hover:underline text-primary font-bold rounded"
                          @click="showEditDialog(recoServiceItem, recoServiceIndex)">
                          أكمل القراءة
                        </button>

                      </template>
                    </div>
                    <div class="flex items-end gap-x-1 text-[16px]">
                      <div class="text-yellow-800">{{ recoServiceItem.medianRating }}</div>
                      <RateStars :rating="Number(recoServiceItem.medianRating)" />
                    </div>
                  </div>
                </template>
              </blog-card-dashboard>
            </div>
          </div>
        </Transition>
      </template>
    </template>

    <Pagination v-if="servicesAPI.length > 0" v-model="servicesPage" :total-pages="servicesPagesCount" @onChange="(pageNumb) => getServices()" />


    <template v-if="activeServiceData">
      <BlogDeleteDialog :showProp.sync="delConfDialogProp" :deleteBlogLoading="deleteServiceLoading"
        :deleteBlogError="deleteServiceError" :blog-data="{
          imgSrc: activeServiceData.imgSrc,
          blogRoute: activeServiceData.serviceRoute,
          pubDate: activeServiceData.pubDate,
          blogDesc: activeServiceData.serviceDesc,
          authorName: activeServiceData.authorName,
          authorImgSrc: activeServiceData.authorImgSrc,
          blogTitle: activeServiceData.serviceTitle,
          blogSubtitle: activeServiceData.serviceSubtitle,
          reactionsCount: activeServiceData.reactionsCount,
          commentsCount: activeServiceData.commentsCount,
          id: activeServiceData.id,
          active: activeServiceData.active,
          cats: activeServiceData.cats,
          language: activeServiceData.language,
        }" @deleteBlog="deleteService" @closed="delConfDialogProp = false" @close="delConfDialogProp = false"
        @cancelConfDialog="delConfDialogProp = false"></BlogDeleteDialog>
    </template>
    <template v-if="serviceForm">

      <BaseDialog :show="editConfDialog">
        <div :class="[
          'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-xl w-screen rounded-2xl transition origin-top h-screen overflow-y-auto pb-[80px]',
        ]" ref="editConfTarget">
          <header class="flex justify-between items-center sticky left-0 top-0 bg-white p-6 z-10">
            <span class="text-2xl text-primary-700">
              <span v-if="confDialogState === 'review'">مراجعة الخدمة</span>
              <span v-else>تعديل الخدمة</span>
            </span>
            <div type="button" class="flex items-center justify-center" @click="cancelEditConfDialog">
              <Icon name="material-symbols:close-rounded"
                class="text-grey-500 hover:text-grey-600 transition-colors cursor-pointer" size="32" />
            </div>
          </header>

          <div>
            <form class="bg-white p-6 pt-0 rounded grid grid-cols-2 grid-rows-auto md:grid-cols-4 gap-y-4 gap-x-6 h-hug"
              @submit.prevent="submitForm" :disabled="submitServiceLoading">
              <div class="col-span-1">
                <span class="mb-1 block"> كاتب الخدمة: </span>
                <div class="flex items-center gap-x-2">
                  <div>
                    <n-img :img-src="serviceForm.authorImgSrc" img-alt="user" imgClass="w-10 h-10 rounded-full" />
                  </div>
                  <p class="text-primary-700">{{ serviceForm.authorName }}</p>
                </div>
              </div>
              <div class="col-span-1 flex flex-col items-between">
                <div class="mb-1 flex items-center gap-x-1">
                  <Icon name="material-symbols:visibility" size="16" class="text-primary-800" />
                  <span class="block">حالة الخدمة</span>

                </div>
                <div class="flex items-center grow">
                  <div class="w-3 h-3 rounded-full bg-green-500" v-if="serviceForm.active"></div>
                  <div class="w-3 h-3 rounded-full bg-yellow-500" v-else></div>
                  <span class="mr-2" v-if="serviceForm.active">منشورة</span>
                  <span class="mr-2" v-else>قيد المراجعة</span>
                </div>
              </div>
              <div class="col-span-1">
                <div class="flex items-center gap-x-1 mb-1">
                  <Icon name="material-symbols:calendar-month" size="16" class="text-primary-800" />
                  <span class="block">تاريخ نشر الخدمة</span>
                </div>
                <div class="flex items-center grow">
                  <div class="w-3 h-3 rounded-full bg-green-500 flex text-primary-700 items-center gap-x-1"
                    v-if="serviceForm.pubDate">
                    <Icon name="material-symbols:calendar-month" size="12" class="text-primary-800" />
                    <span class="text-xs whitespace-nowrap">{{
                      new Date(serviceForm.pubDate).toLocaleString(
                        `${locale}-us`,
                        {
                          dateStyle: "full",
                        }
                      )
                    }}</span>
                  </div>
                </div>
              </div>
              <div class="md:col-span-1 md:row-span-2 col-span-2">
                <div class="flex items-center gap-x-1 mb-1">
                  <Icon name="material-symbols:star-rate-rounded" size="16" class="text-primary-800" />
                  <span class="block">التقييمات</span>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-2 items-center justify-center">
                  <div class="flex flex-col items-center">
                    <span class="text-6xl font-bold">{{ Number(serviceForm.medianRating).toFixed(1) }}</span>
                    <RateStars :rating="serviceForm.medianRating" />
                    <span class="text-[16px] text-gray-400">{{ serviceForm.totalRating }}</span>
                  </div>
                  <div class="flex flex-col gap-y-1">
                    <div v-for="(rateCount, rateCountIndex) in serviceForm.ratingMetrics"
                      class="flex items-center gap-x-2" :key="`rateCount-${rateCountIndex}`">
                      <span>{{ rateCount }}</span>
                      <span class="relative grow bg-gray-200 h-[10px] rounded-full">
                        <span class="absolute right-0 top-0 bottom-0 bg-primary rounded-full"
                          :style="[`width: ${(rateCount / serviceForm.ratingMetrics.reduce((accumulator, currentValue) => accumulator + currentValue, 0) * 100)}%`]"></span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div class="col-span-2 md:col-span-3">
                <label for="title" :class="['mb-1 block', titleValid.isValid ? '' : 'text-error']">العنوان</label>
                <input :class="[
                  'bg-gray-50 disabled:opacity-50 border rounded-lg focus:ring-primary-300 focus:border-primary-600 block w-full p-2.5',
                  titleValid.isValid
                    ? 'text-gray-900 border-gray-300'
                    : 'text-error border-error',
                ]" type="text" @focusout="hasOutFocusTitle = false" v-model="serviceForm.title" />
                <span :class="[
                  'block mt-1 text-error text-xs transition-transform',
                  titleValid.isValid
                    ? 'opacity-0 -translate-y-2/4'
                    : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
                ]">{{ titleValid.message }}</span>
              </div>

              <div class="col-span-2 md:col-span-4">
                <label for="title" :class="[
                  'mb-1 block',
                  subtitleValid.isValid ? '' : 'text-error',
                ]">عنوان فرعي</label>
                <input :class="[
                  'bg-gray-50 disabled:opacity-50 border rounded-lg focus:ring-primary-300 focus:border-primary-600 block w-full p-2.5',
                  subtitleValid.isValid
                    ? 'text-gray-900 border-gray-300'
                    : 'text-error border-error',
                ]" type="text" @focusout="hasOutFocusSubtitle = false" v-model="serviceForm.subtitle" />
                <span :class="[
                  'block mt-1 text-error text-xs transition-transform',
                  subtitleValid.isValid
                    ? 'opacity-0 -translate-y-2/4'
                    : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
                ]">{{ subtitleValid.message }}</span>
              </div>

              <div class="col-span-2 md:col-span-4">
                <label for="title" :class="[
                  'mb-1 block',
                  serviceDescValid?.isValid ? '' : 'text-error',
                ]">المحتوى</label>
                <tiptap-editor v-model="serviceForm.serviceDesc" @blur="hasOutFocusServiceDesc = false"
                  @update:textValue="serviceDescText = $event" :height="800" />
                <span :class="[
                  'block mt-1 text-error text-xs transition-transform',
                  serviceDescValid?.isValid
                    ? 'opacity-0 -translate-y-2/4'
                    : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
                ]">{{ serviceDescValid?.message }}</span>
              </div>
              <!-- <div class="md:col-span-3">
                <label for="title" :class="['mb-1 block', tagsValid ? '' : 'text-error']">التقييمات</label>
                <form-select-field :options="cats" :placeholder="'اختر الوسوم'" :multiple="true" autocomplete
                  :validation="{ required: true }" @validate="tagsValid = $event" ref="selectFieldRef"
                  v-model="serviceForm.cats" :default-value="serviceForm.cats" v-if="cats">
                </form-select-field>
              </div> -->
              <!-- <div class="md:col-span-1">
                <label for="title" :class="['mb-1 block', langsValid ? '' : 'text-error']">اللغة</label>
                <form-select-field :options="languages" :placeholder="'اختر اللغة'" :multiple="false" autocomplete
                  :validation="{ required: true }" @validate="tagsValid = $event" ref="selectFieldRef"
                  v-model="serviceForm.language" :default-value="serviceForm.language">
                </form-select-field>
              </div> -->
              <div class="col-span-2 md:col-span-4">
                <label for="title" :class="['mb-1 block', imgValid.isValid ? '' : 'text-error']">صورة الغلاف</label>
                <div :class="[
                  'h-[208px] border-2 border-dashed flex items-center justify-center gap-x-8',
                  isDraggingGlobal ? 'border-primary' : '',
                  imgValid.isValid ? 'border-gray-300' : 'border-error',
                ]" @dragover.prevent="handleDragOver" @dragleave="handleDragLeave" @drop.prevent="handleDrop"
                  @click="triggerFileInput">
                  <div class="flex flex-col items-center text-sm" v-if="!files.length">
                    <Icon name="material-symbols:add-photo-alternate-outline" size="48" class="text-grey-700" />
                    <div>
                      <button class="text-primary" type="button">
                        اضغط لإختيار صورة</button>&nbsp;أو اسحب والقي هنا
                    </div>
                    <span class="text-xs">PNG, JPG, GIF بحد أقصى 10MB</span>
                  </div>
                  <ul v-else>
                    <li v-for="file in files" :key="file.name" class="text-sm">
                      {{ file.name }}
                    </li>
                    <button class="text-primary mt-2" @click.prevent="files = []">
                      مسح الملفات
                    </button>
                  </ul>
                  <div>
                    <div v-if="imagePreviews.length" class="flex gap-x-2">
                      <n-img v-for="(imagePreview, index) in imagePreviews" :key="`imagePreview-${index}`"
                        :img-src="imagePreview" img-alt="Preview" imgClass="h-[192px] w-[308px] object-cover rounded" />
                    </div>
                    <div v-else-if="serviceForm" class="flex gap-x-2">
                      <n-img :img-src="serviceForm.imgSrc" img-alt="Preview"
                        imgClass="h-[192px] w-[308px] object-cover rounded" />
                    </div>
                    <div v-else class="bg-grey-500 h-[192px] w-[308px] rounded flex items-center justify-center">
                      <Icon name="ph:image" size="48" />
                    </div>
                  </div>
                </div>
                <!-- Hidden file input -->
                <input ref="fileInput" type="file" class="hidden" @change="handleFileChange"
                  :accept="allowedTypes.join(',')" />
                <span :class="[
                  'block mt-1 text-error text-xs transition-transform',
                  imgValid.isValid
                    ? 'opacity-0 -translate-y-2/4'
                    : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
                ]">
                  <template v-if="typeof imgValid.message === 'object'">
                    <span v-for="(msgItem, msgIndex) in imgValid.message" :key="`msgIndex-${msgIndex}`">{{ msgItem
                    }}</span>
                  </template>
                  <span v-else>{{ imgValid.message }}</span>
                </span>
              </div>
              <div
                class="col-span-2 md:col-span-4 flex justify-center py-6 fixed bottom-0 left-0 right-0 z-10 bg-white shadow-sm">
                <template v-if="confDialogState === 'review'">
                  <button class="border-primary flex items-center justify-center text-primary px-6 py-1 rounded"
                    type="button" @click="cancelEditConfDialog">
                    <Icon name="material-symbols:arrow-forward-ios" size="12" />
                    <span> رجوع </span>
                  </button>
                  <button class="bg-primary gap-x-1 flex items-center justify-center text-white px-6 py-1 rounded"
                    type="submit">
                    <Icon name="humbleicons:spinner-planet" class="animate-spin" size="20"
                      v-if="submitServiceLoading" />
                    <template v-else>
                      <Icon name="material-symbols:check-circle" size="18" />
                      <span>نشر الخدمة</span>
                    </template>
                  </button>
                </template>
                <button v-else class="bg-primary text-white px-6 py-1 rounded" type="submit">
                  <Icon name="humbleicons:spinner-planet" class="animate-spin" size="20" v-if="submitServiceLoading" />
                  <span v-else>حفظ</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </BaseDialog>
    </template>

  </div>


</template>

<script setup>
import { onClickOutside } from "@vueuse/core";
import { useWebsiteStore } from "~/store/website";
import { useToastStore } from "~/store/toastStore";
import { storeToRefs } from "pinia"; // import storeToRefs helper hook from pinia
import { useAuthStore } from "~/store/auth"; // import the auth store we just created
const { authenticated, user } = storeToRefs(useAuthStore()); // make authenticated state reactive with storeToRefs

definePageMeta({
  middleware: ["user-only"], // apply auth middleware to this page
});

const website = useWebsiteStore();
website.dashboardPageName = "الخدمات";

const toastStore = useToastStore();

const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl;
const storageBaseUrl = config.public.storageBaseUrl;
const token = useCookie("token");
const locale = ref("ar");

const editConfTarget = ref(null);
const editConfDialog = ref(false);

const confDialogState = ref(null); // review | edit
onClickOutside(editConfTarget, (event) => {
  // editConfDialog.value = false;
  confDialogState.value = null;
});

const cardSkelCount = ref(6);
const servicesAPI = ref([]);
const servicesTotal = ref(0);
const servicesPage = ref(1);
const servicesPagesCount = ref(0);
const servicesPerPage = ref(10);
const servicesLoading = ref(false);
const serviceSearch = ref(null);
const serviceSort = ref("desc");
const error = ref(null);

const skeletonCardCount = ref(6);

const filterMenu = ref(false);
const sortMenu = ref(false);
const filterMenuWrapper = ref(null);
const sortMenuWrapper = ref(null);
const sortVal = ref("new");
const selectedCatsIds = ref([]);
const maxVisCat = 2;


const catFilterLoading = ref(false);

const delConfDialogProp = ref(true);

const deleteServiceLoading = ref(false);
const deleteServiceError = ref(null);

const requestTimer = ref(0);

const cats = computed(() => {
  if (!website.cats) return [
    {
      id: 0,
      label: 'error'
    }
  ]
  return Array.from(website.cats)
});
const languages = computed(() => {
  if (!website.cats) return [
    {
      id: 0,
      label: 'error'
    }
  ]
  return Array.from(website.languages).map((lang) => ({
    value: lang.id,
    label: lang.name,
  }));
});
const viewType = ref("card");

const allSelected = ref(false);

const serviceMenuRefs = useTemplateRef("serviceRef");

const tableMaxVisCat = 2;

const serviceStateParam = ref(null);
const serviceStateMenu = ref(false);

const activeServiceData = ref(null);

const servicesPerPageList = ref(false);
const storageUrl = config.public.storageBaseUrl;

const serviceForm = ref(null);
const serviceIndexRef = ref(null);

const files = ref([]); // To store the selected files
const isDragging = ref(false); // To manage the drag state
const isDraggingGlobal = ref(false); // To manage the Global drag state

const fileInput = ref(null);

const imgTypeAlert = ref(false);
const selectFieldRef = ref(null);

const submitError = ref(null);

const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];

const serviceDescText = ref("");

const submitServiceLoading = ref(false);
const imagePreviews = ref([]); // Array of data URLs
const hasOutFocusTitle = ref(true);
const hasOutFocusSubtitle = ref(true);
const hasOutFocusServiceDesc = ref(true);
const hasOutFocusKeywords = ref(true);
const hasOutFocusImg = ref(true);

const tagsValid = ref(true);
const langsValid = ref(true);

const titleValid = computed(() => {
  if (!serviceForm)
    return {
      isValid: true,
      message: ""
    };
  if (!serviceForm.value.title)
    return {
      isValid: false || hasOutFocusTitle.value,
      message: "هذا الحقل مطلوب",
    };
  return {
    isValid: true || hasOutFocusTitle.value,
    message: "",
  };
});

const subtitleValid = computed(() => {
  if (!serviceForm)
    return {
      isValid: true,
      message: ""
    };
  if (!serviceForm.value.subtitle)
    return {
      isValid: false || hasOutFocusSubtitle.value,
      message: "هذا الحقل مطلوب",
    };
  return {
    isValid: true || hasOutFocusSubtitle.value,
    message: "",
  };
});

const imgValid = computed(() => {
  if (!serviceForm)
    return {
      isValid: true,
      message: ""
    };
  if (!files.value || files.value.length === 0)
    return {
      isValid: true,
      message: "",
    };
  return {
    isValid: true || hasOutFocusImg.value,
    message: "",
  };
});

const serviceDescValid = computed(() => {
  if (!serviceForm)
    return {
      isValid: true,
      message: ""
    };
  if (!serviceDescText.value)
    return {
      isValid: false || hasOutFocusServiceDesc.value,
      message: "هذا الحقل مطلوب",
    };
  return {
    isValid: true || hasOutFocusServiceDesc.value,
    message: "",
  };
});
watch(files, (newFiles) => {
  imagePreviews.value = [];
  if (!newFiles || !newFiles.length) return;
  newFiles.forEach((file) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = (e) => {
        imagePreviews.value.push(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  });
});

const submitForm = async () => {
  try {
    if (!validateForm()) {
      throw new Error("Form validation failed");
    }
    submitServiceLoading.value = true;

    const formData = new FormData();
    // formData.append("translations", []);
    formData.append("translations[0][title]", serviceForm.value.title);
    formData.append("translations[0][subtitle]", serviceForm.value.subtitle);
    formData.append("translations[0][content]", serviceForm.value.serviceDesc);
    formData.append("translations[0][language_id]", serviceForm.value.language);
    // formData.append("cats", []);
    serviceForm.value.cats.forEach((catId, index) => {
      formData.append(`cats[${index}]`, catId);
    });
    if (files.value[0]) formData.append("picture", files.value[0]); // Assuming you handle file upload separately
    // formData.append("files", files.value);
    formData.append("_method", "PUT")
    const servicePostRes = await $fetch(`admin/services/${serviceForm.value.id}`, {
      method: "POST",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
        Authorization: `Bearer ${token.value}`,
      },
      body: formData,
    });
    console.log("Service PUT created successfully:", servicePostRes);
    // Show success toast message and redirect
    toastStore.addToast(servicePostRes.message, "success");
    // redirect to the dashboard page
    // router.push("/dashboard/services");
    // UpdateUI
    if (servicesAPI.value[serviceIndexRef.value]) {
      servicesAPI.value[serviceIndexRef.value] = {
        imgSrc: servicePostRes.data.picture,
        pubDate: servicePostRes.data.createdAt,
        upDate: servicePostRes.data.updatedAt,
        authorName: servicePostRes.data.user ? servicePostRes.data.user.name : "Error",
        authorImgSrc: servicePostRes.data.user ? servicePostRes.data.user.profilePicture : "Error",
        serviceDesc: servicePostRes.data.content,
        serviceTitle: servicePostRes.data.title,
        serviceSubtitle: servicePostRes.data.subtitle,
        commentsCount: servicePostRes.data.commentsCount,
        reactionsCount: servicePostRes.data.reactionsCount,
        id: servicePostRes.data.id,
        serviceRoute: { name: "services-slug", params: { slug: servicePostRes.data.slug } },
        active: servicePostRes.data.active,
        cats: servicePostRes.data.cats || [],
        language: servicePostRes.data.language ? servicePostRes.data.language.id : null,
        isSelected: false,
        showCatsCount: 2,
        publishedAt: servicePostRes.data.published_at,
        totalRating: servicePostRes.data.totalRating,
        medianRating: servicePostRes.data.medianRating,
        ratingMetrics: servicePostRes.data.ratingMetrics
      }
    }
    // Hide dialog
    cancelEditConfDialog();
    serviceForm.value = null;
  } catch (error) {
    console.log('error submit ', error)
    // console.log('error: ', error.data);
    if (typeof error.data === "object") {
      if (typeof error.data.message === "object") {
        submitError.value = error.data.message;
        if (error.data.message.picture) {
          imgValid.value.isValid = false;
          imgValid.value.message = error.data.message.picture;
        }
      } else {
        toastStore.addToast(error.data.message, "error");
      }
    } else {
      toastStore.addToast(error.message, "error");
    }
  } finally {
    submitServiceLoading.value = false;
  }
};
// async function paginateServices(pageNum) {
//   if (pageNum === servicesPage.value) return;
//   servicesPage.value = pageNum;
//   await getServices(servicesPage.value);
//   window.scrollTo({
//     top: 15,
//     behavior: "smooth",
//   });
// }

function selectAllHandler(evnt) {
  allSelected.value = evnt.currentTarget.checked;
  console.log("selectAllHandler() says: evnt", allSelected.value);
  if (evnt.currentTarget.checked) {
    servicesAPI.value.forEach((serviceItem, serviceIndex) => {
      serviceItem.isSelected = true;
    });
  } else {
    servicesAPI.value.forEach((serviceItem, serviceIndex) => {
      serviceItem.isSelected = false;
    });
  }
}

function serviceSelectHandler(event, serviceItem, serviceIndex) {
  console.log("serviceSelectHandler says: event = ", event);
  servicesAPI.value[serviceIndex].isSelected = event.currentTarget.checked;
  const servicesSelectFlags = servicesAPI.value.map((item) => item.isSelected);
  if (servicesSelectFlags.includes(false)) {
    allSelected.value = false;
  } else {
    allSelected.value = true;
  }
}

async function cancelSortHandler() {
  serviceSort.value = null;
  await getServices();
}

async function serviceStateParamHandler(state) {
  if (serviceStateParam.value === state) {
    serviceStateMenu.value = false;
    serviceStateParam.value = null;
    await getServices();
    return;
  }
  serviceStateMenu.value = true;
  console.log("serviceStateParamHandler says: state = ", state);
  serviceStateParam.value = state;
  await getServices();
}

async function serviceSortHandler(sort = "desc") {
  if (serviceSort.value === sort) {
    sortMenu.value = false;
    return;
  }
  serviceSort.value = sort;
  await getServices();
  sortMenu.value = false;
  return;
}

function showConfDeleteService(serviceItem) {
  console.log("showConfDeleteService says: serviceItem = ", serviceItem);
  activeServiceData.value = serviceItem;
  delConfDialogProp.value = true;
}
function cancelConfDialog(serviceItem) {
  console.log("cancelConfDialog says: serviceItem = ", serviceItem);
  delConfDialogProp.value = false;
  activeServiceData.value = null;

  //   editConfDialogProp.value = true;
}

// const selectedCats = computed(() => {
//   return cats.value.filter((catItem) =>
//     selectedCatsIds.value.includes(catItem.id)
//   );
// });

const searchServices = async () => {
  setTimeout(() => {
    if (requestTimer.value) clearTimeout(requestTimer.value);
    requestTimer.value = setTimeout(async () => {
      await getServices();
    }, 500);
  }, 0);
};
const showEditDialog = (serviceItem, serviceIndexPar) => {
  console.log('Edit clicked ! and serviceItem => ', serviceItem);
  serviceIndexRef.value = serviceIndexPar;
  serviceForm.value = serviceItem ? {
    cats: serviceItem.cats.map(catItem => catItem.id),
    language: serviceItem.language,
    imgSrc: `${serviceItem.imgSrc}`,
    pubDate: serviceItem.pubDate,
    revDate: serviceItem.publishedAt,
    serviceDesc: serviceItem.serviceDesc,
    authorName: serviceItem.authorName,
    authorImgSrc: serviceItem.authorImgSrc,
    title: serviceItem.serviceTitle,
    subtitle: serviceItem.serviceSubtitle,
    id: serviceItem.id,
    active: serviceItem.active,
    totalRating: serviceItem.totalRating,
    medianRating: serviceItem.medianRating,
    ratingMetrics: serviceItem.ratingMetrics
  } : null;
  console.log('serviceForm = ', serviceForm.value);
  serviceDescText.value = serviceItem.serviceDesc;
  editConfDialog.value = true;


}
onMounted(async () => {
  // Initialize the file input element
  window.addEventListener("dragover", handleDragOverGlobal);
  window.addEventListener("dragleave", handleDragLeaveGlobal);
  window.addEventListener("drop", handleDragLeaveGlobal);
  website.dashboardSidebar = false;
  await getServices();
});

onBeforeUnmount(() => {
  // Clean up event listeners
  window.removeEventListener("dragover", handleDragOverGlobal);
  window.removeEventListener("dragleave", handleDragLeaveGlobal);
  window.removeEventListener("drop", handleDragLeaveGlobal);
});

// const servicesPages = computed(() => {
//   return Math.ceil(servicesTotal.value / servicesPerPage.value);
// });

async function deleteService(id) {
  deleteServiceLoading.value = true;
  try {
    const deleteRes = await $fetch(`admin/services/${id}`, {
      method: "DELETE",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
        Authorization: `Bearer ${token.value}`,
        accept: "application/json",
      },
    });
    toastStore.addToast("تم حذف الخدمة بنجاح", "success");
    delConfDialogProp.value = false;
    // Delete Service from UI
    servicesAPI.value = servicesAPI.value.filter((service) => service.id !== id);
  } catch (error) {
    deleteServiceError.value = error.message;
    console.error(error);
    toastStore.addToast("حدث خطأ أثناء حذف الخدمة", { type: "error" });
  } finally {
    deleteServiceLoading.value = false;
  }
}

async function getServices() {
  // servicesPage.value = page;
  servicesLoading.value = true;
  const reqParams = {
    per_page: servicesPerPage.value,
    page: servicesPage.value,
    search: serviceSearch.value,
    sort: serviceSort.value,
    state:
      serviceStateParam.value === "active"
        ? 1
        : serviceStateParam.value === "inactive"
          ? 0
          : null,
  };
  selectedCatsIds.value.forEach((catId, catIndex) => {
    reqParams[`cats[${catIndex}]`] = catId;
  });
  Object.keys(reqParams).forEach((key) => {
    if (reqParams[key] === null || reqParams[key] === undefined) {
      delete reqParams[key];
    }
  });
  try {
    const servicesRes = await $fetch('admin/services', {
      method: "GET",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
        Authorization: `Bearer ${token.value}`,
        accept: "application/json",
      },
      params: reqParams,
    });
    console.log(servicesRes);
    cardSkelCount.value = servicesRes.data.length;
    servicesTotal.value = servicesRes.meta.total;
    servicesPagesCount.value = servicesRes.meta.last_page;
    skeletonCardCount.value = Math.max(3, servicesRes.data.length);
    servicesAPI.value = servicesRes.data.map((item) => {
      return {
        imgSrc: item.picture,
        slug: item.slug,
        pubDate: item.createdAt,
        upDate: item.updatedAt,
        authorName: item.user ? item.user.name : "Error",
        authorImgSrc: item.user ? item.user.profilePicture : "Error",
        serviceDesc: item.content,
        serviceTitle: item.title,
        serviceSubtitle: item.subtitle,
        commentsCount: item.commentsCount,
        reactionsCount: item.reactionsCount,
        id: item.id,
        serviceRoute: { name: "services-slug", params: { slug: item.slug } },
        active: item.active,
        cats: item.cats || [],
        language: item.language ? item.language.id : null,
        isSelected: false,
        showCatsCount: 2,
        publishedAt: item.published_at,
        totalRating: item.totalRating,
        medianRating: item.medianRating,
        ratingMetrics: item.ratingMetrics
      };
    });
  } catch (err) {
    error.value = err.message;
    servicesAPI.value = [];
  } finally {
    servicesLoading.value = false;
  }
}

const validateForm = () => {
  hasOutFocusTitle.value = false;
  hasOutFocusSubtitle.value = false;
  hasOutFocusServiceDesc.value = false;
  hasOutFocusImg.value = false;

  if (selectFieldRef.value) selectFieldRef.value.validateSelection();

  return (
    titleValid.value.isValid &&
    subtitleValid.value.isValid &&
    serviceDescValid.value.isValid &&
    tagsValid.value &&
    langsValid.value &&
    imgValid.value.isValid
  );
};

const handleFileChange = (event) => {
  const selectedFiles = Array.from(event.target.files);
  files.value = selectedFiles;
  hasOutFocusImg.value = false; // Reset focus state
};

const handleDragOver = () => {
  isDragging.value = true;
};

const handleDragLeave = () => {
  isDragging.value = false;
};

const handleDragOverGlobal = () => {
  isDraggingGlobal.value = true;
};

const handleDragLeaveGlobal = () => {
  isDraggingGlobal.value = false;
};

const handleDrop = (event) => {
  const droppedFiles = Array.from(event.dataTransfer.files);
  // Filter only allowed file types
  const validFiles = droppedFiles.filter((file) =>
    allowedTypes.includes(file.type)
  );
  files.value = validFiles;
  isDragging.value = false;
  // Optional: Show a message if some files were rejected
  if (validFiles.length < droppedFiles.length) {
    // alert("بعض الملفات غير مدعومة وتم تجاهلها. فقط صور JPG وPNG مسموحة.");
    imgTypeAlert.value = true;
  }
};

const triggerFileInput = () => {
  fileInput.value.click();
};

const cancelEditConfDialog = () => {
  serviceForm.value = null;
  files.value = [];
  editConfDialog.value = false;
  confDialogState.value = null;
};

async function onCatClick(catId) {
  catFilterLoading.value = true;
  const catIndex = selectedCatsIds.value.indexOf(catId);
  if (catIndex > -1) {
    selectedCatsIds.value.splice(catIndex, 1);
  } else {
    selectedCatsIds.value.push(catId);
  }
  await getServices();
  catFilterLoading.value = false;
}
function removeCat(catId) {
  const catIndex = selectedCatsIds.value.indexOf(catId);
  if (catIndex > -1) {
    selectedCatsIds.value.splice(catIndex, 1);
  }
}
async function getCats() {
  try {
    const catsRes = await $fetch("cats", {
      method: "GET",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
      },
    });
    cats.value = catsRes.data;
  } catch (err) {
    error.value = err.message;
    cats.value = [];
  }
}
</script>

<style></style>