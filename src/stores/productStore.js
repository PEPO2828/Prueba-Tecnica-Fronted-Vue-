import { defineStore } from 'pinia'
import { productService } from '@/services/productService'

export const useProductStore = defineStore('productStore', {
  state: () => ({
    products: [],
    selectedProduct: null,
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

    async fetchProducts() {
      this.loading = true
      this.clearMessages()

      try {
        const response = await productService.getAll()
        this.products = response.data
      } catch (error) {
        this.errorMessage = error.message
        this.errors = error.errors || {}
      } finally {
        this.loading = false
      }
    },

    async fetchProductById(id) {
      this.loading = true
      this.clearMessages()

      try {
        const response = await productService.getById(id)
        this.selectedProduct = response.data
      } catch (error) {
        this.errorMessage = error.message
        this.errors = error.errors || {}
      } finally {
        this.loading = false
      }
    },

    async createProduct(productData) {
      this.loading = true
      this.clearMessages()

      try {
        const response = await productService.create(productData)
        this.successMessage = response.message
        return response.data
      } catch (error) {
        this.errorMessage = error.message
        this.errors = error.errors || {}
        throw error
      } finally {
        this.loading = false
      }
    },

    async updateProduct(id, productData) {
      this.loading = true
      this.clearMessages()

      try {
        const response = await productService.update(id, productData)
        this.successMessage = response.message
        return response.data
      } catch (error) {
        this.errorMessage = error.message
        this.errors = error.errors || {}
        throw error
      } finally {
        this.loading = false
      }
    },

    async deleteProduct(id) {
      this.loading = true
      this.clearMessages()

      try {
        const response = await productService.delete(id)
        this.successMessage = response.message

        this.products = this.products.filter(product => product.id !== id)
      } catch (error) {
        this.errorMessage = error.message
        this.errors = error.errors || {}
      } finally {
        this.loading = false
      }
    },
  },
})