
<script setup lang="ts">
import { ref } from 'vue'
import { useTheme } from '../../composables/useTheme'

const { theme, toggleTheme } = useTheme()

const isMenuOpen = ref(false)

const navigation = [
  { label: 'Início', href: '#home' },
  { label: 'Sobre', href: '#about' },
  { label: 'Experiência', href: '#experience' },
  { label: 'Formação', href: '#education' },
  { label: 'Competências', href: '#skills' },
  { label: 'Projectos', href: '#projects' },
  { label: 'Contacto', href: '#contact' },
]

function closeMenu() {
  isMenuOpen.value = false
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    closeMenu()
  }
}
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl"
    @keydown="handleKeydown"
  >
    <nav
      class="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
      aria-label="Navegação principal"
    >
      <!-- Logo -->
      <a
        href="#home"
        class="text-lg font-extrabold tracking-tight"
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
          class="text-sm font-medium text-muted transition-colors duration-200 hover:text-accent"
        >
          {{ item.label }}
        </a>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-3">
        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:bg-surface"
          :aria-label="theme === 'light' ? 'Activar tema escuro' : 'Activar tema claro'"
          @click="toggleTheme"
        >
          {{ theme === 'light' ? '☾' : '☀' }}
        </button>

        <!-- Mobile menu button -->
        <button
          type="button"
          class="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-200 hover:bg-surface lg:hidden"
          :aria-expanded="isMenuOpen"
          aria-controls="mobile-navigation"
          :aria-label="isMenuOpen ? 'Fechar menu' : 'Abrir menu'"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span class="text-xl">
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
            class="rounded-lg px-4 py-3 text-sm font-medium text-muted transition-colors duration-200 hover:bg-surface hover:text-accent"
            @click="closeMenu"
          >
            {{ item.label }}
          </a>
        </div>
      </div>
    </Transition>
  </header>
</template>
