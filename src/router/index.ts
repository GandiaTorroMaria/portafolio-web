

import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../pages/home/Home.vue'),
    },
    {
      path: '/galeria',
      name: 'galeria',
      component: () => import('../pages/galeria/Galeria.vue'),
    },
    {
      path: '/comingsoon',
      name: 'comingsoon',
      component: () => import('../pages/Comingsoon/Comingsoon.vue'),
    },
    {
      path: '/escritos',
      name: 'escritos',
      component: () => import('../pages/Escritos/Escritos.vue'),
    },
  ],
  scrollBehavior(to) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0 }
  },
})

export default router