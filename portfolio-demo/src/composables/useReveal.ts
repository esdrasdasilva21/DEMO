
import { onBeforeUnmount, onMounted, ref } from 'vue'

export function useReveal() {
  const target = ref<HTMLElement | null>(null)
  const isVisible = ref(false)

  let observer: IntersectionObserver | null = null

  onMounted(() => {
    if (!target.value) {
      console.warn('[Reveal] Elemento não encontrado.')
      return
    }

    observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]

        if (entry?.isIntersecting) {
          isVisible.value = true

          console.log('[Reveal] Animação activada!')

          observer?.disconnect()
        }
      },
      {
        threshold: 0.01,
        rootMargin: '0px',
      },
    )

    observer.observe(target.value)
  })

  onBeforeUnmount(() => {
    observer?.disconnect()
  })

  return {
    target,
    isVisible,
  }
}
