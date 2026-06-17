<template>
  <!-- SlideBar -->
   <SlideBar/>
   <!-- Computer components -->
   <main class="bg-gray-100 w-full flex justify-center py-10">
     <div class="w-[78%] relative">
       <h1 class="text-3xl text-gray-900">Computer</h1>
       <router-link to="/all/products"><a href="" class="text-[rgb(235,69,8)] absolute right-0 top-4">See More ></a></router-link>
       <div class="grid xl:grid-cols-6 xs:grid-cols-2 pt-9 xl:gap-x-5 xs:gap-x-5">
         <Computer_Card/>
        </div>
      </div>
    </main>
    
    <!-- Components -->
    <main class="bg-gray-100 w-full flex justify-center py-10">
      <div class="w-[78%] relative">
        <h1 class="text-3xl text-gray-900">All Components</h1>
        <div class="pt-9 gap-x-5">
            <Category/>
        </div>
      </div>
    </main>

  <!-- Phone components -->
  <main class="bg-gray-100 w-full flex justify-center py-10">
    <div class="w-[78%] relative">
      <h1 class="text-3xl text-gray-900">Accessory</h1>
      <router-link to="/all/products"><a href="" class="text-[rgb(235,69,8)] absolute right-0 top-4">See More ></a></router-link>
      <div class="grid xl:grid-cols-6 xs:grid-cols-2 pt-9 xl:gap-x-5 xs:gap-x-5">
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