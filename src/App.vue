<template>
  <NavBar />
  <main class="max-w-4xl mx-auto px-6 py-8">
    <RouterView />
  </main>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
</script>