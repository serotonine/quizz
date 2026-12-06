<script setup lang="ts">
import { computed } from "vue";
import { type User } from "@/composables/interfaces";
import { getInitials } from "@/composables/strings-utils";
const props = defineProps<{ user: User }>();
const bgImg = computed(() =>
  props.user.photoURL ? `url(${props.user.photoURL})` : "none",
);
const profileClass = [
  "profile",
  "rounded-full",
  "bg-emerald-600",
  "hover:bg-emerald-400",
  "focus:bg-emerald-400",
  "border",
  "border-slate-200",
  "aspect-square",
  "min-w-10",
  "h-auto",
  "text-center",
  "flex",
  "items-center",
  "justify-center",
  "cursor-pointer"
];
</script>

<template>
  <div :class="profileClass">
    <router-link :to="{ name: 'account' }">
      <span :class="['profile_initials' ,'text-white', {'sr-only': user.photoURL } ]">{{
        getInitials(user.name)
      }}</span>
    </router-link>
  </div>
</template>

<style scoped>
.profile {
  background-image: v-bind(bgImg);
  background-repeat: none;
  background-position: center;
  background-size: cover;
  a{
    display: inline-block;
    width: 100%;
    height: 100%;
  }
}
.profile_initials {
}
</style>
