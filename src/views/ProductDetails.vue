<template>
  <main class="">
    <div class="w-full bg-gray-300 px-4 py-3 sm:px-6 lg:px-30">
      <router-link to="/"><a href="" class="text-[rgb(218,22,8)]">Home > </a></router-link> 
      <a href="" class="text-[rgb(218,22,8)]">Item Details</a>
    </div>
    <div v-if="orderProduct.currentProduct" class="flex justify-center">
      <div class="grid w-full max-w-7xl gap-8 px-4 py-8 sm:px-6 md:grid-cols-2 md:gap-12 md:py-12 lg:px-8">
        <img class="mx-auto max-h-96 w-full object-contain" :src="orderProduct.currentProduct.image" alt="">
        <!-- order details -->
        <div class="order space-y-3">
          <h1 class="text-2xl text-gray-900 sm:text-3xl">{{ orderProduct.currentProduct.title }}</h1>
          <p class="text-sm text-gray-500">{{ orderProduct.currentProduct.description }}</p>
          <h1 class="text-3xl text-[rgb(218,22,8)]">${{ orderProduct.currentProduct.price }}</h1>
          <p>Availablity: <span class="text-blue-600">In Stock</span></p>
          <hr class="text-gray-300">
          <h1>Quantity</h1>
          <!-- Quantity button -->
          <div class="btn border border-gray-400 w-35 p-3 rounded-lg flex justify-around text-xl">
              <button @click="product_qty > 1 && product_qty--" class="select-none">-</button>
              <span class="select-none">{{ product_qty }}</span>
              <button @click="product_qty++" class="select-none">+</button>
          </div>
          <!-- Payment Button -->
           <div class="flex flex-col gap-4 py-8 sm:flex-row sm:gap-6">
            <!-- add to cart button -->
              <button @click="cartstore.addToCard(orderProduct.currentProduct, product_qty)" 
              :class="cartstore.cart.length > 0 ?`cart_btn w-full px-8 py-2 border-2 border-green-500 bg-green-500 rounded-lg text-[rgba(255,255,255,0.9)] font-medium select-none sm:w-auto`
              : `cart_btn w-full px-8 py-2 border-2 border-[rgb(218,22,8)] rounded-lg text-[rgba(225,34,20,0.78)] hover:bg-gray-100 font-medium select-none sm:w-auto`"
              >

                <i class="fa-solid fa-cart-plus"></i> Add to cart

              </button>
              
              <!-- payment now -->
              <button @click="payment()" class="pay_btn w-full px-8 py-2 bg-[rgb(218,22,8)] rounded-lg text-white font-medium border-2 border-[rgb(218,22,8)] hover:bg-[rgba(169,15,4,0.9)] select-none sm:w-auto">
                <i class="fa-regular fa-credit-card"></i> Buy now
              </button>
           </div>
        </div>
        <div class="col-span-full mt-0 flex w-full flex-wrap items-center gap-4 pb-4 text-xl md:mt-5 md:w-60 md:justify-evenly md:pb-10">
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
import { useToast } from 'vue-toastification'
// import func from '../../vue-temp/vue-editor-bridge';

  const orderProduct=productStore();
  const route=useRoute();
  const cartstore=cartStore();
  const toast = useToast();
  
  onMounted(()=>{
    orderProduct.fetchProductByID(route.params.id)
  })


  let product_qty=ref(1)

  function payment(){
    // alert("Not Yet!")
    toast.warning("Button Not Finished Yet!")
  }
</script>

<style scoped>
  .cart_btn, .pay_btn{
    transition: all 0.2s ease;
  }
</style>
