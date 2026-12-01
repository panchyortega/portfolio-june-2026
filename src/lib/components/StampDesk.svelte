<script>
  import { base } from '$app/paths';
  import { tick } from 'svelte';
  import { Mountain, Leaf, Coffee, Palette, Sparkles } from '@lucide/svelte';
  import Icon from './Icon.svelte';

  /**
   * StampDesk — mesa con estampillas desordenadas (home, sección final).
   * Arrastrar: mueve la estampilla (mouse y touch) y la deja encima de las demás.
   * Clic / toque sin arrastrar: la estampilla vuela al centro de la pantalla con fondo oscuro; clic, toque o Esc la devuelve.
   * Contenido de relleno por ahora: Panchy le dará un uso más adelante.
   */

  // x, y = centro en % de la mesa; r = giro en grados
  let stamps = $state([
    { id: 'foto',    x: 30, y: 38, r: -8, z: 1, art: 'photo', fill: 1, label: 'Estampilla con paisaje', value: 'CL' },
    { id: 'hoja',    x: 56, y: 30, r: 6,  z: 2, art: Leaf,    fill: 1, label: 'Estampilla con hoja',    value: '$50' },
    { id: 'cerro',   x: 78, y: 46, r: -4, z: 3, art: Mountain, fill: 3, label: 'Estampilla con cerro',  value: '$120' },
    { id: 'cafe',    x: 44, y: 66, r: 10, z: 4, art: Coffee,  fill: 2, label: 'Estampilla con café',    value: '$80' },
    { id: 'paleta',  x: 18, y: 72, r: 4,  z: 5, art: Palette, fill: 4, label: 'Estampilla con paleta',  value: '$200' },
    { id: 'brillo',  x: 72, y: 76, r: -12, z: 6, art: Sparkles, fill: 2, label: 'Estampilla con destellos', value: '$10' }
  ]);
  let top = 6;

  let desk = $state();
  let zoomed = $state(null);   // estampilla en zoom
  let zoomEl = $state();
  let zoomScrim = $state();
  let closing = false;

  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ───── Arrastrar ───── */
  let drag = null;
  function down(e, s) {
    if (e.button !== undefined && e.button !== 0) return;
    s.z = ++top;
    const rect = desk.getBoundingClientRect();
    drag = { s, id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: s.x, oy: s.y, w: rect.width, h: rect.height, moved: false, el: e.currentTarget };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    drag.s.dragging = true;
    drag.s.x = Math.min(94, Math.max(6, drag.ox + (dx / drag.w) * 100));
    drag.s.y = Math.min(92, Math.max(8, drag.oy + (dy / drag.h) * 100));
  }
  function up(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const { s, moved, el } = drag;
    s.dragging = false;
    drag = null;
    if (!moved) openZoom(s, el);
  }
  function cancel() {
    if (drag) drag.s.dragging = false;
    drag = null;
  }

  /* ───── Zoom ───── */
  let source = null;
  async function openZoom(s, el) {
    if (zoomed) return;
    source = el;
    zoomed = s;
    await tick();
    zoomEl?.focus({ preventScroll: true });
    if (reduce()) return;
    const from = el.getBoundingClientRect();
    const to = zoomEl.getBoundingClientRect();
    const k = el.offsetWidth / zoomEl.offsetWidth;
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    el.style.visibility = 'hidden';
    zoomEl.animate([
      { transform: `translate(${dx}px, ${dy}px) rotate(${s.r}deg) scale(${k})` },
      { transform: 'translate(0, 0) rotate(-2deg) scale(1.04)', offset: 0.7 },
      { transform: 'none' }
    ], { duration: 520, easing: 'cubic-bezier(.3,.8,.4,1)' });
    zoomScrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
  }
  async function closeZoom() {
    if (!zoomed || closing) return;
    const s = zoomed, el = source;
    if (!reduce() && el) {
      closing = true;
      const from = el.getBoundingClientRect();
      const to = zoomEl.getBoundingClientRect();
      const k = el.offsetWidth / zoomEl.offsetWidth;
      const dx = from.left + from.width / 2 - (to.left + to.width / 2);
      const dy = from.top + from.height / 2 - (to.top + to.height / 2);
      zoomScrim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 360, easing: 'ease-in', fill: 'forwards' });
      await zoomEl.animate([
        { transform: 'none' },
        { transform: `translate(${dx}px, ${dy}px) rotate(${s.r}deg) scale(${k})` }
      ], { duration: 420, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' }).finished.catch(() => {});
      closing = false;
    }
    if (el) el.style.visibility = '';
    zoomed = null;
    el?.focus({ preventScroll: true });
  }
  function onKey(e) {
    if (e.key === 'Escape') closeZoom();
  }
  function keyOpen(e, s) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openZoom(s, e.currentTarget);
    }
  }
</script>

<svelte:window onkeydown={onKey} />

