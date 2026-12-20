<script>
  import { base } from '$app/paths';
  import { page } from '$app/stores';
  import { theme, toggleTheme } from '$lib/stores/theme.js';
  import { localizedProjects } from '$lib/data/projects.js';
  import { lang, toggleLang } from '$lib/stores/lang.js';
  import { t } from '$lib/i18n/ui.js';
  import { ChevronDown, Sun, Moon, Languages, Menu, X } from '@lucide/svelte';
  import Icon from './Icon.svelte';

  let projects = $derived(localizedProjects($lang));
  let openDropdown = $state(null); // 'proyectos' | 'menu' | null
  // Mobile: dentro del menú, Proyectos abre sus casos en un menú flotante (como el de Descargar CV)
  let projOpen = $state(false);

  // Ruta actual sin el base path, para comparar estados activos
  let path = $derived($page.url.pathname.replace(base, '') || '/');
  let inProyectos = $derived(path.startsWith('/proyectos'));

  function toggle(name) {
    openDropdown = openDropdown === name ? null : name;
    projOpen = false;
  }

  function closeAll() {
    openDropdown = null;
    projOpen = false;
  }

  function handleKeydown(e) {
    if (e.key !== 'Escape') return;
    if (projOpen) projOpen = false;
    else closeAll();
  }
</script>

<svelte:window onkeydown={handleKeydown} />
<!-- composedPath y no target.closest: al abrir el menú el ícono cambia (hamburguesa → X)
     y el elemento tocado ya no está en el DOM cuando llega este clic -->
<svelte:document onclick={(e) => {
  const inside = e.composedPath().some((el) => el.classList?.contains('nav-dropdown-wrap') || el.classList?.contains('menu-wrap'));
  if (!inside) closeAll();
}} />

