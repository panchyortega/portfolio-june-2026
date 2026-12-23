<!--
  CaseContent — un caso de estudio completo. Lo usan la página del caso
  (link directo) y el sheet que se abre sobre el sitio en mobile (CaseSheet).
  @prop {{ es: object, en: object }} data - lo que devuelve el load de /proyectos/[slug]
  @prop {boolean} [sheet] - dentro del sheet: sin "Volver" (se cierra con el handle)
-->
<script>
  import { base } from '$app/paths';
  import { setupMermaid } from '$lib/mermaid.js';
  import { setupZoomImages } from '$lib/zoomImage.js';
  import { setupVideos } from '$lib/videoFrame.js';
  import { setupAnnotations } from '$lib/annotations.js';
  import ContentLayout from '$lib/components/ContentLayout.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';
  import MetaCard from '$lib/components/MetaCard.svelte';
  import Button from '$lib/components/Button.svelte';
  import NavCaso from '$lib/components/NavCaso.svelte';
  import { ArrowLeft, ArrowRight } from '@lucide/svelte';
  import Icon from '$lib/components/Icon.svelte';
  import { lang } from '$lib/stores/lang.js';
  import { t } from '$lib/i18n/ui.js';
  import { readingTime } from '$lib/markdown.js';

  let { data, sheet = false } = $props();
  let { project, html, toc, prev, next } = $derived(data[$lang] ?? data.es);

  // Los casos que abren con la sección TL;DR muestran el tiempo de lectura en vez
  // de la bajada (el resumen ya cumple ese rol). El resto (Otros, Glukko) la mantiene.
  let hasTldr = $derived(toc[0]?.id === '01-tl-dr');

  let proseEl;

  // $effect (no onMount): al pasar de un proyecto a otro con anterior/siguiente,
  // SvelteKit reutiliza este componente y onMount no se vuelve a ejecutar.
  // Leer `html` hace que todo se reconfigure cada vez que cambia el contenido.
  $effect(() => {
    html;
    const cleanupMermaid = setupMermaid(proseEl);
    const cleanupZoomImages = setupZoomImages(proseEl);
    const cleanupVideos = setupVideos(proseEl);
    const cleanupAnnotations = setupAnnotations(proseEl);

    return () => {
      cleanupMermaid();
      cleanupZoomImages();
      cleanupVideos();
      cleanupAnnotations();
    };
  });
</script>

