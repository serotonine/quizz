<script setup lang="ts">
import { useAuthStore } from "@/stores/authStore.ts";
const authStore = useAuthStore();

</script>

<template>
  <section class="text-center mx-auto">
    <h2>I guess you have one right?</h2>
    <button class="btn btn-submit" @click="authStore.githubLogin">Login with GitHub</button>
  </section>
</template>
