<script>
  import { onMount } from 'svelte';

  /**
   * Photo Stack — pila de polaroids del encabezado de Sobre mí.
   * Todas centradas en el mismo punto, cada una un poco chueca. Al tocar cualquier parte de la pila, la de
   * adelante sale hacia la derecha girando un poco, pasa al fondo cuando ya no tapa a ninguna y recién ahí vuelve.
   * No se arrastran (decisión de Panchy, dic 2026); un swipe hacia el lado también pasa a la siguiente. Con teclado: Tab a la pila y Enter o Espacio.
   * @prop {Array<{src:string, caption?:string, alt:string, dx:number, dy:number, w:number, r:number, ar:string, pos:string}>} fotos
   *   de abajo hacia arriba (la última es la que se ve primero)
   * @prop {string} label - texto accesible de la pila
   */
  let { fotos, label } = $props();

  // La pila se diseña en un lienzo de 432 × 464 px y se escala si el espacio es más angosto.
  const ANCHO = 432, CX = 216, CY = 244;

  let caja, lienzo;
  let orden = $state(fotos.map((_, i) => i)); // orden[i] = z-index (1 = fondo) de la foto i
  const saliendo = new Set(); // fotos que están en el aire (se pueden tocar varias seguidas, sin esperar)

  // Posición de cada foto (centrada en CX, CY). Va en estado y con style: directivas para que, al reordenar
  // las capas (z-index), Svelte no reescriba el estilo completo y se pierda la posición.
  let pos = $state([]);
  function ubicar() {
    if (!lienzo) return;
    pos = [...lienzo.querySelectorAll('.foto')].map((el, i) => ({
      l: CX - el.offsetWidth / 2 + fotos[i].dx,
      t: CY - el.offsetHeight / 2 + fotos[i].dy
    }));
  }

  // Pasa la foto i al fondo: z-index nuevo 0 y el resto sube una capa, conservando su orden.
  function alFondo(i) {
    const v = orden.map((z, j) => (j === i ? -1 : z));
    const rango = [...v.keys()].sort((x, y) => v[x] - v[y]);
    const nuevo = [];
    rango.forEach((j, r) => (nuevo[j] = r));
    orden = nuevo;
  }

  // Cada toque saca la foto de más adelante que no esté ya en el aire: no hay que esperar a que termine
  // la animación anterior, así que se pueden tocar todas las veces y tan rápido como se quiera.
  function siguiente() {
    if (!lienzo) return;
    const els = [...lienzo.querySelectorAll('.foto')];
    const libres = orden.map((z, i) => i).filter((i) => !saliendo.has(i));
    if (!libres.length) return;
    const arriba = libres.reduce((a, b) => (orden[b] > orden[a] ? b : a));
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { alFondo(arriba); return; }
    const el = els[arriba];
    const masAncha = Math.max(...els.filter((_, i) => i !== arriba).map((e) => e.offsetWidth));
    const d = masAncha / 2 + el.offsetWidth / 2 + 28;
    const fuera = { translate: `${d}px -10px`, rotate: '9deg' };
    saliendo.add(arriba);
    const sale = el.animate([{ translate: '0 0', rotate: '0deg' }, fuera], { duration: 480, easing: 'cubic-bezier(.25,.6,.3,1)', fill: 'forwards' });
    sale.onfinish = () => {
      alFondo(arriba);
      const vuelve = el.animate([fuera, { translate: '0 0', rotate: '0deg' }], { duration: 520, easing: 'cubic-bezier(.4,0,.25,1)' });
      vuelve.onfinish = () => { sale.cancel(); saliendo.delete(arriba); };
    };
  }

  // Swipe (dedo o mouse) hacia el lado: también pasa a la siguiente. El clic que llega después del swipe se ignora.
  let ini = null, deslizo = false;
  function bajar(e) { ini = { x: e.clientX, y: e.clientY }; deslizo = false; }
  function soltar(e) {
    if (!ini) return;
    const dx = e.clientX - ini.x, dy = e.clientY - ini.y;
    ini = null;
    if (Math.abs(dx) > 30 && Math.abs(dx) > Math.abs(dy)) { deslizo = true; siguiente(); }
  }
  function clic(e) {
    if (deslizo) { deslizo = false; return; }
    if (e.target.closest('.foto')) siguiente();
  }

  function tecla(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); siguiente(); }
  }

  onMount(() => {
    const encajar = () => { lienzo.style.scale = Math.min(1, caja.clientWidth / ANCHO); };
    const ro = new ResizeObserver(encajar);
    ro.observe(caja);
    encajar();
    ubicar();
    lienzo.querySelectorAll('img').forEach((im) => im.complete || im.addEventListener('load', ubicar, { once: true }));
    return () => ro.disconnect();
  });
</script>

<div class="stack" bind:this={caja}>
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div
    class="lienzo"
    bind:this={lienzo}
    role="button"
    tabindex="0"
    aria-label={label}
    onclick={clic}
    onpointerdown={bajar}
    onpointerup={soltar}
    onpointercancel={() => (ini = null)}
    onkeydown={tecla}
  >
    {#each fotos as f, i}
      <figure
        class="foto"
        style:width="{f.w}px"
        style:transform="rotate({f.r}deg)"
        style:--ar={f.ar}
        style:--pos={f.pos}
        style:left={pos[i] ? `${pos[i].l}px` : null}
        style:top={pos[i] ? `${pos[i].t}px` : null}
        style:z-index={orden[i] + 1}
      >
        <img src={f.src} alt={f.alt} draggable="false" />
        {#if f.caption}<figcaption>{f.caption}</figcaption>{/if}
      </figure>
    {/each}
  </div>
</div>

<style>
  .stack { position: relative; height: 464px; }
  .lienzo {
    position: absolute;
    left: 50%;
    top: 0;
    width: 432px;
    height: 464px;
    margin-left: -216px;
    transform-origin: top center;
    cursor: pointer;
    outline: none;
    touch-action: pan-y; /* el swipe hacia el lado es de la pila; hacia arriba o abajo sigue haciendo scroll */
    -webkit-tap-highlight-color: transparent;
  }
  .lienzo:focus-visible { outline: var(--border-width-md) solid var(--border-accent); outline-offset: var(--spacing-inset-xs); border-radius: var(--radius-default); }

  /* Polaroid: es una ilustración, lleva sus colores propios (no cambia con el tema) */
  .foto {
    position: absolute;
    margin: 0;
    background: #fdfdfb;
    padding: 9px 9px 0;
    border-radius: 2px;
    padding-bottom: 32px; /* borde de abajo más ancho, como una polaroid (sin pie de foto) */
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08), 0 6px 16px rgba(0, 0, 0, 0.08);
    user-select: none;
    -webkit-user-select: none;
  }
  .foto img {
    display: block;
    width: 100%;
    aspect-ratio: var(--ar, 4 / 5);
    object-fit: cover;
    object-position: var(--pos, 50% 50%);
    pointer-events: none;
    filter: saturate(0.92) contrast(1.03);
  }
  .foto figcaption {
    text-align: center;
    font-family: var(--font-mono);
    font-size: 11.5px;
    line-height: 1.35;
    letter-spacing: -0.01em;
    color: #2a2a2a;
    padding: 10px 6px 12px;
  }

  @media (max-width: 760px) {
    .stack { height: 440px; }
  }
  @media (max-width: 600px) {
    .stack { height: 370px; }
  }
</style>
