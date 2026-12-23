<!--
  ARCHIVADO (dic 2026): índice flotante de los casos en mobile. Lo reemplazó
  NavCaso, que junta índice, progreso y anterior/siguiente en una barra fija.
  Se guarda por si vuelve; no se usa en ningún lado.
-->
<script>
  import { List, X } from '@lucide/svelte';
  import Icon from './Icon.svelte';
  import TableOfContents from './TableOfContents.svelte';
  import { t } from '$lib/i18n/ui.js';

  /**
   * Índice flotante para mobile (≤900px): un botón redondo abajo a la derecha
   * que se puede arrastrar a cualquier lugar de la pantalla. Al tocarlo abre
   * un panel chico con el índice (scroll-spy incluido, reusa TableOfContents).
   * Los títulos se cortan en una línea y el panel scrollea por dentro.
   * La posición queda solo en memoria (al recargar vuelve a la esquina).
   * @prop {Array<{text: string, id: string, depth: number}>} items
   */
  let { items = [] } = $props();

  const BTN = 48; // tamaño del botón
  const EDGE = 16; // margen con el borde de la pantalla

  let open = $state(false);
  let pos = $state(null); // { x, y } esquina sup. izq. del botón; null = esquina por defecto
  let dragging = $state(false);
  let wrap = $state();
  let start = null;

  function clamp(v, min, max) {
    return Math.min(Math.max(v, min), max);
  }

  function onPointerDown(e) {
    const r = e.currentTarget.getBoundingClientRect();
    start = { px: e.clientX, py: e.clientY, x: r.left, y: r.top, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e) {
    if (!start) return;
    const dx = e.clientX - start.px;
    const dy = e.clientY - start.py;
    if (!start.moved && Math.hypot(dx, dy) < 6) return; // un toque, no un arrastre
    start.moved = true;
    dragging = true;
    open = false;
    pos = {
      x: clamp(start.x + dx, EDGE, window.innerWidth - BTN - EDGE),
      y: clamp(start.y + dy, EDGE, window.innerHeight - BTN - EDGE)
    };
  }

  function onPointerUp() {
    if (!start) return;
    if (!start.moved) open = !open;
    start = null;
    dragging = false;
  }

  // El panel se abre hacia donde hay espacio: arriba o abajo, y alineado al lado del botón
  let atLeft = $derived(pos ? pos.x + BTN / 2 < (typeof window !== 'undefined' ? window.innerWidth / 2 : 0) : false);
  let atTop = $derived(pos ? pos.y + BTN / 2 < (typeof window !== 'undefined' ? window.innerHeight / 2 : 0) : false);
  let style = $derived(pos ? `left:${pos.x}px;top:${pos.y}px;right:auto;bottom:auto` : undefined);
</script>

<svelte:window
  onkeydown={(e) => { if (e.key === 'Escape') open = false; }}
/>
<svelte:document
  onclick={(e) => { if (open && wrap && !e.composedPath().includes(wrap)) open = false; }}
/>

{#if items.length}
  <div class="toc-float" class:left={atLeft} class:top={atTop} {style} bind:this={wrap}>
    <!-- Al elegir una sección el panel se cierra (el clic burbujea desde el link) -->
    <div class="panel" class:open id="toc-flotante" onclick={(e) => { if (e.target.closest('a')) open = false; }} role="presentation">
      <p class="panel-title type-label">{$t('layout.enEstaPagina')}</p>
      <TableOfContents {items} />
    </div>

    <button
      class="btn"
      class:dragging
      aria-expanded={open}
      aria-controls="toc-flotante"
      aria-label={open ? $t('toc.cerrar') : $t('toc.abrir')}
      onpointerdown={onPointerDown}
      onpointermove={onPointerMove}
      onpointerup={onPointerUp}
      onpointercancel={onPointerUp}
      onkeydown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open = !open; } }}
    >
      {#if open}<Icon icon={X} size="md" />{:else}<Icon icon={List} size="md" />{/if}
    </button>
  </div>
{/if}

<style>
  .toc-float {
    display: none;
    position: fixed;
    right: var(--spacing-inset-md);
    bottom: var(--spacing-inset-md);
    z-index: 140;
    width: 48px;
    height: 48px;
  }

  .btn {
    width: 48px;
    height: 48px;
    display: grid;
    place-items: center;
    border-radius: var(--radius-pill);
    background: var(--bg-neutral-primary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    box-shadow: var(--shadow-paper);
    color: var(--text-primary);
    --icon-color: var(--icon-primary);
    cursor: grab;
    touch-action: none; /* el arrastre no hace scroll de la página */
    -webkit-tap-highlight-color: transparent;
    transition: box-shadow var(--duration-fast) var(--ease-default), transform var(--duration-fast) var(--ease-default);
  }
  .btn[aria-expanded='true'] {
    color: var(--text-accent);
    --icon-color: var(--icon-accent);
  }
  .btn.dragging {
    cursor: grabbing;
    transform: scale(1.06);
    box-shadow: var(--shadow-paper-raised);
  }

  /* Panel: chico, sobre el botón y alineado a su derecha (o a su izquierda si
     el botón está en la mitad izquierda; abajo del botón si está arriba) */
  .panel {
    position: absolute;
    right: 0;
    bottom: calc(100% + var(--spacing-inset-xs));
    width: min(280px, calc(100vw - var(--spacing-inset-xl)));
    max-height: min(50svh, 360px);
    overflow-y: auto;
    overscroll-behavior: contain;
    background: var(--bg-neutral-primary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-loose);
    box-shadow: var(--shadow-paper-raised);
    padding: var(--spacing-inset-md);
    visibility: hidden;
    opacity: 0;
    transform: translateY(6px) scale(0.98);
    transform-origin: bottom right;
    transition: opacity var(--duration-normal) var(--ease-default), transform var(--duration-normal) var(--ease-default), visibility 0s linear var(--duration-normal);
  }
  .panel.open {
    visibility: visible;
    opacity: 1;
    transform: none;
    transition: opacity var(--duration-normal) var(--ease-default), transform var(--duration-normal) var(--ease-default);
  }
  .left .panel { right: auto; left: 0; transform-origin: bottom left; }
  .top .panel { bottom: auto; top: calc(100% + var(--spacing-inset-xs)); transform: translateY(-6px) scale(0.98); }
  .top .panel.open { transform: none; }
  .top .panel { transform-origin: top right; }
  .top.left .panel { transform-origin: top left; }

  .panel-title {
    color: var(--text-secondary);
    margin-bottom: var(--spacing-stack-sm);
  }

  /* Títulos cortados a una línea para que el panel no se alargue */
  .panel :global(.toc-item) {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  @media (max-width: 900px) {
    .toc-float { display: block; }
  }
  @media (prefers-reduced-motion: reduce) {
    .panel, .panel.open, .btn { transition: none; }
  }
</style>
