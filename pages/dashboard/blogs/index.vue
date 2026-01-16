<template>

  <div class="container">

    <div class="grid grid-cols-12 gap-4 items-center basis-full md:basis-2/3 md:justify-end mb-6">
      <div class="col-span-12 md:col-span-5">
        <div class="relative">
          <span class="text-grey-800 absolute right-1 top-[50%] -translate-y-[50%] flex items-center justify-center">
            <Icon name="material-symbols:search" size="20" />
          </span>
          <input v-model="blogSearch" @input="searchBlogs" type="text" placeholder="ابحث عن مقالة"
            class="text-gray-900 grow border-gray-300 w-full outline-primary py-3 pl-4 pr-7 block bg-gray-50 border rounded-lg focus:border-primary-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
            ref="blogMenuRefs" :rules="[]" />
        </div>
      </div>
      <div class="col-span-12 md:col-span-3">
        <form-select-field :options="cats" :placeholder="'صنف حسب'" :multiple="true" autocomplete :validation="{}"
          ref="selectFieldRef"
          inpContainerClass="bg-transparent border-gray hover:border-primary hover:border-1 hover:border-solid"
          v-model="selectedCatsIds" :default-value="selectedCatsIds" v-if="cats" @inputTrig="searchBlogs">
          <template #prependInner>
            <Icon name="material-symbols:category" size="20" />
          </template>
        </form-select-field>
      </div>

      <div class="relative col-span-12 md:col-span-1" ref="sortMenuWrapper">
        <button class="flex items-center gap-1 p-4 text-primary-700 tranisiton group" @click="sortMenu = !sortMenu">
          <icons-sort-amount-up svg-class="fill-primary-700 group-hover/tagDel:fill-error" width="16" height="16" />
          <span class="text-base group-hover:text-primary">
            <template v-if="blogSort === 'asc'"> الأقدم </template>
            <template v-else-if="blogSort === 'desc'"> الأحدث </template>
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
            blogSort === 'desc'
              ? 'hover:bg-primary-400 bg-primary text-primary-50'
              : 'hover:bg-primary-50',
          ]" data-opt-val="desc" @click="blogSortHandler('desc')">
            الأحدث
          </li>
          <li :class="[
            'text-sm py-1 px-6 cursor-pointer transition hover:translate-x-1',
            blogSort === 'asc'
              ? 'hover:bg-primary-400 bg-primary text-primary-50'
              : 'hover:bg-primary-50',
          ]" data-opt-val="asc" @click="blogSortHandler('asc')">
            الأقدم
          </li>
        </ul>
      </div>
      <div class="col-span-6 md:col-span-2 relative">
        <div @click="blogStateMenu = !blogStateMenu" class="cursor-pointer">
          <span class="text-xs text-gray-800"> حالة المقال </span>
          <div>
            <span class="flex justify-between items-center">
              <span class="text-xs text-gray-500 whitespace-nowrap">{{
                blogStateParam === "active"
                  ? "منشور"
                  : blogStateParam === "inactive"
                    ? "غير منشور"
                    : "صنف حسب حالة المقال"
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
          <ul class="absolute min-w-full right-0 shadow" v-if="blogStateMenu">
            <li @click="blogStateParamHandler('active')" :class="[
              'cursor-pointer text-xs py-3 px-2 flex justify-center bg-gray-100 text-gray-800 hover:bg-primary-50 hover:text-primary-500 items-center gap-1 transition-all',
              blogStateParam === 'active'
                ? 'bg-primary-50 text-primary-500'
                : '',
            ]">
              <Icon name="material-symbols:check-circle" size="14" />
              <span>منشور</span>
            </li>
            <li @click="blogStateParamHandler('inactive')" :class="[
              'cursor-pointer text-xs py-3 px-2 flex justify-center bg-gray-100 text-gray-800 hover:bg-yellow-50 hover:text-yellow-800 items-center gap-1 transition-all',
              blogStateParam === 'inactive'
                ? 'bg-yellow-50 text-yellow-800'
                : '',
            ]">
              <Icon name="material-symbols:hourglass-bottom" size="14" />
              <span>غير منشور</span>
            </li>
          </ul>
        </Transition>
      </div>
      <div class="col-span-6 md:col-span-1">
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

    <div v-if="blogsLoading">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <skeleton-card v-for="i in 8" :key="`cardSkeleton-${i}`" />
      </div>
    </div>

    <template v-else-if="blogsAPI">
      <div v-if="blogsAPI.length === 0">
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
                  <th scope="col" class="px-6 py-3">التصنيفات</th>
                  <th scope="col" class="px-6 py-3">التعليقات</th>
                  <th scope="col" class="px-6 py-3">التفاعلات</th>
                  <th scope="col" class="px-6 py-3">الحالة</th>
                  <th scope="col" class="px-6 py-3">التاريخ</th>
                  <th scope="col" class="px-6 py-3">الاجراءات</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(blogItem, blogIndex) in blogsAPI" :key="`blogIndex-${blogIndex}`" :class="[
                  'border-b dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-600',
                  blogItem.isSelected
                    ? 'border-primary-200 bg-primary-100 hover:bg-primary-50'
                    : 'bg-white hover:bg-gray-50',
                ]">
                  <td scope="row" :class="['h-full w-full text-center relative']">
                    <label :for="`blogItem-${blogIndex}`"
                      class="h-full w-full block absolute z-1 left-0 top-0 right-0 bottom-0 flex items-center justify-center cursor-pointer">
                      <Icon v-if="blogItem.isSelected" name="material-symbols:check-box-outline"
                        class="text-primary whitespace-nowrap dark:text-white" size="18" />
                      <Icon v-else name="material-symbols:square-outline-rounded"
                        class="text-gray-900 whitespace-nowrap dark:text-white" size="18" />
                      <input v-model="blogItem.isSelected" @input="blogSelectHandler($event, blogItem, blogIndex)"
                        type="checkbox" name="checkbox" class="cursor-pointer invisible"
                        :id="`blogItem-${blogIndex}`" />
                    </label>
                  </td>
                  <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                    {{ blogItem.blogTitle }}
                  </th>
                  <td class="px-6 py-4 whitespace-nowrap">
                    <div class="bg-primary/10 px-2 py-1 rounded-full flex items-center justify-center gap-1">
                      <span>
                        <n-img :imgSrc="blogItem.authorImgSrc"
                          wrapperClass="w-[24px] h-[24px] rounded-full overflow-hidden relative"
                          img-alt="صورة الكاتب" />
                      </span>
                      <span class="text-primary text-xs">
                        {{ blogItem.authorName }}
                      </span>
                    </div>
                  </td>
                  <td class="px-6 py-4">
                    <ul class="flex gap-1 flex-wrap">
                      <li v-for="(catItem, catIndex) in blogItem.cats.slice(
                        0,
                        blogItem.showCatsCount
                      )" :key="`catIndex-${catIndex}`"
                        class="whitespace-nowrap bg-primary/10 text-primary px-2 py-1 rounded-full text-xs">
                        {{ catItem.name }}
                      </li>
                      <li v-if="
                        blogItem.cats.length > tableMaxVisCat &&
                        blogItem.showCatsCount < blogItem.cats.length
                      " @click="blogItem.showCatsCount = blogItem.cats.length"
                        class="cursor-pointer hover:shadow-sm hover:bg-primary-100 transition-all whitespace-nowrap bg-primary/10 text-primary px-2 py-1 rounded-full text-xs">
                        {{
                          blogItem.cats.length > tableMaxVisCat
                            ? `+${blogItem.cats.length - tableMaxVisCat}`
                            : ""
                        }}
                      </li>
                      <li v-else-if="blogItem.cats.length > tableMaxVisCat"
                        @click="blogItem.showCatsCount = tableMaxVisCat"
                        class="cursor-pointer hover:shadow-sm hover:bg-gray-100 transition-all whitespace-nowrap bg-gray/10 text-gray px-2 py-1 rounded-full text-xs">
                        إخفاء
                      </li>
                    </ul>
                  </td>
                  <td class="px-6 py-4">
                    {{ blogItem.commentsCount }}
                  </td>
                  <td class="px-6 py-4">
                    {{ blogItem.reactionsCount }}
                  </td>
                  <td class="px-6 py-4">
                    <div :class="[
                      'px-2 py-1 text-xs rounded-full whitespace-nowrap flex items-center justify-center gap-1',
                      blogItem.active
                        ? 'text-primary bg-primary/10'
                        : 'text-yellow-700 bg-yellow/10',
                    ]">
                      <Icon name="material-symbols:check-circle" v-if="blogItem.active" />
                      <Icon name="material-symbols:hourglass-bottom" v-else class="text-yellow-700" />
                      <span>
                        {{ blogItem.active ? "منشور" : "غير منشور" }}
                      </span>
                    </div>
                  </td>
                  <td class="px-6 py-4 text-xs">
                    {{
                      new Date(blogItem.pubDate).toLocaleDateString("ar-EG", {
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
                        type="button" @click="showEditDialog(blogItem, blogIndex)">
                        <Icon name="material-symbols:edit" size="16" />
                      </button>

                      <button @click="showConfDeleteBlog(blogItem)" type="button"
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
            <div v-for="(recoBlogItem, recoBlogIndex) in blogsAPI" :key="`recoBlogIndex-${recoBlogIndex}`">
              <blog-card-dashboard :blog-data="{
                imgSrc: recoBlogItem.imgSrc,
                blogRoute: recoBlogItem.blogRoute,
                pubDate: recoBlogItem.pubDate,
                blogDesc: recoBlogItem.blogDesc,
                authorName: recoBlogItem.authorName,
                authorImgSrc: recoBlogItem.authorImgSrc,
                blogTitle: recoBlogItem.blogTitle,
                blogSubtitle: recoBlogItem.blogSubtitle,
                reactionsCount: recoBlogItem.reactionsCount,
                commentsCount: recoBlogItem.commentsCount,
                id: recoBlogItem.id,
                active: recoBlogItem.active,
                cats: recoBlogItem.cats,
                language: recoBlogItem.language,
                revDate: recoBlogItem.publishedAt,
              }" size="small" @deleteBlog="deleteBlog" @editClicked="showEditDialog(recoBlogItem, recoBlogIndex)"
                :delConfDialogProp.sync="delConfDialogProp" :deleteBlogLoading.sync="deleteBlogLoading"
                :deleteBlogError.sync="deleteBlogError" @confDeleteBlog="showConfDeleteBlog(recoBlogItem)">
              </blog-card-dashboard>
            </div>
          </div>
        </Transition>
      <Pagination v-if="blogsAPI.length > 0" v-model="blogsPage" :total-pages="blogsPagesCount" @onChange="(pageNumb) => getBlogs()" />
      </template>
    </template>

    <template v-if="activeBlogData">
      <BlogDeleteDialog :showProp.sync="delConfDialogProp" :deleteBlogLoading="deleteBlogLoading"
        :deleteBlogError="deleteBlogError" :blog-data="{
          imgSrc: activeBlogData.imgSrc,
          blogRoute: activeBlogData.blogRoute,
          pubDate: activeBlogData.pubDate,
          blogDesc: activeBlogData.blogDesc,
          authorName: activeBlogData.authorName,
          authorImgSrc: activeBlogData.authorImgSrc,
          blogTitle: activeBlogData.blogTitle,
          blogSubtitle: activeBlogData.blogSubtitle,
          reactionsCount: activeBlogData.reactionsCount,
          commentsCount: activeBlogData.commentsCount,
          id: activeBlogData.id,
          active: activeBlogData.active,
          cats: activeBlogData.cats,
          language: activeBlogData.language,
        }" @deleteBlog="deleteBlog" @closed="delConfDialogProp = false" @close="delConfDialogProp = false"
        @cancelConfDialog="delConfDialogProp = false"></BlogDeleteDialog>
    </template>
    <template v-if="blogForm">

      <BaseDialog :show="editConfDialog">
        <div :class="[
          'bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-xl w-screen rounded-2xl transition origin-top h-screen overflow-y-auto pb-[80px]',
        ]" ref="editConfTarget">
          <header class="flex justify-between items-center sticky left-0 top-0 bg-white p-6 z-10">
            <span class="text-2xl text-primary-700">
              <span v-if="confDialogState === 'review'">مراجعة المقالة</span>
              <span v-else>تعديل المقالة</span>
            </span>
            <div type="button" class="flex items-center justify-center" @click="cancelEditConfDialog">
              <Icon name="material-symbols:close-rounded"
                class="text-grey-500 hover:text-grey-600 transition-colors cursor-pointer" size="32" />
            </div>
          </header>

          <div>
            <form class="bg-white p-6 pt-0 rounded grid grid-cols-1 md:grid-cols-4 gap-y-4 gap-x-6 h-hug"
              @submit.prevent="submitForm" :disabled="submitBlogLoading">
              <div class="md:col-span-4">
                <div class="grid grid-cols-4 grid-rows-1 items-center gap-x-2">
                  <div class="">
                    <span class="mb-1 block"> كاتب المقالة: </span>
                    <div class="flex items-center gap-x-2">
                      <div>
                        <n-img :img-src="blogForm.authorImgSrc" img-alt="user" imgClass="w-10 h-10 rounded-full" />
                      </div>
                      <p class="text-primary-700">{{ blogForm.authorName }}</p>
                    </div>
                  </div>
                  <div class="flex flex-col items-between">
                    <div class="mb-1 flex items-center gap-x-1">
                      <Icon name="material-symbols:visibility" size="16" class="text-primary-800" />
                      <span class="block">حالة المقالة</span>

                    </div>
                    <div class="flex items-center grow">
                      <div class="w-3 h-3 rounded-full bg-green-500" v-if="blogForm.active"></div>
                      <div class="w-3 h-3 rounded-full bg-yellow-500" v-else></div>
                      <span class="mr-2" v-if="blogForm.active">منشورة</span>
                      <span class="mr-2" v-else>غير منشور</span>
                    </div>
                  </div>
                  <div>
                    <div class="flex items-center gap-x-1 mb-1">
                      <Icon name="material-symbols:calendar-month" size="16" class="text-primary-800" />
                      <span class="block">تاريخ نشر المقالة</span>
                    </div>
                    <div class="flex items-center grow">
                      <div class="w-3 h-3 rounded-full bg-green-500 flex text-primary-700 items-center gap-x-1"
                        v-if="blogForm.pubDate">
                        <Icon name="material-symbols:calendar-month" size="12" class="text-primary-800" />
                        <span class="text-xs whitespace-nowrap">{{
                          new Date(blogForm.pubDate).toLocaleString(
                            `${locale}-us`,
                            {
                              dateStyle: "full",
                            }
                          )
                        }}</span>
                      </div>
                    </div>
                  </div>
                  <!-- <div>
                    <div class="flex items-center gap-x-1 mb-1">
                      <Icon name="material-symbols:calendar-month" size="16" class="text-primary-800" />
                      <span class="block">تاريخ مراجعة المقالة</span>
                    </div>
                    <div class="flex items-center grow text-primary-700">
                      <span v-if="blogForm.revDate" class="text-xs whitespace-nowrap">{{
                        new Date(blogForm.revDate).toLocaleString(
                          `${locale}-us`,
                          {
                            dateStyle: "full",
                          }
                        )
                      }}</span>
                      <div v-else class="text-yellow-700 flex items-center gap-x-1">
                        <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <span>لم يراجع بعد</span>
                      </div>
                    </div>
                  </div> -->
                </div>
              </div>
              <div class="md:col-span-4">
                <label for="title" :class="['mb-1 block', titleValid.isValid ? '' : 'text-error']">العنوان</label>
                <input :class="[
                  'bg-gray-50 disabled:opacity-50 border rounded-lg focus:ring-primary-300 focus:border-primary-600 block w-full p-2.5',
                  titleValid.isValid
                    ? 'text-gray-900 border-gray-300'
                    : 'text-error border-error',
                ]" type="text" @focusout="hasOutFocusTitle = false" v-model="blogForm.title" />
                <span :class="[
                  'block mt-1 text-error text-xs transition-transform',
                  titleValid.isValid
                    ? 'opacity-0 -translate-y-2/4'
                    : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
                ]">{{ titleValid.message }}</span>
              </div>

              <div class="md:col-span-4">
                <label for="title" :class="[
                  'mb-1 block',
                  subtitleValid.isValid ? '' : 'text-error',
                ]">عنوان فرعي</label>
                <input :class="[
                  'bg-gray-50 disabled:opacity-50 border rounded-lg focus:ring-primary-300 focus:border-primary-600 block w-full p-2.5',
                  subtitleValid.isValid
                    ? 'text-gray-900 border-gray-300'
                    : 'text-error border-error',
                ]" type="text" @focusout="hasOutFocusSubtitle = false" v-model="blogForm.subtitle" />
                <span :class="[
                  'block mt-1 text-error text-xs transition-transform',
                  subtitleValid.isValid
                    ? 'opacity-0 -translate-y-2/4'
                    : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
                ]">{{ subtitleValid.message }}</span>
              </div>

              <div class="md:col-span-4">
                <label for="title" :class="[
                  'mb-1 block',
                  blogDescValid.isValid ? '' : 'text-error',
                ]">المحتوى</label>
                <tiptap-editor v-model="blogForm.blogDesc" @blur="hasOutFocusBlogDesc = false"
                  @update:textValue="blogDescText = $event" :height="800" />
                <span :class="[
                  'block mt-1 text-error text-xs transition-transform',
                  blogDescValid.isValid
                    ? 'opacity-0 -translate-y-2/4'
                    : 'animate-[wiggle_1s_ease-in-out] opacity-1 translate-y-0',
                ]">{{ blogDescValid.message }}</span>
              </div>
              <div class="md:col-span-3">
                <label for="title" :class="['mb-1 block', tagsValid ? '' : 'text-error']">الوسوم</label>
                <form-select-field :options="cats" :placeholder="'اختر الوسوم'" :multiple="true" autocomplete
                  :validation="{ required: true }" @validate="tagsValid = $event" ref="selectFieldRef"
                  v-model="blogForm.cats" :default-value="blogForm.cats" v-if="cats">
                </form-select-field>
              </div>
              <div class="md:col-span-1">
                <label for="title" :class="['mb-1 block', langsValid ? '' : 'text-error']">اللغة</label>
                <form-select-field :options="languages" :placeholder="'اختر اللغة'" :multiple="false" autocomplete
                  :validation="{ required: true }" @validate="tagsValid = $event" ref="selectFieldRef"
                  v-model="blogForm.language" :default-value="blogForm.language">
                </form-select-field>
              </div>
              <div class="md:col-span-4">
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
                    <div v-else-if="blogForm" class="flex gap-x-2">
                      <n-img :img-src="blogForm.imgSrc" img-alt="Preview" imgClass="h-[192px] w-[308px] object-cover rounded" />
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
              <div class="flex justify-center md:col-span-4 py-6 fixed bottom-0 left-0 right-0 z-10 bg-white shadow-sm">
                <template v-if="confDialogState === 'review'">
                  <button class="border-primary flex items-center justify-center text-primary px-6 py-1 rounded"
                    type="button" @click="cancelEditConfDialog">
                    <Icon name="material-symbols:arrow-forward-ios" size="12" />
                    <span> رجوع </span>
                  </button>
                  <button class="bg-primary gap-x-1 flex items-center justify-center text-white px-6 py-1 rounded"
                    type="submit">
                    <Icon name="humbleicons:spinner-planet" class="animate-spin" size="20" v-if="submitBlogLoading" />
                    <template v-else>
                      <Icon name="material-symbols:check-circle" size="18" />
                      <span>نشر المقال</span>
                    </template>
                  </button>
                </template>
                <button v-else class="bg-primary text-white px-6 py-1 rounded" type="submit">
                  <Icon name="humbleicons:spinner-planet" class="animate-spin" size="20" v-if="submitBlogLoading" />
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
website.dashboardPageName = "المقالات";

