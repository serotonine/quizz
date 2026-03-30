<template>
  <div class="border-2 border-slate-600 p-4 w-5xl mx-auto">
    <section class="header mb-2">{{ displayCount }}</section>
    <hr class="mb-3" />
    <section v-if="count.value < quizzLg.value" class="border-2 border-slate-600 p-4 w-5xl mx-auto">
      <h4>{{ currentQuestion?.question }}</h4>
      <div v-for="question in currentQuestion?.qcm" :key="question.id" >
        <input
        @change="validation"
      type="radio"
      name="question"
      :id="question.id"
      :value="question.id"
      >
      <label :for="question.id" class="pl-1">{{question.text}}</label>
      </div>
    </section>
  </div>
</template>
<script lang="ts">
import { onMounted, ref, computed } from "vue";
import { type QuizzItem } from "././composables/interfaces.ts";
export default {
  props: ["currentQuizz"],
  setup(props, context, emit) {
    const count = ref<number>(0);
    const results = new Map();
    const quizzLg = computed(() => props.currentQuizz ? props.currentQuizz.length : 0 );
    const displayCount = computed(() => `${count.value}/${quizzLg.value}`);
    const currentQuestion = computed<QuizzItem>(() => props.currentQuizz ? props.currentQuizz[count.value] : null );
    const validation = function(event:Event):void{
     
      
      // Store response.
      const responseId:EventTarget = event?.target?.id;
      results.set(currentQuestion.value.id, Number(responseId));
      console.log("results", results);
       // Increment.
      if(count.value < quizzLg.value){
        count.value++;
      }
    }
    onMounted(() => {});
    return {
      count,
      results,
      quizzLg,
      displayCount,
      currentQuestion,
      validation,
    };
  },
};
</script>
