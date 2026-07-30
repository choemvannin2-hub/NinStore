<template>
  <nav class="relative bg-gradient-to-r from-[rgb(235,69,8)] to-[rgb(214,28,15)] md:hidden">
    <div class="flex items-center justify-between gap-3 px-4 py-3">
      <button
        class="grid size-10 place-items-center rounded-lg text-xl hover:bg-white/15"
        type="button"
        :aria-expanded="isOpen"
        @click="isOpen = !isOpen"
      >
        <i :class="isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'"></i>
      </button>

      <router-link to="/" class="flex items-center text-2xl" @click="isOpen = false">
        <i class="fa-brands fa-neos"></i>
        <span class="select-none">inStore</span>
      </router-link>

      <div class="flex items-center gap-4 text-2xl">
        <router-link to="/cart" class="relative" aria-label="Shopping cart">
          <i class="fa-solid fa-cart-shopping"></i>
          <span class="absolute -right-3 -top-2 grid size-5 place-items-center rounded-full bg-white text-xs font-bold text-[rgb(218,22,8)]">
            {{ cartCount.countCart }}
          </span>
        </router-link>
        <router-link to="/login" aria-label="Account"><i class="fa-solid fa-circle-user"></i></router-link>
      </div>
    </div>

    <div v-show="isOpen" id="mobile-navigation" class="border-t border-white/20 px-4 pb-4 pt-3 shadow-lg">
      <div class="relative mb-3">
        <input v-model="productSearch.search" class="w-full rounded-lg bg-white py-2 pl-4 pr-12 text-black outline-none" type="search" placeholder="Search in NINSTORE">
        <router-link to="/all/products" class="absolute bottom-1 right-1 rounded-md bg-[rgb(218,22,8)] px-3 py-1 text-white" @click="isOpen = false">
          <i class="fa-solid fa-magnifying-glass"></i>
        </router-link>
      </div>

      <ul class="divide-y divide-white/20">
        <li v-for="item in menuItems" :key="item.label">
          <router-link :to="item.to" class="block py-3 text-sm font-medium" @click="isOpen = false">{{ item.label }}</router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import cartStore from '../../store/CartStore'
import productStore from '../../store/Products'

const isOpen = ref(false)
const productSearch = productStore()
const cartCount = cartStore()
const menuItems = [
  { label: 'All Products', to: '/all/products' },
  { label: 'Electronics', to: '/all/products' },
  { label: 'Accessory', to: '/all/products' },
  { label: 'Products Brand', to: '/all/products' },
  { label: 'Location Store', to: '/all/products' },
]
</script>
