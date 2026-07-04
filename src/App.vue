<template>
  <div class="min-h-screen bg-slate-100">
    <nav class="border-b border-slate-200 bg-white">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <RouterLink to="/" class="text-lg font-bold text-slate-900">
          Overskull Products
        </RouterLink>

        <div class="flex gap-4 text-sm font-medium">
          <RouterLink to="/" class="text-slate-700 hover:text-slate-950">
            Dashboard
          </RouterLink>

          <RouterLink to="/products" class="text-slate-700 hover:text-slate-950">
            Productos
          </RouterLink>

          <RouterLink to="/categories" class="text-slate-700 hover:text-slate-950">
            Categorías
          </RouterLink>
        </div>
      </div>
    </nav>

    <main class="mx-auto max-w-6xl px-6 py-8">
      <RouterView />
    </main>
  </div>
</template>