<template>
      <!-- PAGE CONTENT -->
  <main class="">

    <!-- CAROUSEL -->
    <div class="relative overflow-hidden w-full">

      <!-- SLIDES -->
      <div
        class="flex transition-transform duration-700 ease-in-out"
        :style="{ transform: `translateX(-${index * 100}%)` }"
      >
        <div
          v-for="(img, i) in slides"
          :key="i"
          class="w-full shrink-0"
        >
          <img
            :src="img"
            class="h-52 w-full object-cover sm:h-64 md:h-96"
          />
        </div>
      </div>

      <!-- LEFT -->
      <button
        @click="prev"
        class="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full"
      >
        ‹
      </button>

      <!-- RIGHT -->
      <button
        @click="next"
        class="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 text-white px-3 py-2 rounded-full"
      >
        ›
      </button>
    </div>
  </main>
</template>

<script setup>
  import { ref, onMounted, onUnmounted } from 'vue'
  import accessory from '../assets/images/accessory.png'
  import electronics from '../assets/images/Electronics-Web.jpg'
  
const slides = ref([
  accessory,
  electronics
])
const index = ref(0)

function next() {
  index.value = (index.value + 1) % slides.value.length
}

function prev() {
  index.value =
    index.value === 0 ? slides.value.length - 1 : index.value - 1
}

/* AUTO PLAY */
let timer

onMounted(() => {
  timer = setInterval(() => {
    next()
  }, 3000)
})

onUnmounted(() => {
  clearInterval(timer)
})
</script>

<style scoped>
  
</style>
