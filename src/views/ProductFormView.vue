<script setup>
import { computed, onMounted, reactive } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute, useRouter } from 'vue-router'

import { useProductStore } from '@/stores/productStore'
import { useCategoryStore } from '@/stores/categoryStore'
import AlertMessage from '@/components/AlertMessage.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()

const productStore = useProductStore()
const categoryStore = useCategoryStore()

const {
  selectedProduct,
  loading: productLoading,
  successMessage,
  errorMessage,
  errors,
} = storeToRefs(productStore)

const {
  categories,
  loading: categoryLoading,
} = storeToRefs(categoryStore)

const form = reactive({
  category_id: '',
  name: '',
  description: '',
  price: '',
  stock: '',
  is_active: true,
})

const localErrors = reactive({})

const isEditMode = computed(() => Boolean(route.params.id))
const isLoading = computed(() => productLoading.value || categoryLoading.value)

onMounted(async () => {
  await categoryStore.fetchCategories()

  if (isEditMode.value) {
    await productStore.fetchProductById(route.params.id)

    if (selectedProduct.value) {
      form.category_id = selectedProduct.value.category_id
      form.name = selectedProduct.value.name
      form.description = selectedProduct.value.description
      form.price = selectedProduct.value.price
      form.stock = selectedProduct.value.stock
      form.is_active = Boolean(selectedProduct.value.is_active)
    }
  }
})

function clearLocalErrors() {
  Object.keys(localErrors).forEach((key) => delete localErrors[key])
}

function validateForm() {
  clearLocalErrors()

  if (!form.category_id) {
    localErrors.category_id = 'La categoría es obligatoria.'
  }

  if (!form.name.trim()) {
    localErrors.name = 'El nombre es obligatorio.'
  }

  if (!form.description.trim()) {
    localErrors.description = 'La descripción es obligatoria.'
  }

  if (!form.price || Number(form.price) <= 0) {
    localErrors.price = 'El precio debe ser mayor que 0.'
  }

  if (form.stock === '' || Number(form.stock) < 0) {
    localErrors.stock = 'El stock debe ser mayor o igual a 0.'
  }

  return Object.keys(localErrors).length === 0
}

async function submitForm() {
  if (!validateForm()) {
    return
  }

  const productData = {
    category_id: Number(form.category_id),
    name: form.name.trim(),
    description: form.description.trim(),
    price: Number(form.price),
    stock: Number(form.stock),
    is_active: Boolean(form.is_active),
  }

  try {
    if (isEditMode.value) {
      await productStore.updateProduct(route.params.id, productData)
    } else {
      await productStore.createProduct(productData)
    }

    router.push('/products')
  } catch {
    // El store ya conserva el mensaje de error.
  }
}
</script>

<template>
  <section>
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-slate-900">
        {{ isEditMode ? 'Editar producto' : 'Nuevo producto' }}
      </h1>

      <p class="mt-2 text-slate-600">
        Completa los campos para registrar el producto.
      </p>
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

    <LoadingSpinner v-if="isLoading" />

    <form
      v-else
      class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      @submit.prevent="submitForm"
    >
      <div class="grid gap-5">
        <div>
          <label class="mb-1 block text-sm font-medium text-slate-700">
            Categoría
          </label>

          <select
            v-model="form.category_id"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="">Seleccione una categoría</option>

            <option
              v-for="category in categories"
              :key="category.id"
              :value="category.id"
            >
              {{ category.name }}
            </option>
          </select>

          <p
            v-if="localErrors.category_id || errors.category_id"
            class="mt-1 text-sm text-red-600"
          >
            {{ localErrors.category_id || errors.category_id?.[0] }}
          </p>
        </div>

        <div>
          <label class="mb-1 block text-sm font-medium text-slate-700">
            Nombre
          </label>

          <input
            v-model="form.name"
            type="text"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Camiseta Overskull"
          />

          <p
            v-if="localErrors.name || errors.name"
            class="mt-1 text-sm text-red-600"
          >
            {{ localErrors.name || errors.name?.[0] }}
          </p>
        </div>

        <div>
          <label class="mb-1 block text-sm font-medium text-slate-700">
            Descripción
          </label>

          <textarea
            v-model="form.description"
            rows="3"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Camiseta negra edición limitada"
          />

          <p
            v-if="localErrors.description || errors.description"
            class="mt-1 text-sm text-red-600"
          >
            {{ localErrors.description || errors.description?.[0] }}
          </p>
        </div>

        <div class="grid gap-5 md:grid-cols-2">
          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700">
              Precio
            </label>

            <input
              v-model="form.price"
              type="number"
              min="0.01"
              step="0.01"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />

            <p
              v-if="localErrors.price || errors.price"
              class="mt-1 text-sm text-red-600"
            >
              {{ localErrors.price || errors.price?.[0] }}
            </p>
          </div>

          <div>
            <label class="mb-1 block text-sm font-medium text-slate-700">
              Stock
            </label>

            <input
              v-model="form.stock"
              type="number"
              min="0"
              step="1"
              class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />

            <p
              v-if="localErrors.stock || errors.stock"
              class="mt-1 text-sm text-red-600"
            >
              {{ localErrors.stock || errors.stock?.[0] }}
            </p>
          </div>
        </div>

        <label class="flex items-center gap-2 text-sm text-slate-700">
          <input
            v-model="form.is_active"
            type="checkbox"
            class="rounded border-slate-300"
          />

          Producto activo
        </label>

        <div class="flex justify-end gap-3">
          <RouterLink
            to="/products"
            class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancelar
          </RouterLink>

          <button
            type="submit"
            class="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            {{ isEditMode ? 'Actualizar producto' : 'Crear producto' }}
          </button>
        </div>
      </div>
    </form>
  </section>
</template>