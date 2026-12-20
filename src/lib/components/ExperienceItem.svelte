<script>
  import Tag from './Tag.svelte';
  import { t } from '$lib/i18n/ui.js';

  /**
   * Experience Item — una experiencia laboral
   * @prop {object} exp - { empresa, rol, fecha, tags, como, logro, aprendi }
   * @prop {import('svelte').Snippet} [decor] - adorno opcional al inicio (los stickers de Sobre mí)
   */
  let { exp, decor } = $props();
</script>

<article class="exp" id={exp.id}>
  {#if decor}{@render decor()}{/if}
  <header class="exp-header">
    <div>
      <p class="exp-empresa type-h3">{exp.empresa}</p>
      <p class="exp-rol type-body">{exp.rol}</p>
    </div>
    <span class="exp-fecha type-small">{exp.fecha}</span>
  </header>

  <div class="exp-tags">
    {#each exp.tags as tag}
      <Tag variant="neutral">{tag}</Tag>
    {/each}
  </div>

  <div class="exp-blocks">
    <div class="exp-block">
      <p class="exp-block-title type-label">{$t('exp.como')}</p>
      <p class="exp-block-text type-body">{exp.como}</p>
    </div>
    <div class="exp-block">
      <p class="exp-block-title type-label">{$t('exp.logro')}</p>
      <p class="exp-block-text type-body">{exp.logro}</p>
    </div>
    <div class="exp-block">
      <p class="exp-block-title type-label">{$t('exp.aprendi')}</p>
      <p class="exp-block-text type-body">
        <strong class="exp-lead">{exp.aprendi.lead}</strong>
        {exp.aprendi.rest}
      </p>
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

  .exp-blocks {
    display: grid;
    gap: var(--spacing-gap-lg);
  }
  .exp-block-title {
    color: var(--text-secondary);
    margin-bottom: var(--spacing-stack-xs);
  }
  .exp-block-text { color: var(--text-primary); }
  .exp-lead {
    color: var(--text-accent);
    font-weight: var(--weight-medium);
  }

  @media (max-width: 600px) {
    .exp-header { flex-direction: column; gap: var(--spacing-gap-2xs); }
  }
</style>
