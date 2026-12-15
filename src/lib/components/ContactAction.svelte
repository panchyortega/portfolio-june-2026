<script>
  import { ArrowUpRight, Copy, Check } from '@lucide/svelte';
  import Icon from './Icon.svelte';

  /**
   * Contact Action — fila de contacto: ícono, título y detalle.
   * Con `href` es un link (abre en otra pestaña); con `copy` es un botón que
   * copia ese texto y muestra `copiedLabel` un momento.
   * @prop {import('svelte').Component} icon - ícono de @lucide/svelte
   * @prop {string} title - acción (ej: "Escríbeme por WhatsApp")
   * @prop {string} detail - dato visible (mail, número, perfil)
   * @prop {string} [href]
   * @prop {string} [copy] - texto a copiar
   * @prop {string} [copiedLabel] - texto tras copiar (ej: "¡Copiado!")
   */
  let { icon, title, detail, href = undefined, copy = undefined, copiedLabel = 'Copiado' } = $props();

  let copied = $state(false);
  let timer;

  async function doCopy() {
    try {
      await navigator.clipboard.writeText(copy);
    } catch (e) {
      // Respaldo para navegadores sin Clipboard API
      const ta = document.createElement('textarea');
      ta.value = copy;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    copied = true;
    clearTimeout(timer);
    timer = setTimeout(() => (copied = false), 2000);
  }
</script>

{#if href}
  <a class="contact" {href} target="_blank" rel="noopener noreferrer">
    <span class="contact-icon"><Icon {icon} size="lg" /></span>
    <span class="contact-text">
      <span class="contact-title type-body">{title}</span>
      <span class="contact-detail type-small">{detail}</span>
    </span>
    <span class="contact-end"><Icon icon={ArrowUpRight} size="md" /></span>
  </a>
{:else}
  <button class="contact" type="button" onclick={doCopy}>
    <span class="contact-icon"><Icon {icon} size="lg" /></span>
    <span class="contact-text">
      <span class="contact-title type-body">{title}</span>
      <span class="contact-detail type-small">{copied ? copiedLabel : detail}</span>
    </span>
    <span class="contact-end" class:done={copied} aria-live="polite">
      {#if copied}<Icon icon={Check} size="md" />{:else}<Icon icon={Copy} size="md" />{/if}
    </span>
  </button>
{/if}

<style>
  .contact {
    display: flex;
    align-items: center;
    gap: var(--spacing-gap-md);
    width: 100%;
    padding: var(--spacing-inset-md) var(--spacing-inset-lg);
    background: var(--bg-neutral-primary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-loose);
    font-family: var(--font-body);
    text-align: left;
    color: var(--text-primary);
    cursor: pointer;
    transition: border-color var(--duration-fast) var(--ease-default), background var(--duration-fast) var(--ease-default);
  }
  .contact:hover {
    border-color: var(--border-accent);
    background: var(--bg-accent-subtle);
  }
  .contact:focus-visible {
    outline: var(--border-width-md) solid var(--border-accent);
    outline-offset: var(--border-width-md);
  }
  .contact-icon {
    display: flex;
    flex-shrink: 0;
    --icon-color: var(--icon-accent);
  }
  .contact-text {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-gap-2xs);
    flex: 1;
    min-width: 0;
  }
  .contact-title {
    font-weight: var(--weight-medium);
    color: var(--text-primary);
  }
  .contact-detail {
    color: var(--text-secondary);
    overflow-wrap: anywhere;
  }
  .contact-end {
    display: flex;
    flex-shrink: 0;
    --icon-color: var(--icon-secondary);
  }
  .contact:hover .contact-end,
  .contact-end.done {
    --icon-color: var(--icon-accent);
  }
</style>
