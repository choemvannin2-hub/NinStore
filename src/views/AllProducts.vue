<template>
    <div v-if="getProducts.products.length > 0" class=" grid grid-cols-[25%_75%] bg-gray-100">
        <div class=" flex justify-center mt-20 ms-10 w-full h-full">
           <div class="fixed shadow-xl w-65 bg-white px-6 py-4 rounded-2xl space-y-5">
             <div class="text-xl">
                <router-link to="/" >
                    <div class="space-x-2">
                        <i class="fa-solid fa-arrow-left"></i>
                        <span>Home</span>
                    </div>
                </router-link>
            </div>
             <hr>
             <div class="space-y-3 w-full cursor-pointer">
                <div @click="sortName()">Sort by name</div>
                <div @click="sortPrice()">Sort by price</div>
                <div @click="brand()">Brand</div>
            </div>
           </div>
        </div>
        <div v-if="getProducts.filterproduct.length" class=" grid xl:grid-cols-4 xs:grid-cols-2 pt-9 gap-x-5 p-10">
            <main v-for="p in getProducts.filterproduct" :key="p.id" class="card box-border h-68 rounded-xl grid xl:grid-rows-[50%_18%_32%] xl:hover:shadow-lg xl:hover:bg-gray-50 mb-20">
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
        </div>
        <div v-else class="h-96 pb-40 grid items-center justify-center pe-50 mt-10">
          <h1 class="text-2xl">
            No Results 
            <i class="fa-regular fa-face-grin-tongue-squint"></i> <br> 
            <span class="text-lg">Please try another search.</span></h1>
        </div>
    </div>
    <div v-else class="w-screen h-screen flex justify-center mt-12 text-2xl">
        <i class="fa-solid fa-spinner"></i>
    </div>
</template>

<script setup>
import { onMounted } from 'vue';
import productStore from '../store/Products';

  const getProducts=productStore();

  onMounted(()=>{
    getProducts.fetchAllProducts();
  })
  
  function sortName(){
    alert("Not Yet!")
  }
  function sortPrice(){
    alert("Not Yet!")
  }
  function brand(){
    alert("Not Yet!")
  }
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