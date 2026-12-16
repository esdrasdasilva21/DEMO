
<script setup lang="ts">
import { onMounted } from 'vue'

import Navbar from './components/layout/Navbar.vue'
import Footer from './components/layout/Footer.vue'

import HeroSection from './components/sections/HeroSection.vue'
import AboutSection from './components/sections/AboutSection.vue'
import ExperienceSection from './components/sections/ExperienceSection.vue'
import EducationSection from './components/sections/EducationSection.vue'
import SkillsSection from './components/sections/SkillsSection.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import { useTheme } from './composables/useTheme'
import ContactSection from './components/sections/ContactSection.vue'

const { initializeTheme } = useTheme()

onMounted(() => {
  initializeTheme()
})
</script>

<template>
  <div class="min-h-screen bg-background text-foreground transition-colors duration-300">
    <Navbar />

    <main class="pt-20">
      <!-- Hero Section -->
      <HeroSection />

      <!-- About Section -->
      <AboutSection />

       <ExperienceSection/>

        <EducationSection />
      
        <SkillsSection />

         <ProjectsSection />

          <ContactSection/>
    </main>

    <Footer />
  </div>
</template>
