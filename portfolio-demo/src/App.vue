
<script setup lang="ts">
import { onMounted } from 'vue'
import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'
import AboutSection from './components/sections/AboutSection.vue'
import { useTheme } from './composables/useTheme'

const { initializeTheme } = useTheme()

onMounted(() => {
  initializeTheme()
})
</script>

<template>
  <div class="min-h-screen bg-background text-foreground transition-colors duration-300">
    <Navbar />

    <main id="home" class="min-h-screen pt-20">
      <section class="flex min-h-[70vh] items-center justify-center px-6">
        <div class="text-center">
          <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Portfolio pessoal
          </p>

          <h1 class="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Portfolio Demo
          </h1>

          <p class="mt-5 text-muted">
            Vue 3 · TypeScript · Tailwind CSS · Three.js
          </p>
        </div>
      </section>
    </main>

    <Footer />
  </div>
</template>
