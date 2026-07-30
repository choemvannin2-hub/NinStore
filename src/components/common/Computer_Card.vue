<template>
  <!-- The card limit only 6, show all in other page -->
  <main v-for="p in getProducts.products1" :key="p.id" class="card grid max-h-64 grid-rows-[50%_18%_32%] rounded-xl bg-white p-2 shadow-sm sm:max-h-70 lg:hover:bg-gray-50 lg:hover:shadow-lg">
    <div class="">
      <img class="w-full rounded-xl h-full object-contain" :src="p.image" alt="">
    </div>
    <div class="px-2">
      <h1 class="text-sm line-clamp-2 ">{{ p.title }}</h1>
    </div>
    <div class="px-2">
      <h1 class="text-[rgb(235,69,8)] text-xl">${{ p.price }} <span class="text-gray-500 text-sm line-through">${{ (p.price * 1.2).toFixed(2) }}</span></h1>
      <router-link :to="`/items/${p.id}`"><button class="btn bg-green-500 text-white w-full py-1 rounded-xl mt-3 hover:bg-green-600 hover:text-gray-300">Add</button></router-link>
    </div>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import productStore from '../../store/Products';

  const getProducts=productStore();

  onMounted(()=>{
    getProducts.fetchProducts1();
  })
  console.log(getProducts.products1);
  
</script>

<style scoped>
  .card:hover{
    transform: scale(1.02);
  }
  .card{
    transition: all 0.2s ease;
  }
  .btn{
    transition: all 0.2s ease;
    cursor: pointer;
  }
</style>
