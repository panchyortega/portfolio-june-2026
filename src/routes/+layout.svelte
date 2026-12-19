<script>
  import '../app.css';
  import Nav from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import PasswordGate from '$lib/components/PasswordGate.svelte';
  import { onMount } from 'svelte';
  import { initLang } from '$lib/stores/lang.js';

  let { children } = $props();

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

{#snippet sitio()}
  <Nav />

  <!-- data-sticker-bounds: los stickers (Contacto) se pueden arrastrar por toda esta zona, entre la nav y el footer -->
  <div class="page" data-sticker-bounds>
    {@render children()}
  </div>

  <Footer />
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
</style>
