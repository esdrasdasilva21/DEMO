
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useTheme } from '../../composables/useTheme'

const { theme, toggleTheme } = useTheme()

const isMenuOpen = ref(false)
const activeSection = ref('home')

const navigation = [
  { label: 'Início', href: '#home', id: 'home' },
  { label: 'Sobre', href: '#about', id: 'about' },
  { label: 'Experiência', href: '#experience', id: 'experience' },
  { label: 'Formação', href: '#education', id: 'education' },
  { label: 'Competências', href: '#skills', id: 'skills' },
  { label: 'Contacto', href: '#contact', id: 'contact' },
]

let sectionObserver: IntersectionObserver | null = null

function closeMenu() {
  isMenuOpen.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeMenu()
  }
}

function handleResize() {
  if (window.innerWidth >= 1024) {
    closeMenu()
  }
}

onMounted(() => {
  const sections = navigation
    .map((item) => document.getElementById(item.id))
    .filter((section): section is HTMLElement => section !== null)

  if ('IntersectionObserver' in window) {
    sectionObserver = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio,
          )

        if (visibleSections[0]) {
          activeSection.value = visibleSections[0].target.id
        }
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      },
    )

    sections.forEach((section) => {
      sectionObserver?.observe(section)
    })
  }

  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
  sectionObserver?.disconnect()
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('resize', handleResize)
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl"
  >
    <nav
      class="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
      aria-label="Navegação principal"
    >
      <!-- Logo -->
      <a
        href="#home"
        class="text-lg font-extrabold tracking-tight outline-none transition-opacity hover:opacity-70 focus-visible:ring-2 focus-visible:ring-accent"
        @click="closeMenu"
      >
        Portfolio<span class="text-accent">.</span>
      </a>

      <!-- Desktop navigation -->
      <div class="hidden items-center gap-7 lg:flex">
        <a
          v-for="item in navigation"
          :key="item.href"
          :href="item.href"
          :aria-current="activeSection === item.id ? 'location' : undefined"
          class="relative py-2 text-sm font-medium transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          :class="
            activeSection === item.id
              ? 'text-accent'
              : 'text-muted'
          "
        >
          {{ item.label }}

          <span
            class="absolute -bottom-1 left-0 h-0.5 rounded-full bg-accent transition-all duration-300"
            :class="
              activeSection === item.id
                ? 'w-full'
                : 'w-0'
            "
          />
        </a>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-3">
        <!-- Theme toggle -->
        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-all duration-200 hover:border-accent hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          :aria-label="
            theme === 'light'
              ? 'Activar tema escuro'
              : 'Activar tema claro'
          "
          @click="toggleTheme"
        >
          <span aria-hidden="true">
            {{ theme === 'light' ? '☾' : '☀' }}
          </span>
        </button>

        <!-- Mobile menu button -->
        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-all duration-200 hover:border-accent hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-navigation"
          :aria-label="isMenuOpen ? 'Fechar menu' : 'Abrir menu'"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span class="text-xl" aria-hidden="true">
            {{ isMenuOpen ? '×' : '☰' }}
          </span>
        </button>
      </div>
    </nav>

    <!-- Mobile navigation -->
    <Transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="isMenuOpen"
        id="mobile-navigation"
        class="border-t border-border bg-background px-6 py-5 lg:hidden"
      >
        <div class="mx-auto flex max-w-7xl flex-col gap-1">
          <a
            v-for="item in navigation"
            :key="item.href"
            :href="item.href"
            :aria-current="activeSection === item.id ? 'location' : undefined"
            class="rounded-lg px-4 py-3 text-sm font-medium transition-colors duration-200 hover:bg-surface hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            :class="
              activeSection === item.id
                ? 'bg-surface text-accent'
                : 'text-muted'
            "
            @click="closeMenu"
          >
            {{ item.label }}
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>
