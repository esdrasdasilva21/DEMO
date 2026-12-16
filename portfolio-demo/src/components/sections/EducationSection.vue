
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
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

function handlePointerMove(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return

  if (
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return

  const card = event.currentTarget as HTMLElement
  const rect = card.getBoundingClientRect()

  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height

  const tiltX = (0.5 - y) * 5
  const tiltY = (x - 0.5) * 5

  card.style.setProperty('--pointer-x', `${x * 100}%`)
  card.style.setProperty('--pointer-y', `${y * 100}%`)
  card.style.setProperty('--tilt-x', `${tiltX}deg`)
  card.style.setProperty('--tilt-y', `${tiltY}deg`)
}

function handlePointerLeave(event: PointerEvent) {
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
    class="academic-section relative isolate overflow-hidden border-t border-border px-6 py-32 lg:px-10"
  >
    <!-- Ambient background -->
    <div class="ambient-background" aria-hidden="true">
      <div class="ambient-light ambient-light-one" />
      <div class="ambient-light ambient-light-two" />
      <div class="ambient-grid" />

      <div class="ambient-orbit orbit-one" />
      <div class="ambient-orbit orbit-two" />
    </div>

    <!-- Floating particles -->
    <div class="particles" aria-hidden="true">
      <span
        v-for="particle in 18"
        :key="particle"
        class="particle"
        :style="{
          '--particle-index': particle,
          '--particle-delay': `${particle * -0.8}s`,
          '--particle-duration': `${12 + (particle % 7) * 2}s`,
        }"
      />
    </div>

    <div class="relative z-10 mx-auto max-w-7xl">

      <!-- Header -->
      <header
        class="reveal mb-24"
        :class="{ 'is-visible': isVisible }"
      >
        <div class="mb-8 flex items-center gap-4">
          <span class="h-px w-12 bg-accent" />

          <p class="text-xs font-bold uppercase tracking-[0.35em] text-accent">
            Academic Journey
          </p>

          <span class="h-px w-12 bg-accent/30" />
        </div>

        <div class="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 class="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
              O conhecimento
              <br />

              <span class="cinematic-title">
                constrói o futuro.
              </span>
            </h2>

            <p class="mt-8 max-w-2xl text-base leading-8 text-muted">
              Cada etapa representa uma nova perspectiva, novas competências
              e uma evolução contínua entre tecnologia, economia e gestão.
            </p>
          </div>

          <div class="header-index hidden text-right lg:block">
            <span class="block text-xs font-semibold uppercase tracking-[0.3em] text-muted">
              Percurso
            </span>

            <span class="mt-2 block text-6xl font-light tracking-tighter text-accent/80">
              01<span class="text-foreground/20">—</span>02
            </span>

            <span class="mt-2 block text-xs tracking-widest text-muted">
              FORMAÇÃO ACADÉMICA
            </span>
          </div>
        </div>
      </header>

      <!-- Timeline -->
      <div class="timeline-container relative">

        <!-- Base line -->
        <div
          class="timeline-track"
          aria-hidden="true"
        />

        <!-- Animated progress -->
        <div
          class="timeline-progress"
          :style="{ height: `${scrollProgress}%` }"
          aria-hidden="true"
        />

        <!-- Education entries -->
        <div class="space-y-24">

          <article
            v-for="(item, index) in education"
            :key="item.institution + item.qualification"
            class="timeline-entry reveal"
            :class="[
              isVisible ? 'is-visible' : '',
              index === 0 ? 'reveal-delay-1' : 'reveal-delay-3',
            ]"
          >
            <!-- Timeline node -->
            <div class="timeline-node" aria-hidden="true">
              <span class="node-core" />
              <span class="node-ring" />
              <span class="node-pulse" />
            </div>

            <!-- Entry content -->
            <div class="grid gap-8 lg:grid-cols-[190px_1fr] lg:gap-14">

              <!-- Side information -->
              <div class="timeline-meta pt-3">
                <span class="block text-xs font-bold uppercase tracking-[0.25em] text-accent">
                  Etapa {{ String(index + 1).padStart(2, '0') }}
                </span>

                <span class="mt-4 block text-sm text-muted">
                  {{ item.period }}
                </span>

                <div class="mt-5 flex items-center gap-2">
                  <span
                    class="status-indicator"
                    :class="item.status === 'Concluído' ? 'status-complete' : 'status-current'"
                  />

                  <span class="text-xs font-semibold text-muted">
                    {{ item.status }}
                  </span>
                </div>
              </div>

              <!-- 3D card -->
              <div
                class="academic-card group relative"
                @pointermove="handlePointerMove"
                @pointerleave="handlePointerLeave"
              >

                <!-- Card illumination -->
                <div class="card-illumination" aria-hidden="true" />

                <!-- Card content -->
                <div class="card-content relative z-10">

                  <div class="mb-10 flex items-start justify-between gap-4">
                    <span class="card-number">
                      0{{ index + 1 }}
                    </span>

                    <div class="card-symbol" aria-hidden="true">
                      <svg
                        v-if="index === 0"
                        viewBox="0 0 48 48"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          x="8"
                          y="8"
                          width="32"
                          height="32"
                          rx="7"
                          stroke="currentColor"
                          stroke-width="1.5"
                        />
                        <path
                          d="M16 18H32M16 24H32M16 30H26"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linecap="round"
                        />
                      </svg>

                      <svg
                        v-else
                        viewBox="0 0 48 48"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M24 7L43 17L24 27L5 17L24 7Z"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M12 22V32L24 39L36 32V22M43 17V30"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </div>
                  </div>

                  <div class="max-w-2xl">
                    <p class="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
                      {{ index === 0 ? 'Tecnologia e multimédia' : 'Economia e gestão' }}
                    </p>

                    <h3 class="card-title text-2xl font-bold leading-tight tracking-tight md:text-4xl">
                      {{ item.qualification }}
                    </h3>

                    <p class="mt-5 text-base font-semibold text-accent">
                      {{ item.institution }}
                    </p>

                    <p class="mt-7 max-w-xl text-sm leading-8 text-muted">
                      {{ item.description }}
                    </p>
                  </div>

                  <div class="mt-12 flex items-center justify-between border-t border-border/70 pt-6">
                    <span class="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                      Formação {{ String(index + 1).padStart(2, '0') }}
                    </span>

                    <span class="card-arrow text-accent" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        class="h-6 w-6"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M5 12H19M19 12L12 5M19 12L12 19"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                <!-- Decorative corner -->
                <div class="card-corner" aria-hidden="true" />
              </div>
            </div>
          </article>
        </div>
      </div>

      <!-- Closing statement -->
      
    </div>
  </section>
