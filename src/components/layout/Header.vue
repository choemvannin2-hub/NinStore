<template>
  <header>
    <div class="fixed inset-x-0 top-0 z-50 bg-blue-950 px-4 py-1 text-center text-xs text-white sm:text-sm">
      Choem Vannin +855 71 980 8178
    </div>
    <div class="fixed inset-x-0 top-6 z-40 text-white sm:top-7">
      <MobileNav />
      <DesktopNav />
    </div>
    <div class="h-22 sm:h-23 md:h-36"></div>
  </header>
</template>

<script setup>
import DesktopNav from './DesktopNav.vue'
import MobileNav from './MobileNav.vue'
</script>
