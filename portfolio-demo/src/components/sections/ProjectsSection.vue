
<script setup lang="ts">
interface Project {
  title: string
  category: string
  description: string
  technologies: string[]
  github: string
  demo?: string
  status: 'Concluído' | 'Em desenvolvimento'
}

const projects: Project[] = [
  {
    title: 'ClassFlow',
    category: 'Educação e Tecnologia',
    description:
      'Plataforma de gestão de turmas e organização de trabalhos em grupo, concebida para simplificar a gestão de estudantes e actividades académicas.',
    technologies: ['Node.js', 'TypeScript', 'Prisma', 'PostgreSQL'],
    github: 'https://github.com/esdrasdasilva21',
    status: 'Em desenvolvimento',
  },
  {
    title: 'Alfabeto Vivo',
    category: 'Educação e Desenvolvimento Web',
    description:
      'Aplicação interactiva de aprendizagem do alfabeto, com actividades visuais e exercícios de reconhecimento e desenho de letras.',
    technologies: ['Vue.js', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/esdrasdasilva21',
    status: 'Em desenvolvimento',
  },
  {
    title: 'Luanda AR City',
    category: 'Realidade Aumentada',
    description:
      'Conceito de experiência digital interactiva orientada para a descoberta de locais turísticos e espaços de lazer em Luanda.',
    technologies: ['Unity', 'C#', 'AR/VR'],
    github: 'https://github.com/esdrasdasilva21',
    status: 'Em desenvolvimento',
  },
]

const statusStyles = {
  Concluído: 'bg-emerald-500/10 text-emerald-600',
  'Em desenvolvimento': 'bg-blue-500/10 text-blue-600',
}
</script>

<template>
  <section
    id="projects"
    class="border-t border-border bg-surface/40 px-6 py-28 lg:px-10"
  >
    <div class="mx-auto max-w-7xl">
      <div class="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            Trabalho desenvolvido
          </p>

          <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">
            Projectos<span class="text-accent">.</span>
          </h2>

          <p class="mt-5 max-w-2xl text-base leading-8 text-muted">
            Projectos que reflectem a aplicação prática de conhecimentos
            em tecnologia, desenvolvimento e inovação.
          </p>
        </div>

        <a
          href="https://github.com/esdrasdasilva21"
          target="_blank"
          rel="noopener noreferrer"
          class="text-sm font-semibold text-accent transition-opacity hover:opacity-70"
        >
          Explorar GitHub ↗
        </a>
      </div>

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="project in projects"
          :key="project.title"
          class="flex flex-col rounded-2xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 md:p-8"
        >
          <div class="mb-6 flex items-center justify-between gap-3">
            <span class="text-xs font-semibold uppercase tracking-wider text-muted">
              {{ project.category }}
            </span>

            <span
              class="rounded-full px-3 py-1.5 text-xs font-semibold"
              :class="statusStyles[project.status]"
            >
              {{ project.status }}
            </span>
          </div>

          <h3 class="text-xl font-bold">
            {{ project.title }}
          </h3>

          <p class="mt-4 flex-1 text-sm leading-7 text-muted">
            {{ project.description }}
          </p>

          <div class="mt-7 flex flex-wrap gap-2">
            <span
              v-for="technology in project.technologies"
              :key="technology"
              class="rounded-lg bg-surface px-3 py-2 text-xs font-medium text-muted"
            >
              {{ technology }}
            </span>
          </div>

          <div class="mt-8 border-t border-border pt-5">
            <a
              :href="project.github"
              target="_blank"
              rel="noopener noreferrer"
              class="text-sm font-semibold transition-colors hover:text-accent"
            >
              GitHub ↗
            </a>

            <a
              v-if="project.demo"
              :href="project.demo"
              target="_blank"
              rel="noopener noreferrer"
              class="ml-5 text-sm font-semibold text-accent"
            >
              Ver demonstração ↗
            </a>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
