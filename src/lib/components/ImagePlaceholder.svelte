<script>
  /**
   * Image Placeholder
   * Marca de posición mientras no hay imagen real.
   * En el markdown de un proyecto: ![texto](placeholder), ![texto](placeholder "4/3"),
   * ![texto](placeholder "Pie") o ![texto](placeholder "4/3 | Pie"). Con pie muestra
   * su texto debajo, igual que una imagen real.
   * Estilos globales en src/styles/blocks.css (también se usan desde markdown).
   * @prop {string} label - texto descriptivo
   * @prop {string} [height] - alto CSS (ej: '200px'); si hay ratio, se ignora
   * @prop {string} [ratio] - proporción CSS (ej: '16/9'); útil dentro de columnas
   * @prop {string} [caption] - pie de texto simple (una línea, centrada)
   * @prop {Snippet} [children] - slot de texto libre bajo el recuadro (pie de figura)
   */
  let { label = '', height = '200px', ratio = undefined, caption = undefined, children = undefined } = $props();
</script>

{#snippet box()}
  <div class="img-placeholder" style={ratio ? `aspect-ratio: ${ratio}` : `height: ${height}`}>
    {label}
  </div>
{/snippet}

{#if caption || children}
  <figure class="content-placeholder">
    {@render box()}
    {#if children}
      <figcaption class="content-caption content-caption-slot">{@render children()}</figcaption>
    {:else}
      <figcaption class="content-caption">{caption}</figcaption>
    {/if}
  </figure>
{:else}
  {@render box()}
{/if}
