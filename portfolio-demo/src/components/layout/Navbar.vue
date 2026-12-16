
<script setup lang="ts">
import { useTheme } from '../../composables/useTheme'

const { theme, toggleTheme } = useTheme()

const navigation = [
  { label: 'Início', href: '#home' },
  { label: 'Sobre', href: '#about' },
  { label: 'Experiência', href: '#experience' },
  { label: 'Formação', href: '#education' },
  { label: 'Competências', href: '#skills' },
  { label: 'Projectos', href: '#projects' },
  { label: 'Contacto', href: '#contact' },
]
</script>

<template>
  <header class="fixed top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-xl">
    <nav class="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
      <a
        href="#home"
        class="text-lg font-extrabold tracking-tight"
        aria-label="Voltar ao início"
      >
        PORTFOLIO<span class="text-accent">.</span>
      </a>

      <div class="hidden items-center gap-8 md:flex">
        <a
          v-for="item in navigation"
          :key="item.href"
          :href="item.href"
          class="text-sm font-medium text-muted transition-colors hover:text-foreground"
        >
          {{ item.label }}
        </a>
      </div>

      <button
        type="button"
        class="rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold transition-colors hover:border-accent hover:text-accent"
        :aria-label="theme === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'"
        @click="toggleTheme"
      >
        {{ theme === 'light' ? 'Dark' : 'Light' }}
      </button>
    </nav>
  </header>
</template>