{#snippet face(s)}
  <span class="face">
    <span class="art fill-{s.fill}">
      {#if s.art === 'photo'}
        <img src="{base}/images/home/paisaje.jpg" alt="" width="960" height="720" loading="lazy" draggable="false" />
      {:else}
        <Icon icon={s.art} size="lg" />
      {/if}
    </span>
    <span class="value">{s.value}</span>
  </span>
{/snippet}

<div class="desk" bind:this={desk}>
  {#each stamps as s (s.id)}
    <button
      class="stamp"
      class:dragging={s.dragging}
      style="left:{s.x}%;top:{s.y}%;z-index:{s.z};--r:{s.r}deg"
      aria-label="{s.label}. Arrastra para moverla o abre para verla grande"
      onpointerdown={(e) => down(e, s)}
      onpointermove={move}
      onpointerup={up}
      onpointercancel={cancel}
      onkeydown={(e) => keyOpen(e, s)}
    >
      {@render face(s)}
    </button>
  {/each}
  <span class="hint type-small">Arrastra o toca una estampilla</span>
</div>

{#if zoomed}
  <div class="zoom" role="dialog" aria-modal="true" aria-label={zoomed.label} tabindex="-1" onclick={closeZoom} onkeydown={onKey}>
    <span class="scrim" bind:this={zoomScrim}></span>
    <span class="stamp is-zoom" bind:this={zoomEl} tabindex="-1">
      {@render face(zoomed)}
    </span>
  </div>
{/if}

<style>
  /* ── Mesa ── */
  .desk {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 360px;
    border-radius: var(--radius-loose);
    background: var(--bg-neutral-secondary);
    overflow: hidden;
    container-type: size;
  }
  .hint {
    position: absolute;
    left: 50%;
    bottom: 12px;
    transform: translateX(-50%);
    color: var(--text-secondary);
    white-space: nowrap;
    pointer-events: none;
  }

  /* ── Estampilla ──
     Todo se mide en --u para que el borde picado calce: 12u × 15u, un agujero por u.
     El papel se recorta con una máscara: una grilla de agujeros (uno por u) + un bloque sólido
     que tapa todo menos la franja del borde, así solo quedan los medios círculos. La sombra va en un filtro. */
  .stamp {
    --u: clamp(7px, 1.9cqw, 10px);
    position: absolute;
    width: calc(var(--u) * 12);
    height: calc(var(--u) * 15);
    padding: 0;
    border: 0;
    background: none;
    cursor: grab;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
    transform: translate(-50%, -50%) rotate(var(--r));
    filter: var(--filter-shadow-paper);
    transition: transform 180ms var(--ease-default), filter 180ms var(--ease-default);
  }
  .stamp:hover { transform: translate(-50%, -50%) rotate(var(--r)) scale(1.03); }
  .stamp.dragging {
    cursor: grabbing;
    transform: translate(-50%, -50%) rotate(calc(var(--r) * 0.5)) scale(1.08);
    filter: drop-shadow(0 calc(var(--u) * 1.2) calc(var(--u) * 1.2) hsl(var(--shadow-color) / 0.28));
    transition: transform 180ms var(--ease-default), filter 180ms var(--ease-default);
  }
  .stamp:focus-visible { outline: none; }
  .stamp:focus-visible .face { box-shadow: inset 0 0 0 2px var(--border-accent); }

  .face {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    gap: calc(var(--u) * 0.6);
    padding: calc(var(--u) * 1.1);
    box-sizing: border-box;
    background: var(--bg-paper);
    -webkit-mask:
      linear-gradient(#000 0 0) center / calc(100% - var(--u)) calc(100% - var(--u)) no-repeat,
      radial-gradient(circle, #0000 calc(var(--u) * 0.32), #000 calc(var(--u) * 0.32 + 0.5px)) calc(var(--u) / -2) calc(var(--u) / -2) / var(--u) var(--u);
    mask:
      linear-gradient(#000 0 0) center / calc(100% - var(--u)) calc(100% - var(--u)) no-repeat,
      radial-gradient(circle, #0000 calc(var(--u) * 0.32), #000 calc(var(--u) * 0.32 + 0.5px)) calc(var(--u) / -2) calc(var(--u) / -2) / var(--u) var(--u);
  }

  .art {
    flex: 1;
    display: grid;
    place-items: center;
    overflow: hidden;
    border-radius: 1px;
    --icon-color: var(--icon-on-stamp);
    color: var(--icon-on-stamp);
  }
  .fill-1 { background: var(--bg-stamp-1); }
  .fill-2 { background: var(--bg-stamp-2); }
  .fill-3 { background: var(--bg-stamp-3); }
  .fill-4 { background: var(--bg-stamp-4); }
  .art img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    pointer-events: none;
  }
  .art :global(.icon) {
    width: calc(var(--u) * 4);
    height: calc(var(--u) * 4);
  }
  .value {
    font-family: var(--font-display);
    font-size: calc(var(--u) * 1.5);
    line-height: 1;
    color: var(--text-on-paper);
    text-align: right;
  }

  /* ── Zoom ── */
  .zoom {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: grid;
    place-items: center;
    cursor: zoom-out;
    outline: none;
  }
  .scrim {
    position: absolute;
    inset: 0;
    background: var(--bg-scrim);
  }
  .stamp.is-zoom {
    --u: min(26px, 5.6vw, 4.4vh);
    position: relative;
    transform: none;
    cursor: zoom-out;
    filter: drop-shadow(0 calc(var(--u) * 0.8) calc(var(--u) * 1.6) hsl(var(--shadow-color) / 0.45));
    transition: none;
    outline: none;
  }
  .stamp.is-zoom:hover { transform: none; }

  @media (prefers-reduced-motion: reduce) {
    .stamp, .stamp.dragging { transition: none; }
  }
</style>
