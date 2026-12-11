<script>
  import { base } from '$app/paths';
  import { projects } from '$lib/data/projects.js';
  import { readingTime } from '$lib/markdown.js';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import HeroDesk from '$lib/components/HeroDesk.svelte';
  import HeroClasico from '$lib/components/HeroClasico.svelte';
  import { heroVersion } from '$lib/stores/heroVersion.js';
</script>

<svelte:head>
  <title>Fran Ortega — Product Designer</title>
  <meta name="description" content="Portfolio de Fran Ortega, Product Designer en Santiago, Chile." />
</svelte:head>

{#if $heroVersion === 'clasico'}
  <HeroClasico />
{:else}
  <HeroDesk />
{/if}

<main>
  <section class="projects">
    <h2 class="projects-title type-h1">Proyectos</h2>
    <div class="projects-grid">
      {#each projects as p}
        <ProjectCard
          variant="clasica"
          href="/proyectos/{p.slug}"
          title={p.title}
          desc={p.desc}
          image={p.image ? `${base}${p.image}` : undefined}
          imageLabel={p.imageLabel}
          tags={p.tags}
          readingTime={readingTime(p.content, p)}
        />
      {/each}
    </div>
  </section>
</main>

<style>
  main {
    max-width: var(--site-max);
    margin: 0 auto;
    padding: 0 var(--space-32);
  }

  /* Proyectos */
  .projects {
    padding-bottom: var(--spacing-section-md);
  }
  .projects-title {
    color: var(--text-primary);
    display: block;
    margin-bottom: var(--space-24);
  }
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-gap-lg);
  }

  @media (max-width: 900px) {
    .projects-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 600px) {
    .projects-grid { grid-template-columns: 1fr; }
  }
</style>
