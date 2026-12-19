<script>
  /**
   * Tag / Chip
   * @prop {'neutral' | 'primary'} variant - estilo del tag
   * @prop {'sm' | 'md' | 'lg'} size - 'sm' (12px, por defecto) para cards y metadatos;
   *   'md' (14px) y 'lg' (16px) para cuando el tag acompaña texto grande (filas del home)
   */
  let { variant = 'neutral', size = 'sm', children } = $props();
</script>

<span class="tag tag-{variant} tag-{size}">{@render children()}</span>

<style>
  .tag {
    display: inline-flex;
    align-items: center;
    font-size: var(--size-xs);
    font-weight: var(--weight-medium);
    padding: var(--spacing-inset-2xs) var(--spacing-inset-xs);
    border-radius: var(--radius-subtle);
    line-height: var(--lh-none);
    white-space: nowrap;
  }

  .tag-md {
    font-size: var(--size-sm);
    padding: var(--spacing-inset-2xs) var(--spacing-inset-sm);
  }

  .tag-lg {
    font-size: var(--size-base);
    padding: var(--spacing-inset-xs) var(--spacing-inset-md);
  }

  .tag-neutral {
    background: var(--bg-neutral-secondary);
    color: var(--text-secondary);
  }

  .tag-primary {
    background: var(--bg-accent-muted);
    color: var(--text-accent);
  }
</style>
