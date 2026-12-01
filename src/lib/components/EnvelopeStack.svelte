<script>
  import { base } from '$app/paths';
  import { onMount } from 'svelte';

  /**
   * EnvelopeStack — sobre abierto con papeles adentro, sobre un panel de noche con estrellas (home, sección final).
   * Reposo: los papeles asoman un poco. Hover (web): se esconden en el sobre y salen abanicados.
   * Clic / toque: repite la animación; en pantallas táctiles el segundo toque los guarda.
   * Contenido de relleno por ahora: Panchy le dará un uso más adelante.
   */

  let stage = $state();
  let fxLayer = $state();
  let mode = $state('rest'); // 'rest' | 'in' | 'open'

  // Estrellas fijas que titilan: x, y en %, tamaño en px, desfase de la animación en s
  const stars = [
    [8, 10, 10, 0], [22, 26, 6, 1.2], [37, 7, 8, 2.1], [63, 12, 6, 0.6], [86, 8, 11, 1.7],
    [93, 30, 7, 2.6], [6, 44, 7, 0.9], [90, 56, 9, 0.3], [12, 74, 9, 1.4], [80, 86, 6, 2.3],
    [48, 92, 7, 0.4], [26, 90, 6, 1.9], [70, 32, 5, 2.8], [30, 52, 5, 1.1]
  ];

  const STAR = '<path d="M12 0C12.9 7.4 16.6 11.1 24 12C16.6 12.9 12.9 16.6 12 24C11.1 16.6 7.4 12.9 0 12C7.4 11.1 11.1 7.4 12 0Z"/>';
  const DOT = '<circle cx="12" cy="12" r="10"/>';

  let reduce = false;
  let canHover = false;
  let timer;

  onMount(() => {
    reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
    return () => clearTimeout(timer);
  });

  const rnd = (a, b) => a + Math.random() * (b - a);

  // Destellos que salen desde la boca del sobre
  function burst(n = 10) {
    if (reduce || !fxLayer) return;
    for (let i = 0; i < n; i++) {
      const circ = Math.random() < 0.4;
      const size = rnd(8, 18) * (circ ? 0.5 : 1);
      const x = rnd(22, 78), y = rnd(30, 52);
      const el = document.createElement('span');
      el.className = 'sp';
      el.style.cssText = `left:${x}%;top:${y}%;width:${size}px;height:${size}px;margin:${-size / 2}px 0 0 ${-size / 2}px`;
      el.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${circ ? DOT : STAR}</svg>`;
      fxLayer.appendChild(el);
      const dx = (x - 50) * rnd(0.6, 1.4), dy = -rnd(30, 70);
      const rot = circ ? 0 : rnd(40, 110) * (Math.random() < 0.5 ? -1 : 1);
      const a = el.animate([
        { transform: 'translate(0,0) scale(0) rotate(0deg)', opacity: 0 },
        { transform: `translate(${dx * 0.5}px,${dy * 0.5}px) scale(1) rotate(${rot * 0.5}deg)`, opacity: 1, offset: 0.4 },
        { transform: `translate(${dx}px,${dy}px) scale(0) rotate(${rot}deg)`, opacity: 0 }
      ], { duration: rnd(600, 900), delay: rnd(120, 420), easing: 'ease-out', fill: 'both' });
      a.finished.then(() => el.remove(), () => el.remove());
    }
  }

  // Se esconden en el sobre y salen abanicados
  function popOut() {
    clearTimeout(timer);
    if (reduce) { mode = 'open'; return; }
    mode = 'in';
    timer = setTimeout(() => { mode = 'open'; burst(); }, 280);
  }
  function settle() {
    clearTimeout(timer);
    mode = 'rest';
  }

  function onEnter() { if (canHover) popOut(); }
  function onLeave() { if (canHover) settle(); }
  function onClick() {
    if (!canHover && mode === 'open') settle();
    else popOut();
  }
</script>

<button
  class="stage"
  class:is-in={mode === 'in'}
  class:is-open={mode === 'open'}
  bind:this={stage}
  aria-label="Sobre con papeles"
  aria-pressed={mode === 'open'}
  onmouseenter={onEnter}
  onmouseleave={onLeave}
  onclick={onClick}
>
  <span class="stars" aria-hidden="true">
    {#each stars as [x, y, s, d]}
      <svg class="star" viewBox="0 0 24 24" style="left:{x}%;top:{y}%;width:{s}px;height:{s}px;animation-delay:-{d}s">
        {@html STAR}
      </svg>
    {/each}
  </span>

  <span class="env" aria-hidden="true">
    <span class="flap"></span>
    <span class="inside"></span>

    <span class="papers">
    <span class="paper p-accent" style="--i:0">
      <span class="accent-year">2026</span>
    </span>
    <span class="paper p-invite" style="--i:1">
      <span class="invite-name">Fran Ortega</span>
      <span class="invite-sub">Product designer<br />Santiago, Chile</span>
    </span>
    <span class="paper p-photo" style="--i:2">
      <img src="{base}/images/home/paisaje.jpg" alt="" width="960" height="720" loading="lazy" />
    </span>
    <span class="paper p-note" style="--i:3">
      <span class="note-text">Hola, gracias por pasar por aquí</span>
    </span>
    </span>

    <span class="pocket"></span>
  </span>

  <span class="fx" bind:this={fxLayer} aria-hidden="true"></span>
</button>

<style>
  .stage {
    position: relative;
    display: block;
    width: 100%;
    height: 100%;
    min-height: 360px;
    padding: 0;
    border: 0;
    border-radius: var(--radius-loose);
    background: var(--bg-night);
    overflow: hidden;
    cursor: pointer;
    font: inherit;
    container-type: size;
    -webkit-tap-highlight-color: transparent;
  }
  .stage:focus-visible {
    outline: 2px solid var(--border-accent);
    outline-offset: 3px;
  }

  /* ── Estrellas que titilan ── */
  .stars { position: absolute; inset: 0; pointer-events: none; }
  .star {
    position: absolute;
    fill: var(--fill-star);
    transform: translate(-50%, -50%);
    animation: twinkle 3.2s ease-in-out infinite;
  }
  @keyframes twinkle {
    0%, 100% { opacity: 0.9; transform: translate(-50%, -50%) scale(1); }
    50%      { opacity: 0.25; transform: translate(-50%, -50%) scale(0.6); }
  }

  /* ── Sobre ──
     Ancho relativo al panel; el alto sale de la proporción. Los papeles se anclan al fondo del sobre. */
  .env {
    --w: min(52cqw, 70cqh);
    position: absolute;
    left: 50%;
    bottom: 8cqh;
    width: var(--w);
    aspect-ratio: 1.6 / 1;
    transform: translateX(-50%);
  }
  .inside,
  .pocket,
  .flap {
    position: absolute;
    left: 0;
    right: 0;
  }
  .inside {
    inset: 0;
    background: var(--bg-envelope-inside);
    border-radius: 0 0 6px 6px;
  }
  /* Solapa abierta hacia arriba, detrás de los papeles */
  .flap {
    bottom: 100%;
    height: 44%;
    background: var(--bg-envelope-inside);
    clip-path: polygon(0 100%, 50% 0, 100% 100%);
  }
  /* Bolsillo delantero con el corte en V */
  .pocket {
    inset: 0;
    z-index: 5;
    background: var(--bg-envelope);
    border-radius: 0 0 6px 6px;
    clip-path: polygon(0 0, 50% 46%, 100% 0, 100% 100%, 0 100%);
  }
  .env::after {
    /* sombra suave del sobre sobre el panel */
    content: '';
    position: absolute;
    left: 4%;
    right: 4%;
    bottom: -6px;
    height: 12px;
    background: radial-gradient(closest-side, hsl(var(--shadow-color) / 0.6), transparent);
    z-index: -1;
  }

  /* ── Papeles ──
     Cada papel tiene tres posiciones: reposo (asoma), adentro (escondido) y abierto (abanico).
     x, y en % de su propio tamaño; r en grados. */
  /* Recorta lo que bajaría del fondo del sobre al esconderse; hacia arriba y los lados no corta */
  .papers {
    position: absolute;
    inset: 0;
    clip-path: inset(-400% -400% 0 -400%);
  }
  .paper {
    position: absolute;
    left: 50%;
    bottom: 8%;
    display: flex;
    flex-direction: column;
    background: var(--bg-paper);
    border: 1px solid var(--border-paper);
    border-radius: 3px;
    box-shadow: var(--shadow-paper);
    color: var(--text-on-paper);
    text-align: left;
    transform: translate(calc(-50% + var(--x)), var(--y)) rotate(var(--r));
    transition: transform 620ms cubic-bezier(.3, 1.35, .5, 1);
    transition-delay: calc(var(--i) * 45ms);
    will-change: transform;
  }
  .is-in .paper {
    transform: translate(-50%, 30%) rotate(0deg);
    transition: transform 260ms cubic-bezier(.5, 0, .9, .5);
    transition-delay: calc((3 - var(--i)) * 20ms);
  }

  .p-accent {
    --x: -26%; --y: -40%; --r: -9deg;
    width: 52%;
    aspect-ratio: 3 / 4;
    padding: 8%;
    justify-content: flex-end;
    background: var(--bg-accent);
    border-color: transparent;
  }
  .p-invite {
    --x: 16%; --y: -36%; --r: 5deg;
    width: 58%;
    aspect-ratio: 4 / 5;
    padding: 9%;
    justify-content: space-between;
  }
  .p-photo {
    --x: -6%; --y: -24%; --r: -3deg;
    width: 72%;
    aspect-ratio: 4 / 3.1;
    padding: 4%;
  }
  .p-note {
    --x: 14%; --y: -4%; --r: 7deg;
    width: 54%;
    aspect-ratio: 5 / 3;
    padding: 7%;
    justify-content: center;
  }

  .is-open .p-accent { --x: -70%; --y: -96%; --r: -17deg; }
  .is-open .p-invite { --x: 52%; --y: -98%; --r: 13deg; }
  .is-open .p-photo  { --x: -18%; --y: -78%; --r: -6deg; }
  .is-open .p-note   { --x: 30%; --y: -52%; --r: 10deg; }

  /* Contenido de los papeles: dos tamaños de texto, nada más */
  .accent-year {
    font-family: var(--font-display);
    font-size: clamp(16px, 5cqw, 24px);
    line-height: 1;
    color: var(--text-on-accent);
  }
  .invite-name {
    font-family: var(--font-display);
    font-size: clamp(16px, 5cqw, 24px);
    line-height: 1;
  }
  .invite-sub,
  .note-text {
    font-family: var(--font-body);
    font-size: clamp(9px, 2.4cqw, 12px);
    line-height: 1.35;
    color: var(--text-on-paper-secondary);
  }
  .note-text { color: var(--text-on-paper); font-style: italic; }
  .p-photo img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 2px;
  }

  /* ── Destellos (se crean desde JS) ── */
  .fx { position: absolute; inset: 0; z-index: 6; pointer-events: none; }
  .fx :global(.sp) { position: absolute; display: block; will-change: transform, opacity; }
  .fx :global(.sp svg) { display: block; width: 100%; height: 100%; fill: var(--fill-sparkle); }

  @media (prefers-reduced-motion: reduce) {
    .star { animation: none; }
    .paper, .is-in .paper { transition: none; }
  }
</style>