<!-- ── Nav desktop ── -->
<nav class="nav">
  <a href="{base}/" class="nav-logo">{$t('site.name')}</a>

  <div class="nav-left">
    <a href="{base}/" class="nav-btn" class:active={path === '/'}>{$t('nav.inicio')}</a>

    <div class="nav-dropdown-wrap">
      <button
        class="nav-btn"
        class:active={inProyectos}
        aria-expanded={openDropdown === 'proyectos'}
        onclick={() => toggle('proyectos')}
      >
        {$t('nav.proyectos')} <Icon icon={ChevronDown} size="sm" class="chevron" />
      </button>
      <div class="nav-dropdown" class:open={openDropdown === 'proyectos'}>
        {#each projects as p}
          <a
            href="{base}/proyectos/{p.slug}"
            class:selected={path === `/proyectos/${p.slug}`}
          >{p.label}</a>
        {/each}
      </div>
    </div>

    <a href="{base}/sobre-mi" class="nav-btn" class:active={path === '/sobre-mi'}>{$t('nav.sobreMi')}</a>
    <a href="{base}/contacto" class="nav-btn" class:active={path === '/contacto'}>{$t('nav.contacto')}</a>
  </div>

  <div class="nav-right">
    <button class="nav-btn nav-btn-lang" onclick={toggleLang} title={$t('nav.cambiarIdioma')} aria-label={$t('nav.cambiarIdioma')} lang={$lang === 'es' ? 'en' : 'es'}>
      <Icon icon={Languages} size="md" /><span>{$t('nav.idiomaCorto')}</span>
    </button>
    <button class="nav-btn nav-btn-icon" onclick={toggleTheme} title={$t('nav.cambiarTema')} aria-label={$t('nav.cambiarTema')}>
      {#if $theme === 'dark'}<Icon icon={Sun} size="md" />{:else}<Icon icon={Moon} size="md" />{/if}
    </button>
  </div>
</nav>

<!-- ── Nav mobile: logo a la izquierda y menú hamburguesa a la derecha ── -->
<nav class="mobile-nav menu-wrap">
  <a href="{base}/" class="nav-logo" onclick={closeAll}>{$t('site.name')}</a>
  <div class="mobile-right">
    <a href="{base}/contacto" class="nav-btn" class:active={path === '/contacto'} onclick={closeAll}>{$t('nav.contacto')}</a>
    <button
      class="nav-btn nav-btn-icon"
      aria-expanded={openDropdown === 'menu'}
      aria-controls="menu-mobile"
      aria-label={openDropdown === 'menu' ? $t('nav.cerrarMenu') : $t('nav.menu')}
      onclick={() => toggle('menu')}
    >
      {#if openDropdown === 'menu'}<Icon icon={X} size="md" />{:else}<Icon icon={Menu} size="md" />{/if}
    </button>
  </div>

  <!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
  <div class="menu-panel" id="menu-mobile" class:open={openDropdown === 'menu'} onclick={(e) => { if (!e.target.closest('.proj-wrap')) projOpen = false; }}>
    <a href="{base}/" class="menu-item" class:active={path === '/'} onclick={closeAll}>{$t('nav.inicio')}</a>

    <div class="proj-wrap">
      <button
        class="menu-item"
        class:active={inProyectos}
        aria-expanded={projOpen}
        aria-controls="menu-proyectos"
        onclick={() => (projOpen = !projOpen)}
      >
        {$t('nav.proyectos')} <Icon icon={ChevronDown} size="sm" class="chevron" />
      </button>
      {#if projOpen}
        <div class="proj-menu" id="menu-proyectos" role="menu">
          {#each projects as p}
            <a
              href="{base}/proyectos/{p.slug}"
              class="proj-item"
              role="menuitem"
              class:active={path === `/proyectos/${p.slug}`}
              onclick={closeAll}
            >{p.label}</a>
          {/each}
        </div>
      {/if}
    </div>

    <a href="{base}/sobre-mi" class="menu-item" class:active={path === '/sobre-mi'} onclick={closeAll}>{$t('nav.sobreMi')}</a>
    <a href="{base}/contacto" class="menu-item" class:active={path === '/contacto'} onclick={closeAll}>{$t('nav.contacto')}</a>

    <div class="menu-prefs">
      <button class="menu-item menu-pref" onclick={toggleLang} lang={$lang === 'es' ? 'en' : 'es'}>
        <Icon icon={Languages} size="md" />{$t('nav.idioma')}
      </button>
      <button class="menu-item menu-pref" onclick={toggleTheme}>
        {#if $theme === 'dark'}<Icon icon={Sun} size="md" />{$t('nav.modoClaro')}{:else}<Icon icon={Moon} size="md" />{$t('nav.modoOscuro')}{/if}
      </button>
    </div>
  </div>
</nav>

<style>
  /* ── Nav desktop ── */
  .nav {
    position: sticky;
    top: 0;
    z-index: 50;
    height: var(--nav-height);
    background: var(--bg-neutral-primary);
    border-bottom: var(--border-width-sm) solid var(--border-neutral-primary);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 var(--spacing-gutter);
    gap: var(--spacing-gap-lg);
  }
  /* Logo: "Panchi" en cursiva, la misma tipografía del nombre en el hero */
  .nav-logo {
    font-family: var(--font-display);
    font-style: italic;
    font-weight: var(--weight-regular);
    font-size: var(--size-2xl);
    line-height: 1;
    color: var(--text-primary);
    white-space: nowrap;
    flex-shrink: 0;
  }
  .nav-logo:hover { color: var(--text-accent); }

  .nav-left, .nav-right {
    display: flex;
    align-items: center;
    gap: var(--spacing-gap-2xs);
  }

  .nav-btn {
    display: flex;
    align-items: center;
    gap: var(--spacing-gap-xs);
    font-family: var(--font-body);
    font-size: var(--size-base);
    font-weight: var(--weight-regular);
    line-height: var(--lh-normal); /* el <button> no hereda el line-height del body; así mide igual que los <a> */
    color: var(--text-secondary);
    --icon-color: var(--icon-secondary);
    background: none;
    border: none;
    cursor: pointer;
    padding: var(--spacing-inset-xs) var(--spacing-inset-sm);
    border-radius: var(--radius-default);
    transition: background var(--duration-fast) var(--ease-default), color var(--duration-fast) var(--ease-default);
    white-space: nowrap;
    position: relative;
  }
  .nav-btn:hover {
    background: var(--bg-neutral-secondary);
    color: var(--text-primary);
    --icon-color: var(--icon-primary);
  }
  .nav-btn.active {
    color: var(--text-primary);
    --icon-color: var(--icon-primary);
    font-weight: var(--weight-medium);
  }
  .nav-btn.active::after {
    content: '';
    position: absolute;
    bottom: calc(var(--border-width-sm) * -1); /* pisa el borde de la nav */
    left: var(--spacing-inset-sm);
    right: var(--spacing-inset-sm);
    height: var(--border-width-lg);
    background: var(--bg-accent);
    border-radius: var(--radius-sharp) var(--radius-sharp) 0 0;
  }
  .nav-btn :global(.chevron) {
    transition: transform var(--duration-fast) var(--ease-default);
  }
  .nav-btn[aria-expanded='true'] {
    background: var(--bg-neutral-secondary);
    color: var(--text-primary);
    --icon-color: var(--icon-primary);
  }
  .nav-btn[aria-expanded='true'] :global(.chevron) { transform: rotate(180deg); }

  /* Idioma: ícono + código del idioma al que se cambia (EN / ES) */
  .nav-btn-lang {
    height: 36px;
    padding: 0 var(--spacing-inset-sm) 0 var(--spacing-inset-xs);
    gap: var(--spacing-gap-2xs);
    font-size: var(--size-sm);
    font-weight: var(--weight-medium);
    letter-spacing: var(--tracking-snug);
  }

  .nav-btn-icon {
    width: 36px;
    height: 36px;
    padding: 0;
    justify-content: center;
  }

  /* ── Dropdown ── */
  .nav-dropdown-wrap { position: relative; }
  .nav-dropdown {
    position: absolute;
    top: calc(100% + var(--spacing-inset-xs));
    left: 0;
    background: var(--bg-neutral-primary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-loose);
    padding: var(--spacing-inset-xs) 0;
    min-width: 200px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    z-index: 200;
    display: none;
    opacity: 0;
    transform: translateY(-4px);
    pointer-events: none;
    transition: opacity var(--duration-normal) var(--ease-default), transform var(--duration-normal) var(--ease-default);
  }
  .nav-dropdown.open {
    display: block;
    opacity: 1;
    transform: translateY(0);
    pointer-events: all;
  }
  .nav-dropdown--up {
    top: auto;
    bottom: calc(100% + var(--spacing-inset-xs));
    transform: translateY(4px);
  }
  .nav-dropdown--up.open { transform: translateY(0); }

  .nav-dropdown a {
    display: flex;
    align-items: center;
    gap: var(--spacing-gap-xs);
    width: 100%;
    padding: var(--spacing-inset-xs) var(--spacing-inset-md);
    font-family: var(--font-body);
    font-size: var(--size-sm);
    color: var(--text-secondary);
    cursor: pointer;
    transition: background var(--duration-fast) var(--ease-default), color var(--duration-fast) var(--ease-default);
  }
  .nav-dropdown a:hover {
    background: var(--bg-neutral-secondary);
    color: var(--text-primary);
  }
  .nav-dropdown a.selected {
    color: var(--text-accent);
    font-weight: var(--weight-medium);
    background: var(--bg-accent-subtle);
  }

  .dd-note {
    margin-left: auto;
    font-size: var(--size-xs);
    color: var(--text-disabled);
  }
  .nav-dropdown a.selected .dd-note { color: var(--text-accent); }

  /* ── Nav mobile ── */
  .mobile-nav {
    display: none;
    position: sticky;
    top: 0;
    z-index: 150;
    height: var(--nav-height);
    background: var(--bg-neutral-primary);
    border-bottom: var(--border-width-sm) solid var(--border-neutral-primary);
    align-items: center;
    justify-content: space-between;
    padding: 0 var(--spacing-gutter);
  }
  /* Contacto pegado a la derecha, junto al menú */
  .mobile-right { display: flex; align-items: center; gap: var(--spacing-gap-2xs); }
  .mobile-nav .nav-btn-icon { margin-right: calc(var(--spacing-inset-xs) * -1); }

  /* Panel que baja bajo la barra, a todo el ancho */
  .menu-panel {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--bg-neutral-primary);
    border-bottom: var(--border-width-sm) solid var(--border-neutral-primary);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
    padding: var(--spacing-inset-xs) 0 var(--spacing-inset-md);
    visibility: hidden;
    opacity: 0;
    transform: translateY(-6px);
    transition: opacity var(--duration-normal) var(--ease-default), transform var(--duration-normal) var(--ease-default), visibility 0s linear var(--duration-normal);
  }
  .menu-panel.open {
    visibility: visible;
    opacity: 1;
    transform: translateY(0);
    transition: opacity var(--duration-normal) var(--ease-default), transform var(--duration-normal) var(--ease-default);
  }

  .menu-item {
    display: flex;
    align-items: center;
    gap: var(--spacing-gap-xs);
    width: 100%;
    padding: var(--spacing-inset-sm) var(--spacing-gutter);
    background: none;
    border: none;
    font-family: var(--font-body);
    font-size: var(--size-base);
    line-height: var(--lh-normal);
    color: var(--text-primary);
    --icon-color: var(--icon-secondary);
    text-align: left;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  @media (hover: hover) { .menu-item:hover { background: var(--bg-neutral-secondary); } }
  .menu-item.active {
    color: var(--text-accent);
    font-weight: var(--weight-medium);
  }
  /* Proyectos: abre un menú flotante sobre el resto del panel (mismo estilo que el de Descargar CV) */
  .proj-wrap { position: relative; }
  .proj-wrap :global(.chevron) { transition: transform var(--duration-normal) var(--ease-default); }
  .proj-wrap [aria-expanded='true'] :global(.chevron) { transform: rotate(180deg); }
  .proj-menu {
    position: absolute;
    top: calc(100% - var(--spacing-inset-2xs));
    left: var(--spacing-gutter);
    right: var(--spacing-gutter);
    z-index: 2;
    display: flex;
    flex-direction: column;
    padding: var(--spacing-inset-xs) 0;
    background: var(--bg-neutral-primary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-loose);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  }
  .proj-item {
    padding: var(--spacing-inset-xs) var(--spacing-inset-md);
    font-family: var(--font-body);
    font-size: var(--size-sm);
    line-height: var(--lh-normal);
    color: var(--text-secondary);
    text-decoration: none;
    -webkit-tap-highlight-color: transparent;
    transition: background var(--duration-fast) var(--ease-default), color var(--duration-fast) var(--ease-default);
  }
  .proj-item:hover,
  .proj-item:focus-visible { background: var(--bg-neutral-secondary); color: var(--text-primary); outline: none; }
  .proj-item.active { color: var(--text-accent); font-weight: var(--weight-medium); }
  .menu-prefs {
    margin-top: var(--spacing-stack-xs);
    padding-top: var(--spacing-inset-xs);
    border-top: var(--border-width-sm) solid var(--border-neutral-primary);
  }
  .menu-pref { color: var(--text-secondary); }

  @media (prefers-reduced-motion: reduce) {
    .menu-panel, .menu-panel.open { transition: none; }
  }

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .nav { display: none; }
    .mobile-nav { display: flex; }
  }
</style>
