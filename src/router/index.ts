import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'ViewingManage',
      component: () => import('../views/Viewing/ViewingManage.vue'),
    },
  ],
});

export default router;
