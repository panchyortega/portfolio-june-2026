<script>
  import { ArrowUpRight, Copy, Check } from '@lucide/svelte';
  import Icon from './Icon.svelte';

  /**
   * Contact Action — fila de contacto: texto a la izquierda e ícono al final.
   * Con `href` es un link que abre en otra pestaña (flecha diagonal); con
   * `copy` es un botón que copia ese texto (ícono de copiar) y muestra
   * `copiedLabel` un momento.
   * @prop {string} label - texto visible (el correo, "LinkedIn"…)
   * @prop {string} [href]
   * @prop {string} [copy] - texto a copiar
   * @prop {string} [copiedLabel] - texto tras copiar (ej: "¡Copiado!")
   * @prop {string} [ariaLabel] - descripción para lectores de pantalla
   */
  let { label, href = undefined, copy = undefined, copiedLabel = 'Copiado', ariaLabel = undefined } = $props();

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
  <a class="contact type-body-lg" {href} target="_blank" rel="noopener noreferrer" aria-label={ariaLabel}>
    <span class="contact-label">{label}</span>
    <Icon icon={ArrowUpRight} size="md" />
  </a>
{:else}
  <button class="contact type-body-lg" type="button" onclick={doCopy} aria-label={ariaLabel}>
    <span class="contact-label" aria-live="polite">{copied ? copiedLabel : label}</span>
    {#if copied}<Icon icon={Check} size="md" />{:else}<Icon icon={Copy} size="md" />{/if}
  </button>
{/if}

<style>
  .contact {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--spacing-gap-md);
    width: 100%;
    padding: var(--spacing-inset-md) 0;
    background: none;
    border: none;
    border-bottom: var(--border-width-sm) solid var(--border-neutral-secondary);
    border-radius: 0;
    font-family: var(--font-body);
    text-align: left;
    color: var(--text-primary);
    text-decoration: none;
    cursor: pointer;
    --icon-color: var(--icon-secondary);
    transition: color var(--duration-fast) var(--ease-default), border-color var(--duration-fast) var(--ease-default);
  }
  .contact:hover {
    color: var(--text-accent);
    border-color: var(--border-accent);
    --icon-color: var(--icon-accent);
  }
  .contact:focus-visible {
    outline: var(--border-width-md) solid var(--border-accent);
    outline-offset: var(--border-width-md);
  }
  .contact-label {
    min-width: 0;
    overflow-wrap: anywhere;
  }
</style>
