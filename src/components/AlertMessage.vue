<script setup>
defineProps({
  type: {
    type: String,
    default: 'success',
  },
  message: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div
    class="mb-4 rounded-lg border px-4 py-3 text-sm"
    :class="{
      'border-green-200 bg-green-50 text-green-700': type === 'success',
      'border-red-200 bg-red-50 text-red-700': type === 'error',
    }"
  >
    {{ message }}
  </div>
</template>