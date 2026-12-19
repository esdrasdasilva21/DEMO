
<script setup lang="ts">
import ParticleBackground from '../ui/ParticleBackground.vue'
</script>

<template>
  <section
    id="home"
    class="relative isolate flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden px-6"
  >
    <ParticleBackground />

    <div class="relative z-10 mx-auto max-w-5xl py-24 text-center">
      <!-- Category -->
      <p
        class="hero-enter mb-8 text-xs font-bold uppercase tracking-[0.3em] text-accent sm:text-sm"
      >
         Software <span class="mx-2 opacity-50">·</span>
        Negócios <span class="mx-2 opacity-50">·</span>
        Inovação
      </p>

      <!-- Name -->
      <h1
        class="hero-enter hero-delay-1 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-8xl"
      >
        Esdras da Silva<span class="text-accent"></span>
      </h1>

      <!-- Professional positioning -->
      <p
        class="hero-enter hero-delay-2 mt-7 text-sm font-semibold tracking-wide text-muted sm:text-base"
      >
        Desenvolvedor de Software
        <span class="mx-2 text-accent">|</span>
        Analista de Sistemas
      </p>

      <!-- Description -->
      <p
        class="hero-enter hero-delay-3 mx-auto mt-6 max-w-2xl text-sm leading-8 text-muted sm:text-base"
      >
        Conecto análise de sistemas, desenvolvimento de software e análise
        de negócios para identificar oportunidades e impulsionar soluções
        inovadoras.
      </p>

      <!-- Actions -->
      <div
        class="hero-enter hero-delay-4 mt-10 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href="#contact"
          class="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/20"
        >
          Vamos conversar

          <span
            class="transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          >
            →
          </span>
        </a>

        <a
          href="https://ao.linkedin.com/in/joshua-da-silva-94bb62450"
          target="_blank"
          rel="noopener noreferrer"
          class="group inline-flex items-center gap-3 rounded-full border border-border px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent"
        >
          Falar no LinkedIn

          <span
            class="transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          >
            ↗
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-enter {
  opacity: 0;
  animation: hero-reveal 800ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.hero-delay-1 {
  animation-delay: 150ms;
}

.hero-delay-2 {
  animation-delay: 300ms;
}

.hero-delay-3 {
  animation-delay: 450ms;
}

.hero-delay-4 {
  animation-delay: 600ms;
}

@keyframes hero-reveal {
  from {
    opacity: 0;
    transform: translateY(24px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-enter {
    opacity: 1;
    animation: none;
    transform: none;
  }
}
</style>
