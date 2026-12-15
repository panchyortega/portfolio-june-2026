<script>
  import { t } from '$lib/i18n/ui.js';
  /**
   * PasswordGate
   * Modal con clave que envuelve los casos de estudio.
   *
   * Gate de UX, no de seguridad: GitHub Pages es estático y el repo es público,
   * así que el contenido se puede leer igual en el código. Su objetivo es señalar
   * que el trabajo es confidencial (NDA) y evitar que se indexe, no impedir el acceso.
   *
   * - Se pide una sola vez: el acceso queda guardado 30 días en este navegador
   *   y se desbloquean todos los casos de estudio.
   * - Link directo para compartir sin modal: {base}/proyectos/slug#k=CLAVE
   * - Link que SIEMPRE pide la clave: {base}/?privado (lo usa +layout.svelte con
   *   `forzar`, que ignora el acceso guardado en el navegador)
   */
  import { browser } from '$app/environment';
  import { Lock } from '@lucide/svelte';
  import Icon from './Icon.svelte';

  let { children, forzar = false } = $props();

  const HASH = '36ab771eba23f49d7ae43af88c601f3de8fccb201250906a4085444ae765f2db'; // sha256 de la clave
  const STORAGE_KEY = 'portfolio-access';
  const DAYS = 30;
  const LENGTH = 4;

  let unlocked = $state(false);
  let ready = $state(false);
  let value = $state('');
  let error = $state(false);
  let input = $state();

  async function sha256(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }

  function grant() {
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now() + DAYS * 864e5));
    } catch {}
    unlocked = true;
  }

  async function check(pw) {
    if ((await sha256(pw)) === HASH) return grant();
    error = true;
    value = '';
    setTimeout(() => (error = false), 400);
  }

  $effect(() => {
    if (!browser) return;
    (async () => {
      // Link directo con la clave en el hash: se valida y se limpia de la URL
      const match = location.hash.match(/(?:^#|&)k=([^&]+)/);
      if (match) {
        history.replaceState(history.state, '', location.pathname + location.search);
        if ((await sha256(decodeURIComponent(match[1]))) === HASH) grant();
      }
      if (!forzar) {
        try {
          const exp = Number(localStorage.getItem(STORAGE_KEY));
          if (exp && exp > Date.now()) unlocked = true;
        } catch {}
      }
      ready = true;
    })();
  });

  $effect(() => {
    if (ready && !unlocked) input?.focus();
  });

  function oninput() {
    value = value.replace(/\D/g, '').slice(0, LENGTH);
    if (value.length === LENGTH) check(value);
  }
</script>

<svelte:head>
  <meta name="robots" content="noindex" />
</svelte:head>

{#if unlocked}
  {@render children()}
{:else if ready}
  <div class="gate-backdrop" role="dialog" aria-modal="true" aria-labelledby="gate-title">
    <form
      class="gate-modal"
      class:shake={error}
      onsubmit={(e) => {
        e.preventDefault();
        check(value);
      }}
    >
      <span class="gate-icon"><Icon icon={Lock} size="lg" /></span>
      <h2 id="gate-title" class="type-h3">{$t('gate.titulo')}</h2>
      <p class="type-body gate-text">
        {$t('gate.texto')}
      </p>
      <input
        bind:this={input}
        bind:value
        {oninput}
        class="gate-input"
        type="password"
        inputmode="numeric"
        autocomplete="off"
        maxlength={LENGTH}
        aria-label={$t('gate.clave')}
        aria-invalid={error}
        aria-describedby="gate-hint"
      />
      <p id="gate-hint" class="type-small gate-hint" aria-live="polite">
        {error ? $t('gate.error') : $t('gate.ayuda')}
      </p>
    </form>
  </div>
{/if}

<style>
  .gate-backdrop {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: grid;
    place-items: center;
    padding: var(--spacing-inset-md);
    background: var(--bg-overlay);
    backdrop-filter: blur(8px);
  }
  .gate-modal {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--spacing-gap-sm);
    width: 100%;
    max-width: 380px;
    padding: var(--spacing-inset-xl);
    text-align: center;
    background: var(--bg-neutral-primary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-loose);
    color: var(--text-primary);
  }
  .gate-icon {
    --icon-color: var(--icon-accent);
    color: var(--text-accent);
  }
  .gate-text,
  .gate-hint {
    color: var(--text-secondary);
    margin: 0;
  }
  .gate-input {
    width: 100%;
    margin-top: var(--spacing-stack-xs);
    padding: var(--spacing-inset-sm);
    font-family: var(--font-body);
    font-size: var(--size-xl);
    letter-spacing: 0.5em;
    text-align: center;
    color: var(--text-primary);
    background: var(--bg-neutral-secondary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-default);
    outline: none;
  }
  .gate-input:focus-visible {
    border-color: var(--border-accent);
  }
  .gate-input[aria-invalid='true'] {
    border-color: var(--border-error);
  }
  .shake {
    animation: shake 0.3s;
  }
  @keyframes shake {
    25% { transform: translateX(-6px); }
    75% { transform: translateX(6px); }
  }
  @media (prefers-reduced-motion: reduce) {
    .shake { animation: none; }
  }
</style>
