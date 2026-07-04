import { createRouter, createWebHistory } from 'vue-router'

import DashboardView from '@/views/DashboardView.vue'
import ProductListView from '@/views/ProductListView.vue'
import ProductFormView from '@/views/ProductFormView.vue'
import CategoryListView from '@/views/CategoryListView.vue'

const routes = [
  {
    path: '/',
    name: 'dashboard',
    component: DashboardView,
  },
  {
    path: '/products',
    name: 'products',
    component: ProductListView,
  },
  {
    path: '/products/create',
    name: 'products-create',
    component: ProductFormView,
  },
  {
    path: '/products/:id/edit',
    name: 'products-edit',
    component: ProductFormView,
  },
  {
    path: '/categories',
    name: 'categories',
    component: CategoryListView,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router