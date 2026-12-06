<script setup lang="ts">
import { onMounted } from "vue";
import { useAuthStore } from "@/stores/authStore";
import { storeToRefs } from "pinia";
import { MessageCircleQuestionMark } from "@lucide/vue";
// Components.
import BaseProfilePicture from "./BaseProfilePicture.vue";

const authStore = useAuthStore();
const { user } = storeToRefs(authStore);
</script>

<template>
  <header class="bg-slate-100 w-full">
    <div
      class="container mx-auto py-4 lg:px-4 flex items-center justify-between gap-2"
    >
      <h1 class="flex items-center gap-2">
        <message-circle-question-mark :size="28"></message-circle-question-mark
        ><router-link :to="{ name: 'home' }">Quizz</router-link>
      </h1>
      <div class="flex items-center gap-2">
        <router-link v-if="!user" :to="{ name: 'login' }"
          ><h6>Login</h6></router-link
        >
        <button v-else class="btn" @click="authStore.githubLogout">Logout</button>
       <base-profile-picture  v-if="user"  :user="user"></base-profile-picture>
      </div>
    </div>
  </header>
</template>