const toastStore = useToastStore();

const config = useRuntimeConfig();
const apiBaseUrl = config.public.apiBaseUrl;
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
const blogsAPI = ref(null);
const blogsTotal = ref(0);
const blogsPage = ref(1);
const blogsPerPage = ref(10);
const blogsPagesCount = ref(1);
const blogsLoading = ref(false);
const blogSearch = ref(null);
const blogSort = ref("desc");
const error = ref(null);

const filterMenu = ref(false);
const sortMenu = ref(false);
const filterMenuWrapper = ref(null);
const sortMenuWrapper = ref(null);
const sortVal = ref("new");
const selectedCatsIds = ref([]);
const maxVisCat = 2;


const catFilterLoading = ref(false);

const delConfDialogProp = ref(true);

const deleteBlogLoading = ref(false);
const deleteBlogError = ref(null);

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
const viewType = ref("table");

const allSelected = ref(false);

const blogMenuRefs = useTemplateRef("blogRef");

const tableMaxVisCat = 2;

const blogStateParam = ref(null);
const blogStateMenu = ref(false);

const activeBlogData = ref(null);

const blogsPerPageList = ref(false);
const storageUrl = config.public.storageBaseUrl;

const blogForm = ref(null);
const blogIndexRef = ref(null);

const files = ref([]); // To store the selected files
const isDragging = ref(false); // To manage the drag state
const isDraggingGlobal = ref(false); // To manage the Global drag state

