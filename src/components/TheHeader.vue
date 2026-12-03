<script setup lang="ts">
import { MessageCircleQuestionMark } from '@lucide/vue';
// import { ref } from 'vue'

// defineProps<{ msg: string }>()

// const count = ref(0)
</script>

<template>
  <header class="bg-slate-100 w-full">
    <div class="container mx-auto py-4 lg:px-4 flex items-center justify-between gap-2">
      <h1 class="flex items-center gap-2"><message-circle-question-mark :size="28"></message-circle-question-mark><router-link  :to="{name:'home'}">Quizz</router-link></h1>
     <div class="flex items-center gap-2">
        <router-link v-if=true :to="{name:'login'}"><h6>Login</h6></router-link>
        <router-link v-if=true :to="{name:'account'}"><h6>Account</h6></router-link>
     </div>
    </div>
  </header>
  </template>

