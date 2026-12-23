<!--
  NavPreferences — idioma y modo de color como dos botones flotantes arriba a la
  derecha (mobile). Más suaves que la barra de abajo. Se esconden al bajar.
-->
<script>
  import { Languages, Sun, Moon } from '@lucide/svelte';
  import { theme, toggleTheme } from '$lib/stores/theme.js';
  import { lang, toggleLang } from '$lib/stores/lang.js';
  import { t } from '$lib/i18n/ui.js';
  import { hideOnScroll } from '$lib/actions/hideOnScroll.js';
  import FloatingButton from './FloatingButton.svelte';
  import Icon from './Icon.svelte';
</script>

<div class="prefs" use:hideOnScroll>
  <FloatingButton label={$t('nav.cambiarIdioma')} onclick={toggleLang} lang={$lang === 'es' ? 'en' : 'es'}>
    <Icon icon={Languages} size="md" />{$t('nav.idiomaCorto')}
  </FloatingButton>
  <FloatingButton label={$t('nav.cambiarTema')} onclick={toggleTheme}>
    {#if $theme === 'dark'}<Icon icon={Sun} size="md" />{:else}<Icon icon={Moon} size="md" />{/if}
  </FloatingButton>
</div>

<style>
  .prefs {
    display: none;
    position: fixed;
    top: calc(var(--spacing-inset-sm) + env(safe-area-inset-top));
    right: calc(var(--spacing-inset-md) + env(safe-area-inset-right));
    z-index: 130;
    gap: var(--spacing-gap-xs);
    transition:
      transform var(--duration-normal) var(--ease-sheet),
      opacity var(--duration-normal) var(--ease-default);
  }
  .prefs:global([data-hidden]) {
    transform: translateY(calc(-100% - var(--spacing-inset-lg) - env(safe-area-inset-top)));
    opacity: 0;
    pointer-events: none;
  }
  @media (max-width: 900px) {
    .prefs { display: flex; }
  }
  @media (prefers-reduced-motion: reduce) {
    .prefs { transition: none; }
  }
</style>
