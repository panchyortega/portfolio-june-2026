<script>
  import '../app.css';
  import Nav from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import { onMount } from 'svelte';
  import { initLang } from '$lib/stores/lang.js';

  let { children } = $props();

  // Aplica el idioma guardado después de hidratar (ver stores/lang.js)
  onMount(initLang);
</script>

<Nav />

<div class="page">
  {@render children()}
</div>

<Footer />

<style>
  .page {
    min-height: 60vh;
  }
  @media (max-width: 900px) {
    :global(body) {
      padding-bottom: var(--nav-height-mobile);
    }
  }
</style>
