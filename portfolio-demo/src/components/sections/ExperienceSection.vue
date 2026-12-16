
<script setup lang="ts">
import {
  onBeforeUnmount,
  onMounted,
  ref,
} from 'vue'

import { useReveal } from '../../composables/useReveal'

interface Education {
  institution: string
  qualification: string
  period: string
  description: string
  competencies: string[]
  type: string
  status: 'Concluído' | 'Em curso'
}

const education: Education[] = [
  {
    institution: 'Universidade Gregório Semedo',
    qualification: 'Informática de Gestão',
    period: 'Outubro de 2026 - Actual',
    type: 'Ensino Superior',
    status: 'Em curso',
    description:
      'Formação orientada para a integração entre tecnologia e gestão empresarial, com foco na utilização de sistemas de informação e ferramentas tecnológicas para apoiar processos e decisões nas organizações.',
    competencies: [
      'Sistemas de Informação',
      'Análise de Sistemas',
      'Gestão de Bases de Dados',
      'Análise de Processos de Negócio',
      'Tecnologias de Apoio à Gestão',
    ],
  },
  {
    institution: 'Instituto de Telecomunicações (ITEL)',
    qualification: 'Informática e Sistemas de Multimédia',
    period: 'Setembro de 2022 – Junho de 2026',
    type: 'Formação Técnica',
    status: 'Concluído',
    description:
      'Formação técnica nas áreas de informática, desenvolvimento de software e sistemas de multimédia, proporcionando bases em programação, análise de informação e criação de soluções digitais.',
    competencies: [
      'Desenvolvimento de Software',
      'Habilidades Analíticas',
      'Modelagem de Dados',
      'Multimédia',
    ],
  },
]

const { target, isVisible } = useReveal()

const scrollProgress = ref(0)

let animationFrame = 0

function updateScrollProgress() {
  cancelAnimationFrame(animationFrame)

  animationFrame = requestAnimationFrame(() => {
    const section = target.value

    if (!section) return

    const rect = section.getBoundingClientRect()

    const totalDistance = rect.height + window.innerHeight
    const travelledDistance = window.innerHeight - rect.top

    scrollProgress.value = Math.min(
      100,
      Math.max(0, (travelledDistance / totalDistance) * 100),
    )
  })
}

function handleCardPointerMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches

  if (prefersReducedMotion) return

  const card = event.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()

  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height

  const tiltX = (0.5 - y) * 4
  const tiltY = (x - 0.5) * 4

  card.style.setProperty('--pointer-x', `${x * 100}%`)
  card.style.setProperty('--pointer-y', `${y * 100}%`)
  card.style.setProperty('--tilt-x', `${tiltX}deg`)
  card.style.setProperty('--tilt-y', `${tiltY}deg`)
}

function resetCardPointer(event: PointerEvent) {
  const card = event.currentTarget as HTMLElement

  card.style.setProperty('--tilt-x', '0deg')
  card.style.setProperty('--tilt-y', '0deg')
  card.style.setProperty('--pointer-x', '50%')
  card.style.setProperty('--pointer-y', '50%')
}

onMounted(() => {
  updateScrollProgress()

  window.addEventListener('scroll', updateScrollProgress, {
    passive: true,
  })

  window.addEventListener('resize', updateScrollProgress)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(animationFrame)

  window.removeEventListener('scroll', updateScrollProgress)
  window.removeEventListener('resize', updateScrollProgress)
})
</script>

