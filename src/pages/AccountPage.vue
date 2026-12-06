<script setup lang="ts">
import { useAuthStore } from "@/stores/authStore";
import { storeToRefs } from "pinia";
import { type Score } from "@/composables/interfaces";
import type { Timestamp } from "firebase/firestore";
const { user } = storeToRefs(useAuthStore());
// methods.
const humanDate = (firestoneDate: Timestamp): string =>
  firestoneDate
    .toDate()
    .toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" });
//// Sort
// TODO
const SortByDate = ()=> {}
// Templating.
const scoreBase = ["font-mono", "p-1", "grid", "grid-cols-[1fr_2fr_1fr]"];
const scoreClass = [...scoreBase, "odd:bg-gray-50", "even:bg-gray-100"];
</script>

<template>
  <h2>{{ user?.name }}</h2>
  <section>
    <h3>Scores</h3>
    <div v-if="user?.scores?.length">
      <ul>
        <li :class="scoreBase">
           <a href="#" @click.prevent="SortByDate" class="hover:underline"><small>Date</small></a>
          <a href="#" @click.prevent="SortByDate" class="hover:underline"><small>quizz</small></a>
          <a href="#" @click.prevent="SortByDate" class="text-right hover:underline"><small>Score</small></a>
        </li>
        <li
          v-for="(score, index) in user.scores"
          :key="score.title"
          :class="scoreClass"
        >
          <p>{{ humanDate(score.date) }}</p>
          <p>{{ score.title }}</p>
          <p class="text-right">{{ score.score }}%</p>
        </li>
      </ul>
    </div>
    <div v-else><p>No score registrered now.</p></div>
  </section>
</template>
