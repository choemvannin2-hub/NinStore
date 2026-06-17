<template>
  <main v-if="cartstore.cart.length" class="bg-gray-100">
    <!-- back to home page  -->
    <div class="bg-gray-300 w-full py-3 ps-30">
      <router-link to="/" class="text-[rgb(218,22,8)]">Home > </router-link> 
      <a href="" class="text-[rgb(218,22,8)]">Shopping Cart</a>
    </div>
    <div class="flex justify-center">
      <div class="w-[78%]">
        <h1 class="text-2xl text-gray-900 py-7">Your Shopping Cart</h1>
        <!-- Cart items -->
         <div class="">
          <!-- XL Screen Table -->
          <table class="w-full shadow-lg xl:grid xs:hidden">
            <thead>
              <tr class="bg-gray-100 text-gray-600 grid grid-cols-[30%_15%_20%_15%_20%]">
                <th class="p-2">PRODUCT</th>
                <th class="p-2">PRICE</th>
                <th class="p-2">QUANTITY</th>
                <th class="p-2">TOTAL</th>
                <th class="p-2">ACTION</th>
              </tr>
            </thead>
            <!-- body table -->
            <tbody class="[&_td]:text-center [&_td]:align-middle">
              <tr
                v-for="product in cartstore.cart"
                :key="product.id"
                class="grid grid-cols-[30%_15%_20%_15%_20%] bg-white mb-1"
              >
                <td class="w-90 py-2 px-24">
                  <section class="flex justify-center">
                    <img
                      class="w-full h-full object-contain"
                      :src="product.image"
                      alt=""
                    />
                  </section>
                </td>

                <td class="p-2 flex justify-center items-center">
                  <p class="text-xl">${{ product.price.toFixed(2) }}</p>
                </td>

                <td class="p-2 flex justify-center items-center">
                  <section class="border border-gray-400 w-35 p-3 rounded-lg flex justify-around text-xl">
                    <button @click="cartstore.decreaseQty(product.id)">-</button>
                    <span>{{ product.qty }}</span>
                    <button @click="cartstore.increaseQty(product.id)">+</button>
                  </section>
                </td>

                <td class="p-2 flex justify-center items-center">
                  <p class="text-xl">
                    ${{ (product.price * product.qty).toFixed(2) }}
                  </p>
                </td>

                <td class="flex justify-center items-center space-x-8">
                  <router-link :to="`/items/${product.id}`">
                  <button
                    class="w-20 h-7 rounded-xl bg-green-600 text-white hover:bg-green-800 transition-all"
                  >
                    View
                  </button>
                  </router-link>

                  <button @click="cartstore.deleteProduct(product.id)">
                    <i class="fa-solid fa-trash text-red-600 text-2xl"></i>
                  </button>
                </td>
              </tr>
            </tbody> 
          </table>
          <!-- SM Screen Table -->
           <table class="w-full shadow-lg xl:hidden xs:grid">
            <thead>

            </thead>
            <tbody>
              <tr v-for="product in cartstore.cart"
                :key="product.id">
                <td class=" grid w-full px-26 py-12 justify-center text-center ">
                  <section class="flex justify-center">
                    <img
                      class=" h-full object-contain"
                      :src="product.image"
                      alt=""
                    />
                  </section>

                  <section class="p-4 grid justify-center gap-y-3 ">
                    <p class="text-xl">${{ product.price.toFixed(2) }}</p>
  
                    <section class="border border-gray-400 w-30 p-3 rounded-lg flex justify-around text-xl">
                      <button @click="cartstore.decreaseQty(product.id)">-</button>
                      <span>{{ product.qty }}</span>
                      <button @click="cartstore.increaseQty(product.id)">+</button>
                    </section>
  
                    <section class="flex justify-center">
                      <button @click="cartstore.deleteProduct(product.id)">
                        <i class="fa-solid fa-trash text-red-600 text-4xl"></i>
                      </button>
                    </section>
                  </section>
                </td>
              </tr>
            </tbody>
           </table>
          <!-- pay -->
          <section class="flex justify-end p-12 space-x-4">
            <h1 class="xl:text-2xl xs:text-xl">Subtotal:</h1>
            <h1 class="xl:text-2xl xs:text-xl">${{ subtotal.toFixed(2) }}</h1>
          </section>
          <!-- button -->
          <section class="flex justify-end space-x-6 xl:pe-12 pb-12 xs:pe-0">
            <router-link to="/">
              <button class="border-2 border-[rgb(220,71,7)] text-[rgb(220,71,7)] px-18 py-2 rounded-xl hover:bg-[rgb(220,71,7)] hover:text-white transition-all">Continue Shopping</button>
            </router-link>
            <button @click="payment()" class="bg-[rgb(220,71,7)] px-24 py-2 text-white rounded-xl hover:bg-[rgb(185,59,4)] transition-all">Checkout</button>
          </section>
         </div>
      </div>
    </div>
  </main>
  <!-- if cart empty -->
  <main v-else>
    <div class="bg-gray-300 w-full py-3 ps-30">
      <router-link to="/"><a href="" class="text-[rgb(218,22,8)]">Home > </a></router-link> 
      <a href="" class="text-[rgb(218,22,8)]">Shopping Cart</a>
    </div>
    <div class="flex justify-center">
      <div class="w-[78%]">
        <h1 class="text-2xl text-gray-900 py-7">Your Shopping Cart</h1>
        <div class="w-full pt-30 pb-20 grid justify-center items-center">
          <i class="fa-solid fa-cart-shopping text-[rgb(220,71,7)] text-9xl"></i>
        </div>
        <div class="grid justify-center pb-12 space-y-4">
          <h1 class="text-xl">Your cart is empty.</h1>
          <router-link to="/">
            <button class="px-6 py-2 rounded-xl bg-[rgb(220,71,7)] text-white hover:bg-[rgb(189,60,5)] transition-all">Continue Shopping</button>
          </router-link>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { computed } from 'vue'
import cartStore from '../store/CartStore'

const cartstore = cartStore()

const subtotal = computed(() => {
  return cartstore.cart.reduce((sum, product) => {
    return sum + product.price * product.qty
  }, 0)
})

function payment(){
  alert("unvailable button.")
}
</script>

<style scoped>
  
</style>