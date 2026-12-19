<script>
  import { ArrowUpRight } from '@lucide/svelte';
  import Icon from './Icon.svelte';
  /**
   * LinkPreview — enlace de texto que, al pasar el mouse o enfocarlo con el
   * teclado, muestra una card con una vista previa de la página.
   * La vista previa es una imagen guardada (el sitio es estático, no puede
   * pedir la página en vivo): para actualizarla, reemplaza el archivo.
   * En táctil no hay hover: el enlace funciona normal, sin card.
   * @prop {string} href
   * @prop {string} image - ruta de la imagen de vista previa (ya con base)
   * @prop {string} title - nombre del sitio en la card
   * @prop {string} host - dominio que se muestra bajo el nombre
   * @prop {string} [alt] - texto alternativo de la imagen
   */
  let { href, image, title, host, alt = '', children } = $props();
</script>

<span class="pv"><a class="pv-link" {href} target="_blank" rel="noopener noreferrer">{@render children()}<Icon icon={ArrowUpRight} size="sm" class="pv-icon" /></a><span class="pv-card" aria-hidden="true">
    <img class="pv-img" src={image} {alt} width="640" height="400" loading="lazy" draggable="false" />
    <span class="pv-meta">
      <span class="pv-title type-small">{title}</span>
      <span class="pv-host type-small">{host}</span>
    </span></span></span>

<style>
  .pv {
    position: relative;
    display: inline;
  }
  /* Enlace de este componente, a propósito sin el estilo de acento: mismo color que el texto
     que lo rodea, subrayado y una flecha diagonal en color secundario. */
  .pv-link {
    color: inherit;
    text-decoration: underline;
    text-decoration-color: currentColor;
    text-underline-offset: 3px;
    text-decoration-thickness: var(--border-width-sm);
    pointer-events: auto;
    --icon-color: var(--icon-secondary);
    transition: color 0.15s ease;
  }
  .pv-link:hover,
  .pv-link:focus-visible {
    color: var(--text-primary);
    --icon-color: var(--icon-primary);
  }
  .pv-link:focus-visible {
    outline: var(--border-width-md) solid var(--border-accent);
    outline-offset: 2px;
    border-radius: var(--radius-subtle);
  }
  .pv-link :global(.pv-icon) {
    vertical-align: -3px;
    margin-left: 2px;
  }

  /* Card: aparece sobre el enlace, centrada (hacia abajo la cortaría el borde del hero). Solo con mouse (hover) o teclado (foco). */
  .pv-card {
    position: absolute;
    bottom: calc(100% + 12px);
    left: 50%;
    z-index: 60;
    width: 300px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background: var(--bg-neutral-primary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-loose);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.14);
    text-align: left;
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transform: translate(-50%, 4px);
    transition: opacity 0.18s ease, transform 0.18s ease, visibility 0s linear 0.18s;
  }
  @media (hover: hover) {
    .pv:hover .pv-card,
    .pv:focus-within .pv-card {
      opacity: 1;
      visibility: visible;
      transform: translate(-50%, 0);
      transition-delay: 0.08s, 0.08s, 0s;
    }
  }
  .pv-img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 8 / 5;
    object-fit: cover;
    border-bottom: var(--border-width-sm) solid var(--border-neutral-secondary);
  }
  .pv-meta {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-gap-2xs);
    padding: var(--spacing-inset-sm) var(--spacing-inset-md);
  }
  .pv-title { color: var(--text-primary); font-weight: 600; }
  .pv-host { color: var(--text-secondary); }

  @media (prefers-reduced-motion: reduce) {
    .pv-card { transition: none; }
  }
</style>
