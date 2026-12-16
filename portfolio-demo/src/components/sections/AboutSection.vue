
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
    class="border-t border-border bg-surface/40 px-6 py-28 lg:px-10"
  >
    <div class="mx-auto max-w-7xl">

      <!-- Debug indicator -->
      <div
        class="mb-8 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-bold"
        :class="isVisible
          ? 'border-green-500 bg-green-500/10 text-green-600'
          : 'border-orange-500 bg-orange-500/10 text-orange-600'"
      >
        <span class="h-2 w-2 rounded-full bg-current"></span>
        {{ isVisible ? 'OBSERVADOR ACTIVADO' : 'À ESPERA DA SECÇÃO' }}
      </div>

      <!-- Heading -->
      <div
        class="reveal-test"
        :class="{ 'reveal-active': isVisible }"
      >
        <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
          Conhece-me melhor
        </p>

        <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">
          Sobre mim<span class="text-accent">.</span>
        </h2>
      </div>

      <div class="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-24">

        <!-- Presentation -->
        <div
          class="reveal-test"
          :class="{ 'reveal-active': isVisible }"
          style="--reveal-delay: 300ms"
        >
          <h3 class="mb-6 text-xl font-semibold leading-relaxed sm:text-2xl">
            Interessado na intersecção entre tecnologia, negócios e análise de dados.
          </h3>

          <div class="space-y-5 text-base leading-8 text-muted">
            <p>
              Acredito que a tecnologia e a análise de informação desempenham
              um papel fundamental na resolução de problemas e na criação
              de oportunidades.
            </p>

            <p>
              Tenho particular interesse em compreender como as organizações
              funcionam, interpretar dados e utilizar ferramentas tecnológicas
              para apoiar decisões e desenvolver soluções.
            </p>

            <p>
              Procuro continuamente adquirir conhecimentos, desenvolver
              competências e transformar ideias em projectos com utilidade
              prática.
            </p>
          </div>
        </div>

        <!-- Interests -->
        <div
          class="reveal-test"
          :class="{ 'reveal-active': isVisible }"
          style="--reveal-delay: 600ms"
        >
          <h3 class="mb-6 text-xl font-semibold">
            Áreas de interesse
          </h3>

          <div class="flex flex-wrap gap-3">
            <span
              v-for="(interest, index) in interests"
              :key="interest"
              class="interest-test rounded-full border border-border bg-background px-5 py-3 text-sm font-medium"
              :style="{ '--tag-delay': `${900 + index * 180}ms` }"
            >
              {{ interest }}
            </span>
          </div>

          <div class="mt-12 border-t border-border pt-8">
            <p class="mb-2 text-sm font-semibold text-foreground">
              Objectivo
            </p>

            <p class="text-sm leading-7 text-muted">
              Desenvolver uma carreira que combine tecnologia, pensamento
              analítico e estratégia empresarial, contribuindo para
              decisões mais informadas e melhores resultados.
            </p>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
.reveal-test {
  opacity: 0;
  transform: translateY(100px) scale(0.85) rotate(-3deg);
  filter: blur(10px);

  transition:
    opacity 1200ms ease,
    transform 1200ms cubic-bezier(0.16, 1, 0.3, 1),
    filter 1200ms ease;

  transition-delay: var(--reveal-delay, 0ms);
}

.reveal-test.reveal-active {
  opacity: 1;
  transform: translateY(0) scale(1) rotate(0);
  filter: blur(0);
}

.interest-test {
  opacity: 0;
  transform: translateY(45px) scale(0.7) rotate(-8deg);
  filter: blur(5px);

  transition:
    opacity 700ms ease,
    transform 700ms cubic-bezier(0.16, 1, 0.3, 1),
    filter 700ms ease,
    border-color 200ms ease,
    color 200ms ease;

  transition-delay: var(--tag-delay, 0ms);
}

.reveal-active .interest-test {
  opacity: 1;
  transform: translateY(0) scale(1) rotate(0);
  filter: blur(0);
}

.interest-test:hover {
  border-color: var(--accent);
  color: var(--accent);
  transform: translateY(-5px);
}

@media (prefers-reduced-motion: reduce) {
  .reveal-test,
  .interest-test {
    opacity: 1;
    transform: none;
    filter: none;
    transition: none;
  }
}
</style>
