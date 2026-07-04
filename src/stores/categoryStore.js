import { defineStore } from 'pinia'
import { categoryService } from '@/services/categoryService'

export const useCategoryStore = defineStore('categoryStore', {
  state: () => ({
    categories: [],
    selectedCategory: null,
    loading: false,
    successMessage: '',
    errorMessage: '',
    errors: {},
  }),

  actions: {
    clearMessages() {
      this.successMessage = ''
      this.errorMessage = ''
      this.errors = {}
    },

    async fetchCategories() {
      this.loading = true
      this.clearMessages()

      try {
        const response = await categoryService.getAll()
        this.categories = response.data
      } catch (error) {
        this.errorMessage = error.message
        this.errors = error.errors || {}
      } finally {
        this.loading = false
      }
    },

    async createCategory(categoryData) {
      this.loading = true
      this.clearMessages()

      try {
        const response = await categoryService.create(categoryData)
        this.successMessage = response.message

        const refreshed = await categoryService.getAll()
        this.categories = refreshed.data
      } catch (error) {
        this.errorMessage = error.message
        this.errors = error.errors || {}
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateCategory(id, categoryData) {
      this.loading = true
      this.clearMessages()

      try {
        const response = await categoryService.update(id, categoryData)
        this.successMessage = response.message

        const refreshed = await categoryService.getAll()
        this.categories = refreshed.data
      } catch (error) {
        this.errorMessage = error.message
        this.errors = error.errors || {}
        throw error
      } finally {
        this.loading = false
      }
    },

    async deleteCategory(id) {
      this.loading = true
      this.clearMessages()

      try {
        const response = await categoryService.delete(id)
        this.successMessage = response.message

        this.categories = this.categories.filter(category => category.id !== id)
      } catch (error) {
        this.errorMessage = error.message
        this.errors = error.errors || {}
      } finally {
        this.loading = false
      }
    },
  },
})