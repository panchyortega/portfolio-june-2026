<script>
  /**
   * Sticker — los stickers del hero (estrella rosada y destello lila) como
   * adorno suelto, para páginas que no son la home (ej. Contacto).
   * Son ilustraciones: sus colores son los mismos del hero y no cambian con el
   * tema (excepción a la regla de tokens, igual que los objetos del hero).
   * Se posiciona desde afuera (position/top/left en el contenedor).
   * Se comporta igual que los stickers del hero: se levanta al pasar el mouse,
   * se arrastra (cursor grab/grabbing, queda encima de lo demás) y no sale del
   * zona de contenido (el `[data-sticker-bounds]` más cercano: el `.page` del layout, entre nav y footer). Siempre quedan encima del contenido y bajo la nav y el footer.
   * @prop {'estrella' | 'destello'} variant
   * @prop {number} [size] - lado en px
   * @prop {number} [rotate] - giro en grados
   */
  let { variant = 'estrella', size = 64, rotate = 0 } = $props();

  // Desplazamiento por arrastre, en px respecto de su lugar original
  let dx = $state(0);
  let dy = $state(0);
  let held = $state(false);
  let el;
  let drag = null;
  let zCounter = 0;

  function down(e) {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    const r = el.getBoundingClientRect();
    const box = (el.closest('[data-sticker-bounds]') ?? document.documentElement).getBoundingClientRect();
    drag = {
      sx: e.clientX, sy: e.clientY, bx: dx, by: dy,
      // límites del arrastre: el sticker completo se queda dentro del bloque
      minX: dx + (box.left - r.left), maxX: dx + (box.right - r.right),
      minY: dy + (box.top - r.top), maxY: dy + (box.bottom - r.bottom)
    };
    held = true;
    zCounter = (window.__stickerZ = Math.min((window.__stickerZ ?? 10) + 1, 45))  // tope bajo la nav (z 50);
    el.style.zIndex = zCounter;
  }
  function move(e) {
    if (!drag) return;
    dx = Math.max(drag.minX, Math.min(drag.maxX, drag.bx + e.clientX - drag.sx));
    dy = Math.max(drag.minY, Math.min(drag.maxY, drag.by + e.clientY - drag.sy));
  }
  function up() {
    drag = null;
    held = false;
  }
</script>

<span
  class="sticker"
  class:held
  role="presentation"
  bind:this={el}
  style="--rot:{rotate}deg; --dx:{dx}px; --dy:{dy}px"
  aria-hidden="true"
  onpointerdown={down}
  onpointermove={move}
  onpointerup={up}
  onpointercancel={up}
>
  <span class="in">
  {#if variant === 'estrella'}
    <svg width={size} height={size} viewBox="0 0 74 74">
      <polygon points="37.0,5.0 41.7,19.6 53.0,9.3 49.7,24.3 64.7,21.0 54.4,32.3 69.0,37.0 54.4,41.7 64.7,53.0 49.7,49.7 53.0,64.7 41.7,54.4 37.0,69.0 32.3,54.4 21.0,64.7 24.3,49.7 9.3,53.0 19.6,41.7 5.0,37.0 19.6,32.3 9.3,21.0 24.3,24.3 21.0,9.3 32.3,19.6" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"></polygon>
      <polygon points="37.0,5.0 41.7,19.6 53.0,9.3 49.7,24.3 64.7,21.0 54.4,32.3 69.0,37.0 54.4,41.7 64.7,53.0 49.7,49.7 53.0,64.7 41.7,54.4 37.0,69.0 32.3,54.4 21.0,64.7 24.3,49.7 9.3,53.0 19.6,41.7 5.0,37.0 19.6,32.3 9.3,21.0 24.3,24.3 21.0,9.3 32.3,19.6" fill="#ff8ae0"></polygon>
    </svg>
  {:else}
    <svg width={size} height={size} viewBox="0 0 84 84">
      <path d="M42 6C47.4 36.6 47.4 36.6 78 42C47.4 47.4 47.4 47.4 42 78C36.6 47.4 36.6 47.4 6 42C36.6 36.6 36.6 36.6 42 6Z" fill="#a9a1ff" stroke="#fff" stroke-width="7" stroke-linejoin="round"></path>
      <path d="M42 6C47.4 36.6 47.4 36.6 78 42C47.4 47.4 47.4 47.4 42 78C36.6 47.4 36.6 47.4 6 42C36.6 36.6 36.6 36.6 42 6Z" fill="#a9a1ff"></path>
      <path d="M42 33C43.35 40.65 43.35 40.65 51 42C43.35 43.35 43.35 43.35 42 51C40.65 43.35 40.65 43.35 33 42C40.65 40.65 40.65 40.65 42 33Z" fill="#fff"></path>
    </svg>
  {/if}
  </span>
</span>

<style>
  /* El lugar (giro base + arrastre) va en el contenedor; el levantar/soltar en .in,
     con los mismos valores que los objetos del hero (HeroDesk). */
  .sticker {
    position: relative;
    /* encima de todo el contenido de la página, pero bajo la nav (z 50) */
    z-index: 10;
    display: inline-block;
    transform: translate(var(--dx), var(--dy)) rotate(var(--rot));
    cursor: grab;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
  }
  .sticker.held { cursor: grabbing; }
  .in {
    display: block;
    filter: drop-shadow(0 3px 4px rgba(0, 0, 0, 0.14));
    transition: transform 0.25s ease, filter 0.25s ease;
  }
  .sticker:hover .in {
    transform: translateY(-4px) rotate(-1.5deg);
    filter: drop-shadow(0 10px 12px rgba(0, 0, 0, 0.18));
  }
  .sticker.held .in {
    transform: scale(1.06) rotate(2deg);
    filter: drop-shadow(0 18px 20px rgba(0, 0, 0, 0.22));
  }
  .sticker :global(svg) { display: block; }
</style>
