<script>
  import { Download } from '@lucide/svelte';
  import Icon from './Icon.svelte';
  import Button from './Button.svelte';
  import { base } from '$app/paths';
  import { t } from '$lib/i18n/ui.js';

  /**
   * CvDownload — "Descargar CV" que despliega dos opciones: CV en español y
   * CV en inglés (cada opción siempre en su propio idioma, sin importar el
   * idioma del sitio). Los archivos viven en static/cv/.
   * @prop {'button' | 'row'} variant - cómo se ve el disparador: 'button' para
   *   el hero y 'row' para Contacto (fila con ícono de descarga). En ambos las
   *   opciones se despliegan igual, como menú flotante bajo el disparador.
   */
  let { variant = 'button' } = $props();

  const FILES = [
    { key: 'cv.es', lang: 'es', href: `${base}/cv/Francisca-Ortega-CV-es.pdf`, name: 'Francisca-Ortega-CV-es.pdf' },
    { key: 'cv.en', lang: 'en', href: `${base}/cv/Francisca-Ortega-CV-en.pdf`, name: 'Francisca-Ortega-CV-en.pdf' }
  ];

  let open = $state(false);
  let wrap;

  function toggle() { open = !open; }
  function close() { open = false; }
  // pointerdown y no click: en táctil, tocar el fondo o el dibujo no siempre dispara click
  function onOutside(e) {
    if (open && wrap && !e.composedPath().includes(wrap)) close();
  }
  function onKey(e) { if (e.key === 'Escape') close(); }
</script>

<svelte:window onpointerdown={onOutside} onkeydown={onKey} />

<div class="cv cv-{variant}" bind:this={wrap}>
  {#if variant === 'row'}
    <button class="row type-body-lg" type="button" aria-haspopup="menu" aria-expanded={open} onclick={toggle}>
      <span class="row-label">{$t('cv.descargar')}</span>
      <Icon icon={Download} size="md" />
    </button>
  {:else}
    <Button variant="ghost" size="sm" icon={Download} onclick={toggle}>{$t('cv.descargar')}</Button>
  {/if}
  {#if open}
    <div class="menu" role="menu">
      {#each FILES as f}
        <a class="menu-item" role="menuitem" href={f.href} download={f.name} lang={f.lang} onclick={close}>{$t(f.key)}</a>
      {/each}
    </div>
  {/if}
</div>

<style>
  .cv { position: relative; }

  /* ── Fila (Contacto), igual a ContactAction ── */
  .cv-row { width: 100%; }
  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-gap-md);
    width: 100%;
    padding: var(--spacing-inset-md) 0;
    background: none;
    border: none;
    border-bottom: var(--border-width-sm) solid var(--border-neutral-secondary);
    border-radius: 0;
    font-family: var(--font-body);
    text-align: left;
    color: var(--text-primary);
    text-decoration: none;
    cursor: pointer;
    --icon-color: var(--icon-secondary);
    transition: color var(--duration-fast) var(--ease-default), border-color var(--duration-fast) var(--ease-default);
  }
  .row:hover,
  .row[aria-expanded='true'] {
    color: var(--text-accent);
    border-color: var(--border-accent);
    --icon-color: var(--icon-accent);
  }
  .row:focus-visible {
    outline: var(--border-width-md) solid var(--border-accent);
    outline-offset: var(--border-width-md);
  }
  /* ── Menú flotante (hero y Contacto, el mismo) ── */
  .menu {
    position: absolute;
    top: calc(100% + var(--spacing-inset-xs));
    left: 0;
    min-width: 100%;
    display: flex;
    flex-direction: column;
    padding: var(--spacing-inset-xs) 0;
    background: var(--bg-neutral-primary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-loose);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    z-index: 20;
  }
  /* En la fila de Contacto el menú abarca todo el ancho de la fila */
  .cv-row .menu { right: 0; }
  .menu-item {
    padding: var(--spacing-inset-xs) var(--spacing-inset-md);
    font-family: var(--font-body);
    font-size: var(--size-sm);
    color: var(--text-secondary);
    text-decoration: none;
    white-space: nowrap;
    transition: background var(--duration-fast) var(--ease-default), color var(--duration-fast) var(--ease-default);
  }
  .menu-item:hover,
  .menu-item:focus-visible {
    background: var(--bg-neutral-secondary);
    color: var(--text-primary);
    outline: none;
  }
</style>
