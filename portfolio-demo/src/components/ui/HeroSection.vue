
<script setup lang="ts">
import ParticleBackground from '../ui/ParticleBackground.vue'
</script>

<template>
  <section
    id="home"
    class="relative isolate flex min-h-[calc(100svh-5rem)] items-center justify-center overflow-hidden px-6"
  >
    <ParticleBackground />

    <div class="relative z-10 mx-auto max-w-4xl py-24 text-center">
      <p class="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
        Portfolio pessoal
      </p>

      <h1 class="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
        Olá, sou
        <span class="text-accent">[O teu nome]</span>
      </h1>

      <p class="mx-auto mt-8 max-w-2xl text-base leading-8 text-muted sm:text-lg">
        Profissional interessado na intersecção entre tecnologia,
        negócios e análise de dados. Desenvolvo soluções que
        transformam ideias em resultados.
      </p>

      <div class="mt-10 flex flex-wrap items-center justify-center gap-4">
        <a
          href="#projects"
          class="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-accent-foreground transition hover:opacity-85"
        >
          Explorar projectos
        </a>

        <a
          href="#contact"
          class="rounded-full border border-border px-7 py-3.5 text-sm font-semibold transition hover:border-accent hover:text-accent"
        >
          Entrar em contacto
        </a>
      </div>
    </div>
  </section>
</template>
