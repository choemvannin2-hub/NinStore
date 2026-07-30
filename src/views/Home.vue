<template>
  <!-- SlideBar -->
   <SlideBar/>
   <!-- Computer components -->
   <main class="w-full bg-gray-100 py-8 sm:py-10">
     <div class="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
       <h1 class="text-2xl text-gray-900 sm:text-3xl">Computer</h1>
       <router-link to="/all/products"><a href="" class="absolute right-4 top-2 text-sm text-[rgb(235,69,8)] sm:right-6 sm:top-4 sm:text-base lg:right-8">See More ></a></router-link>
       <div class="grid grid-cols-2 gap-4 pt-7 sm:grid-cols-3 sm:pt-9 lg:grid-cols-4 xl:grid-cols-6 xl:gap-5">
         <Computer_Card/>
        </div>
      </div>
    </main>
    
    <!-- Components -->
    <main class="w-full bg-gray-100 py-8 sm:py-10">
      <div class="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 class="text-2xl text-gray-900 sm:text-3xl">All Components</h1>
        <div class="pt-9 gap-x-5">
            <Category/>
        </div>
      </div>
    </main>

  <!-- Phone components -->
  <main class="w-full bg-gray-100 py-8 sm:py-10">
    <div class="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <h1 class="text-2xl text-gray-900 sm:text-3xl">Accessory</h1>
      <router-link to="/all/products"><a href="" class="absolute right-4 top-2 text-sm text-[rgb(235,69,8)] sm:right-6 sm:top-4 sm:text-base lg:right-8">See More ></a></router-link>
      <div class="grid grid-cols-2 gap-4 pt-7 sm:grid-cols-3 sm:pt-9 lg:grid-cols-4 xl:grid-cols-6 xl:gap-5">
          <Accessory_Card/>
      </div>
    </div>
  </main>
</template>

<script setup>
import Accessory_Card from '../components/common/Accessory_Card.vue';
import Category from '../components/common/Category.vue';
import Computer_Card from '../components/common/Computer_Card.vue';
import SlideBar from './SlideBar.vue';

  
</script>

<style scoped>
  
</style>
