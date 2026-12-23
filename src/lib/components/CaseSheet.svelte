<!--
  CaseSheet — el caso abierto como hoja sobre la página (mobile). No llega hasta
  arriba: se asoma lo de atrás y se ve el handle. Se cierra arrastrando hacia
  abajo (desde el handle, o desde el contenido si está arriba de todo), tocando
  el handle o el fondo, con Escape o con el botón atrás del teléfono.
  No lleva X a propósito.
  @prop {() => void} onclose - se llama cuando ya terminó de bajar
  @prop {string} label - nombre accesible del diálogo
  @prop {boolean} [instant] - aparece ya abierta, sin subir (al reabrir)
  @prop {HTMLElement} [scroller] - bindable: quien hace scroll adentro
  @prop {import('svelte').Snippet} children
-->
<script>
  import { fade, fly } from 'svelte/transition';
  import { t } from '$lib/i18n/ui.js';

  let { onclose, label, instant = false, scroller = $bindable(), children } = $props();

  const CLOSE_DISTANCE = 120; // px
  const CLOSE_SPEED = 0.5; // px por ms: un tirón corto también cierra

  let offset = $state(0);
  let dragging = $state(false);
  let dragged = false; // se soltó después de cerrar arrastrando: no animar de nuevo
  let dialog = $state();

  const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ms = (n) => (reduced() || dragged ? 0 : n);

  function close() {
    onclose();
  }

  /* Gesto: solo con el dedo. Se registra a mano para poder frenar el scroll
     (touchmove no pasivo) únicamente mientras se está arrastrando la hoja. */
  function gesture(node) {
    let start = null;

    function down(e) {
      dragged = false;
      const handle = !!e.target.closest('.grip');
      // Las imágenes activas y la barra de abajo manejan su propio gesto
      if (e.touches.length > 1 || e.target.closest('.is-active, .casebar')) return (start = null);
      const { clientX: x, clientY: y } = e.touches[0];
      start = { x, y, handle, last: y, time: e.timeStamp, speed: 0 };
    }

    function move(e) {
      if (!start) return;
      const { clientX: x, clientY: y } = e.touches[0];
      const dy = y - start.y;
      if (!dragging) {
        if (Math.abs(dy) < 8 && Math.abs(x - start.x) < 8) return;
        const downward = dy > Math.abs(x - start.x);
        if (!downward || (!start.handle && scroller.scrollTop > 0)) return (start = null);
        dragging = true;
      }
      e.preventDefault();
      start.speed = (y - start.last) / Math.max(1, e.timeStamp - start.time);
      start.last = y;
      start.time = e.timeStamp;
      offset = Math.max(0, dy);
    }

    function up() {
      if (dragging) {
        const out = offset > CLOSE_DISTANCE || (start.speed > CLOSE_SPEED && offset > 24);
        dragging = false;
        dragged = true; // evita que el clic del handle cierre tras un arrastre corto
        if (out) {
          offset = window.innerHeight;
          setTimeout(close, reduced() ? 0 : 250);
        } else {
          dragged = false;
          offset = 0;
        }
      }
      start = null;
    }

    node.addEventListener('touchstart', down, { passive: true });
    node.addEventListener('touchmove', move, { passive: false });
    node.addEventListener('touchend', up);
    node.addEventListener('touchcancel', up);
    return {
      destroy() {
        node.removeEventListener('touchstart', down);
        node.removeEventListener('touchmove', move);
        node.removeEventListener('touchend', up);
        node.removeEventListener('touchcancel', up);
      }
    };
  }

  // Mientras está abierta: la página de atrás no se mueve ni recibe foco
  $effect(() => {
    const root = document.documentElement;
    const behind = document.querySelectorAll('[data-behind-sheet]');
    const previous = document.activeElement;
    root.style.overflow = 'hidden';
    behind.forEach((el) => (el.inert = true));
    dialog.focus({ preventScroll: true });
    return () => {
      root.style.overflow = '';
      behind.forEach((el) => (el.inert = false));
      previous?.focus?.({ preventScroll: true });
    };
  });
</script>

<svelte:window onkeydown={(e) => { if (e.key === 'Escape') close(); }} />

<button
  class="overlay"
  type="button"
  tabindex="-1"
  aria-label={$t('nav.cerrarCaso')}
  onclick={close}
  in:fade={{ duration: instant ? 0 : ms(250) }}
  out:fade={{ duration: ms(250) }}
></button>

<!-- La transición va en el contenedor y el arrastre en la hoja, para que no
     se pisen los dos transform -->
<div class="holder" in:fly={{ y: 800, duration: instant ? 0 : ms(400), opacity: 1 }} out:fly={{ y: 800, duration: ms(400), opacity: 1 }} use:gesture>
  <div
    class="sheet"
    class:dragging
    role="dialog"
    aria-modal="true"
    aria-label={label}
    tabindex="-1"
    style="transform: translateY({offset}px)"
    bind:this={dialog}
  >
    <button class="grip" type="button" aria-label={$t('nav.cerrarCaso')} onclick={close}>
      <span></span>
    </button>
    <div class="scroll" bind:this={scroller}>
      {@render children()}
    </div>
  </div>
</div>

<style>
  .overlay {
    position: fixed;
    inset: 0;
    z-index: 160;
    border: none;
    background: var(--bg-overlay);
  }
  .holder {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    top: calc(var(--spacing-inset-2xl) + env(safe-area-inset-top));
    z-index: 161;
  }
  .sheet {
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    background: var(--bg-neutral-primary);
    border-radius: calc(var(--radius-loose) * 2) calc(var(--radius-loose) * 2) 0 0;
    outline: none;
    transition: transform var(--duration-slow) var(--ease-sheet);
  }
  .sheet.dragging { transition: none; }
  .grip {
    flex-shrink: 0;
    display: grid;
    place-items: center;
    height: var(--spacing-inset-xl);
    border: none;
    background: none;
    cursor: grab;
    touch-action: none;
  }
  /* Zona de toque más alta que la franja visible */
  .grip { position: relative; }
  .grip::after { content: ''; position: absolute; inset: 0 0 calc(var(--spacing-inset-sm) * -1); }
  .grip span {
    width: var(--size-grip);
    height: var(--size-track);
    border-radius: var(--radius-pill);
    background: var(--border-neutral-secondary);
  }
  .grip:focus-visible span { background: var(--border-accent); }
  .scroll {
    flex: 1;
    overflow-y: auto;
    overscroll-behavior: contain;
  }
  @media (prefers-reduced-motion: reduce) {
    .sheet { transition: none; }
  }
</style>
