<script setup lang="ts">
// import { ref } from 'vue'

// defineProps<{ msg: string }>()

// const count = ref(0)
</script>

<template>
  <header class="bg-slate-100 w-full">
    <div class="container mx-auto py-4 lg:px-4">
      <router-link  to="/"><h1>Quizz</h1></router-link>
      <router-link v-if=true to="/login"><h6>Login</h6></router-link>
      <router-link v-if=false to="/account"><h6>Account</h6></router-link>
    </div>
  </header>
  </template>

