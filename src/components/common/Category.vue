<template>
  <main class="grid w-full grid-cols-1 gap-3 overflow-hidden pt-2 md:grid-cols-2 xl:grid-cols-[50%_25%_25%] xl:gap-0">

    <div class="relative min-h-56 xl:mb-0">
        <img class="h-full w-full rounded-2xl object-cover xl:pr-2" src="/src/assets/images/computerCategory.jpg" alt="">
        <router-link to="/all/products">
        <div class="absolute bottom-8 left-6 rounded-xl bg-white px-10 py-3 shadow-md transition-shadow duration-300 hover:shadow-xl sm:left-10 xl:bottom-16 xl:left-25 xl:px-36">
          <h4 class="text-[rgb(218,22,8)] text-xl font-semibold">Computer</h4>
        </div>
        </router-link>
    </div>
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1 xl:grid-rows-2 xl:gap-0">
        <div class="relative min-h-48">
          <img class="h-full w-full rounded-2xl object-cover xl:px-2 xl:pb-2" src="/src/assets/images/accessory1.jpg" alt="">
          <router-link to="/all/products">
          <div class="absolute bottom-6 left-6 rounded-xl bg-white px-8 py-2 shadow-md transition-shadow duration-300 hover:shadow-xl xl:bottom-12 xl:left-11 xl:px-15 xl:py-3">
            <h4 class="text-[rgb(218,22,8)] text-xl font-semibold">Electronics</h4>
          </div>
          </router-link>
        </div>
        <div class="relative min-h-48">
          <img class="h-full w-full rounded-2xl object-cover xl:px-2 xl:pt-2" src="/src/assets/images/accessory2.jpg" alt="">
          <router-link to="/all/products">
          <div class="absolute bottom-6 left-6 rounded-xl bg-white px-8 py-2 shadow-md transition-shadow duration-300 hover:shadow-xl xl:bottom-12 xl:left-11 xl:px-15 xl:py-3">
            <h4 class="text-[rgb(218,22,8)] text-xl font-semibold">Accessory</h4>
          </div>
          </router-link>
        </div>
    </div>
    <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-1 xl:grid-rows-2 xl:gap-0">
        <div class="relative min-h-48">
          <img class="h-full w-full rounded-2xl object-cover xl:pl-2 xl:pb-2" src="/src/assets/images/fashionCategory.avif" alt="">
          <router-link to="/all/products">
          <div class="absolute bottom-6 left-6 rounded-xl bg-white px-8 py-2 shadow-md transition-shadow duration-300 hover:shadow-xl xl:bottom-12 xl:left-11 xl:px-15 xl:py-3">
            <h4 class="text-[rgb(218,22,8)] text-xl font-semibold">Fashion</h4>
          </div>
          </router-link>
        </div>
        <div class="relative min-h-48">
          <img class="h-full w-full rounded-2xl object-cover xl:pl-2 xl:pt-2" src="/src/assets/images/bagpackCategory.jpg" alt="">
          <router-link to="/all/products">
          <div class="absolute bottom-6 left-6 rounded-xl bg-white px-8 py-2 shadow-md transition-shadow duration-300 hover:shadow-xl xl:bottom-12 xl:left-11 xl:px-15 xl:py-3">
            <h4 class="text-[rgb(218,22,8)] text-xl font-semibold">Backpack</h4>
          </div>
          </router-link>
        </div>
    </div>

  </main>
</template>

<script setup>
  
</script>

<style scoped>

</style>
