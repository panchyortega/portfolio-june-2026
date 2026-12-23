<!--
  NavTabBar — barra flotante de abajo (mobile). Siempre visible.
  Inicio es la marca (estrella + "Panchi"), así que el logo vive en la
  navegación. Solo la sección actual se expande y muestra su nombre.
  Proyectos no navega: abre el menú de casos sobre la barra.
  Los casos tienen su propia barra (NavCaso), así que esta no se monta ahí.
-->
<script>
  import { base } from '$app/paths';
  import { page } from '$app/state';
  import { afterNavigate } from '$app/navigation';
  import { LayoutGrid, Smile, Mail } from '@lucide/svelte';
  import { lang } from '$lib/stores/lang.js';
  import { t } from '$lib/i18n/ui.js';
  import { localizedProjects } from '$lib/data/projects.js';
  import BrandMark from './BrandMark.svelte';
  import Icon from './Icon.svelte';

  let projects = $derived(localizedProjects($lang));
  let path = $derived(page.url.pathname.replace(base, '').replace(/\/$/, '') || '/');
  let menu = $state(false);
  let trigger = $state();

  // La sección marcada: con el menú abierto, Proyectos
  let current = $derived(menu ? 'proyectos' : path === '/' ? 'inicio' : path.slice(1));

  function close(focus = false) {
    menu = false;
    if (focus) trigger?.focus();
  }

  // Tocar Inicio estando en Inicio sube al principio
  function home(e) {
    close();
    if (path === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  afterNavigate(() => close());
</script>

<svelte:window onkeydown={(e) => { if (e.key === 'Escape' && menu) close(true); }} />

{#if menu}
  <button class="scrim" type="button" tabindex="-1" aria-label={$t('nav.cerrarMenu')} onclick={() => close()}></button>
{/if}

<nav class="tabbar" class:open={menu} aria-label={$t('nav.principal')}>
  <div class="drawer" inert={!menu}>
    <ul class="projects" id="tabbar-proyectos">
      {#each projects as p, i}
        <li style="--i: {projects.length - 1 - i}">
          <a href="{base}/proyectos/{p.slug}" onclick={() => close()}>{p.label}</a>
        </li>
      {/each}
    </ul>
  </div>

  <div class="tabs">
    <a
      class="tab brand"
      class:on={current === 'inicio'}
      href="{base}/"
      aria-current={path === '/' ? 'page' : undefined}
      aria-label={$t('nav.marcaInicio')}
      onclick={home}
    >
      <BrandMark /><span class="name">{$t('site.name')}</span>
    </a>
    <button
      class="tab"
      class:on={current === 'proyectos'}
      type="button"
      aria-expanded={menu}
      aria-controls="tabbar-proyectos"
      aria-label={$t('nav.proyectos')}
      onclick={() => (menu = !menu)}
      bind:this={trigger}
    >
      <Icon icon={LayoutGrid} /><span class="name">{$t('nav.proyectos')}</span>
    </button>
    <a class="tab" class:on={current === 'sobre-mi'} href="{base}/sobre-mi" aria-current={path === '/sobre-mi' ? 'page' : undefined} aria-label={$t('nav.sobreMi')}>
      <Icon icon={Smile} /><span class="name">{$t('nav.sobreMi')}</span>
    </a>
    <a class="tab" class:on={current === 'contacto'} href="{base}/contacto" aria-current={path === '/contacto' ? 'page' : undefined} aria-label={$t('nav.contacto')}>
      <Icon icon={Mail} /><span class="name">{$t('nav.contacto')}</span>
    </a>
  </div>
</nav>

<style>
  .scrim, .tabbar { display: none; }

  .tabbar {
    position: fixed;
    left: calc(var(--spacing-inset-md) + env(safe-area-inset-left));
    right: calc(var(--spacing-inset-md) + env(safe-area-inset-right));
    bottom: calc(var(--spacing-inset-sm) + env(safe-area-inset-bottom));
    max-width: 480px;
    margin: 0 auto;
    z-index: 150;
    flex-direction: column;
    overflow: hidden;
    border-radius: calc(var(--size-touch) / 2 + var(--spacing-inset-xs));
    background: var(--bg-navbar);
    color: var(--text-on-navbar);
    box-shadow: var(--shadow-navbar);
    transition: background var(--duration-normal) var(--ease-default), border-radius var(--duration-slow) var(--ease-sheet);
  }

  /* ── Menú de casos: crece desde la barra ── */
  .drawer {
    display: grid;
    grid-template-rows: 0fr;
    visibility: hidden;
    transition: grid-template-rows var(--duration-slow) var(--ease-sheet), visibility var(--duration-slow);
  }
  .open .drawer { grid-template-rows: 1fr; visibility: visible; }
  .projects {
    min-height: 0;
    overflow-y: auto;
    max-height: 60svh;
  }
  .projects li:first-child { padding-top: var(--spacing-inset-xs); }
  .projects li {
    padding: 0 var(--spacing-inset-xs);
    opacity: 0;
    transform: translateY(var(--spacing-inset-xs));
    transition: opacity var(--duration-normal), transform var(--duration-slow) var(--ease-sheet);
  }
  .open .projects li {
    opacity: 1;
    transform: none;
    transition-delay: calc(var(--i) * 25ms);
  }
  .projects a {
    display: flex;
    align-items: center;
    min-height: var(--size-touch);
    padding: var(--spacing-inset-2xs) var(--spacing-inset-md);
    border-radius: var(--radius-loose);
    font-size: var(--size-base);
    line-height: var(--lh-snug);
    -webkit-tap-highlight-color: transparent;
  }
  .projects a:active { background: var(--bg-navbar-active); color: var(--text-on-navbar-active); }

  /* ── Pestañas ── */
  .tabs {
    display: flex;
    justify-content: space-between;
    padding: var(--spacing-inset-xs);
  }
  .tab {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: var(--size-touch);
    height: var(--size-touch);
    padding: 0;
    border: none;
    border-radius: var(--radius-pill);
    background: none;
    color: inherit;
    --icon-color: currentColor;
    --icon-size-md: var(--size-navbar-icon);
    --mark-color: var(--mark-on-navbar);
    font-family: var(--font-body);
    font-size: var(--size-base);
    font-weight: var(--weight-medium);
    line-height: var(--lh-none);
    white-space: nowrap;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition:
      background var(--duration-normal) var(--ease-default),
      color var(--duration-normal) var(--ease-default),
      padding var(--duration-slow) var(--ease-sheet),
      transform var(--duration-fast) var(--ease-default);
  }
  .tab:active { transform: scale(0.92); }
  .tab:focus-visible, .projects a:focus-visible {
    outline: var(--border-width-lg) solid var(--bg-navbar-active);
    outline-offset: calc(var(--border-width-lg) * -1);
  }
  .tab.on {
    padding: 0 var(--spacing-inset-md);
    background: var(--bg-navbar-active);
    color: var(--text-on-navbar-active);
    --mark-color: var(--mark-on-navbar-active);
  }
  .name {
    max-width: 0;
    overflow: hidden;
    opacity: 0;
    /* aire para que la cursiva del logo no se corte */
    line-height: var(--lh-snug);
    transition:
      max-width var(--duration-slow) var(--ease-sheet),
      margin var(--duration-slow) var(--ease-sheet),
      opacity var(--duration-normal);
  }
  .on .name {
    max-width: 8em;
    margin-left: var(--spacing-inset-xs);
    padding-right: var(--spacing-inset-2xs);
    opacity: 1;
  }
  .brand .name {
    font-family: var(--font-display);
    font-style: italic;
    font-weight: var(--weight-regular);
    font-size: var(--size-xl);
  }

  @media (max-width: 900px) {
    .tabbar { display: flex; }
    .scrim {
      display: block;
      position: fixed;
      inset: 0;
      z-index: 140;
      border: none;
      background: var(--bg-overlay);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .tabbar, .drawer, .projects li, .tab, .name { transition: none; }
  }
</style>
