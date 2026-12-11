<script>
  import { base } from '$app/paths';
  import { page } from '$app/stores';
  import { theme, toggleTheme } from '$lib/stores/theme.js';
  import { projects } from '$lib/data/projects.js';
  import { heroVersion, HERO_VERSIONS } from '$lib/stores/heroVersion.js';
  import { ChevronDown, House, LayoutGrid, User, Palette, Sun, Moon } from '@lucide/svelte';
  import Icon from './Icon.svelte';

  let openDropdown = $state(null); // 'inicio' | 'proyectos' | null

  // Ruta actual sin el base path, para comparar estados activos
  let path = $derived($page.url.pathname.replace(base, '') || '/');
  let inProyectos = $derived(path.startsWith('/proyectos'));

  function toggle(name) {
    openDropdown = openDropdown === name ? null : name;
  }

  function pickHero(id) {
    heroVersion.set(id);
    closeAll();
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
  if (!e.target.closest('.nav-dropdown-wrap')) closeAll();
}} />

<!-- ── Nav desktop ── -->
<nav class="nav">
  <a href="{base}/" class="nav-logo type-body">Fran Ortega</a>

  <div class="nav-left">
    <div class="nav-dropdown-wrap">
      <button
        class="nav-btn"
        class:active={path === '/'}
        aria-expanded={openDropdown === 'inicio'}
        onclick={() => toggle('inicio')}
      >
        Inicio <Icon icon={ChevronDown} size="sm" class="chevron" />
      </button>
      <div class="nav-dropdown" class:open={openDropdown === 'inicio'}>
        {#each HERO_VERSIONS as v}
          <a
            href="{base}/"
            class:selected={$heroVersion === v.id}
            onclick={() => pickHero(v.id)}
          >{v.label} <span class="dd-note">{v.note}</span></a>
        {/each}
      </div>
    </div>

    <div class="nav-dropdown-wrap">
      <button
        class="nav-btn"
        class:active={inProyectos}
        aria-expanded={openDropdown === 'proyectos'}
        onclick={() => toggle('proyectos')}
      >
        Proyectos <Icon icon={ChevronDown} size="sm" class="chevron" />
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

    <a href="{base}/sobre-mi" class="nav-btn" class:active={path === '/sobre-mi'}>Sobre mí</a>
    <a href="{base}/sistema" class="nav-btn" class:active={path === '/sistema'}>DS</a>
  </div>

  <div class="nav-right">
    <button class="nav-btn nav-btn-icon" onclick={toggleTheme} title="Cambiar tema" aria-label="Cambiar tema">
      {#if $theme === 'dark'}<Icon icon={Sun} size="md" />{:else}<Icon icon={Moon} size="md" />{/if}
    </button>
  </div>
</nav>

<!-- ── Nav mobile ── -->
<nav class="mobile-nav">
  <div class="nav-dropdown-wrap mobile-wrap">
    <button
      class="mobile-nav-item"
      class:active={path === '/'}
      aria-expanded={openDropdown === 'inicio'}
      onclick={() => toggle('inicio')}
    >
      <Icon icon={House} size="md" />
      <span>Inicio</span>
    </button>
    <div class="nav-dropdown nav-dropdown--up mobile-dd mobile-dd--start" class:open={openDropdown === 'inicio'}>
      {#each HERO_VERSIONS as v}
        <a
          href="{base}/"
          class:selected={$heroVersion === v.id}
          onclick={() => pickHero(v.id)}
        >{v.label} <span class="dd-note">{v.note}</span></a>
      {/each}
    </div>
  </div>

  <div class="nav-dropdown-wrap mobile-wrap">
    <button
      class="mobile-nav-item"
      class:active={inProyectos}
      aria-expanded={openDropdown === 'proyectos'}
      onclick={() => toggle('proyectos')}
    >
      <Icon icon={LayoutGrid} size="md" />
      <span>Proyectos</span>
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
    <span>Sobre mí</span>
  </a>

  <a href="{base}/sistema" class="mobile-nav-item" class:active={path === '/sistema'}>
    <Icon icon={Palette} size="md" />
    <span>DS</span>
  </a>

  <button class="mobile-nav-item" onclick={toggleTheme} aria-label="Cambiar tema">
    {#if $theme === 'dark'}<Icon icon={Sun} size="md" />{:else}<Icon icon={Moon} size="md" />{/if}
    <span>Tema</span>
  </button>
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
  .nav-logo {
    font-weight: var(--weight-medium);
    color: var(--text-primary);
    letter-spacing: var(--tracking-snug);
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

  /* ── Responsive ── */
  @media (max-width: 900px) {
    .nav { display: none; }
    .mobile-nav { display: flex; }
  }
</style>
