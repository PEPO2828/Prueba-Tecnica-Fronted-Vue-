<script setup>
import { onMounted, reactive, ref } from 'vue'
import { storeToRefs } from 'pinia'

import { useCategoryStore } from '@/stores/categoryStore'
import AlertMessage from '@/components/AlertMessage.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const categoryStore = useCategoryStore()

const {
  categories,
  loading,
  successMessage,
  errorMessage,
  errors,
} = storeToRefs(categoryStore)

const editingCategoryId = ref(null)

const form = reactive({
  name: '',
  description: '',
  is_active: true,
})

const localErrors = reactive({})

onMounted(() => {
  categoryStore.fetchCategories()
})

function resetForm() {
  editingCategoryId.value = null
  form.name = ''
  form.description = ''
  form.is_active = true
  Object.keys(localErrors).forEach(key => delete localErrors[key])
}

function validateForm() {
  Object.keys(localErrors).forEach(key => delete localErrors[key])

  if (!form.name.trim()) {
    localErrors.name = 'El nombre es obligatorio.'
  }

  if (!form.description.trim()) {
    localErrors.description = 'La descripción es obligatoria.'
  }

  return Object.keys(localErrors).length === 0
}

function editCategory(category) {
  editingCategoryId.value = category.id
  form.name = category.name
  form.description = category.description
  form.is_active = Boolean(category.is_active)
}

async function submitForm() {
  if (!validateForm()) {
    return
  }

  const categoryData = {
    name: form.name.trim(),
    description: form.description.trim(),
    is_active: Boolean(form.is_active),
  }

  try {
    if (editingCategoryId.value) {
      await categoryStore.updateCategory(editingCategoryId.value, categoryData)
    } else {
      await categoryStore.createCategory(categoryData)
    }

    resetForm()
  } catch {
    // El store conserva los errores del backend.
  }
}

function confirmDelete(categoryId) {
  const confirmed = window.confirm('¿Seguro que deseas eliminar esta categoría?')

  if (confirmed) {
    categoryStore.deleteCategory(categoryId)
  }
}
</script>

<template>
  <section>
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-slate-900">Categorías</h1>
      <p class="mt-2 text-slate-600">
        Gestión de categorías.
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

    <form
      class="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
      @submit.prevent="submitForm"
    >
      <h2 class="mb-4 text-lg font-semibold text-slate-900">
        {{ editingCategoryId ? 'Editar categoría' : 'Nueva categoría' }}
      </h2>

      <div class="grid gap-4 md:grid-cols-2">
        <div>
          <label class="mb-1 block text-sm font-medium text-slate-700">
            Nombre
          </label>

          <input
            v-model="form.name"
            type="text"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            placeholder="Ropa"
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
            Estado
          </label>

          <select
            v-model="form.is_active"
            class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          >
            <option :value="true">Activo</option>
            <option :value="false">Inactivo</option>
          </select>
        </div>
      </div>

      <div class="mt-4">
        <label class="mb-1 block text-sm font-medium text-slate-700">
          Descripción
        </label>

        <textarea
          v-model="form.description"
          rows="3"
          class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          placeholder="Prendas y accesorios"
        />

        <p
          v-if="localErrors.description || errors.description"
          class="mt-1 text-sm text-red-600"
        >
          {{ localErrors.description || errors.description?.[0] }}
        </p>
      </div>

      <div class="mt-5 flex justify-end gap-3">
        <button
          v-if="editingCategoryId"
          type="button"
          class="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          @click="resetForm"
        >
          Cancelar
        </button>

        <button
          type="submit"
          class="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          {{ editingCategoryId ? 'Actualizar' : 'Crear' }}
        </button>
      </div>
    </form>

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
            <th class="px-4 py-3">Descripción</th>
            <th class="px-4 py-3">Estado</th>
            <th class="px-4 py-3 text-right">Acciones</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="category in categories"
            :key="category.id"
            class="border-t border-slate-100"
          >
            <td class="px-4 py-3">
              {{ category.id }}
            </td>

            <td class="px-4 py-3 font-medium text-slate-900">
              {{ category.name }}
            </td>

            <td class="px-4 py-3 text-slate-600">
              {{ category.description }}
            </td>

            <td class="px-4 py-3">
              <span
                class="rounded-full px-2 py-1 text-xs font-medium"
                :class="category.is_active
                  ? 'bg-green-50 text-green-700'
                  : 'bg-red-50 text-red-700'"
              >
                {{ category.is_active ? 'Activo' : 'Inactivo' }}
              </span>
            </td>

            <td class="px-4 py-3 text-right">
              <button
                type="button"
                class="mr-4 text-sm font-medium text-blue-600 hover:text-blue-800"
                @click="editCategory(category)"
              >
                Editar
              </button>

              <button
                type="button"
                class="text-sm font-medium text-red-600 hover:text-red-800"
                @click="confirmDelete(category.id)"
              >
                Eliminar
              </button>
            </td>
          </tr>

          <tr v-if="categories.length === 0">
            <td
              colspan="5"
              class="px-4 py-6 text-center text-slate-500"
            >
              No hay categorías registradas.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>