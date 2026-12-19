
import { ref, watch } from 'vue'

export type Theme = 'light' | 'dark'

const theme = ref<Theme>('light')

let initialized = false

export function useTheme() {
  function initializeTheme() {
    if (initialized) return

    const savedTheme = localStorage.getItem('portfolio-theme')

    if (savedTheme === 'light' || savedTheme === 'dark') {
      theme.value = savedTheme
    }

    document.documentElement.dataset.theme = theme.value

    initialized = true
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  watch(theme, (newTheme) => {
    document.documentElement.dataset.theme = newTheme
    localStorage.setItem('portfolio-theme', newTheme)
  })

  return {
    theme,
    initializeTheme,
    toggleTheme,
  }
}
