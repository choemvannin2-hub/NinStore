<template>
  <main class="grid xl:grid-cols-[50%_25%_25%] xs:grid-cols-1 w-[100%] overflow-hidden pt-2">

    <div class="relative xs:mb-3 xl:mb-0">
        <img class="w-full h-full object-cover pr-2 rounded-2xl" src="/src/assets/images/computerCategory.jpg" alt="">
        <router-link to="/all/products">
        <div class="absolute xl:bottom-16 xs:bottom-12 xl:left-25 xs:left-15 bg-white px-36 py-3 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 bg-white">
          <h4 class="text-[rgb(218,22,8)] text-xl font-semibold">Computer</h4>
        </div>
        </router-link>
    </div>
    <div class="grid xl:grid-cols-1 xs:grid-cols-2 xl:grid-rows-2 xs:grid-rows-1">
        <div class="relative">
          <img class="w-full h-full object-cover px-2 pb-2 rounded-2xl" src="/src/assets/images/accessory1.jpg" alt="">
          <router-link to="/all/products">
          <div class="absolute xl:bottom-12 xs:bottom-8 xl:left-11 xs:left-10 bg-white xl:px-15 xs:px-10 xl:py-3 xs:py-2 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 bg-white">
            <h4 class="text-[rgb(218,22,8)] text-xl font-semibold">Electronics</h4>
          </div>
          </router-link>
        </div>
        <div class="relative">
          <img class="w-full h-full object-cover px-2 xl:pt-2 xl:pb-0 xs:pb-2 rounded-2xl" src="/src/assets/images/accessory2.jpg" alt="">
          <router-link to="/all/products">
          <div class="absolute xl:bottom-12 xs:bottom-8 xl:left-11 xs:left-10 bg-white xl:px-15 xs:px-10 xl:py-3 xs:py-2 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 bg-white">
            <h4 class="text-[rgb(218,22,8)] text-xl font-semibold">Accessory</h4>
          </div>
          </router-link>
        </div>
    </div>
    <div class="grid xl:grid-cols-1 xs:grid-cols-2 xl:grid-rows-2 xs:grid-rows-1">
        <div class="relative">
          <img class="w-full h-full object-cover pl-2 pb-2 rounded-2xl" src="/src/assets/images/fashionCategory.avif" alt="">
          <router-link to="/all/products">
          <div class="absolute xl:bottom-12 xs:bottom-8 xl:left-11 xs:left-10 bg-white xl:px-15 xs:px-10 xl:py-3 xs:py-2 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 bg-white">
            <h4 class="text-[rgb(218,22,8)] text-xl font-semibold">Fashion</h4>
          </div>
          </router-link>
        </div>
        <div class="relative">
          <img class="w-full h-full object-cover pl-2 xl:pt-2 xs:pt-0 rounded-2xl" src="/src/assets/images/bagpackCategory.jpg" alt="">
          <router-link to="/all/products">
          <div class="absolute xl:bottom-12 xs:bottom-8 xl:left-11 xs:left-10 bg-white xl:px-15 xs:px-10 xl:py-3 xs:py-2 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-4 bg-white">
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