
<script setup lang="ts">
import { onMounted } from 'vue'
import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'
import HeroSection from './components/sections/HeroSection.vue'
import { useTheme } from './composables/useTheme'

const { initializeTheme } = useTheme()

onMounted(() => {
  initializeTheme()
})
</script>

<template>
  <div class="min-h-screen bg-background text-foreground transition-colors duration-300">
    <Navbar />

    <main class="pt-20">
      <HeroSection />
    </main>

    <Footer />
  </div>
</template>
