import TripDetailView from '../views/TripDetailView.vue'
import TripsView from '../views/TripsView.vue'
import BucketListView from '../views/BucketListView.vue'
import HomeView from '../views/HomeView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/trips', component: TripsView },
    { path: '/trips/:id', component: TripDetailView },
    { path: '/bucket-list', component: BucketListView },
  ]
})
export default router