</template>

<style scoped>
/* ========================================
   SECTION ENVIRONMENT
======================================== */

.academic-section {
  --cinematic-blue: #2563eb;
  --cinematic-cyan: #38bdf8;

  background:
    radial-gradient(
      ellipse at 50% 0%,
      rgb(37 99 235 / 5%),
      transparent 55%
    ),
    var(--background);
}

:global(html[data-theme="dark"]) .academic-section {
  background:
    radial-gradient(
      ellipse at 50% 0%,
      rgb(37 99 235 / 16%),
      transparent 55%
    ),
    #080d18;
}

/* ========================================
   AMBIENT LIGHTS
======================================== */

.ambient-background {
  position: absolute;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.ambient-light {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  filter: blur(110px);
  opacity: 0.12;
  animation: ambient-float 12s ease-in-out infinite alternate;
}

.ambient-light-one {
  top: 5%;
  left: -250px;
  background: #2563eb;
}

.ambient-light-two {
  top: 45%;
  right: -300px;
  background: #38bdf8;
  animation-delay: -6s;
}

:global(html[data-theme="dark"]) .ambient-light {
  opacity: 0.2;
}

.ambient-grid {
  position: absolute;
  inset: 0;
  opacity: 0.16;

  background-image:
    linear-gradient(var(--border) 1px, transparent 1px),
    linear-gradient(90deg, var(--border) 1px, transparent 1px);

  background-size: 80px 80px;

  mask-image: linear-gradient(
    to bottom,
    transparent,
    black 15%,
    black 80%,
    transparent
  );
}

.ambient-orbit {
  position: absolute;
  width: 420px;
  height: 420px;
  border: 1px solid rgb(37 99 235 / 12%);
  border-radius: 50%;
}

.orbit-one {
  top: 12%;
  right: -300px;
  animation: orbit-rotation 35s linear infinite;
}

.orbit-two {
  top: 55%;
  left: -330px;
  width: 500px;
  height: 500px;
  border-color: rgb(56 189 248 / 10%);
  animation: orbit-rotation 45s linear infinite reverse;
}

/* ========================================
   FLOATING PARTICLES
======================================== */

.particles {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.particle {
  position: absolute;

  top: calc(
    (var(--particle-index) * 5.3%) + 2%
  );

  left: calc(
    (var(--particle-index) * 17.7%) - 10%
  );

  width: 3px;
  height: 3px;

  border-radius: 50%;
  background: var(--accent);

  opacity: 0;
  box-shadow: 0 0 12px var(--accent);

  animation:
    particle-float
    var(--particle-duration)
    var(--particle-delay)
    ease-in-out
    infinite;
}

@keyframes particle-float {
  0%, 100% {
    opacity: 0;
    transform: translate3d(0, 25px, 0);
  }

  30%, 70% {
    opacity: 0.65;
  }

  50% {
    opacity: 0.9;
    transform: translate3d(35px, -55px, 0);
  }
}

/* ========================================
   HEADER
======================================== */

.cinematic-title {
  background: linear-gradient(
    110deg,
    var(--accent),
    #38bdf8,
    #818cf8,
    var(--accent)
  );

  background-size: 250% auto;

  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;

  animation: title-shimmer 8s linear infinite;
}

.header-index {
  animation: index-float 6s ease-in-out infinite;
}

/* ========================================
   TIMELINE
======================================== */

.timeline-container {
  padding-left: 0;
}

.timeline-track,
.timeline-progress {
  position: absolute;
  top: 0;
  left: 7px;
  width: 1px;
  pointer-events: none;
}

.timeline-track {
  height: 100%;
  background: var(--border);
}

.timeline-progress {
  z-index: 1;

  background: linear-gradient(
    to bottom,
    #38bdf8,
    #2563eb,
    transparent
  );

  box-shadow:
    0 0 8px rgb(37 99 235 / 70%),
    0 0 22px rgb(37 99 235 / 35%);

  transition: height 100ms linear;
}

.timeline-entry {
  position: relative;
  padding-left: 38px;
}

.timeline-node {
  position: absolute;
  top: 8px;
  left: 0;

  z-index: 3;

  display: grid;
  width: 16px;
  height: 16px;

  place-items: center;
}

.node-core {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);

  box-shadow:
    0 0 8px var(--accent),
    0 0 18px rgb(37 99 235 / 65%);
}

.node-ring,
.node-pulse {
  position: absolute;
  inset: 0;
  border: 1px solid var(--accent);
  border-radius: 50%;
}

.node-ring {
  animation: node-ring 3s ease-out infinite;
}

.node-pulse {
  animation: node-ring 3s ease-out 1.5s infinite;
}

/* ========================================
   ACADEMIC CARDS
======================================== */

.academic-card {
  --pointer-x: 50%;
  --pointer-y: 50%;
  --tilt-x: 0deg;
  --tilt-y: 0deg;

  position: relative;
  isolation: isolate;
  overflow: hidden;

  min-height: 430px;

  border: 1px solid var(--border);
  border-radius: 24px;

  background:
    linear-gradient(
      135deg,
      color-mix(in srgb, var(--background) 95%, var(--accent)),
      var(--background) 60%
    );

  transform:
    perspective(1200px)
    rotateX(var(--tilt-x))
    rotateY(var(--tilt-y));

  transition:
    transform 400ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 400ms ease,
    box-shadow 400ms ease;
}

:global(html[data-theme="dark"]) .academic-card {
  background:
    linear-gradient(
      135deg,
      rgb(21 34 57 / 95%),
      rgb(8 13 24 / 95%)
    );
}

.academic-card:hover {
  border-color: var(--accent);

  box-shadow:
    0 25px 80px -35px rgb(37 99 235 / 35%),
    inset 0 0 35px rgb(37 99 235 / 5%);
}

.card-content {
  padding: 34px;
}

.card-illumination {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;

  background: radial-gradient(
    450px circle at var(--pointer-x) var(--pointer-y),
    rgb(56 189 248 / 14%),
    transparent 65%
  );

  opacity: 0;
  transition: opacity 400ms ease;
}

.academic-card:hover .card-illumination {
  opacity: 1;
}

.card-number {
  font-size: clamp(4rem, 9vw, 7rem);
  font-weight: 800;
  line-height: 0.9;
  letter-spacing: -0.1em;

  color: var(--accent);
  opacity: 0.12;

  transition:
    opacity 400ms ease,
    transform 500ms cubic-bezier(0.2, 0.8, 0.2, 1);
}

.academic-card:hover .card-number {
  opacity: 0.3;
  transform: translate3d(0, -5px, 0);
}

.card-symbol {
  width: 56px;
  height: 56px;

  display: grid;
  place-items: center;

  color: var(--accent);

  border: 1px solid var(--border);
  border-radius: 16px;

  background: color-mix(
    in srgb,
    var(--surface) 75%,
    transparent
  );

  transition:
    transform 500ms ease,
    border-color 300ms ease,
    box-shadow 300ms ease;
}

.card-symbol svg {
  width: 27px;
  height: 27px;
}

.academic-card:hover .card-symbol {
  transform: rotate(-8deg) scale(1.08);

  border-color: var(--accent);

  box-shadow:
    0 0 25px rgb(37 99 235 / 18%);
}

.card-title {
  transition: color 300ms ease;
}

.academic-card:hover .card-title {
  color: var(--accent);
}

.card-arrow {
  transition: transform 400ms ease;
}

.academic-card:hover .card-arrow {
  transform: translateX(8px);
}

.card-corner {
  position: absolute;
  right: -70px;
  bottom: -100px;

  width: 250px;
  height: 250px;

  border: 1px solid rgb(37 99 235 / 15%);
  border-radius: 50%;

  box-shadow:
    0 0 0 30px rgb(37 99 235 / 3%),
    0 0 0 60px rgb(37 99 235 / 2%);

  pointer-events: none;
  transition: transform 700ms ease;
}

.academic-card:hover .card-corner {
  transform: scale(1.3) translate(-15px, -15px);
}

/* ========================================
   STATUS
======================================== */

.status-indicator {
  width: 7px;
  height: 7px;
  flex-shrink: 0;
  border-radius: 50%;
}

.status-complete {
  background: #10b981;
  box-shadow: 0 0 12px rgb(16 185 129 / 55%);
}

.status-current {
  background: #3b82f6;
  box-shadow: 0 0 12px rgb(59 130 246 / 65%);
  animation: status-pulse 2s ease-in-out infinite;
}

/* ========================================
   KEYFRAMES
======================================== */

@keyframes ambient-float {
  from {
    transform: translate3d(0, 0, 0) scale(1);
  }

  to {
    transform: translate3d(70px, 50px, 0) scale(1.15);
  }
}

@keyframes orbit-rotation {
  to {
    transform: rotate(360deg);
  }
}

@keyframes title-shimmer {
  to {
    background-position: 250% center;
  }
}

@keyframes index-float {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-10px);
  }
}