<template>
  <section
    id="education"
    ref="target"
    class="relative overflow-hidden border-t border-border px-6 py-28 lg:px-10"
  >
    <!-- Cinematic ambient background -->
    <div class="education-ambient" aria-hidden="true">
      <div class="ambient-orbit orbit-one" />
      <div class="ambient-orbit orbit-two" />
      <div class="ambient-glow" />
      <div class="ambient-grid" />
    </div>

    <div class="relative z-10 mx-auto max-w-7xl">

      <!-- Section heading -->
      <div
        class="reveal mb-16"
        :class="{ 'is-visible': isVisible }"
      >
        <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
          Percurso académico
        </p>

        <h2 class="education-title text-3xl font-bold tracking-tight sm:text-4xl">
          Formação académica<span class="text-accent">.</span>
        </h2>

        <p class="mt-5 max-w-2xl text-base leading-8 text-muted">
          Formação técnica e académica que sustenta a minha ligação entre
          tecnologia, gestão e análise de informação.
        </p>
      </div>

      <!-- Academic timeline -->
      <div class="relative space-y-8 pl-5 md:pl-8">

        <!-- Timeline background -->
        <div
          class="absolute bottom-0 left-0 top-0 w-px bg-border"
          aria-hidden="true"
        />

        <!-- Timeline progress -->
        <div
          class="absolute left-0 top-0 w-px bg-accent transition-[height] duration-100 ease-linear"
          :style="{ height: `${scrollProgress}%` }"
          aria-hidden="true"
        />

        <!-- Education cards -->
        <article
          v-for="(item, index) in education"
          :key="item.institution"
          class="reveal"
          :class="[
            isVisible ? 'is-visible' : '',
            index === 0 ? 'reveal-delay-1' : 'reveal-delay-3',
          ]"
        >
          <div
            class="education-card group relative grid gap-8 rounded-2xl border border-border bg-background/90 p-7 backdrop-blur-xl md:grid-cols-[190px_1fr] md:p-9"
            @pointermove="handleCardPointerMove"
            @pointerleave="resetCardPointer"
          >

            <!-- Timeline marker -->
            <span
              class="absolute -left-[27px] top-10 h-2.5 w-2.5 rounded-full border-2 border-accent bg-background md:-left-[36px]"
              aria-hidden="true"
            />

            <!-- Period and status -->
            <div class="relative z-10">
              <span class="text-sm font-semibold text-muted">
                {{ String(index + 1).padStart(2, '0') }}
              </span>

              <p class="mt-3 text-sm leading-6 text-muted">
                {{ item.period }}
              </p>

              <span
                class="mt-5 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold"
                :class="
                  item.status === 'Em curso'
                    ? 'bg-accent/10 text-accent'
                    : 'bg-surface text-muted'
                "
              >
                {{ item.status }}
              </span>
            </div>

            <!-- Academic details -->
            <div class="relative z-10">
              <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p class="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                    {{ item.type }}
                  </p>

                  <h3 class="mt-3 text-xl font-bold">
                    {{ item.qualification }}
                  </h3>

                  <p class="mt-2 text-base font-semibold text-accent">
                    {{ item.institution }}
                  </p>
                </div>
              </div>

              <p class="mt-6 max-w-3xl text-sm leading-7 text-muted">
                {{ item.description }}
              </p>

              <!-- Competencies -->
              <div class="mt-7">
                <p class="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  Competências desenvolvidas
                </p>

                <div class="flex flex-wrap gap-2">
                  <span
                    v-for="competency in item.competencies"
                    :key="competency"
                    class="competency-tag rounded-full border border-border bg-surface px-3 py-2 text-xs font-medium text-muted"
                  >
                    {{ competency }}
                  </span>
                </div>
              </div>
            </div>

          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.education-ambient {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.ambient-grid {
  position: absolute;
  inset: 0;

  background-image:
    linear-gradient(to right, var(--border) 1px, transparent 1px),
    linear-gradient(to bottom, var(--border) 1px, transparent 1px);

  background-size: 80px 80px;
  opacity: 0.12;

  mask-image: linear-gradient(
    to bottom,
    transparent,
    black 20%,
    black 80%,
    transparent
  );
}

.ambient-glow {
  position: absolute;
  top: 10%;
  right: -10%;

  width: 500px;
  height: 500px;

  border-radius: 50%;

  background: radial-gradient(
    circle,
    rgb(37 99 235 / 10%),
    transparent 70%
  );

  filter: blur(30px);
  animation: ambient-float 12s ease-in-out infinite alternate;
}

.ambient-orbit {
  position: absolute;

  width: 520px;
  height: 520px;

  border: 1px solid var(--border);
  border-radius: 50%;

  opacity: 0.2;
}

.orbit-one {
  top: -280px;
  left: -180px;
  animation: orbit-rotate 35s linear infinite;
}

.orbit-two {
  right: -300px;
  bottom: -300px;
  width: 650px;
  height: 650px;
  animation: orbit-rotate 45s linear infinite reverse;
}

.education-title {
  background: linear-gradient(
    110deg,
    var(--foreground) 20%,
    var(--accent) 50%,
    var(--foreground) 80%
  );

  background-size: 200% auto;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  animation: title-shimmer 8s ease-in-out infinite;
}

.education-card {
  --pointer-x: 50%;
  --pointer-y: 50%;
  --tilt-x: 0deg;
  --tilt-y: 0deg;

  isolation: isolate;
  overflow: hidden;

  transform:
    perspective(1000px)
    rotateX(var(--tilt-x))
    rotateY(var(--tilt-y));

  transition:
    transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 300ms ease,
    box-shadow 300ms ease;
}

.education-card::before {
  content: '';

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

.education-card:hover {
  border-color: var(--accent);

  box-shadow:
    0 20px 45px -25px rgb(37 99 235 / 30%);
}

.education-card:hover::before {
  opacity: 1;
}

.competency-tag {
  transition:
    color 250ms ease,
    border-color 250ms ease,
    background-color 250ms ease,
    transform 250ms ease;
}

.competency-tag:hover {
  color: var(--accent);
  border-color: var(--accent);
  background-color: rgb(37 99 235 / 6%);
  transform: translateY(-2px);
}

@keyframes ambient-float {
  from {
    transform: translate3d(0, -20px, 0);
  }

  to {
    transform: translate3d(-30px, 30px, 0);
  }
}

@keyframes orbit-rotate {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

@keyframes title-shimmer {
  0%, 100% {
    background-position: 0% center;
  }

  50% {
    background-position: 100% center;
  }
}

@media (prefers-reduced-motion: reduce) {
  .education-card,
  .competency-tag {
    transform: none !important;
    transition: none !important;
  }

  .education-card::before {
    display: none;
  }

  .ambient-glow,
  .ambient-orbit,
  .education-title {
    animation: none !important;
  }
}
</style>
