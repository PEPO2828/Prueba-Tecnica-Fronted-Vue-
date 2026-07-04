<script setup>
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'

import { useProductStore } from '@/stores/productStore'
import { useCategoryStore } from '@/stores/categoryStore'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import AlertMessage from '@/components/AlertMessage.vue'

const productStore = useProductStore()
const categoryStore = useCategoryStore()

const {
  products,
  loading: productsLoading,
  errorMessage: productError,
} = storeToRefs(productStore)

const {
  categories,
  loading: categoriesLoading,
  errorMessage: categoryError,
} = storeToRefs(categoryStore)

const isLoading = computed(() => productsLoading.value || categoriesLoading.value)

const activeProducts = computed(() => {
  return products.value.filter((product) => product.is_active).length
})

const totalStock = computed(() => {
  return products.value.reduce((total, product) => total + Number(product.stock), 0)
})

const inventoryValue = computed(() => {
  return products.value.reduce((total, product) => {
    return total + Number(product.price) * Number(product.stock)
  }, 0)
})

onMounted(() => {
  productStore.fetchProducts()
  categoryStore.fetchCategories()
})
</script>

<template>
  <section>
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-slate-900">Dashboard</h1>
      <p class="mt-2 text-slate-600">
        Resumen general del inventario de productos y categorías.
      </p>
    </div>

    <AlertMessage
      v-if="productError"
      type="error"
      :message="productError"
    />

    <AlertMessage
      v-if="categoryError"
      type="error"
      :message="categoryError"
    />

    <LoadingSpinner v-if="isLoading" />

    <div
      v-else
      class="grid gap-5 md:grid-cols-2 lg:grid-cols-4"
    >
      <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm font-medium text-slate-500">Productos</p>
        <p class="mt-2 text-3xl font-bold text-slate-900">
          {{ products.length }}
        </p>
      </div>

      <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm font-medium text-slate-500">Productos activos</p>
        <p class="mt-2 text-3xl font-bold text-slate-900">
          {{ activeProducts }}
        </p>
      </div>

      <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm font-medium text-slate-500">Categorías</p>
        <p class="mt-2 text-3xl font-bold text-slate-900">
          {{ categories.length }}
        </p>
      </div>

      <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <p class="text-sm font-medium text-slate-500">Stock total</p>
        <p class="mt-2 text-3xl font-bold text-slate-900">
          {{ totalStock }}
        </p>
      </div>

      <div class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:col-span-2">
        <p class="text-sm font-medium text-slate-500">Valor estimado del inventario</p>
        <p class="mt-2 text-3xl font-bold text-slate-900">
          S/ {{ inventoryValue.toFixed(2) }}
        </p>
      </div>
    </div>
  </section>
</template>