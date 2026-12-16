
<script setup lang="ts">
import { useReveal } from '../../composables/useReveal'

interface Experience {
  company: string
  role: string
  period: string
  description: string
  responsibilities: string[]
  type: string
}

const experiences: Experience[] = [
  {
    company: 'SEASIDE',
    role: 'IT Business Analyst',
    period: 'Período a definir',
    type: 'Análise de negócios e tecnologia',
    description:
      'Análise de processos e necessidades empresariais, com foco na identificação de oportunidades de melhoria através da tecnologia.',
    responsibilities: [
      'Análise de requisitos e processos de negócio.',
      'Identificação de oportunidades de optimização.',
      'Articulação entre necessidades empresariais e soluções tecnológicas.',
    ],
  },
  {
    company: 'Do Lado B',
    role: 'Analista de Projectos',
    period: 'Período a definir',
    type: 'Arquitectura, urbanismo e gestão de projectos',
    description:
      'Acompanhamento e análise de actividades relacionadas com projectos, considerando os seus objectivos, processos e necessidades de gestão.',
    responsibilities: [
      'Apoio à análise e acompanhamento de projectos.',
      'Organização e interpretação de informação.',
      'Acompanhamento de processos e actividades de gestão.',
    ],
  },
]

const { target, isVisible } = useReveal()
</script>

<template>
  <section
    id="experience"
    ref="target"
    class="border-t border-border px-6 py-28 lg:px-10"
  >
    <div class="mx-auto max-w-7xl">

      <!-- Section heading -->
      <div
        class="reveal mb-16"
        :class="{ 'is-visible': isVisible }"
      >
        <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
          Percurso profissional
        </p>

        <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">
          Experiência profissional<span class="text-accent">.</span>
        </h2>

        <p class="mt-5 max-w-2xl text-base leading-8 text-muted">
          Experiências, funções e actividades que contribuem para o meu
          desenvolvimento profissional.
        </p>
      </div>

      <!-- Experience cards -->
      <div class="space-y-6">
        <article
          v-for="(experience, index) in experiences"
          :key="experience.company"
          class="reveal rounded-2xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 md:grid-cols-[180px_1fr] md:p-9"
          :class="[
            isVisible ? 'is-visible' : '',
            index === 0 ? 'reveal-delay-1' : 'reveal-delay-3',
          ]"
        >
          <div class="grid gap-8 md:grid-cols-[180px_1fr]">

            <!-- Period -->
            <div>
              <span class="text-sm font-semibold text-muted">
                {{ String(index + 1).padStart(2, '0') }}
              </span>

              <p class="mt-3 text-sm text-muted">
                {{ experience.period }}
              </p>
            </div>

            <!-- Details -->
            <div>
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 class="text-xl font-bold">
                    {{ experience.role }}
                  </h3>

                  <p class="mt-2 text-base font-semibold text-accent">
                    {{ experience.company }}
                  </p>
                </div>

                <span class="rounded-full bg-surface px-4 py-2 text-xs font-medium text-muted">
                  {{ experience.type }}
                </span>
              </div>

              <p class="mt-6 max-w-3xl text-sm leading-7 text-muted">
                {{ experience.description }}
              </p>

              <ul class="mt-6 space-y-3">
                <li
                  v-for="responsibility in experience.responsibilities"
                  :key="responsibility"
                  class="flex items-start gap-3 text-sm leading-6 text-muted"
                >
                  <span
                    class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  />

                  {{ responsibility }}
                </li>
              </ul>
            </div>

          </div>
        </article>
      </div>

    </div>
  </section>
</template>
