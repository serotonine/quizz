<script setup lang="ts">
import type { PropType } from "vue";
import type { QuizzItem } from "@/composables/interfaces";

const props = defineProps({
  quizzList: {
      type: Array as PropType<{ id: string; title: string; data: any[] }[]>,
      required: true,
    },
    currentQuizz: {
      type: Array as PropType<QuizzItem[]>,
      required: false,
    },

});
const emits = defineEmits(['set-current-quizz']);

</script>

<template>
  <h3>Choose a quizz</h3>
  <div class="flex gap-2 border-2 border-slate-600 p-4 w-5xl mx-auto">
    <button
      type="button"
      v-for="quizz in quizzList"
      :key="quizz.id"
      @click="$emit('set-current-quizz', quizz.id)"
      class="h-12 rounded-md bg-sky-600 px-6 font-medium text-neutral-50 transition active:bg-sky-700 hover:bg-sky-700 cursor-pointer"
    >
      {{ quizz.title }}
    </button>
  </div>
</template>