@keyframes node-ring {
  0% {
    transform: scale(0.8);
    opacity: 0.8;
  }

  100% {
    transform: scale(2.5);
    opacity: 0;
  }
}

@keyframes status-pulse {
  0%, 100% {
    opacity: 1;
  }

  50% {
    opacity: 0.45;
  }
}

/* ========================================
   RESPONSIVE
======================================== */

@media (max-width: 640px) {
  .academic-card {
    min-height: 390px;
    border-radius: 20px;
  }

  .card-content {
    padding: 24px;
  }

  .timeline-entry {
    padding-left: 30px;
  }

  .timeline-track,
  .timeline-progress {
    left: 7px;
  }

  .academic-section {
    padding-top: 96px;
    padding-bottom: 96px;
  }
}

/* ========================================
   REDUCED MOTION
======================================== */

@media (prefers-reduced-motion: reduce) {
  .ambient-light,
  .ambient-orbit,
  .particle,
  .cinematic-title,
  .header-index,
  .node-ring,
  .node-pulse,
  .status-current {
    animation: none !important;
  }

  .academic-card {
    transform: none !important;
    transition: none !important;
  }

  .card-illumination {
    display: none;
  }

  .card-corner,
  .card-number,
  .card-symbol,
  .card-arrow {
    transition: none !important;
  }

  .timeline-progress {
    transition: none;
  }
}
</style>
