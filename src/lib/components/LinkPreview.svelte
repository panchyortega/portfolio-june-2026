<script>
  import { ArrowUpRight } from '@lucide/svelte';
  import Icon from './Icon.svelte';
  /**
   * LinkPreview — enlace de texto que, al pasar el mouse o enfocarlo con el
   * teclado, muestra una card con una vista previa de la página.
   * La card es solo la imagen (sin texto). La vista previa es una imagen guardada (el sitio es estático, no puede
   * pedir la página en vivo): para actualizarla, reemplaza el archivo.
   * En táctil o pantalla angosta (≤900px) la card nunca se muestra: el enlace
   * solo abre la pestaña nueva.
   * @prop {string} href
   * @prop {string} image - ruta de la imagen de vista previa (ya con base)
   * @prop {string} [alt] - texto alternativo de la imagen
   * @prop {number} [width] - ancho real de la imagen (px); con height da la proporción de la card, así no se recorta
   * @prop {number} [height] - alto real de la imagen (px)
   * @prop {boolean} [underline] - false = sin subrayado (solo la flecha), para no cambiar el estilo del texto (Sobre mí)
   */
  let { href, image, alt = '', width = 1508, height = 855, underline = true, children } = $props();
</script>

<span class="pv"><a class="pv-link" class:plain={!underline} {href} target="_blank" rel="noopener noreferrer">{@render children()}<Icon icon={ArrowUpRight} size="sm" class="pv-icon" /></a><span class="pv-card" aria-hidden="true"><img class="pv-img" src={image} {alt} {width} {height} style="aspect-ratio:{width} / {height}" loading="lazy" draggable="false" /></span></span>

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
  .pv-link.plain { text-decoration: none; }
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
    width: 320px;
    display: block;
    overflow: hidden;
    line-height: 0;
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
  /* Solo con mouse real y pantalla ancha: en celular y tablet la card nunca aparece (el enlace solo abre la pestaña). */
  @media (hover: none), (pointer: coarse), (max-width: 900px) {
    .pv-card { display: none; }
  }
  @media (hover: hover) and (pointer: fine) and (min-width: 901px) {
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
    object-fit: contain;
  }

  @media (prefers-reduced-motion: reduce) {
    .pv-card { transition: none; }
  }
</style>
