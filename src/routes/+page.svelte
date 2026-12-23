<script>
  // Propuesta 'columna': ancho del texto del hero y de la columna de proyectos.
  // El texto del hero no puede pasar de ~640px sin chocar con los objetos del escritorio.
  const COL = '640px';
  const COL_PROYECTOS = '880px';
  import { base } from '$app/paths';
  import { localizedProjects } from '$lib/data/projects.js';
  import { lang } from '$lib/stores/lang.js';
  import { t } from '$lib/i18n/ui.js';
  import { readingTime } from '$lib/markdown.js';
  import ProjectCard from '$lib/components/ProjectCard.svelte';
  import HeroDesk from '$lib/components/HeroDesk.svelte';
  import ProjectRow from '$lib/components/ProjectRow.svelte';
  import HomePartida from '$lib/components/HomePartida.svelte';
  import HeroClasico from '$lib/components/HeroClasico.svelte';
  import HeroTermo from '$lib/components/HeroTermo.svelte';
  import { heroVersion } from '$lib/stores/heroVersion.js';

  // Propuesta 'minimo': el hero mantiene el texto y deja solo la foto, el cursor y los dos
  // stickers de destello, en diagonal: foto + destello arriba a la izquierda, estrella + cursor abajo a la derecha. Los proyectos van igual que en 'columna'.
  const MIN_OBJS = ['photo', 'pxcur', 'n2', 'n9'];
  const MIN_LAYOUT = {
    web: { photo: [0.18, 0.219, -6, 1.35], n9: [0.258, 0.082, 12], n2: [0.8, 0.722, 10], pxcur: [0.73, 0.864, -14] },
    mobile: { photo: [0.67, 0.163, -6], n9: [0.85, 0.11, 12], n2: [0.15, 0.81, 10], pxcur: [0.34, 0.845, -14] }
  };
  // Alto fijo del hero (web / mobile). Los botones van bajo el texto y el cursor y la estrella quedan debajo de ellos.
  const MIN_H = '640px';
  const MIN_H_MOBILE = '590px';
  let projects = $derived(localizedProjects($lang));
  let enColumna = $derived($heroVersion === 'columna' || $heroVersion === 'minimo' || $heroVersion === 'termo');
</script>

<svelte:head>
  <title>{$t('site.fullName')} — Product Designer</title>
  <meta name="description" content={$t('site.description')} />
</svelte:head>

{#if $heroVersion === 'termo'}
  <HeroTermo />
{:else if $heroVersion === 'clasico'}
  <HeroClasico />
{:else if $heroVersion === 'minimo'}
  <HeroDesk textWidth={COL} only={MIN_OBJS} layout={MIN_LAYOUT} height={MIN_H} heightMobile={MIN_H_MOBILE} textTop="56.9%" textTopMobile="47.8%" minScale={0.8} flowMobile />
{:else if $heroVersion === 'columna'}
  <HeroDesk textWidth={COL} />
{:else}
  <HeroDesk />
{/if}

<main>
  <section class="projects">
    <h2 class="projects-title type-h2" class:projects-title--col={enColumna} style={enColumna ? `--col:${COL_PROYECTOS}` : undefined}>{$t('home.proyectos')}</h2>
    {#if enColumna}
      <div class="projects-col" style="--col:{COL_PROYECTOS}">
        {#each projects as p}
          <ProjectRow
            href="/proyectos/{p.slug}"
            title={p.title}
            desc={p.ficha?.resumen ?? p.desc}
            tags={p.tags ?? []}
            chips={p.ficha?.chips ?? []}
            readingTime={readingTime(p.content, p, $lang)}
            image={p.image ? `${base}${p.image}` : undefined}
            imageLabel={p.imageLabel}
            favorito={p.favorito}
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
            readingTime={readingTime(p.content, p, $lang)}
          />
        {/each}
      </div>
    {/if}
  </section>
  <HomePartida {projects} />
</main>

<style>
  /* Ancho máximo de los proyectos del home: 1024px, un 20 % menos que --site-max (1280px). El hero conserva su ancho. */
  main {
    max-width: 1024px;
    margin: 0 auto;
    padding: 0 var(--spacing-gutter); /* 32px en web, 24px en mobile: igual que los casos */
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
  .projects-col {
    max-width: var(--col);
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 80px; /* entre proyectos en web */
  }
  .projects-title--col {
    max-width: var(--col);
    margin-left: auto;
    margin-right: auto;
    margin-bottom: 48px; /* título → primer proyecto en web (más cerca que entre proyectos, pedido de Panchy dic 2026) */
    padding-top: 0;       /* el aire entre el hero y el título lo da el hero (HeroTermo, min-height) */
  }

  @media (max-width: 700px) {
    .projects-col, .projects-title--col { max-width: none; }
    .projects-col { gap: 64px; } /* entre proyectos en mobile */
    /* Mobile: el espacio del hero al título es el mayor; título → primer proyecto y entre proyectos, iguales */
    .projects-title--col {
      margin-bottom: 64px; /* título → primer proyecto, igual que entre proyectos */
      padding-top: 15px;   /* + ~65px de aire al final del hero = ~80px desde el último objeto */
    }
  }

  @media (max-width: 900px) {
    .projects-grid { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 600px) {
    .projects-grid { grid-template-columns: 1fr; }
  }
</style>
