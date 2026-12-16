
<script setup lang="ts">
import { useReveal } from '../../composables/useReveal'

interface Education {
  institution: string
  qualification: string
  period: string
  description: string
  status: 'Concluído' | 'Em curso'
}

const education: Education[] = [
  {
    institution: 'Instituto de Telecomunicações (ITEL)',
    qualification: 'Informática e Sistemas de Multimédia',
    period: 'Período a confirmar',
    description:
      'Formação técnica nas áreas de informática, tecnologias de informação e sistemas de multimédia.',
    status: 'Concluído',
  },
  {
    institution: 'Instituição de Ensino Superior',
    qualification: 'Economia e Gestão',
    period: 'Período a confirmar',
    description:
      'Formação académica orientada para a compreensão dos sistemas económicos, gestão de organizações e processos de decisão empresarial.',
    status: 'Em curso',
  },
]

const statusStyles = {
  Concluído: 'bg-emerald-500/10 text-emerald-600',
  'Em curso': 'bg-blue-500/10 text-blue-600',
}

const { target, isVisible } = useReveal()

function handlePointerMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return

  const card = event.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()

  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height

  card.style.setProperty('--pointer-x', `${x * 100}%`)
  card.style.setProperty('--pointer-y', `${y * 100}%`)

  card.style.setProperty(
    '--tilt-x',
    `${(0.5 - y) * 4}deg`,
  )

  card.style.setProperty(
    '--tilt-y',
    `${(x - 0.5) * 4}deg`,
  )
}

function handlePointerLeave(event: PointerEvent) {
  const card = event.currentTarget as HTMLElement

  card.style.setProperty('--tilt-x', '0deg')
  card.style.setProperty('--tilt-y', '0deg')
  card.style.setProperty('--pointer-x', '50%')
  card.style.setProperty('--pointer-y', '50%')
}
</script>

<template>
  <section
    id="education"
    ref="target"
    class="border-t border-border bg-surface/40 px-6 py-28 lg:px-10"
  >
    <div class="mx-auto max-w-7xl">

      <!-- Section heading -->
      <div
        class="reveal mb-16"
        :class="{ 'is-visible': isVisible }"
      >
        <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
          Percurso académico
        </p>

        <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">
          Formação académica<span class="text-accent">.</span>
        </h2>

        <p class="mt-5 max-w-2xl text-base leading-8 text-muted">
          A minha formação e aprendizagem contínua nas áreas de tecnologia,
          economia e gestão.
        </p>
      </div>

      <!-- Education cards -->
      <div class="grid gap-6 md:grid-cols-2">

        <article
          v-for="(item, index) in education"
          :key="item.institution + item.qualification"
          class="reveal"
          :class="[
            isVisible ? 'is-visible' : '',
            index === 0 ? 'reveal-delay-1' : 'reveal-delay-3',
          ]"
        >
          <div
            class="education-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background p-7 md:p-9"
            @pointermove="handlePointerMove"
            @pointerleave="handlePointerLeave"
          >

            <!-- Interactive glow -->
            <div
              class="education-glow"
              aria-hidden="true"
            />

            <!-- Metadata -->
            <div class="relative z-10 mb-8 flex items-center justify-between gap-3">
              <span class="text-xs font-semibold uppercase tracking-wider text-muted">
                {{ item.period }}
              </span>

              <span
                class="status-badge rounded-full px-3 py-1.5 text-xs font-semibold"
                :class="statusStyles[item.status]"
              >
                <span
                  class="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current"
                  aria-hidden="true"
                />

                {{ item.status }}
              </span>
            </div>

            <!-- Qualification -->
            <div class="relative z-10">
              <span class="text-xs font-bold tracking-[0.2em] text-accent">
                {{ String(index + 1).padStart(2, '0') }}
              </span>

              <h3 class="mt-4 text-xl font-bold leading-snug">
                {{ item.qualification }}
              </h3>

              <p class="mt-3 font-semibold text-accent">
                {{ item.institution }}
              </p>

              <p class="mt-5 text-sm leading-7 text-muted">
                {{ item.description }}
              </p>
            </div>

            <!-- Bottom accent -->
            <div
              class="relative z-10 mt-8 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
            />

          </div>
        </article>

      </div>
    </div>
  </section>
</template>

<style scoped>
.education-card {
  --pointer-x: 50%;
  --pointer-y: 50%;
  --tilt-x: 0deg;
  --tilt-y: 0deg;

  isolation: isolate;

  transform:
    perspective(1000px)
    rotateX(var(--tilt-x))
    rotateY(var(--tilt-y));

  transition:
    transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 300ms ease,
    box-shadow 300ms ease;
}

.education-card:hover {
  border-color: var(--accent);

  box-shadow:
    0 15px 35px -20px rgb(37 99 235 / 25%);
}

.education-glow {
  position: absolute;
  inset: 0;
  z-index: 0;

  pointer-events: none;

  background: radial-gradient(
    350px circle at var(--pointer-x) var(--pointer-y),
    rgb(37 99 235 / 10%),
    transparent 75%
  );

  opacity: 0;

  transition: opacity 300ms ease;
}

.education-card:hover .education-glow {
  opacity: 1;
}

.status-badge {
  animation: status-appear 700ms cubic-bezier(0.16, 1, 0.3, 1) both;
}

@keyframes status-appear {
  from {
    opacity: 0;
    transform: translateY(8px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .education-card {
    transform: none !important;
    transition: none !important;
  }

  .education-glow {
    display: none;
  }

  .status-badge {
    animation: none;
  }
}
</style>
