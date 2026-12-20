<script>
  /**
   * Sticker — sticker que se despega, se arrastra y brilla con el mouse (motor en $lib/stickers).
   * Ilustraciones: sus colores no cambian con el tema (excepción a la regla de tokens, igual que
   * los objetos del hero). Se posiciona desde afuera (position/top/left en el contenedor).
   * No sale de la zona de contenido (el `[data-sticker-bounds]` más cercano) y queda encima del
   * contenido pero bajo la nav y el footer.
   *
   * @prop {'estrella' | 'destello'} [variant] - stickers de la casa (si no se pasa contenido propio)
   * @prop {number} [size] - lado en px de los stickers de la casa
   * @prop {number} [rotate] - giro base en grados (si no se pasa, usa la CSS var --sticker-rot del contenedor)
   * @prop {'foil' | 'chrome' | 'metal'} [material] - foil = vinilo brillante; chrome = sticker impreso de Sobre mí; metal = metálico/cromado
   * @prop {string} [tint] - color del reflejo central del brillo
   * @prop {string} [label] - texto alternativo (si no, es decorativo)
   * @prop {boolean} [peel] - false = se levanta y arrastra sin despegarse (ej. la foto del hero)
   * @prop {boolean} [shine] - false = sin brillo
   * children: contenido propio (svg, img o html) en vez de las variantes de la casa
   */
  import { sticker } from '$lib/stickers/sticker.js';

  let { variant = 'estrella', size = 64, rotate = undefined, material = 'foil', tint = undefined, label = undefined, peel = true, shine = true, children } = $props();

  const TINT = { estrella: '#ffe3f6', destello: '#e6e2ff' };
  const STAR = '37.0,5.0 41.7,19.6 53.0,9.3 49.7,24.3 64.7,21.0 54.4,32.3 69.0,37.0 54.4,41.7 64.7,53.0 49.7,49.7 53.0,64.7 41.7,54.4 37.0,69.0 32.3,54.4 21.0,64.7 24.3,49.7 9.3,53.0 19.6,41.7 5.0,37.0 19.6,32.3 9.3,21.0 24.3,24.3 21.0,9.3 32.3,19.6';
  const SPARK = 'M42 6C47.4 36.6 47.4 36.6 78 42C47.4 47.4 47.4 47.4 42 78C36.6 47.4 36.6 47.4 6 42C36.6 36.6 36.6 36.6 42 6Z';
</script>

<span
  class="sticker"
  style={rotate !== undefined ? `--sticker-rot:${rotate}deg` : undefined}
  role={label ? 'img' : 'presentation'}
  aria-label={label}
  aria-hidden={label ? undefined : 'true'}
  use:sticker={{ material, peel, shine, tint: tint ?? (children ? undefined : TINT[variant]) }}
>
  <span class="tf" data-tf>
    <span class="face" data-face>
      {#if children}
        {@render children()}
      {:else if variant === 'estrella'}
        <svg width={size} height={size} viewBox="0 0 74 74">
          <polygon points={STAR} fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"></polygon>
          <polygon points={STAR} fill="#ff8ae0"></polygon>
        </svg>
      {:else}
        <svg width={size} height={size} viewBox="0 0 84 84">
          <path d={SPARK} fill="#a9a1ff" stroke="#fff" stroke-width="7" stroke-linejoin="round"></path>
          <path d={SPARK} fill="#a9a1ff"></path>
          <path d="M42 33C43.35 40.65 43.35 40.65 51 42C43.35 43.35 43.35 43.35 42 51C40.65 43.35 40.65 43.35 33 42C40.65 40.65 40.65 40.65 42 33Z" fill="#fff"></path>
        </svg>
      {/if}
      <span class="sheen" data-sheen></span>
    </span>
    <span class="flap" data-flap>
      <span class="flap-in" data-flap-in></span>
      <span class="shade" data-shade></span>
    </span>
  </span>
</span>

<style>
  .sticker {
    position: relative;
    /* encima de todo el contenido de la página, pero bajo la nav (z 50) */
    z-index: 10;
    display: inline-block;
    line-height: 0;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    pointer-events: none;
    will-change: transform, filter;
  }
  .tf {
    position: relative;
    display: block;
    rotate: var(--sticker-rot, 0deg);
    transform-origin: 50% 50%;
  }
  .face { position: relative; display: block; }
  /* solo la parte pintada del sticker se puede agarrar */
  .face > :global(*) { pointer-events: auto; cursor: grab; }
  .face :global(svg) { display: block; pointer-events: none; }
  .face :global(svg *) { pointer-events: visiblePainted; }
  .face :global(img) { display: block; -webkit-user-drag: none; }
  .sticker:global(.held) .face > :global(*),
  .sticker:global(.held) .face :global(svg *) { cursor: grabbing; }
  .sheen, .shade {
    position: absolute;
    inset: 0;
    pointer-events: none !important;
    -webkit-mask-size: 100% 100%;
    mask-size: 100% 100%;
  }
  .flap {
    position: absolute;
    inset: 0;
    display: none;
    pointer-events: none;
    transform-origin: 50% 50%;
  }
  /* el dorso: la misma silueta en blanco papel */
  .flap-in { display: block; filter: brightness(0) invert(0.95); }
  .flap-in :global(*) { pointer-events: none !important; }
</style>
