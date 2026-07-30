<template>
    <div class="fixed z-50 w-full bg-blue-950 px-4 py-1 text-center text-xs text-white sm:text-sm">
      <h1>Choem Vannin +855 71 980 8178</h1>
    </div>
  <main class="fixed top-6 z-40 w-full text-white sm:top-7">
    <div class="grid grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3 sm:px-6 lg:grid-cols-[24%_76%] lg:gap-0 lg:py-5">
        <div class="logo flex items-center justify-start text-2xl sm:text-3xl lg:justify-end">
            <div class="mr-3 text-xl lg:hidden">
                <i class="fa-solid fa-bars"></i>
            </div>
            <i class="fa-brands fa-neos"></i>
            <h1 class="select-none">inStore</h1>
        </div>
        <div class="col-span-2 grid grid-cols-[1fr_auto] items-center gap-4 sm:col-span-1 lg:grid-cols-[70%_30%] lg:gap-0">
            <div class="search relative">
                <input v-model="productSearch.search" class="bg-white text-black outline-0 w-full px-4 py-2 rounded-lg" type="text" placeholder="Search in NINSTORE">
                <!-- search button -->
                <router-link to="/all/products"><button class="absolute bottom-1 right-3 text-white bg-[rgb(218,22,8)] px-3 py-1 rounded-xl"><i class="fa-solid fa-magnifying-glass"></i></button></router-link>
            </div>
            <div class="sidebar">
                <ul class="flex justify-end lg:ml-10 lg:justify-start">
                    <li class="flex w-20 items-center justify-between text-2xl sm:text-3xl lg:w-50 lg:justify-around">
                        <!-- cart -->
                         <router-link to="/cart">
                            <a href="" class="relative">
                                <i class="fa-solid fa-cart-shopping"></i>
                                <h3 class="absolute xl:bottom-5 xs:bottom-3 xl:left-5 xs:left-3 text-xs font-bold bg-white w-6 h-6 text-[rgb(218,22,8)] rounded-full flex justify-center items-center">
                                    {{ cartCount.countCart}}
                                </h3>
                            </a>
                         </router-link>
                        
                        <!-- login -->
                        <router-link to="/login"><a href=""><i class="fa-solid fa-circle-user xl:text-4xl"></i></a></router-link>
                        <!-- change background -->
                        <a @click.prevent="switchBg()" href="" class="hidden lg:block"><i class="fa-solid fa-moon text-4xl"></i></a>
                    </li>
                </ul>
            </div>
        </div>
    </div>
    <!-- menu bar -->
    <div class="hidden lg:block">
        <ul class="flex justify-center">
            <li class="flex justify-evenly w-150 pb-3 text-md font-medium">
                <router-link to="/all/products"><a class="hover:text-gray-300" href="">All Products</a></router-link>
                <router-link to="/all/products"><a class="hover:text-gray-300" href="">Electronics</a></router-link>
                <router-link to="/all/products"><a class="hover:text-gray-300" href="">Accessory</a></router-link>
                <router-link to="/all/products"><a class="hover:text-gray-300" href="">Products Brand</a></router-link>
                <router-link to="/all/products"><a class="hover:text-gray-300" href="">Location Store</a></router-link>
            </li>
        </ul>
    </div>
  </main>
  <div class="h-22 sm:h-23 lg:h-36"></div>
</template>

<script setup>
import cartStore from '../../store/CartStore';
import productStore from '../../store/Products';

const productSearch=productStore();
const cartCount=cartStore();
function switchBg(){
    alert("Coming Soon...")
}
</script>

<style scoped>
  main{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    background: linear-gradient(to right,rgb(235,69,8) 50%, rgb(214, 28, 15));
    font-family: Arial, Helvetica, sans-serif;
  }
</style>
