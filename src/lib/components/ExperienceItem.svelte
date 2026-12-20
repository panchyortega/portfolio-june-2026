<script>
  import Tag from './Tag.svelte';

  /**
   * Experience Item — una experiencia laboral en dos columnas: stickers a la izquierda y texto a la derecha.
   * @prop {object} exp - { empresa, rol, fecha, tags, desc }
   * @prop {import('svelte').Snippet} [decor] - stickers de la columna izquierda (en mobile pasan sobre el título)
   */
  let { exp, decor } = $props();
</script>

<article class="exp" id={exp.id}>
  <div class="exp-grid">
    <div class="exp-st">
      {#if decor}{@render decor()}{/if}
    </div>
    <div class="exp-body">
      <header class="exp-header">
        <p class="exp-empresa type-h3">{exp.empresa}</p>
        <p class="exp-rol type-body">{exp.rol}</p>
        <span class="exp-fecha type-small">{exp.fecha}</span>
      </header>

      <div class="exp-tags">
        {#each exp.tags as tag}
          <Tag variant="neutral">{tag}</Tag>
        {/each}
      </div>

      <p class="exp-desc type-body">{exp.desc}</p>
    </div>
  </div>
</article>

<style>
  .exp {
    position: relative;
    padding: var(--spacing-inset-xl) 0;
    border-bottom: var(--border-width-sm) solid var(--border-neutral-primary);
  }
  .exp:last-child { border-bottom: none; }

  .exp-grid {
    display: grid;
    grid-template-columns: minmax(0, 33%) minmax(0, 1fr);
    gap: var(--spacing-gap-xl);
    align-items: start;
  }
  /* columna de stickers: los stickers se posicionan sueltos adentro */
  .exp-st { position: relative; min-height: 190px; }

  /* empresa, cargo y fecha apilados (la fecha va bajo el cargo) */
  .exp-header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    margin-bottom: var(--spacing-stack-md);
  }
  .exp-empresa { color: var(--text-primary); }
  .exp-rol { color: var(--text-secondary); }
  .exp-fecha {
    color: var(--text-secondary);
    margin-top: var(--spacing-stack-2xs);
  }

  .exp-tags {
    display: flex;
    flex-wrap: wrap;
    gap: var(--spacing-gap-xs);
    margin-bottom: var(--spacing-stack-lg);
  }
  .exp-desc { color: var(--text-secondary); }

  /* en angosto los stickers pasan a una fila sobre el título */
  @media (max-width: 600px) {
    .exp-grid { grid-template-columns: 1fr; gap: var(--spacing-gap-xs); }
    .exp-st {
      min-height: 0;
      display: flex;
      align-items: flex-end;
      margin-left: calc(-1 * var(--spacing-inset-2xs));
    }
  }
</style>
