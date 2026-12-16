
<script setup lang="ts">
import { useReveal } from '../../composables/useReveal'

const interests = [
  'Tecnologia',
  'Gestão de negócios',
  'Análise de dados',
  'Marketing',
  'Consultoria',
  'Inovação',
]

const { target, isVisible } = useReveal()
</script>

<template>
  <section
    id="about"
    ref="target"
    class="reveal border-t border-border bg-surface/40 px-6 py-28 lg:px-10"
    :class="{ 'is-visible': isVisible }"
  >
    <div class="mx-auto max-w-7xl">

      <!-- Section heading -->
      <div class="mb-16">
        <p class="text-sm font-bold uppercase tracking-widest text-accent">
          Sobre mim
        </p>

        <h2 class="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
          Tecnologia, negócios e
          <span class="text-accent">estratégia.</span>
        </h2>
      </div>

      <div class="grid gap-16 lg:grid-cols-2">

        <!-- Description -->
        <div class="space-y-6">
          <p class="text-xl leading-relaxed text-foreground">
            Sou interessado na intersecção entre tecnologia,
            negócios e análise de dados.
          </p>

          <p class="leading-8 text-muted">
            Procuro compreender como a tecnologia pode contribuir
            para melhorar processos, apoiar decisões e desenvolver
            soluções relevantes para organizações e pessoas.
          </p>

          <p class="leading-8 text-muted">
            Tenho particular interesse em análise de informação,
            estratégia empresarial, desenvolvimento tecnológico
            e inovação.
          </p>

          <p class="leading-8 text-muted">
            O meu objectivo é combinar pensamento analítico,
            conhecimentos tecnológicos e visão de negócio
            para resolver problemas e criar valor.
          </p>
        </div>

        <!-- Interests -->
        <div>
          <h3 class="mb-6 text-xl font-semibold">
            Áreas de interesse
          </h3>

          <div class="flex flex-wrap gap-3">
            <span
              v-for="(interest, index) in interests"
              :key="interest"
              class="reveal rounded-full border border-border bg-background px-5 py-3 text-sm font-medium"
              :class="[
                isVisible ? 'is-visible' : '',
                `reveal-delay-${Math.min(index + 1, 4)}`,
              ]"
            >
              {{ interest }}
            </span>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>
