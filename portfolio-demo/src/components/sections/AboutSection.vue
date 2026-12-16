
<script setup lang="ts">
const interests = [
  'Tecnologia',
  'Gestão de negócios',
  'Análise de dados',
  'Marketing',
  'Consultoria',
  'Inovação',
]
</script>

<template>
  <section
    id="about"
    class="border-t border-border bg-surface/40 px-6 py-28 lg:px-10"
  >
    <div class="mx-auto max-w-7xl">
      <div class="mb-16">
        <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
          Conhece-me melhor
        </p>

        <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">
          Sobre mim<span class="text-accent">.</span>
        </h2>
      </div>

      <div class="grid gap-16 lg:grid-cols-2 lg:gap-24">
        <!-- Apresentação -->
        <div>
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

        <!-- Áreas de interesse -->
        <div>
          <h3 class="mb-6 text-xl font-semibold">
            Áreas de interesse
          </h3>

          <div class="flex flex-wrap gap-3">
            <span
              v-for="interest in interests"
              :key="interest"
              class="rounded-full border border-border bg-background px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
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
