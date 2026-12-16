
<script setup lang="ts">
interface ContactLink {
  label: string
  value: string
  href: string
  description: string
}

const contacts: ContactLink[] = [
  {
    label: 'Email',
    value: 'O teu endereço de email',
    href: 'mailto:teuemail@exemplo.com',
    description: 'Para oportunidades profissionais e colaborações.',
  },
  {
    label: 'LinkedIn',
    value: 'Perfil profissional',
    href: 'https://www.linkedin.com/',
    description: 'Acompanha o meu percurso profissional.',
  },
  {
    label: 'GitHub',
    value: 'Repositórios e projectos',
    href: 'https://github.com/esdrasdasilva21',
    description: 'Explora os meus projectos e trabalhos técnicos.',
  },
]

</script>

<template>
  <section
    id="contact"
    class="border-t border-border px-6 py-28 lg:px-10"
  >
    <div class="mx-auto max-w-7xl">
      <div class="mx-auto max-w-3xl text-center">
        <p class="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
          Vamos conversar
        </p>

        <h2 class="text-3xl font-bold tracking-tight sm:text-5xl">
          Vamos criar algo
          <span class="text-accent">relevante.</span>
        </h2>

        <p class="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted">
          Estou aberto a oportunidades, projectos, colaborações e conversas
          relacionadas com tecnologia, negócios e inovação.
        </p>
      </div>

      <div class="mx-auto mt-16 grid max-w-5xl gap-5 md:grid-cols-3">
        <a
          v-for="contact in contacts"
          :key="contact.label"
          :href="contact.href"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-2xl border border-border bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50"
        >
          <h3 class="text-lg font-bold">
            {{ contact.label }}
          </h3>

          <p class="mt-4 break-words text-sm font-semibold text-accent">
            {{ contact.value }}
          </p>

          <p class="mt-4 text-sm leading-7 text-muted">
            {{ contact.description }}
          </p>

          <span class="mt-7 inline-block text-sm font-semibold">
            Aceder ↗
          </span>
        </a>
      </div>
    </div>
  </section>
</template>
