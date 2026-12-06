import { createRouter, createWebHistory, type Router } from "vue-router";
// Stores.
import { useAuthStore } from "@/stores/authStore";



const router: Router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      name: "home",
      path: "/",
      component: () => import("@/pages/HomePage.vue"),
    },
    {
      name: "quizz",
      path: "/quizz/:id",
      component: () => import("@/pages/QuizzPage.vue"),
    },
    {
      name: "login",
      path: "/login",
      component: () => import("@/pages/LoginPage.vue"),
      beforeEnter: async (to,from)=> {
       const authStore = useAuthStore();
      await authStore.authReady;
       if(authStore.user){
          return { name: "home" };

        }
      }
    },
    {
      name: "register",
      path: "/register",
      component: () => import("@/pages/RegisterPage.vue"),
    },
    {
      name: "account",
      path: "/account",
      component: () => import("@/pages/AccountPage.vue"),
      beforeEnter: async (to,from)=> {
       const authStore = useAuthStore();
      await authStore.authReady;
       if(!authStore.user){
          return { name: "home" };
        }
      }
    },
    {
      path: "/:404(.*)",
      component: () => import("@/pages/QuatreCentQuatrePage.vue"),
    },
  ],
});
// Navigation guards.
// router.beforeEach((to, _, next) => {
//   if (to.meta.requireAuth && !store.getters.isAuthenticated) {
//     next("/login");
//   } else if (to.meta.requireUnAuth && store.getters.isAuthenticated) {
//     next("/coaches");
//   } else {
//     next();
//   }
// });
export default router;
