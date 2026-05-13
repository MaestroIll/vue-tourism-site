import { createRouter, createWebHistory } from 'vue-router'

import Home from '../views/Home.vue'
import TourDetails from '../views/TourDetails.vue'

const routes = [
  {
    path: '/',
    component: Home
  },

  {
    path: '/tour/:id',
    component: TourDetails
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router