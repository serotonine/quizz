<script setup lang="ts">
import { ref } from "vue";
// Quizz data.
import js from "./assets/quizz/js.json";
import drupal from "./assets/quizz/drupal.json";
import drupalmodules from "./assets/quizz/drupal_modules.json";
import htmlcss from "./assets/quizz/html_css.json";
import jquery from "./assets/quizz/jquery.json";
// Mixins.
import { shuffle } from "./composables/arrays-utils.ts";
import { type QuizzItem } from "./composables/interfaces.ts";
// Components.
import TheHeader from "@/components/TheHeader.vue";
import { useRouter } from "vue-router";

const router = useRouter();
const quizzList = [
  {
    id: "js",
    title: "Javascript",
    data: js.quizz as [],
  },
  {
    id: "drupal",
    title: "Drupal",
    data: drupal.quizz as [],
  },
  {
    id: "drupalmodules",
    title: "Drupal Layout Builder & Views",
    data: drupalmodules.quizz as [],
  },
  {
    id: "htmlcss",
    title: "Html & css",
    data: htmlcss.quizz as [],
  },
  {
    id: "jquery",
    title: "JQuery",
    data: jquery.quizz as [],
  },
];

// Reactive.
const currentQuizz = ref<QuizzItem[]>([]);

// Populate currentQuizz and go to Quizz.vue.
function setCurrentQuizz(id: string) {
  const choosenQuizz = quizzList.find((e) => e.id === id);
  if (!choosenQuizz) {
    throw new Error("Wrong choice.");
  }
  currentQuizz.value = shuffle(choosenQuizz.data).slice(0, 20);
  // TODO: set in localStorage to get preserve data on reload.
  router.push(`quizz/${choosenQuizz.title}`);
}
</script>

<template>
  <TheHeader />
  <main class="container mx-auto py-10">
    <RouterView v-slot="{ Component }">
      <component
        :is="Component"
        :quizz-list="quizzList"
        :current-quizz="currentQuizz"
        @set-current-quizz="setCurrentQuizz"
      />
    </RouterView>
  </main>
</template>
