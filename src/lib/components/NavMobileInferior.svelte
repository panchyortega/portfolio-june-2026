<!--
  ARCHIVADO (dic 2026): barra de navegación inferior para mobile, con
  Inicio, Proyectos, Sobre mí, Contacto y un menú "Ajustes" (idioma y tema).
  Panchy la reemplazó por la barra superior con menú hamburguesa (en Nav.svelte),
  pero quiso guardarla por si la trae de vuelta. No se usa en ningún lado.
  Para volver a usarla: importarla en +layout.svelte, mostrarla bajo 900px,
  ocultar .mobile-nav de Nav.svelte y agregar padding-bottom al body
  (var(--nav-height-mobile)). Necesita la clave 'nav.ajustes' en ui.js.
-->
<script>
  import { base } from '$app/paths';
  import { page } from '$app/stores';
  import { theme, toggleTheme } from '$lib/stores/theme.js';
  import { localizedProjects } from '$lib/data/projects.js';
  import { lang, toggleLang } from '$lib/stores/lang.js';
  import { t } from '$lib/i18n/ui.js';
  import { House, LayoutGrid, User, Mail, Sun, Moon, Languages, Settings2 } from '@lucide/svelte';
  import Icon from './Icon.svelte';

  let projects = $derived(localizedProjects($lang));
  let openDropdown = $state(null); // 'proyectos' | 'ajustes' | null

  // Ruta actual sin el base path, para comparar estados activos
  let path = $derived($page.url.pathname.replace(base, '') || '/');
  let inProyectos = $derived(path.startsWith('/proyectos'));

  function toggle(name) {
    openDropdown = openDropdown === name ? null : name;
  }

  function closeAll() {
    openDropdown = null;
  }

  function handleKeydown(e) {
    if (e.key === 'Escape') closeAll();
  }
</script>

<svelte:window onkeydown={handleKeydown} />
<svelte:document onclick={(e) => {
  const inside = e.composedPath().some((el) => el.classList?.contains('nav-dropdown-wrap'));
  if (!inside) closeAll();
}} />

<!-- ── Nav mobile ── -->
<nav class="mobile-nav">
  <a href="{base}/" class="mobile-nav-item" class:active={path === '/'}>
    <Icon icon={House} size="md" />
    <span>{$t('nav.inicio')}</span>
  </a>

  <div class="nav-dropdown-wrap mobile-wrap">
    <button
      class="mobile-nav-item"
      class:active={inProyectos}
      aria-expanded={openDropdown === 'proyectos'}
      onclick={() => toggle('proyectos')}
    >
      <Icon icon={LayoutGrid} size="md" />
      <span>{$t('nav.proyectos')}</span>
    </button>
    <div class="nav-dropdown nav-dropdown--up mobile-dd" class:open={openDropdown === 'proyectos'}>
      {#each projects as p}
        <a
          href="{base}/proyectos/{p.slug}"
          class:selected={path === `/proyectos/${p.slug}`}
        >{p.label}</a>
      {/each}
    </div>
  </div>

  <a href="{base}/sobre-mi" class="mobile-nav-item" class:active={path === '/sobre-mi'}>
    <Icon icon={User} size="md" />
    <span>{$t('nav.sobreMi')}</span>
  </a>

  <a href="{base}/contacto" class="mobile-nav-item" class:active={path === '/contacto'}>
    <Icon icon={Mail} size="md" />
    <span>{$t('nav.contacto')}</span>
  </a>

  <!-- Idioma y tema van juntos en un menú, para no ocupar dos lugares de la barra -->
  <div class="nav-dropdown-wrap mobile-wrap">
    <button
      class="mobile-nav-item"
      aria-expanded={openDropdown === 'ajustes'}
      aria-haspopup="menu"
      onclick={() => toggle('ajustes')}
    >
      <Icon icon={Settings2} size="md" />
      <span>{$t('nav.ajustes')}</span>
    </button>
    <div class="nav-dropdown nav-dropdown--up mobile-dd mobile-dd--end" class:open={openDropdown === 'ajustes'} role="menu">
      <button class="dd-btn" role="menuitem" onclick={() => { toggleLang(); closeAll(); }} lang={$lang === 'es' ? 'en' : 'es'}>
        <Icon icon={Languages} size="md" />
        {$t('nav.idioma')}
      </button>
      <button class="dd-btn" role="menuitem" onclick={() => { toggleTheme(); closeAll(); }}>
        {#if $theme === 'dark'}<Icon icon={Sun} size="md" />{$t('nav.modoClaro')}{:else}<Icon icon={Moon} size="md" />{$t('nav.modoOscuro')}{/if}
      </button>
    </div>
  </div>
</nav>

<style>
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
  /* Opciones-botón del menú de ajustes (mobile): mismo aspecto que los links */
  .dd-btn {
    display: flex;
    align-items: center;
    gap: var(--spacing-gap-xs);
    width: 100%;
    padding: var(--spacing-inset-xs) var(--spacing-inset-md);
    background: none;
    border: none;
    font-family: var(--font-body);
    font-size: var(--size-sm);
    color: var(--text-secondary);
    text-align: left;
    cursor: pointer;
    --icon-color: var(--icon-secondary);
  }
  .dd-btn:hover {
    background: var(--bg-neutral-secondary);
    color: var(--text-primary);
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

  /* ── Nav mobile ── */
  .mobile-nav {
    display: none;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: var(--nav-height-mobile);
    background: var(--bg-neutral-primary);
    border-top: var(--border-width-sm) solid var(--border-neutral-primary);
    z-index: 150;
    align-items: center;
    justify-content: space-around;
    padding: 0 var(--spacing-inset-xs);
  }
  .mobile-nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-gap-2xs);
    padding: var(--spacing-inset-xs) var(--spacing-inset-sm);
    border-radius: var(--radius-default);
    background: none;
    border: none;
    cursor: pointer;
    font-family: var(--font-body);
    flex: 1;
    position: relative;
    transition: background var(--duration-fast) var(--ease-default);
    -webkit-tap-highlight-color: transparent;
  }
  .mobile-nav-item:hover { background: var(--bg-neutral-secondary); }
  .mobile-nav-item.active { background: var(--bg-accent-subtle); }
  .mobile-nav-item {
    color: var(--text-secondary);
    --icon-color: var(--icon-secondary);
    transition: background var(--duration-fast) var(--ease-default), color var(--duration-fast) var(--ease-default);
  }
  .mobile-nav-item.active { color: var(--text-accent); --icon-color: var(--icon-accent); }
  .mobile-nav-item span {
    font-size: var(--size-2xs);
    color: inherit;
    white-space: nowrap;
  }

  .mobile-wrap {
    flex: 1;
    display: flex;
    justify-content: center;
  }
  .mobile-wrap .mobile-nav-item { width: 100%; }
  .mobile-dd {
    left: 50%;
    transform: translateX(-50%) translateY(4px);
    min-width: 180px;
  }
  .mobile-dd.open { transform: translateX(-50%) translateY(0); }
  /* Inicio es el primer ítem: el menú se alinea a la izquierda para no salirse de la pantalla */
  .mobile-dd--start { left: 0; transform: translateY(4px); }
  .mobile-dd--start.open { transform: translateY(0); }
  /* Ajustes es el último ítem: el menú se alinea a la derecha */
  .mobile-dd--end { left: auto; right: 0; transform: translateY(4px); }
  .mobile-dd--end.open { transform: translateY(0); }

  .mobile-nav { display: flex; }
</style>
