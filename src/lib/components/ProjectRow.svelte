<!--
  Proyecto en formato fila (home en columna): título, bajada,
  chips (empresa y año de color, luego plataforma e industria), datos clave (rol, etapa, impacto…) con la imagen grande arriba.
  Toda la fila es un link al caso. El ancho lo define quien la usa.
  Excepción de tokens: el home puede usar valores propios (ver AGENTS.md).
-->
<script>
  import { base } from '$app/paths';
  import { ArrowUpRight, Clock, Star } from '@lucide/svelte';
  import Icon from './Icon.svelte';
  import Tag from './Tag.svelte';
  import { t } from '$lib/i18n/ui.js';
  import ImagePlaceholder from './ImagePlaceholder.svelte';

  let {
    href = '#',
    title = '',
    desc = '',
    tags = [],
    chips = [],
    datos = [],
    readingTime = undefined,
    image = undefined,
    imageLabel = '',
    favorito = false // tag "Mi favorito" sobre la portada
  } = $props();

  // El tag "Mi favorito" se ve mientras la persona scrollea y se desvanece cuando se queda quieta,
  // para no tapar la portada (pedido de Panchy, dic 2026)
  const QUIETA_MS = 1200;
  let quieta = $state(false);
  $effect(() => {
    if (!favorito) return;
    let timer;
    const alMover = () => {
      quieta = false;
      clearTimeout(timer);
      timer = setTimeout(() => (quieta = true), QUIETA_MS);
    };
    alMover();
    window.addEventListener('scroll', alMover, { passive: true });
    return () => { clearTimeout(timer); window.removeEventListener('scroll', alMover); };
  });

  // La portada puede ser imagen o video (loop mudo, sin controles: es solo un thumbnail)
  let isVideo = $derived(/\.(mp4|webm|mov|m4v)$/i.test(image ?? ''));
</script>

<a class="row" href="{base}{href}">
  <div class="row-media" class:row-media-natural={!!image}>
    {#if image && isVideo}
      <video src={image} autoplay muted loop playsinline preload="metadata" aria-label={title}></video>
    {:else if image}
      <img src={image} alt={title} loading="lazy" />
    {:else}
      <ImagePlaceholder label={imageLabel} height="100%" />
    {/if}
    {#if favorito}
      <span class="row-favorito" class:quieta><Tag size="lg" variant="primary"><Icon icon={Star} size="sm" />{$t('home.favorito')}</Tag></span>
    {/if}
  </div>
  <div class="row-body">
    <p class="row-title type-h2">
      {title}
      <span class="row-arrow"><Icon icon={ArrowUpRight} size="md" /></span>
    </p>
    <p class="row-desc type-body-lg">{desc}</p>

    {#if tags.length || chips.length}
      <!-- Empresa y año van de color; plataforma e industria en neutro -->
      <div class="row-chips">
        {#each tags as tg}<Tag size="md" variant={tg.variant ?? 'primary'}>{tg.label}</Tag>{/each}
        {#each chips as c}<Tag size="md">{c}</Tag>{/each}
      </div>
    {/if}

    {#if readingTime}
      <p class="row-reading type-small">
        <Icon icon={Clock} size="sm" /> {readingTime}
      </p>
    {/if}

    {#if datos.length}
      <dl class="row-datos" style="--cols:{datos.length}">
        {#each datos as d}
          <div>
            <dt class="type-body-lg">{d.label}</dt>
            <dd class="type-body-lg">{d.value}</dd>
          </div>
        {/each}
      </dl>
    {/if}
  </div>

</a>

<style>
  /* Sin card: el texto va suelto y solo la imagen lleva marco */
  .row {
    display: block;
    text-decoration: none;
    color: var(--text-primary);
    -webkit-tap-highlight-color: transparent; /* sin el resaltado azul al tocar en mobile */
  }
  .row:focus:not(:focus-visible) { outline: none; }
  .row:focus-visible {
    outline: var(--border-width-lg) solid var(--border-accent);
    outline-offset: 8px;
    border-radius: 20px;
  }

  .row-body { padding: 24px 0 0; }

  .row-title {
    color: var(--text-primary);
    transition: color var(--duration-fast) var(--ease-default);
    margin-bottom: 12px;
    padding-right: 32px;
    position: relative;
  }
  .row-arrow {
    position: absolute;
    top: 4px;
    right: 0;
    --icon-color: var(--icon-secondary);
    transition: transform var(--duration-fast) var(--ease-default);
  }
  /* Hover solo con mouse: en táctil el estado quedaba pegado después de un toque */
  @media (hover: hover) and (pointer: fine) {
    .row:hover .row-title { color: var(--text-accent); }
    .row:hover .row-arrow {
      --icon-color: var(--icon-accent);
      transform: translate(2px, -2px);
    }
    .row:hover .row-media { border-color: var(--border-accent); }
    /* Zoom suave del contenido dentro del marco */
    .row:hover .row-media img,
    .row:hover .row-media video { transform: scale(1.04); }
  }

  .row-desc { color: var(--text-secondary); }

  .row-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 16px;
  }

  .row-reading {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 12px;
    color: var(--text-secondary);
    --icon-color: var(--icon-secondary);
  }

  .row-datos {
    display: grid;
    grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
    gap: 16px;
    margin: 24px 0 0;
  }
  .row-datos dt { color: var(--text-secondary); margin-bottom: 2px; }
  .row-datos dd {
    margin: 0;
    font-weight: var(--weight-medium);
  }

  /* Sin portada (placeholder) se reserva un 16:10; con portada, el marco
     toma la proporción real de la imagen o video (cualquier tamaño) */
  .row-media {
    position: relative;
    aspect-ratio: 16 / 10;
    background: var(--bg-neutral-secondary);
    border: 1px solid var(--border-neutral-primary);
    border-radius: 20px;
    overflow: hidden;
    transition: border-color var(--duration-normal) var(--ease-default);
  }
  .row-media img,
  .row-media video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    pointer-events: none; /* el clic lo recibe el link de la fila */
    transition: transform var(--duration-slow) var(--ease-default);
  }
  .row-favorito { position: absolute; top: 20px; left: 20px; z-index: 1; --icon-color: var(--icon-accent); pointer-events: none; transition: opacity 0.2s ease; }
  .row-favorito.quieta { opacity: 0; transition-duration: 0.5s; }
  .row-favorito :global(.tag) { gap: 8px; }
  .row-media-natural { aspect-ratio: auto; }
  .row-media-natural img,
  .row-media-natural video { height: auto; }

  @media (max-width: 600px) {
    .row-body { padding: 16px 0 0; }
    .row-favorito { top: 12px; left: 12px; }
    /* En mobile los datos clave se ocultan para no alargar tanto cada proyecto */
    .row-datos { display: none; }
    /* En mobile el título baja un nivel (h2 → h3) */
    .row-title { font-size: var(--font-size-h3); line-height: var(--lh-snug); }
    /* En mobile la descripción va en tamaño regular (en desktop, large) */
    .row-desc { font-size: var(--size-base); }
  }
  @media (prefers-reduced-motion: reduce) {
    .row-media img, .row-media video { transition: none; }
    .row:hover .row-media img, .row:hover .row-media video { transform: none; }
  }
</style>
