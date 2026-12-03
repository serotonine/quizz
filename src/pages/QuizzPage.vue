<template>
  <div class="container mx-auto py-4 lg:px-4">
    <section v-if="count < quizzLg" class="header mb-2">
      <p>{{ displayCount }}</p>
      <hr class="mb-3" />
    </section>

    <section
      v-if="count < quizzLg"
      class="border-2 border-slate-600 p-4 w-5xl mx-auto"
    >
      <h5>{{ count + 1 }} . {{ currentQuestion?.question }}</h5>
      <code
        v-if="currentQuestion?.code"
        class="bg-slate-300 p-1 whitespace-pre-line"
      >
        {{ currentQuestion?.code }}
      </code>
      <div
        v-for="question in currentQuestion?.qcm"
        :key="question.id"
        class="space-y-2.5"
      >
        <input
          @change="validation"
          type="radio"
          :name="'question' + currentQuestion?.id"
          :value="question.id"
        />
        <label :for="question.id" class="pl-1">{{ question.text }}</label>
      </div>
    </section>
    <section v-else>
      <h3>Score: {{ getResults.percentage }}%</h3>
      <h4>({{ quizzLg }} questions)</h4>
      <div>
        <div v-for="(response, index) in getResults.responses" :key="index">
          <h6>{{ index + 1 }}.{{ response.question }}</h6>
          <div v-if="response.incorrect" class="space-y-1">
            <p>
              <span
                ><svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="size-5 inline mr-1"
                >
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g
                    id="SVGRepo_tracerCarrier"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></g>
                  <g id="SVGRepo_iconCarrier">
                    <path
                      d="M3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12Z"
                      stroke="oklch(50.5% 0.213 27.518)"
                      stroke-width="2"
                    ></path>
                    <path
                      d="M9 9L15 15M15 9L9 15"
                      stroke="oklch(50.5% 0.213 27.518)"
                      stroke-width="2"
                      stroke-linecap="round"
                    ></path>
                  </g>
                </svg>
              </span>
              <span class="text-red-700">{{ response.incorrect }}</span>
            </p>
          </div>
          <div class="space-y-1">
            <p>
              <span
                ><svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  class="size-5 inline mr-1"
                >
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g
                    id="SVGRepo_tracerCarrier"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></g>
                  <g id="SVGRepo_iconCarrier">
                    <path
                      d="M16.5163 8.93451L11.0597 14.7023L8.0959 11.8984"
                      stroke="oklch(62.7% 0.194 149.214)"
                      stroke-width="2"
                    ></path>
                    <path
                      d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
                      stroke="oklch(62.7% 0.194 149.214)"
                      stroke-width="2"
                    ></path>
                  </g>
                </svg>
              </span>
              <span class="text-green-600">{{ response.correct }}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
import type { PropType } from "vue";
import { ref, computed } from "vue";
import {
  type QuizzItem,
  type QcmItem,
  type ResponseItem,
} from "../composables/interfaces.ts";
export default {
  props: {
    currentQuizz: {
      type: Array as PropType<QuizzItem[]>,
      required: true,
    },
  },

  setup(props) {
    const count = ref<number>(0);
    const answersMap = new Map();
    const quizzLg = computed(() =>
      props.currentQuizz ? props.currentQuizz.length : 0
    );
    console.log(quizzLg);

    const displayCount = computed(() => `${count.value}/${quizzLg.value}`);
    const currentQuestion = computed<QuizzItem>(
      () => props.currentQuizz[count.value]
    );
    const getResults = computed(() => {
      const quizz = props.currentQuizz;
      let goodResponses = 0;
      const responses = [];

      for (const [questionId, answerId] of answersMap) {
        const currentQ = quizz.find((q) => q.id === questionId);
        let correct = "";
        let incorrect = null;

        const question: string | undefined = currentQ?.question;

        const response: QcmItem | undefined = currentQ?.qcm.find(
          (r) => r.id === answerId
        );

        if (response?.correct) {
          correct = response.text;
          goodResponses++;
        } else {
          const goodResponse: QcmItem | undefined = currentQ?.qcm.find(
            (r) => r.correct === true
          );
          incorrect = response?.text;
          correct = goodResponse?.text ? goodResponse?.text : "";
        }

        responses.push({
          question,
          correct,
          incorrect,
        });
      }
      // Sort the wrong response at the top.
      responses.sort((a, b) => {
        const _a = a.incorrect ? 1 : 0;
        const _b = b.incorrect ? 1 : 0;
        return _b - _a;
      });
      // Percentage good responses.
      const percentage = Math.floor((goodResponses / quizzLg.value) * 100);
      return {
        percentage,
        responses,
      };
    });

    const validation = function (event: Event): void {
      //if(waitALitle){waitALitle.clearTimeOut()}
      // Store response.
      const target = event.target as HTMLInputElement;
      answersMap.set(currentQuestion?.value.id, Number(target.value));
      // Increment.
      setTimeout(() => {
        if (count.value < quizzLg.value) {
          count.value++;
        }
        target.checked = false;
      }, 1000);
    };
    return {
      count,
      answersMap,
      quizzLg,
      displayCount,
      currentQuestion,
      validation,
      getResults,
    };
  },
};
</script>
