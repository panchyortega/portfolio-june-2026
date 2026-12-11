<script>
  // Ancho compartido de la propuesta 'columna': el texto del hero y la columna de proyectos miden lo mismo
  const COL = '640px';
  import { base } from '$app/paths';
  import { projects } from '$lib/data/projects.js';
  import { readingTime } from '$lib/markdown.js';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import HeroDesk from '$lib/components/HeroDesk.svelte';
  import ProjectRow from '$lib/components/ProjectRow.svelte';
  import HeroClasico from '$lib/components/HeroClasico.svelte';
  import { heroVersion } from '$lib/stores/heroVersion.js';
</script>

<svelte:head>
  <title>Fran Ortega — Product Designer</title>
  <meta name="description" content="Portfolio de Fran Ortega, Product Designer en Santiago, Chile." />
</svelte:head>

{#if $heroVersion === 'clasico'}
  <HeroClasico />
{:else if $heroVersion === 'columna'}
  <HeroDesk textWidth={COL} />
{:else}
  <HeroDesk />
{/if}

<main>
  <section class="projects">
    <h2 class="projects-title type-h1" class:projects-title--col={$heroVersion === 'columna'} style={$heroVersion === 'columna' ? `--col:${COL}` : undefined}>Proyectos</h2>
    {#if $heroVersion === 'columna'}
      <div class="projects-col" style="--col:{COL}">
        {#each projects as p}
          <ProjectRow
            href="/proyectos/{p.slug}"
            title={p.title}
            subtitle={p.ficha?.subtitle}
            desc={p.ficha?.resumen ?? p.desc}
            chips={p.ficha?.chips ?? []}
            datos={p.ficha?.datos ?? []}
            image={p.image ? `${base}${p.image}` : undefined}
            imageLabel={p.imageLabel}
          />
        {/each}
      </div>
    {:else}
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
    {/if}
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

  /* Propuesta 'columna' */
  /* Mismo cálculo que el texto del hero: hasta --col o la mitad de la pantalla; en mobile, todo el ancho */
  .projects-col {
    max-width: min(var(--col), 50vw);
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 40px;
  }
  .projects-title--col {
    max-width: min(var(--col), 50vw);
    margin-left: auto;
    margin-right: auto;
  }

  @media (max-width: 700px) {
    .projects-col, .projects-title--col { max-width: none; }
  }

  @media (max-width: 900px) {
    .projects-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 600px) {
    .projects-grid { grid-template-columns: 1fr; }
  }
</style>
