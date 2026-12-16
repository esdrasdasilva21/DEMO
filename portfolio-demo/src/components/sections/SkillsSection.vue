
<script setup lang="ts">
interface SkillCategory {
  title: string
  description: string
  skills: string[]
}

const categories: SkillCategory[] = [
  {
    title: 'Tecnologia e Desenvolvimento',
    description: 'Tecnologias e conhecimentos ligados ao desenvolvimento de soluções digitais.',
    skills: [
      'HTML',
      'CSS',
      'JavaScript',
      'TypeScript',
      'Vue.js',
      'React',
      'Node.js',
      'Git',
      'GitHub',
    ],
  },
  {
    title: 'Negócios e Gestão',
    description: 'Áreas relacionadas com a análise, organização e gestão empresarial.',
    skills: [
      'Business Analysis',
      'Project Management',
      'Business Strategy',
      'Process Analysis',
      'Marketing',
      'Economics',
    ],
  },
  {
    title: 'Dados e Ferramentas',
    description: 'Interesses e ferramentas para trabalhar com informação e apoiar decisões.',
    skills: [
      'Data Analysis',
      'Data Visualization',
      'Microsoft Excel',
      'SQL',
      'Power BI',
      'Analytical Thinking',
    ],
  },
]
</script>

<template>
  <section
    id="skills"
    class="border-t border-border px-6 py-28 lg:px-10"
  >
    <div class="mx-auto max-w-7xl">
      <div class="mb-16">
        <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
          Conhecimentos e competências
        </p>

        <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">
          Competências<span class="text-accent">.</span>
        </h2>

        <p class="mt-5 max-w-2xl text-base leading-8 text-muted">
          Tecnologias, conhecimentos e áreas de interesse que fazem parte
          do meu desenvolvimento académico e profissional.
        </p>
      </div>

      <div class="grid gap-6 lg:grid-cols-3">
        <article
          v-for="category in categories"
          :key="category.title"
          class="rounded-2xl border border-border bg-background p-7 transition-colors hover:border-accent/50 md:p-8"
        >
          <h3 class="text-lg font-bold">
            {{ category.title }}
          </h3>

          <p class="mt-4 min-h-20 text-sm leading-7 text-muted">
            {{ category.description }}
          </p>

          <div class="mt-7 flex flex-wrap gap-2">
            <span
              v-for="skill in category.skills"
              :key="skill"
              class="rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              {{ skill }}
            </span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
