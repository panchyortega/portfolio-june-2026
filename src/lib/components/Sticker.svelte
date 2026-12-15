<script>
  /**
   * Sticker — los stickers del hero (estrella rosada y destello lila) como
   * adorno suelto, para páginas que no son la home (ej. Contacto).
   * Son ilustraciones: sus colores son los mismos del hero y no cambian con el
   * tema (excepción a la regla de tokens, igual que los objetos del hero).
   * Se posiciona desde afuera (position/top/left en el contenedor).
   * @prop {'estrella' | 'destello'} variant
   * @prop {number} [size] - lado en px
   * @prop {number} [rotate] - giro en grados
   */
  let { variant = 'estrella', size = 64, rotate = 0 } = $props();
</script>

<span class="sticker" style="--rot:{rotate}deg" aria-hidden="true">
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

<style>
  .sticker {
    display: inline-block;
    transform: rotate(var(--rot));
    filter: drop-shadow(0 3px 4px rgba(0, 0, 0, 0.14));
    transition: transform 0.25s ease, filter 0.25s ease;
  }
  .sticker:hover {
    transform: translateY(-4px) rotate(calc(var(--rot) - 6deg));
    filter: drop-shadow(0 10px 12px rgba(0, 0, 0, 0.18));
  }
  .sticker svg { display: block; }
</style>
