<!--
  FloatingButton — control flotante sobre el contenido.
  Secundario por defecto (superficie con borde); 'accent' solo cuando tiene que
  llamar la atención, y cambia con una transición y un pequeño salto.
  Si recibe `href` es un <a>; si no, un <button>.
  @prop {'surface' | 'accent'} variant
  @prop {'md' | 'lg'} size - md: 48px (arriba) · lg: 64px (barra de abajo)
  @prop {string} label - nombre accesible (obligatorio si solo lleva ícono)
-->
<script>
  let { variant = 'surface', size = 'md', href = undefined, label = undefined, children, ...rest } = $props();
</script>

<svelte:element
  this={href ? 'a' : 'button'}
  class="fab fab-{variant} fab-{size}"
  {href}
  type={href ? undefined : 'button'}
  aria-label={label}
  {...rest}
>
  {@render children()}
</svelte:element>

<style>
  .fab {
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-gap-2xs);
    min-width: var(--size-touch);
    height: var(--size-touch);
    padding: 0 var(--spacing-inset-sm);
    border-radius: var(--radius-pill);
    border: var(--border-width-md) solid var(--border-neutral-primary);
    background: var(--bg-neutral-primary);
    color: var(--text-primary);
    --icon-color: var(--icon-primary);
    box-shadow: var(--shadow-floating);
    font-family: var(--font-body);
    font-size: var(--size-sm);
    font-weight: var(--weight-medium);
    line-height: var(--lh-none);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition:
      background var(--duration-normal) var(--ease-default),
      border-color var(--duration-normal) var(--ease-default),
      color var(--duration-normal) var(--ease-default),
      transform var(--duration-fast) var(--ease-default);
  }
  .fab:active { transform: scale(0.92); }
  .fab:focus-visible {
    outline: var(--border-width-lg) solid var(--border-accent);
    outline-offset: var(--border-width-lg);
  }
  .fab-lg {
    min-width: var(--size-touch-lg);
    height: var(--size-touch-lg);
    --icon-size-md: var(--size-navbar-icon);
  }
  .fab-accent {
    background: var(--bg-accent);
    border-color: var(--border-accent);
    color: var(--text-on-accent);
    --icon-color: var(--icon-on-accent);
    animation: nudge var(--duration-slow) var(--ease-sheet);
  }
  @keyframes nudge { 40% { scale: 1.14; } }

  @media (prefers-reduced-motion: reduce) {
    .fab { transition: none; }
    .fab-accent { animation: none; }
  }
</style>
