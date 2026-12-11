<!--
  Proyecto en formato fila (home en columna): título · subtítulo, bajada,
  chips, datos clave (rol, etapa, impacto…) e imagen grande abajo.
  Toda la fila es un link al caso. El ancho lo define quien la usa.
  Excepción de tokens: el home puede usar valores propios (ver AGENTS.md).
-->
<script>
  import { base } from '$app/paths';
  import { ArrowUpRight } from '@lucide/svelte';
  import Icon from './Icon.svelte';
  import Tag from './Tag.svelte';
  import ImagePlaceholder from './ImagePlaceholder.svelte';

  let {
    href = '#',
    title = '',
    subtitle = '',
    desc = '',
    chips = [],
    datos = [],
    image = undefined,
    imageLabel = ''
  } = $props();
</script>

<a class="row" href="{base}{href}">
  <div class="row-body">
    <p class="row-title type-h2">
      {title}{#if subtitle}<span class="row-sub">&nbsp;· {subtitle}</span>{/if}
      <span class="row-arrow"><Icon icon={ArrowUpRight} size="md" /></span>
    </p>
    <p class="row-desc type-body">{desc}</p>

    {#if chips.length}
      <div class="row-chips">
        {#each chips as c}<Tag>{c}</Tag>{/each}
      </div>
    {/if}

    {#if datos.length}
      <dl class="row-datos" style="--cols:{datos.length}">
        {#each datos as d}
          <div>
            <dt class="type-small">{d.label}</dt>
            <dd>{d.value}</dd>
          </div>
        {/each}
      </dl>
    {/if}
  </div>

  <div class="row-media">
    {#if image}
      <img src={image} alt={title} loading="lazy" />
    {:else}
      <ImagePlaceholder label={imageLabel} height="100%" />
    {/if}
  </div>
</a>

<style>
  /* Sin card: el texto va suelto y solo la imagen lleva marco */
  .row {
    display: block;
    text-decoration: none;
    color: var(--text-primary);
  }

  .row-body { padding: 0 0 24px; }

  .row-title {
    color: var(--text-primary);
    transition: color var(--duration-fast) var(--ease-default);
    margin-bottom: 12px;
    padding-right: 32px;
    position: relative;
  }
  .row-sub { color: var(--text-secondary); }
  .row-arrow {
    position: absolute;
    top: 4px;
    right: 0;
    --icon-color: var(--icon-secondary);
    transition: transform var(--duration-fast) var(--ease-default);
  }
  .row:hover .row-title { color: var(--text-accent); }
  .row:hover .row-arrow {
    --icon-color: var(--icon-accent);
    transform: translate(2px, -2px);
  }

  .row-desc { color: var(--text-secondary); }

  .row-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 16px;
  }

  .row-datos {
    display: grid;
    grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
    gap: 16px;
    margin: 24px 0 0;
    padding-top: 20px;
    border-top: 1px solid var(--border-neutral-primary);
  }
  .row-datos dt { color: var(--text-secondary); margin-bottom: 4px; }
  .row-datos dd {
    margin: 0;
    font-size: var(--size-base);
    font-weight: var(--weight-medium);
    line-height: var(--lh-snug, 1.3);
  }

  .row-media {
    aspect-ratio: 16 / 10;
    background: var(--bg-neutral-secondary);
    border: 1px solid var(--border-neutral-primary);
    border-radius: 20px;
    overflow: hidden;
    transition: border-color var(--duration-normal) var(--ease-default), transform var(--duration-normal) var(--ease-default);
  }
  .row:hover .row-media {
    border-color: var(--border-accent);
    transform: translateY(-2px);
  }
  .row-media img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  @media (max-width: 600px) {
    .row-body { padding: 0 0 18px; }
    .row-datos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
</style>
