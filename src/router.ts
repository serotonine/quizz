import { createRouter, createWebHistory, type Router } from "vue-router";

const router: Router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      name: "home",
      path: "/",
      component: () => import("./components/Home.vue"),
    },
    {
      name: "quizz",
      path: "/quizz/:id",
      component: () => import("./components/Quizz.vue"),
    },
    {
      name: "login",
      path: "/login",
      component: () => import("./components/Login.vue"),
    },
    {
      name: "register",
      path: "/register",
      component: () => import("./components/Register.vue"),
    },
     {
      name: "account",
      path: "/account",
      component: () => import("./components/Account.vue"),
    },

    {
      path: "/:404(.*)",
      component: () => import("./components/QuatreCentQuatre.vue"),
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
