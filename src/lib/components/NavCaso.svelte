<!--
  NavCaso — barra de abajo dentro de un caso (mobile): caso anterior, índice con
  la sección actual y caso siguiente. Se esconde al bajar, para no distraer de
  la lectura, y vuelve al subir un poco o al terminar el caso; ahí la flecha de
  siguiente pasa a acento.
  @prop {Array<{text: string, id: string, depth: number}>} items - índice del caso
  @prop {string} label - nombre del caso (se muestra si no hay índice)
  @prop {{slug: string, label: string}} prev
  @prop {{slug: string, label: string}} next
  @prop {HTMLElement} [scroller] - quien hace scroll (el sheet); sin él, la ventana
-->
<script>
  import { base } from '$app/paths';
  import { tick } from 'svelte';
  import { ArrowLeft, ArrowRight, List } from '@lucide/svelte';
  import { t } from '$lib/i18n/ui.js';
  import { hideOnScroll } from '$lib/actions/hideOnScroll.js';
  import FloatingButton from './FloatingButton.svelte';
  import Icon from './Icon.svelte';

  let { items = [], label, prev, next, scroller = undefined } = $props();

  let sections = $derived(items.filter((i) => i.depth === 2));
  let ended = $state(false);
  let active = $state(0);
  let open = $state(false);
  let wrap = $state();

  const find = (id) => (scroller ?? document).querySelector(`#${CSS.escape(id)}`);
  const viewTop = () => (scroller ? scroller.getBoundingClientRect().top : 0);

  function read() {
    const el = scroller ?? document.documentElement;
    const height = scroller ? el.clientHeight : window.innerHeight;
    const y = scroller ? el.scrollTop : window.scrollY;
    // El caso termina donde termina su texto, no el footer ni el aire de abajo
    const prose = el.querySelector('.prose');
    const bottom = prose ? prose.getBoundingClientRect().bottom - viewTop() + y : el.scrollHeight;
    const max = Math.min(bottom, el.scrollHeight) - height;
    ended = y >= max - 1;
    let i = 0;
    sections.forEach((s, n) => {
      const h = find(s.id);
      if (h && h.getBoundingClientRect().top - viewTop() <= height * 0.35) i = n;
    });
    active = ended && sections.length ? sections.length - 1 : i;
  }

  $effect(() => {
    sections; // al cambiar de caso o de idioma se vuelve a medir
    open = false;
    const target = scroller ?? window;
    target.addEventListener('scroll', read, { passive: true });
    // Imágenes y videos cambian el alto después de cargar
    const ro = new ResizeObserver(read);
    ro.observe(scroller?.firstElementChild ?? document.body);
    tick().then(read);
    return () => {
      target.removeEventListener('scroll', read);
      ro.disconnect();
    };
  });

  function go(id) {
    open = false;
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    find(id)?.scrollIntoView({ behavior, block: 'start' });
  }
</script>

<svelte:window onkeydown={(e) => { if (open && e.key === 'Escape') { e.stopPropagation(); open = false; } }} />
<svelte:document onpointerdown={(e) => { if (open && !e.composedPath().includes(wrap)) open = false; }} />

