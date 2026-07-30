<template>
    <div v-if="getProducts.products.length > 0" class="min-h-screen bg-gray-100 lg:grid lg:grid-cols-[16rem_1fr]">
        <aside class="p-4 lg:pt-20 lg:pl-8">
           <div class="space-y-4 rounded-2xl bg-white px-6 py-4 shadow-xl lg:sticky lg:top-36">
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
                <div @click="category()">Category</div>
            </div>
           </div>
        </aside>
        <div v-if="getProducts.filterproduct.length" class="grid grid-cols-2 gap-4 p-4 pt-5 sm:grid-cols-3 sm:p-6 lg:grid-cols-3 lg:p-8 xl:grid-cols-4 xl:gap-5 xl:p-10">
            <main v-for="p in getProducts.filterproduct" :key="p.id" class="card grid max-h-82 grid-rows-[50%_18%_32%] rounded-xl bg-white p-2 shadow-sm sm:max-h-90 lg:hover:bg-gray-50 lg:hover:shadow-lg xl:mb-8">
                <div class="">
                <img class="w-full rounded-xl h-full object-contain" :src="p.image" alt="">
                </div>
                <div class="px-2 pt-4">
                  <h1 class="text-sm line-clamp-2">{{ p.title }}</h1>
                </div>
                <div class="px-2">
                <h1 class="text-[rgb(235,69,8)] text-xl">${{ p.price }} <span class="text-gray-500 text-sm line-through">${{ (p.price * 1.2).toFixed(2) }}</span></h1>
                <router-link :to="`/items/${p.id}`"><button class="btn bg-green-500 text-white w-full py-1 rounded-xl mt-3 hover:bg-green-600 hover:text-gray-300">Add</button></router-link>
                </div>
            </main>
        </div>
        <div v-else class="grid h-96 place-items-center p-6 text-center">
          <h1 class="text-2xl">
            No Results 
            <i class="fa-regular fa-face-grin-tongue-squint"></i> <br> 
            <span class="text-lg">Please try another search.</span></h1>
        </div>
    </div>
    <div v-else class="flex h-screen w-full justify-center pt-12 text-2xl">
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
    getProducts.products.sort((firstProduct, secondProduct) =>
      firstProduct.title.localeCompare(secondProduct.title)
    )
  }
  function sortPrice(){
    getProducts.products.sort((firstProduct, secondProduct) =>
      firstProduct.price - secondProduct.price
    )
  }
  function category(){
    getProducts.products.sort((firstProduct, secondProduct) =>
      firstProduct.category.localeCompare(secondProduct.category)
    )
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
