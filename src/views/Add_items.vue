<template>
  <main class="">
    <div class="bg-gray-300 w-full py-3 ps-30">
      <router-link to="/"><a href="" class="text-[rgb(218,22,8)]">Home > </a></router-link> 
      <a href="" class="text-[rgb(218,22,8)]">Item Details</a>
    </div>
    <div v-if="orderProduct.currentProduct" class="flex justify-center">
      <div class="w-[78%] py-12 grid grid-cols-[40%_60%] gap-x-20">
        <img :src="orderProduct.currentProduct.image" alt="">
        <!-- order details -->
        <div class="order space-y-3">
          <h1 class="text-3xl text-gray-900">{{ orderProduct.currentProduct.title }}</h1>
          <p class="text-sm text-gray-500">{{ orderProduct.currentProduct.description }}</p>
          <h1 class="text-3xl text-[rgb(218,22,8)]">${{ orderProduct.currentProduct.price }}</h1>
          <p>Availablity: <span class="text-blue-600">In Stock</span></p>
          <hr class="text-gray-300">
          <h1>Quantity</h1>
          <!-- Quantity button -->
          <div class="btn border border-gray-400 w-35 p-3 rounded-lg flex justify-around text-xl">
              <button @click="product_qty--" class="select-none">-</button>
              <span class="select-none">{{ product_qty }}</span>
              <button @click="product_qty++" class="select-none">+</button>
          </div>
          <!-- Payment Button -->
           <div class="xl:space-x-12 xs:space-x-0 xl:space-y-0 xs:space-y-4 py-8">
            <!-- add to cart button -->
              <button @click="cartstore.addToCard(orderProduct.currentProduct, product_qty)" class="cart_btn px-12 py-2 border-2 border-[rgb(218,22,8)] rounded-lg text-[rgba(225,34,20,0.78)] font-medium hover:bg-[rgb(218,22,8)] hover:text-white select-none">
                Add to cart
              </button>
              
              <!-- payment now -->
              <button @click="payment()" class="pay_btn xl:px-14 xs:px-15 py-2 bg-[rgb(218,22,8)] rounded-lg text-white font-medium border-2 border-[rgb(218,22,8)] hover:bg-[rgba(169,15,4,0.9)] select-none">
                Buy now
              </button>
           </div>
        </div>
        <div class="mt-5 pb-10 flex w-60 justify-evenly text-xl">
          <h1 class="">Contact us : </h1>
          <a href=""><i class="fa-brands fa-facebook"></i></a>
          <a href=""><i class="fa-brands fa-facebook-messenger"></i></a>
          <a href=""><i class="fa-brands fa-telegram"></i></a>
          <a href=""><i class="fa-brands fa-instagram"></i></a>
        </div>
      </div>
    </div>
    <div v-else class=" flex w-screen h-screen justify-center items-center">Loading...</div>
  </main>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import productStore from '../store/Products'
import { useRoute } from 'vue-router';
import cartStore from '../store/CartStore';

  const orderProduct=productStore();
  const route=useRoute()
  const cartstore=cartStore();
  
  onMounted(()=>{
    orderProduct.fetchProductByID(route.params.id)
  })


  let product_qty=ref(1)

  function payment(){
    alert("Not Yet!")
  }
</script>

<style scoped>
  .cart_btn, .pay_btn{
    transition: all 0.2s ease;
  }
</style>