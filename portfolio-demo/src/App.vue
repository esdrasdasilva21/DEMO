
<script setup lang="ts">
import { onMounted } from 'vue'
import { useTheme } from './composables/useTheme'

const { theme, initializeTheme, toggleTheme } = useTheme()

onMounted(() => {
  initializeTheme()
})
</script>

<template>
  <main class="min-h-screen bg-background text-foreground flex items-center justify-center transition-colors duration-300">
    <div class="flex flex-col items-center gap-6">
      <h1 class="text-4xl font-bold tracking-tight">
        Portfolio Demo
      </h1>

      <p class="text-muted">
        Vue 3 · TypeScript · Tailwind CSS · Three.js
      </p>

      <button
        type="button"
        class="rounded-full border border-border bg-surface px-5 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent"
        @click="toggleTheme"
      >
        {{ theme === 'light' ? 'Ativar Dark Mode' : 'Ativar Light Mode' }}
      </button>
    </div>
  </main>
</template>
