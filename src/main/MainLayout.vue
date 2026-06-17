<template>
  <main>
    <Header/>
    <router-view/>
    <Footer/>
  </main>
</template>

<script setup>
import Footer from '../components/layout/Footer.vue';
import Header from '../components/layout/Header.vue';
  
</script>

<style scoped>
  
</style>