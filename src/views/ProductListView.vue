<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'

import { useProductStore } from '@/stores/productStore'
import AlertMessage from '@/components/AlertMessage.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const productStore = useProductStore()

const {
  products,
  loading,
  successMessage,
  errorMessage,
} = storeToRefs(productStore)

onMounted(() => {
  productStore.fetchProducts()
})

function confirmDelete(productId) {
  const confirmed = window.confirm('¿Seguro que deseas eliminar este producto?')

  if (confirmed) {
    productStore.deleteProduct(productId)
  }
}
</script>

<template>
  <section>
    <div class="mb-6 flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-slate-900">Productos</h1>
        <p class="mt-2 text-slate-600">
          Listado de productos.
        </p>
      </div>

      <RouterLink
        to="/products/create"
        class="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
      >
        Nuevo producto
      </RouterLink>
    </div>

    <AlertMessage
      v-if="successMessage"
      type="success"
      :message="successMessage"
    />

    <AlertMessage
      v-if="errorMessage"
      type="error"
      :message="errorMessage"
    />

    <LoadingSpinner v-if="loading" />

    <div
      v-else
      class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
    >
      <table class="w-full text-left text-sm">
        <thead class="bg-slate-50 text-slate-700">
          <tr>
            <th class="px-4 py-3">ID</th>
            <th class="px-4 py-3">Nombre</th>
            <th class="px-4 py-3">Categoría</th>
            <th class="px-4 py-3">Precio</th>
            <th class="px-4 py-3">Stock</th>
            <th class="px-4 py-3">Estado</th>
            <th class="px-4 py-3 text-right">Acciones</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="product in products"
            :key="product.id"
            class="border-t border-slate-100"
          >
            <td class="px-4 py-3">
              {{ product.id }}
            </td>

            <td class="px-4 py-3 font-medium text-slate-900">
              {{ product.name }}
            </td>

            <td class="px-4 py-3 text-slate-600">
              {{ product.category?.name || 'Sin categoría' }}
            </td>

            <td class="px-4 py-3">
              S/ {{ Number(product.price).toFixed(2) }}
            </td>

            <td class="px-4 py-3">
              {{ product.stock }}
            </td>

            <td class="px-4 py-3">
              <span
                class="rounded-full px-2 py-1 text-xs font-medium"
                :class="product.is_active
                  ? 'bg-green-50 text-green-700'
                  : 'bg-red-50 text-red-700'"
              >
                {{ product.is_active ? 'Activo' : 'Inactivo' }}
              </span>
            </td>

            <td class="px-4 py-3 text-right">
              <RouterLink
                :to="`/products/${product.id}/edit`"
                class="mr-4 text-sm font-medium text-blue-600 hover:text-blue-800"
              >
                Editar
              </RouterLink>

              <button
                type="button"
                class="text-sm font-medium text-red-600 hover:text-red-800"
                @click="confirmDelete(product.id)"
              >
                Eliminar
              </button>
            </td>
          </tr>

          <tr v-if="products.length === 0">
            <td
              colspan="7"
              class="px-4 py-6 text-center text-slate-500"
            >
              No hay productos registrados.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>