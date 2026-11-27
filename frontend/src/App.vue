<script setup>
import { RouterView } from 'vue-router'
import AppNavigation from './components/AppNavigation.vue'
</script>

<template>
  <AppNavigation />

  <main class="container">
    <RouterView />
  </main>

  <footer class="app-footer">
    CIS 3339 | Student Management System
  </footer>
</template>