<template>
    <div class="w-screen z-51 fixed bg-blue-950 text-white py-1 flex justify-center items-center">
      <h1>Choem Vannin 14/06/2026</h1>
    </div>
  <main class="text-white w-screen fixed z-50 top-8">
    <div class="grid xl:grid-rows-1 xl:grid-cols-[24%_76%] xs:grid-rows-2 xl:py-5 xs:py-3 items-center">
        <div class="logo text-3xl xs:text-2xl flex xl:justify-end px-6 xs:grid-cols-[100%] xs:justify-center">
            <div class="xl:hidden xs:block absolute left-8 text-xl">
                <i class="fa-solid fa-bars"></i>
            </div>
            <i class="fa-brands fa-neos"></i>
            <h1 class="select-none">inStore</h1>
        </div>
        <div class="grid xl:grid-cols-[70%_30%] xs:grid-cols-[85%_15%] xl:pt-0 xl:ps-0 xl:pe-0 xs:pt-2 xs:ps-15 xs:pe-10">
            <div class="search relative">
                <input v-model="productSearch.search" class="bg-white text-black outline-0 w-full px-4 py-2 rounded-lg" type="text" placeholder="Search in NINSTORE">
                <!-- search button -->
                <router-link to="/all/products"><button class="absolute bottom-1 right-3 text-white bg-[rgb(218,22,8)] px-3 py-1 rounded-xl"><i class="fa-solid fa-magnifying-glass"></i></button></router-link>
            </div>
            <div class="sidebar">
                <ul class="flex justify-start ms-10">
                    <li class="xl:text-3xl lg:text-3xl md:text-2xl xs:text-2xl w-50 flex xl:justify-around lg:justify-around md:justify-evenly xs:justify-between xl:space-x-0 xs:space-x-2">
                        <!-- cart -->
                         <router-link to="/cart">
                            <a href="../common/Add_to_Cart.vue" class="relative">
                                <i class="fa-solid fa-cart-shopping"></i>
                                <h3 class="absolute xl:bottom-5 xs:bottom-3 xl:left-5 xs:left-3 text-xs font-bold bg-white w-6 h-6 text-[rgb(218,22,8)] rounded-full flex justify-center items-center">
                                    {{ cartCount.countCart}}
                                </h3>
                            </a>
                         </router-link>
                        
                        <!-- login -->
                        <router-link to="/login"><a href=""><i class="fa-solid fa-circle-user xl:text-4xl"></i></a></router-link>
                        <!-- change background -->
                        <a @click="switchBg()" href="" class="xl:block lg:block md:hidden xs:hidden"><i class="fa-solid fa-moon text-4xl"></i></a>
                    </li>
                </ul>
            </div>
        </div>
    </div>
    <!-- menu bar -->
    <div class="xl:block lg:block md:hidden xs:hidden">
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
  <div class="pt-31">a</div>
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