const fileInput = ref(null);

const imgTypeAlert = ref(false);
const selectFieldRef = ref(null);

const submitError = ref(null);

const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];

const blogDescText = ref("");

const submitBlogLoading = ref(false);
const imagePreviews = ref([]); // Array of data URLs
const hasOutFocusTitle = ref(true);
const hasOutFocusSubtitle = ref(true);
const hasOutFocusBlogDesc = ref(true);
const hasOutFocusKeywords = ref(true);
const hasOutFocusImg = ref(true);

const tagsValid = ref(true);
const langsValid = ref(true);

const titleValid = computed(() => {
  if (!blogForm)
    return {
      isValid: true,
      message: ""
    };
  if (!blogForm.value.title)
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
  if (!blogForm)
    return {
      isValid: true,
      message: ""
    };
  if (!blogForm.value.subtitle)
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
  if (!blogForm)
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

const blogDescValid = computed(() => {
  if (!blogForm)
    return {
      isValid: true,
      message: ""
    };
  if (!blogDescText.value || blogDescText.value.trim() === "")
    return {
      isValid: false || hasOutFocusBlogDesc.value,
      message: "هذا الحقل مطلوب",
    };
  return {
    isValid: true || hasOutFocusBlogDesc.value,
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
    submitBlogLoading.value = true;

    const formData = new FormData();
    // formData.append("translations", []);
    formData.append("translations[0][title]", blogForm.value.title);
    formData.append("translations[0][subtitle]", blogForm.value.subtitle);
    formData.append("translations[0][content]", blogForm.value.blogDesc);
    formData.append("translations[0][language_id]", blogForm.value.language);
    // formData.append("cats", []);
    blogForm.value.cats.forEach((catId, index) => {
      formData.append(`cats[${index}]`, catId);
    });
    if (files.value[0]) formData.append("image", files.value[0]); // Assuming you handle file upload separately
    // formData.append("files", files.value);
    formData.append("_method", "PUT")
    const blogPostRes = await $fetch(`admin/blogs/update/${blogForm.value.id}`, {
      method: "POST",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
        Authorization: `Bearer ${token.value}`,
      },
      body: formData,
    });
    console.log("Blog post created successfully:", blogPostRes);
    // Show success toast message and redirect
    toastStore.addToast(blogPostRes.message, "success");
    // redirect to the dashboard page
    // router.push("/dashboard/blogs");
    // UpdateUI
    if (blogsAPI.value[blogIndexRef.value]) {
      blogsAPI.value[blogIndexRef.value] = {
        imgSrc: blogPostRes.blog.picture,
        pubDate: blogPostRes.blog.createdAt,
        authorName: blogPostRes.blog.user ? blogPostRes.blog.user.name : "Error",
        authorImgSrc: blogPostRes.blog.user ? blogPostRes.blog.user.profilePicture : "Error",
        blogDesc: blogPostRes.blog.content,
        blogTitle: blogPostRes.blog.title,
        blogSubtitle: blogPostRes.blog.subtitle,
        commentsCount: blogPostRes.blog.commentsCount,
        reactionsCount: blogPostRes.blog.reactionsCount,
        id: blogPostRes.blog.id,
        blogRoute: { name: "blog-slug", params: { slug: blogPostRes.blog.slug } },
        active: blogPostRes.blog.active,
        cats: blogPostRes.blog.cats || [],
        language: blogPostRes.blog.language ? blogPostRes.blog.language.id : null,
        isSelected: false,
        showCatsCount: 2,
        publishedAt: blogPostRes.blog.published_at,
      }
    }
    // Hide dialog
    cancelEditConfDialog();
    blogForm.value = null;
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
    submitBlogLoading.value = false;
  }
};
async function paginateBlogs(pageNum) {
  if (pageNum === blogsPage.value) return;
  blogsPage.value = pageNum;
  await getBlogs(blogsPage.value);
  window.scrollTo({
    top: 15,
    behavior: "smooth",
  });
}

function selectAllHandler(evnt) {
  allSelected.value = evnt.currentTarget.checked;
  console.log("selectAllHandler() says: evnt", allSelected.value);
  if (evnt.currentTarget.checked) {
    blogsAPI.value.forEach((blogItem, blogIndex) => {
      blogItem.isSelected = true;
    });
  } else {
    blogsAPI.value.forEach((blogItem, blogIndex) => {
      blogItem.isSelected = false;
    });
  }
}

function blogSelectHandler(event, blogItem, blogIndex) {
  console.log("blogSelectHandler says: event = ", event);
  blogsAPI.value[blogIndex].isSelected = event.currentTarget.checked;
  const blogsSelectFlags = blogsAPI.value.map((item) => item.isSelected);
  if (blogsSelectFlags.includes(false)) {
    allSelected.value = false;
  } else {
    allSelected.value = true;
  }
}

async function cancelSortHandler() {
  blogSort.value = null;
  await getBlogs();
}

async function blogStateParamHandler(state) {
  if (blogStateParam.value === state) {
    blogStateMenu.value = false;
    blogStateParam.value = null;
    await getBlogs();
    return;
  }
  blogStateMenu.value = true;
  console.log("blogStateParamHandler says: state = ", state);
  blogStateParam.value = state;
  await getBlogs();
}

async function blogSortHandler(sort = "desc") {
  if (blogSort.value === sort) {
    sortMenu.value = false;
    return;
  }
  blogSort.value = sort;
  await getBlogs();
  sortMenu.value = false;
  return;
}

function showConfDeleteBlog(blogItem) {
  console.log("showConfDeleteBlog says: blogItem = ", blogItem);
  activeBlogData.value = blogItem;
  delConfDialogProp.value = true;
}
function cancelConfDialog(blogItem) {
  console.log("cancelConfDialog says: blogItem = ", blogItem);
  delConfDialogProp.value = false;
  activeBlogData.value = null;

  //   editConfDialogProp.value = true;
}

// const selectedCats = computed(() => {
//   return cats.value.filter((catItem) =>
//     selectedCatsIds.value.includes(catItem.id)
//   );
// });

const searchBlogs = async () => {
  setTimeout(() => {
    if (requestTimer.value) clearTimeout(requestTimer.value);
    requestTimer.value = setTimeout(async () => {
      await getBlogs();
    }, 500);
  }, 0);
};
const showEditDialog = (blogItem, blogIndexPar) => {
  console.log('Edit clicked ! and blogItem => ', blogItem);
  blogIndexRef.value = blogIndexPar;
  blogForm.value = blogItem ? {
    cats: blogItem.cats.map(catItem => catItem.id),
    language: blogItem.language,
    imgSrc: blogItem.imgSrc,
    pubDate: blogItem.pubDate,
    revDate: blogItem.publishedAt,
    blogDesc: blogItem.blogDesc,
    authorName: blogItem.authorName,
    authorImgSrc: blogItem.authorImgSrc,
    title: blogItem.blogTitle,
    subtitle: blogItem.blogSubtitle,
    id: blogItem.id,
    active: blogItem.active,
  } : null;
  console.log('blogForm = ', blogForm.value);
  blogDescText.value = blogItem.blogDesc;
  editConfDialog.value = true;


}
onMounted(async () => {
  // Initialize the file input element
  window.addEventListener("dragover", handleDragOverGlobal);
  window.addEventListener("dragleave", handleDragLeaveGlobal);
  window.addEventListener("drop", handleDragLeaveGlobal);
  website.dashboardSidebar = false;
  await getBlogs();
});

onBeforeUnmount(() => {
  // Clean up event listeners
  window.removeEventListener("dragover", handleDragOverGlobal);
  window.removeEventListener("dragleave", handleDragLeaveGlobal);
  window.removeEventListener("drop", handleDragLeaveGlobal);
});

const blogsPages = computed(() => {
  return Math.ceil(blogsTotal.value / blogsPerPage.value);
});

async function deleteBlog(id) {
  deleteBlogLoading.value = true;
  try {
    const deleteRes = await $fetch(`admin/blogs/${id}`, {
      method: "DELETE",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
        Authorization: `Bearer ${token.value}`,
        accept: "application/json",
      },
    });
    toastStore.addToast("تم حذف المقالة بنجاح", "success");
    delConfDialogProp.value = false;
    // Delete Blog from UI
    blogsAPI.value = blogsAPI.value.filter((blog) => blog.id !== id);
  } catch (error) {
    deleteBlogError.value = error.message;
    console.error(error);
    toastStore.addToast("حدث خطأ أثناء حذف المقالة", { type: "error" });
  } finally {
    deleteBlogLoading.value = false;
  }
}

async function getBlogs(page = 1) {
  blogsPage.value = page;
  blogsLoading.value = true;
  const reqParams = {
    per_page: blogsPerPage.value,
    page: blogsPage.value,
    search: blogSearch.value,
    sort: blogSort.value,
    state:
      blogStateParam.value === "active"
        ? 1
        : blogStateParam.value === "inactive"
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
    const blogsRes = await $fetch('admin/blogs', {
      method: "GET",
      baseURL: apiBaseUrl,
      headers: {
        "Language-Code": "ar",
        Authorization: `Bearer ${token.value}`,
        accept: "application/json",
      },
      params: reqParams,
    });
    console.log(blogsRes);
    cardSkelCount.value = blogsRes.data.length;
    blogsTotal.value = blogsRes.meta.total;
    blogsAPI.value = blogsRes.data.map((item) => {
      return {
        imgSrc: item.picture,
        pubDate: item.createdAt,
        authorName: item.user ? item.user.name : "Error",
        authorImgSrc: item.user ? item.user.profilePicture : "Error",
        blogDesc: item.content,
        blogTitle: item.title,
        blogSubtitle: item.subtitle,
        commentsCount: item.commentsCount,
        reactionsCount: item.reactionsCount,
        id: item.id,
        blogRoute: { name: "blog-slug", params: { slug: item.slug } },
        active: item.active,
        cats: item.cats || [],
        language: item.language ? item.language.id : null,
        isSelected: false,
        showCatsCount: 2,
        publishedAt: item.published_at,
      };
    });
  } catch (err) {
    error.value = err.message;
    blogsAPI.value = [];
  } finally {
    blogsLoading.value = false;
  }
}

const validateForm = () => {
  hasOutFocusTitle.value = false;
  hasOutFocusSubtitle.value = false;
  hasOutFocusBlogDesc.value = false;
  hasOutFocusImg.value = false;

  if (selectFieldRef.value) selectFieldRef.value.validateSelection();

  return (
    titleValid.value.isValid &&
    subtitleValid.value.isValid &&
    blogDescValid.value.isValid &&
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
  blogForm.value = null;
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
  await getBlogs();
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