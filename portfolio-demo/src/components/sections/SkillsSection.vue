
<script setup lang="ts">
import { useReveal } from '../../composables/useReveal'
import { Icon } from '@iconify/vue'

interface SkillCategory {
  title: string
  description: string
  skills: string[]
}

const categories: SkillCategory[] = [
  {
    title: 'Tecnologia e Desenvolvimento',
    description: 'Tecnologias e softwares utilizados em produtividade, gestão, análise e desenvolvimento.',
    skills: [
      'Microsoft 365',
      'Microsoft Project',
      'Power BI',
      'SQL',
      'Python',
      'Trello',
      'ERP',
      'Notion',
      'Jira',
      'Tableau',
      'SAP',
    ],
  },
  {
    title: 'Negócios e Gestão',
    description:
      'Áreas relacionadas com a análise, organização e gestão empresarial.',
    skills: [
      'Business Analysis',
      'Project Management',
      'Business Strategy',
      'Process Analysis',
      'Marketing',
      'Product Owner',
    ],
  },
  {
    title: 'Dados e Ferramentas',
    description:
      'Interesses e ferramentas para trabalhar com informação e apoiar decisões.',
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

const softwareIcons: Record<string, string> = {
  'Microsoft 365': 'simple-icons:microsoftoffice',
  'Microsoft Project': 'simple-icons:microsoftproject',
  'Power BI': 'simple-icons:powerbi',
  SQL: 'simple-icons:postgresql',
  Python: 'simple-icons:python',
  Trello: 'simple-icons:trello',
  ERP: 'lucide:boxes',
  Notion: 'simple-icons:notion',
  Jira: 'simple-icons:jira',
  Tableau: 'simple-icons:tableau',
  SAP: 'simple-icons:sap',
}

const { target, isVisible } = useReveal()
</script>

<template>
  <section
    id="skills"
    ref="target"
    class="relative isolate overflow-hidden border-t border-border px-6 py-28 lg:px-10"
  >
    <div class="skills-ambient" aria-hidden="true" />

    <div class="relative z-10 mx-auto max-w-7xl">
      <div
        class="reveal mb-16"
        :class="{ 'is-visible': isVisible }"
      >
        <div class="mb-6 flex items-center gap-4">
          <span class="h-px w-10 bg-accent" />

          <p class="text-xs font-bold uppercase tracking-[0.3em] text-accent">
            Conhecimentos e competências
          </p>
        </div>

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
          v-for="(category, index) in categories"
          :key="category.title"
          class="reveal skill-card group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-background p-7 md:p-8"
          :class="[
            isVisible ? 'is-visible' : '',
            `reveal-delay-${index + 1}`,
          ]"
        >
          <div class="skill-card-accent" aria-hidden="true" />

          <div class="relative z-10 mb-8 flex items-center justify-between">
            <span class="text-sm font-bold tracking-widest text-accent/70">
              {{ String(index + 1).padStart(2, '0') }}
            </span>

            <span class="h-2 w-2 rounded-full bg-accent/50 transition-all duration-300 group-hover:scale-150 group-hover:bg-accent" />
          </div>

          <div class="relative z-10">
            <h3 class="text-lg font-bold leading-snug">
              {{ category.title }}
            </h3>

            <p class="mt-4 min-h-20 text-sm leading-7 text-muted">
              {{ category.description }}
            </p>

            <!-- Software logos -->
            <div
              v-if="index === 0"
              class="mt-7 grid grid-cols-3 gap-3"
            >
              <div
                v-for="skill in category.skills"
                :key="skill"
                class="software-item flex min-h-24 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface p-3 text-center"
                :title="skill"
              >
                <Icon
                  :icon="softwareIcons[skill]"
                  class="software-icon text-3xl"
                />

                <span class="text-[11px] font-medium leading-tight text-muted">
                  {{ skill }}
                </span>
              </div>
            </div>

            <!-- Other skill categories -->
            <div v-else class="mt-7 flex flex-wrap gap-2">
              <span
                v-for="skill in category.skills"
                :key="skill"
                class="skill-tag rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-foreground"
              >
                {{ skill }}
              </span>
            </div>
          </div>

         <div class="relative z-10 mt-8">
            <div class="h-px w-full bg-border">
              <div class="skill-progress-line h-full w-0 bg-accent transition-[width] duration-700 ease-out group-hover:w-full" />
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.skills-ambient {
  position: absolute;
  z-index: -1;
  top: 5%;
  right: -180px;
  width: 450px;
  height: 450px;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgb(37 99 235 / 7%),
    transparent 70%
  );
  pointer-events: none;
}

.skill-card {
  height: fit-content;
  min-height: 0;

  transition:
    transform 350ms cubic-bezier(0.2, 0.8, 0.2, 1),
    border-color 300ms ease,
    box-shadow 300ms ease;
}

.skill-card:hover {
  transform: translateY(-6px);
  border-color: var(--accent);
  box-shadow: 0 15px 35px -25px rgb(37 99 235 / 35%);
}

.skill-card-accent {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(
    90deg,
    var(--accent),
    #38bdf8,
    transparent
  );
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 500ms ease;
}

.skill-card:hover .skill-card-accent {
  transform: scaleX(1);
}

.software-item {
  transition:
    transform 250ms ease,
    border-color 250ms ease,
    background-color 250ms ease;
}

.software-item:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  background-color: color-mix(
    in srgb,
    var(--accent) 5%,
    var(--background)
  );
}

.software-icon {
  color: var(--foreground);
  transition: color 250ms ease;
}

.software-item:hover .software-icon {
  color: var(--accent);
}

.skill-tag {
  transition:
    color 250ms ease,
    background-color 250ms ease,
    border-color 250ms ease,
    transform 250ms ease;
}

.skill-tag:hover {
  color: var(--accent);
  border-color: var(--accent);
  background: color-mix(
    in srgb,
    var(--accent) 7%,
    var(--background)
  );
  transform: translateY(-2px);
}

@media (prefers-reduced-motion: reduce) {
  .skill-card,
  .skill-tag,
  .software-item,
  .skill-card-accent,
  .skill-progress-line {
    transition: none !important;
  }

  .skill-card:hover,
  .skill-tag:hover,
  .software-item:hover {
    transform: none;
  }
}
</style>
