<template>
  <nav class="hidden bg-gradient-to-r from-[rgb(235,69,8)] to-[rgb(214,28,15)] md:block">
    <div class="grid grid-cols-[24%_76%] items-center px-6 py-4 lg:px-8 lg:py-5">
      <router-link to="/" class="flex items-center justify-end text-3xl">
        <i class="fa-brands fa-neos"></i>
        <span class="select-none">inStore</span>
      </router-link>

      <div class="grid grid-cols-[1fr_auto] items-center gap-6 pl-8">
        <div class="relative">
          <input v-model="productSearch.search" class="w-full rounded-lg bg-white px-4 py-2 text-black outline-none" type="search" placeholder="Search in NINSTORE">
          <router-link to="/all/products" class="absolute bottom-1 right-1 rounded-md bg-[rgb(218,22,8)] px-3 py-1 text-white">
            <i class="fa-solid fa-magnifying-glass"></i>
          </router-link>
        </div>

        <div class="flex items-center gap-6 text-2xl lg:gap-8 lg:text-3xl">
          <router-link to="/cart" class="relative" aria-label="Shopping cart">
            <i class="fa-solid fa-cart-shopping"></i>
            <span class="absolute -right-3 -top-2 grid size-5 place-items-center rounded-full bg-white text-xs font-bold text-[rgb(218,22,8)]">{{ cartCount.countCart }}</span>
          </router-link>
          <router-link to="/login" aria-label="Account"><i class="fa-solid fa-circle-user"></i></router-link>
          <button class="hidden lg:block" type="button" aria-label="Change theme" @click="switchBg"><i class="fa-solid fa-moon text-4xl"></i></button>
        </div>
      </div>
    </div>

    <ul class="mx-auto flex max-w-3xl items-center justify-between px-6 pb-3 text-sm font-medium lg:text-base">
      <li v-for="item in menuItems" :key="item.label"><router-link :to="item.to" class="transition-colors hover:text-gray-200">{{ item.label }}</router-link></li>
    </ul>
  </nav>
</template>

<script setup>
import cartStore from '../../store/CartStore'
import productStore from '../../store/Products'

const productSearch = productStore()
const cartCount = cartStore()
const menuItems = [
  { label: 'All Products', to: '/all/products' },
  { label: 'Electronics', to: '/all/products' },
  { label: 'Accessory', to: '/all/products' },
  { label: 'Products Brand', to: '/all/products' },
  { label: 'Location Store', to: '/all/products' },
]

function switchBg() {
  alert('Coming Soon...')
}
</script>