<ContentLayout tocItems={toc}>
  {#snippet left()}
    <MetaCard items={project.meta} />
  {/snippet}

  <PageHeader
    title={project.title}
    subtitle={hasTldr ? undefined : project.desc}
    readingTime={hasTldr ? readingTime(project.content, project, $lang) : undefined}
    backHref={sheet ? undefined : `${base}/`}
  />

  <article class="prose" bind:this={proseEl}>
    {@html html}
  </article>

  <nav class="project-nav">
    <Button variant="ghost" href={`${base}/proyectos/${prev.slug}`}><Icon icon={ArrowLeft} size="md" /> {$t('proyecto.anterior')}</Button>
    <Button variant="primary" href={`${base}/proyectos/${next.slug}`}>{$t('proyecto.siguiente')} <Icon icon={ArrowRight} size="md" /></Button>
  </nav>
</ContentLayout>

{#if !sheet}<NavCaso items={toc} label={project.label} {prev} {next} />{/if}

<style>
  .project-nav {
    margin-top: var(--spacing-section-sm);
    padding-top: var(--spacing-inset-xl);
    border-top: var(--border-width-sm) solid var(--border-neutral-primary);
    display: flex;
    justify-content: flex-end;
    gap: var(--spacing-gap-sm);
  }
  /* En mobile, anterior y siguiente van en la barra fija (NavCaso) */
  @media (max-width: 900px) {
    .project-nav { display: none; }
  }

  /* ── Prose — estilos del markdown renderizado ── */
  /* Tipografía de h2/h3/p: clases .type-h2, .type-h3 y .type-body que agrega
     markdown.js. Acá solo color y ritmo vertical. */
  /* Los h2/p de SectionTitle (:::titulo) traen su propio color y ritmo (blocks.css) */
  .prose :global(h2:not(.section-title-label)) {
    color: var(--text-primary);
    margin: var(--spacing-stack-2xl) 0 var(--spacing-stack-md);
    scroll-margin-top: calc(var(--nav-height) + var(--spacing-stack-lg));
  }
  .prose :global(h2:first-child) { margin-top: 0; }
  .prose :global(h3) {
    color: var(--text-primary);
    margin: var(--spacing-stack-xl) 0 var(--spacing-stack-sm);
    scroll-margin-top: calc(var(--nav-height) + var(--spacing-stack-lg));
  }
  .prose :global(p:not(.section-title-text)) {
    color: var(--text-primary);
    margin-bottom: var(--spacing-stack-lg);
  }
  .prose :global(blockquote) {
    border-left: var(--border-width-lg) solid var(--border-accent-subtle);
    padding: var(--spacing-inset-sm) var(--spacing-inset-md);
    background: var(--bg-accent-subtle);
    border-radius: 0 var(--radius-default) var(--radius-default) 0;
    font-style: italic;
    color: var(--text-accent);
    margin: var(--spacing-stack-lg) 0;
  }
  .prose :global(blockquote p) { color: var(--text-accent); margin: 0; }
  .prose :global(a) { color: var(--text-accent); text-decoration: underline; }
  .prose :global(ul), .prose :global(ol) {
    margin: 0 0 var(--spacing-stack-lg) var(--spacing-inset-lg);
    list-style: revert;
  }
  .prose :global(li) { margin-bottom: var(--spacing-stack-2xs); line-height: var(--lh-normal); }

  /* ── Imágenes del contenido — pan + zoom in-situ ── */
  .prose :global(.content-image) {
    margin: var(--spacing-stack-xl) 0;
  }

  .prose :global(.zoom-image) {
    position: relative;
    width: 100%;
    overflow: hidden;
    border-radius: var(--radius-loose);
    /* El borde se dibuja encima (::after) y no ocupa espacio: así el área de la
       imagen es exactamente el marco y la proporción real calza sin franjas.
       clip-path + isolation recortan bien las esquinas aunque el canvas tenga
       su propia capa por el transform. */
    clip-path: inset(0 round var(--radius-loose));
    isolation: isolate;
    background: var(--bg-neutral-secondary);
    cursor: grab;
    /* Con el dedo el marco no atrapa el scroll de la página: solo al activarlo
       (toque, ver zoomImage.js) pasa a touch-action: none y se puede arrastrar. */
    touch-action: auto;
    user-select: none;
    /* El aspect-ratio real se fija por JS al cargar la imagen (setupZoomImages) */
    aspect-ratio: 16 / 9;
  }
  .prose :global(.zoom-image::after) {
    content: '';
    position: absolute;
    inset: 0;
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-loose);
    pointer-events: none;
    z-index: 3;
  }
  .prose :global(.zoom-image.grabbing) {
    cursor: grabbing;
  }
  /* Activo (solo táctil): el borde pasa a acento y el dedo arrastra la imagen */
  .prose :global(.zoom-image.is-active) {
    touch-action: none;
  }
  .prose :global(.zoom-image.is-active::after) {
    border-color: var(--border-accent);
  }

  .prose :global(.zoom-canvas) {
    position: absolute;
    inset: 0;
    transform-origin: 0 0;
    will-change: transform;
  }
  /* Fuera del canvas: no se escala como bitmap, así se ve nítido con cualquier zoom.
     Grilla adaptativa (zoomImage.js): punto de tamaño fijo, separación --dot-step
     entre 16 y 32px, y una grilla intermedia que aparece con --dot-fine (0→1). */
  .prose :global(.zoom-dots) {
    --dot: var(--bg-neutral-tertiary);
    --dot-r: 1.1px;
    position: absolute;
    inset: 0;
    pointer-events: none;
    background-image:
      radial-gradient(circle, var(--dot) var(--dot-r), transparent calc(var(--dot-r) + 0.6px)),
      radial-gradient(circle, color-mix(in srgb, var(--dot) calc(var(--dot-fine, 0) * 100%), transparent) var(--dot-r), transparent calc(var(--dot-r) + 0.6px));
    background-size:
      var(--dot-step, 16px) var(--dot-step, 16px),
      calc(var(--dot-step, 16px) / 2) calc(var(--dot-step, 16px) / 2);
  }
  .prose :global(.zoom-canvas > img) {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    /* Respaldo: si el marco no tiene la proporción real, la imagen no se deforma.
       cover (y no contain) para que no queden franjas de fondo en los bordes. */
    object-fit: cover;
    display: block;
    pointer-events: none;
  }

  /* Controles fijos — aparecen en hover, no oscurecen el fondo */
  .prose :global(.zoom-controls) {
    position: absolute;
    bottom: var(--spacing-inset-md);
    right: var(--spacing-inset-md);
    display: flex;
    gap: var(--spacing-gap-xs);
    opacity: 0;
    transform: translateY(4px);
    transition: opacity var(--duration-fast) var(--ease-default), transform var(--duration-fast) var(--ease-default);
    z-index: 2;
  }
  .prose :global(.zoom-image:hover .zoom-controls),
  .prose :global(.zoom-image:focus-within .zoom-controls) {
    opacity: 1;
    transform: translateY(0);
  }
  .prose :global(.zoom-controls button) {
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--bg-neutral-primary);
    color: var(--text-primary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-default);
    cursor: pointer;
    box-shadow: 0 2px 8px rgba(17, 23, 16, 0.1);
    transition: background var(--duration-fast) var(--ease-default);
  }
  .prose :global(.zoom-controls button:hover:not(:disabled)) {
    background: var(--bg-neutral-secondary-hover);
  }
  .prose :global(.zoom-controls button:disabled) {
    color: var(--text-disabled);
    cursor: default;
    opacity: 0.5;
  }
  .prose :global(.zoom-controls button svg) {
    width: 17px;
    height: 17px;
  }

  .prose :global(.zoom-level) {
    position: absolute;
    bottom: var(--spacing-inset-md);
    left: var(--spacing-inset-md);
    font-size: var(--size-xs);
    color: var(--text-secondary);
    background: var(--bg-neutral-primary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-default);
    padding: var(--spacing-inset-2xs) var(--spacing-inset-xs);
    opacity: 0;
    transition: opacity var(--duration-fast) var(--ease-default);
    z-index: 2;
    font-variant-numeric: tabular-nums;
  }
  .prose :global(.zoom-image:hover .zoom-level) {
    opacity: 1;
  }

  /* Táctil: el :hover se queda pegado tras un toque, así que ahí los controles
     dependen solo de .is-active (y dormidos no capturan toques). */
  @media (hover: none) {
    .prose :global(.zoom-image:hover .zoom-controls),
    .prose :global(.zoom-image:focus-within .zoom-controls) {
      opacity: 0;
      transform: translateY(4px);
      pointer-events: none;
    }
    .prose :global(.zoom-image:hover .zoom-level) {
      opacity: 0;
    }
  }
  .prose :global(.zoom-image.is-active .zoom-controls),
  .prose :global(.zoom-image.is-active:hover .zoom-controls),
  .prose :global(.zoom-image.is-active:focus-within .zoom-controls) {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }
  .prose :global(.zoom-image.is-active .zoom-level),
  .prose :global(.zoom-image.is-active:hover .zoom-level) {
    opacity: 1;
  }

  /* ── Diagramas Mermaid ── */
  .prose :global(pre.mermaid) {
    display: flex;
    justify-content: center;
    margin: var(--spacing-stack-xl) 0;
    padding: 0;
    background: none;
    border: none;
    /* Evita el flash del código crudo antes de renderizar */
    font-size: 0;
  }
  .prose :global(pre.mermaid svg) {
    max-width: 100%;
    height: auto;
  }
</style>
