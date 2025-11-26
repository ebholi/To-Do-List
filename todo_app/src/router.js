import { createRouter, createWebHistory } from "vue-router";
import HomePage from "./pages/Home.vue";
import TodoPage from "./pages/TodoPage.vue";

const routes = [
  { path: "/", component: HomePage },
  { path: "/todos", component: TodoPage },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
