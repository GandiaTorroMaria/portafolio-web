import Home from "@/pages/home/Home.vue";
import { createRouter, createWebHashHistory } from "vue-router";
import Galeria from "@/pages/galeria/Galeria.vue";



export const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      path: '/galeria',
      name: 'galeria',
      component: Galeria
    },

    //Meter todas las rutas aquí en medio

    {
      path: '/:patchMatch(.*)',
      redirect: '/'
    }
  ]
})