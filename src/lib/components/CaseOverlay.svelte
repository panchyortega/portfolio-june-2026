<!--
  CaseOverlay — en mobile abre los casos como sheet sobre la página actual.
  Se monta una vez en el layout y escucha los links a /proyectos/*, así las
  cards, el menú y los links del contenido no tienen que saber nada de esto.
  Usa shallow routing: la URL cambia a la del caso (se puede compartir y el
  botón atrás cierra), pero la página de atrás sigue montada donde estaba.
  Si la página se recarga con el sheet abierto (el teléfono descarta la pestaña
  al cambiar de app), se vuelve a abrir igual: misma página atrás, mismo punto.
  En web, con link directo o si algo falla, el link navega normal.
-->
<script>
  import { base } from '$app/paths';
  import { onMount, tick } from 'svelte';
  import { browser } from '$app/environment';
  import { page } from '$app/state';
  import { afterNavigate, pushState, replaceState, preloadData, goto } from '$app/navigation';
  import { lang } from '$lib/stores/lang.js';
  import { t } from '$lib/i18n/ui.js';
  import CaseSheet from './CaseSheet.svelte';
  import CaseContent from './CaseContent.svelte';
  import NavCaso from './NavCaso.svelte';

  // El contenido de cada caso queda en memoria; al historial va solo el slug
  let cases = $state.raw({});
  let scroller = $state();
  let instant = $state(false); // al reabrir tras una recarga no se anima
  let resumeAt = 0; // scroll del caso al reabrir

  const READING = 'caso-lectura'; // sessionStorage: dónde iba leyendo
  const mobile = () => matchMedia('(max-width: 900px)').matches;

  /* El estado del historial sobrevive a la recarga, pero SvelteKit parte con
     page.state vacío. Se lee al crear el componente, antes de que navegue.
     app.html lee lo mismo para no mostrar la página completa de un golpe. */
  const saved = browser && mobile() ? history.state?.['sveltekit:states'] : undefined;

  let slug = $derived(page.state.caso);
  let data = $derived(slug ? cases[slug] : undefined);
  let caso = $derived(data ? (data[$lang] ?? data.es) : undefined);

  function caseSlug(url) {
    if (url.origin !== location.origin) return null;
    return url.pathname.match(new RegExp(`^${base}/proyectos/([^/]+)/?$`))?.[1] ?? null;
  }

  async function onclick(e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!mobile()) return;
    const a = e.target.closest?.('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const next = caseSlug(new URL(a.href));
    // Con link directo a un caso no hay página atrás: se navega normal
    if (!next || (!slug && page.route.id === '/proyectos/[slug]')) return;

    e.preventDefault();
    const href = a.href;
    if (!(await load(next, href))) return goto(href);
    instant = false;
    // Entre casos se reemplaza, para que atrás siempre cierre el sheet
    if (slug) replaceState(href, { ...page.state, caso: next });
    else pushState(href, { caso: next, from: location.pathname + location.search, y: window.scrollY });
  }

  async function load(name, href) {
    if (cases[name]) return true;
    const result = await preloadData(href).catch(() => null);
    if (result?.type !== 'loaded' || result.status !== 200) return false;
    cases = { ...cases, [name]: result.data };
    return true;
  }

  const reveal = () => document.documentElement.removeAttribute('data-case-pending');

  async function reopen() {
    const href = location.href;
    try {
      const { caso: name, from = `${base}/`, y = 0 } = saved;
      if (caseSlug(new URL(href)) !== name || !(await load(name, href))) return;
      try {
        const reading = JSON.parse(sessionStorage.getItem(READING));
        if (reading?.slug === name) resumeAt = reading.top;
      } catch {
        // sin sessionStorage el caso parte de arriba
      }
      instant = true;
      await goto(from, { replaceState: true, noScroll: true });
      await tick();
      window.scrollTo({ top: y, behavior: 'instant' });
      replaceState(href, { caso: name, from, y });
      await tick();
    } finally {
      reveal();
    }
  }

  afterNavigate(({ type }) => {
    if (type === 'enter' && saved?.caso) reopen();
  });

  // Adelante en el historial después de recargar: el caso ya no está en memoria
  $effect(() => {
    if (slug && !cases[slug]) load(slug, location.href);
  });

  // Al salir de la app se guarda dónde iba leyendo
  onMount(() => {
    function remember() {
      if (document.visibilityState !== 'hidden' || !slug || !scroller) return;
      try {
        sessionStorage.setItem(READING, JSON.stringify({ slug, top: scroller.scrollTop }));
      } catch {
        // sin sessionStorage no pasa nada
      }
    }
    document.addEventListener('visibilitychange', remember);
    return () => document.removeEventListener('visibilitychange', remember);
  });

  // Al cambiar de caso, parte de arriba; al reabrir, donde iba. Las imágenes
  // cargan de a poco y cambian el alto, así que insiste hasta llegar, hasta que
  // la persona toque la pantalla o por 3 segundos.
  $effect(() => {
    slug;
    if (!scroller) return;
    const node = scroller;
    const top = resumeAt;
    resumeAt = 0;
    node.scrollTop = top;
    if (!top) return;
    const place = () => (node.scrollTop = top);
    const ro = new ResizeObserver(place);
    ro.observe(node.firstElementChild);
    const stop = () => {
      ro.disconnect();
      clearTimeout(timer);
      node.removeEventListener('touchstart', stop);
    };
    const timer = setTimeout(stop, 3000);
    node.addEventListener('touchstart', stop, { passive: true });
    return stop;
  });
</script>

<!-- Fase de captura: antes que el router de SvelteKit -->
<svelte:window onclickcapture={onclick} />

<svelte:head>
  {#if caso}<title>{caso.project.title} — {$t('site.fullName')}</title>{/if}
</svelte:head>

{#if caso}
  <CaseSheet label={caso.project.title} {instant} onclose={() => history.back()} bind:scroller>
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
