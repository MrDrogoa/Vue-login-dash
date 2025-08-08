import { createRouter, createWebHistory } from "vue-router";
import FormViews from "../views/FormViews.vue";
import DashViews from "../views/DashViews.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/form",
      name: "form",
      component: FormViews,
    },
    {
      path: "/dash",
      name: "dash",
      component: DashViews,
    },
  ],
});

export default router;
