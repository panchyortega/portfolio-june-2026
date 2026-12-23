<!--
  CaseOverlay — en mobile abre los casos como sheet sobre la página actual.
  Se monta una vez en el layout y escucha los links a /proyectos/*, así las
  cards, el menú y los links del contenido no tienen que saber nada de esto.
  Usa shallow routing: la URL cambia a la del caso (se puede compartir y el
  botón atrás cierra), pero la página de atrás sigue montada donde estaba.
  En web, con link directo o si algo falla, el link navega normal.
-->
<script>
  import { base } from '$app/paths';
  import { page } from '$app/state';
  import { pushState, replaceState, preloadData, goto } from '$app/navigation';
  import { lang } from '$lib/stores/lang.js';
  import { t } from '$lib/i18n/ui.js';
  import CaseSheet from './CaseSheet.svelte';
  import CaseContent from './CaseContent.svelte';
  import NavCaso from './NavCaso.svelte';

  // El contenido de cada caso queda en memoria; al historial va solo el slug
  let cases = $state.raw({});
  let scroller = $state();

  let slug = $derived(page.state.caso);
  let data = $derived(slug ? cases[slug] : undefined);
  let caso = $derived(data ? (data[$lang] ?? data.es) : undefined);

  function caseSlug(url) {
    if (url.origin !== location.origin) return null;
    return url.pathname.match(new RegExp(`^${base}/proyectos/([^/]+)/?$`))?.[1] ?? null;
  }

  async function onclick(e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!matchMedia('(max-width: 900px)').matches) return;
    const a = e.target.closest?.('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const next = caseSlug(new URL(a.href));
    // Con link directo a un caso no hay página atrás: se navega normal
    if (!next || (!slug && page.route.id === '/proyectos/[slug]')) return;

    e.preventDefault();
    const href = a.href;
    const result = await preloadData(href).catch(() => null);
    if (result?.type !== 'loaded' || result.status !== 200) return goto(href);
    cases = { ...cases, [next]: result.data };
    // Entre casos se reemplaza, para que atrás siempre cierre el sheet
    if (slug) replaceState(href, { caso: next });
    else pushState(href, { caso: next });
  }

  // Al cambiar de caso, parte de arriba
  $effect(() => {
    slug;
    if (scroller) scroller.scrollTop = 0;
  });
</script>

<!-- Fase de captura: antes que el router de SvelteKit -->
<svelte:window onclickcapture={onclick} />

<svelte:head>
  {#if caso}<title>{caso.project.title} — {$t('site.fullName')}</title>{/if}
</svelte:head>

{#if caso}
  <CaseSheet label={caso.project.title} onclose={() => history.back()} bind:scroller>
    {#key slug}
      <div class="case">
        <CaseContent {data} sheet />
      </div>
    {/key}
    {#if scroller}
      <NavCaso items={caso.toc} label={caso.project.label} prev={caso.prev} next={caso.next} {scroller} />
    {/if}
  </CaseSheet>
{/if}

<style>
  .case {
    --spacing-content-pad-y: var(--spacing-inset-xs); /* el handle ya da aire arriba */
    padding-bottom: calc(var(--bar-clearance) + env(safe-area-inset-bottom));
    animation: enter var(--duration-normal) var(--ease-sheet);
  }
  @keyframes enter { from { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .case { animation: none; }
  }
</style>