<nav class="casebar" use:hideOnScroll={{ scroller, show: ended || open }} aria-label={$t('nav.caso')}>
  <FloatingButton href="{base}/proyectos/{prev.slug}" label="{$t('proyecto.anterior')}: {prev.label}">
    <Icon icon={ArrowLeft} />
  </FloatingButton>

  <div class="index" bind:this={wrap}>
    {#if sections.length}
      <ul class="panel" class:open id="casebar-indice" inert={!open}>
        {#each sections as s, n}
          <li><button type="button" aria-current={n === active ? 'true' : undefined} onclick={() => go(s.id)}>{s.text}</button></li>
        {/each}
      </ul>
    {/if}
    <button
      class="pill"
      type="button"
      aria-expanded={sections.length ? open : undefined}
      aria-controls={sections.length ? 'casebar-indice' : undefined}
      disabled={!sections.length}
      onclick={() => (open = !open)}
    >
      {#if sections.length}<Icon icon={List} />{/if}
      {#key active}<span class="label">{sections[active]?.text ?? label}</span>{/key}
    </button>
  </div>

  <FloatingButton variant={ended ? 'accent' : 'surface'} href="{base}/proyectos/{next.slug}" label="{$t('proyecto.siguiente')}: {next.label}">
    <Icon icon={ArrowRight} />
  </FloatingButton>
</nav>

<style>
  .casebar {
    display: none;
    position: fixed;
    left: calc(var(--spacing-inset-md) + env(safe-area-inset-left));
    right: calc(var(--spacing-inset-md) + env(safe-area-inset-right));
    bottom: calc(var(--spacing-inset-sm) + env(safe-area-inset-bottom));
    max-width: 480px;
    margin: 0 auto;
    z-index: 150;
    align-items: flex-end;
    gap: var(--spacing-gap-xs);
    transition:
      transform var(--duration-normal) var(--ease-sheet),
      opacity var(--duration-normal) var(--ease-default);
  }
  .casebar:global([data-hidden]) {
    transform: translateY(calc(100% + var(--spacing-inset-lg) + env(safe-area-inset-bottom)));
    opacity: 0;
    pointer-events: none;
  }
  .index { position: relative; flex: 1; min-width: 0; }
  .pill {
    display: flex;
    align-items: center;
    gap: var(--spacing-gap-xs);
    width: 100%;
    height: var(--size-touch);
    padding: 0 var(--spacing-inset-md);
    border-radius: var(--radius-pill);
    border: var(--border-width-md) solid var(--border-neutral-primary);
    background: var(--bg-neutral-primary);
    color: var(--text-primary);
    box-shadow: var(--shadow-floating);
    font-family: var(--font-body);
    font-size: var(--size-sm);
    font-weight: var(--weight-medium);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }
  .pill:disabled { cursor: default; color: var(--text-primary); }
  .pill:focus-visible, .panel button:focus-visible {
    outline: var(--border-width-lg) solid var(--border-accent);
    outline-offset: calc(var(--border-width-lg) * -1);
  }
  .label {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    animation: rise var(--duration-normal) var(--ease-sheet);
  }
  @keyframes rise { from { opacity: 0; translate: 0 var(--spacing-inset-xs); } }

  .panel {
    position: absolute;
    left: 0;
    right: 0;
    bottom: calc(100% + var(--spacing-inset-xs));
    max-height: 50svh;
    overflow-y: auto;
    padding: var(--spacing-inset-xs);
    background: var(--bg-neutral-primary);
    border: var(--border-width-sm) solid var(--border-neutral-primary);
    border-radius: var(--radius-loose);
    box-shadow: var(--shadow-paper-raised);
    visibility: hidden;
    opacity: 0;
    transform: translateY(var(--spacing-inset-xs)) scale(0.98);
    transform-origin: bottom center;
    transition: opacity var(--duration-normal), transform var(--duration-normal) var(--ease-sheet), visibility var(--duration-normal);
  }
  .panel.open { visibility: visible; opacity: 1; transform: none; }
  .panel button {
    width: 100%;
    min-height: var(--size-touch);
    padding: 0 var(--spacing-inset-sm);
    border: none;
    border-radius: var(--radius-default);
    background: none;
    color: var(--text-secondary);
    font-family: var(--font-body);
    font-size: var(--size-base);
    text-align: left;
    cursor: pointer;
  }
  .panel button[aria-current] {
    background: var(--bg-accent-subtle);
    color: var(--text-accent);
    font-weight: var(--weight-medium);
  }

  @media (max-width: 900px) {
    .casebar { display: flex; }
  }
  @media (prefers-reduced-motion: reduce) {
    .casebar, .panel { transition: none; }
    .label { animation: none; }
  }
</style>
