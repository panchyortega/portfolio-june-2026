<script>
  import '../app.css';
  import { page } from '$app/state';
  import Nav from '$lib/components/Nav.svelte';
  import NavTabBar from '$lib/components/NavTabBar.svelte';
  import NavPreferences from '$lib/components/NavPreferences.svelte';
  import CaseOverlay from '$lib/components/CaseOverlay.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import PasswordGate from '$lib/components/PasswordGate.svelte';
  import { onMount } from 'svelte';
  import { initLang } from '$lib/stores/lang.js';

  let { children } = $props();

  // Imagen de vista previa al compartir el link (LinkedIn, WhatsApp, X…).
  // Tiene que ser una URL absoluta. Sin esto, las redes tomaban la captura de
  // Racional del hero (racional-preview.webp) como preview.
  // eslint-disable-next-line no-undef
  const OG_IMAGE = `https://panchyortega.github.io${__SITE_BASE__}/images/og-preview.png`;

  // Con `?privado` en el link, todo el sitio pide la clave (aunque ya se haya
  // ingresado antes). El link normal queda abierto. El sitio es estático, así que
  // se decide en el cliente después de hidratar.
  let privado = $state(false);

  // Aplica el idioma guardado después de hidratar (ver stores/lang.js)
  onMount(() => {
    privado = new URLSearchParams(location.search).has('privado');
    initLang();
  });
</script>

<svelte:head>
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Panchi Ortega" />
  <meta property="og:title" content="Panchi Ortega — Product Designer" />
  <meta property="og:description" content="Portafolio de Panchi Ortega, Product Designer en Santiago, Chile." />
  <meta property="og:image" content={OG_IMAGE} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Hero del portafolio de Panchi Ortega, Product Designer en Racional, junto a su termo con stickers" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content={OG_IMAGE} />
</svelte:head>

{#snippet sitio()}
  <!-- data-behind-sheet: queda inerte mientras hay un caso abierto en el sheet -->
  <div data-behind-sheet>
    <Nav />
    <NavPreferences />

    <!-- data-sticker-bounds: los stickers (Contacto) se pueden arrastrar por toda esta zona, entre la nav y el footer -->
    <div class="page" data-sticker-bounds>
      {@render children()}
    </div>

    <Footer />
    <!-- En la página de un caso la barra de abajo es la del caso (NavCaso) -->
    {#if page.route.id !== '/proyectos/[slug]'}<NavTabBar />{/if}
  </div>

  <CaseOverlay />
{/snippet}

{#if privado}
  <PasswordGate forzar>
    {@render sitio()}
  </PasswordGate>
{:else}
  {@render sitio()}
{/if}

<style>
  .page {
    min-height: 60vh;
  }
  /* Aire para los controles flotantes de arriba y la barra de abajo */
  @media (max-width: 900px) {
    .page { padding-top: calc(var(--size-touch) + var(--spacing-inset-sm) + env(safe-area-inset-top)); }
    [data-behind-sheet] { padding-bottom: calc(var(--bar-clearance) + env(safe-area-inset-bottom)); }
  }
</style>
