
<script setup lang="ts">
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
</script>

<template>
  <section
    id="education"
    class="border-t border-border bg-surface/40 px-6 py-28 lg:px-10"
  >
    <div class="mx-auto max-w-7xl">
      <div class="mb-16">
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

      <div class="grid gap-6 md:grid-cols-2">
        <article
          v-for="item in education"
          :key="item.institution + item.qualification"
          class="flex flex-col rounded-2xl border border-border bg-background p-7 transition-colors hover:border-accent/50 md:p-9"
        >
          <div class="mb-8 flex items-center justify-between gap-3">
            <span class="text-xs font-semibold uppercase tracking-wider text-muted">
              {{ item.period }}
            </span>

            <span
              class="rounded-full px-3 py-1.5 text-xs font-semibold"
              :class="statusStyles[item.status]"
            >
              {{ item.status }}
            </span>
          </div>

          <h3 class="text-xl font-bold">
            {{ item.qualification }}
          </h3>

          <p class="mt-3 font-semibold text-accent">
            {{ item.institution }}
          </p>

          <p class="mt-5 text-sm leading-7 text-muted">
            {{ item.description }}
          </p>
        </article>
      </div>
    </div>
  </section>
</template>
