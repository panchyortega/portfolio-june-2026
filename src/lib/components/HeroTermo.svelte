<!--
  Hero de la home (dic 2026): texto a la izquierda y el termo 3D a la derecha.
  - El texto lleva la foto de Panchi como "componente" (marco de selección) dentro de la frase.
    "Panchi" y "Product Designer" van en DM Serif Display italic; el resto en DM Sans.
  - El termo es un elemento 3D nativo (three.js, src/lib/termo/termo.js), cargado aparte al montar la página:
    fondo transparente, gira sola y flota, se puede girar con el dedo (la inclinación vuelve sola) y los stickers
    no se mueven. Aparece con un fade cuando ya está armado (flask, stickers y ranita).
  Excepción de tokens: el home puede usar valores propios (ver AGENTS.md).
-->
<script>
  import CvDownload from './CvDownload.svelte';
  import Button from './Button.svelte';
  import LinkPreview from './LinkPreview.svelte';
  import { contact } from '$lib/data/contact.js';
  import { t } from '$lib/i18n/ui.js';
  import { lang } from '$lib/stores/lang.js';
  import { base } from '$app/paths';
  import { onMount } from 'svelte';

  // Las palabras entran una tras otra (suben apenas y aparecen). Cada pieza lleva su número de orden (--i).
  const palabras = (s) => s.split(' ').filter(Boolean);
  const hola = $derived(palabras($t('heroT.hola')));
  const trabajo = $derived(palabras($t('heroT.trabajo')));
  const resto = $derived(palabras($t('heroT.resto')));
  // orden: hola…, Panchi, foto, trabajo…, Product Designer, en, Racional, resto…
  const iPanchi = $derived(hola.length);
  const iTrabajo = $derived(hola.length + 2);
  const iCargo = $derived(iTrabajo + trabajo.length);
  const iResto = $derived(iCargo + 3);
  const iCta = $derived(iResto + resto.length + 2);

  // El termo 3D se carga aparte (three.js en su propio archivo) y aparece recién cuando está armado
  let listo = $state(false);
  let caja;
  onMount(() => {
    let desmontar = null, vivo = true;
    /* armar el termo ocupa el navegador un par de segundos: se espera a que el texto termine de entrar,
       si no las palabras se congelan a medio camino (sobre todo en inglés, donde el texto se arma de nuevo al cargar) */
    const espera = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : iCta * 35 + 900;
    const timer = setTimeout(() => {
      import('$lib/termo/termo.js').then(({ mountTermo }) => {
        if (vivo) desmontar = mountTermo(caja, { base, onReady: () => (listo = true) });
      }).catch(() => {});
    }, espera);
    /* el archivo de three.js se pide desde ya, para no sumarle la descarga a la espera */
    import('$lib/termo/termo.js').then(({ precargarTermo }) => vivo && precargarTermo(base)).catch(() => {});
    return () => { vivo = false; clearTimeout(timer); desmontar?.(); };
  });
</script>

<!-- el canvas del termo se sale de su columna: el recorte va al ancho de la ventana, no al del hero -->
<div class="hero-wrap">
<section class="hero" aria-label={$t('heroT.aria')}>
  <div class="txt">
    <!-- al cambiar el idioma (también al cargar en inglés, porque el HTML viene en español) el texto se arma de nuevo
         y las palabras entran desde cero, en vez de mezclar palabras ya animadas con otras nuevas -->
    {#key $lang}
    <h1 class="line">
      {#each hola as w, i}<span class="w" style="--i:{i}">{w}</span>{' '}{/each}<em class="w" style="--i:{iPanchi}">Panchi</em><span class="w" style="--i:{iPanchi + 1}"><a class="comp" href="{base}/sobre-mi" aria-label={$t('heroT.fotoLink')}><span class="ph" style="background-image:url({base}/images/home/escritorio/foto-panchi.jpg)"></span><b class="hd a"></b><b class="hd b"></b><b class="hd c"></b><b class="hd d"></b></a>.</span>
      <span class="rest">{#each trabajo as w, i}<span class="w" style="--i:{iTrabajo + i}">{w}</span>{' '}{/each}<em class="w" style="--i:{iCargo}">Product Designer</em> <span class="w" style="--i:{iCargo + 1}">{$t('heroT.en')}</span> <span class="w" style="--i:{iCargo + 2}"><LinkPreview href="https://racional.cl/" image="{base}/images/home/racional-preview.webp" alt={$t('hero.racionalPreview')}>Racional</LinkPreview></span> {#each resto as w, i}<span class="w" style="--i:{iResto + i}">{w}</span>{' '}{/each}</span>
    </h1>
    <div class="cta" style="--i:{iCta}">
      <CvDownload />
      <Button variant="ghost" size="sm" href={contact.linkedin} external>LinkedIn</Button>
    </div>
    {/key}
  </div>
  <div class="termo" class:listo bind:this={caja} role="img" aria-label={$t('heroT.termo')}></div>
</section>
</div>

<style>
  .hero-wrap { overflow-x: clip; }
  .hero {
    max-width: var(--site-max);
    margin: 0 auto;
    padding: 24px var(--spacing-gutter) 8px;
    min-height: clamp(560px, calc(100svh - var(--nav-height)), 760px);
    display: grid;
    /* el grupo mide lo mismo que la columna de proyectos de abajo (880px, COL_PROYECTOS en routes/+page.svelte) y va centrado:
       el texto parte justo en el borde izquierdo de la columna y la botella queda contra el derecho */
    grid-template-columns: minmax(0, 1fr) 340px;
    width: min(100%, calc(880px + 2 * var(--spacing-gutter)));
    box-sizing: border-box;
    align-items: center;
    gap: 24px;
    color: var(--text-primary);
  }
  .line {
    margin: 0;
    font: 400 clamp(28px, 3.1vw, 42px)/1.28 var(--font-body);
    letter-spacing: -0.01em;
    text-wrap: pretty;
  }
  .line em {
    font-family: var(--font-display);
    font-style: italic;
    font-weight: 400;
    letter-spacing: 0;
  }
  .rest :global(.pv-link) { font: inherit; white-space: nowrap; }
  /* la flecha del enlace, en proporción al texto grande */
  .rest :global(.pv-icon) { width: 0.62em; height: 0.62em; vertical-align: 0.05em; }
  /* foto como "componente": marco de selección con esquinas, del alto de una línea */
  .comp {
    position: relative;
    display: inline-block;
    width: 1.12em;
    height: 1.12em;
    margin: 0 0.22em 0 0.3em;
    vertical-align: -0.2em;
    rotate: -4deg;
    outline: 1.5px solid #8b5cf6;
    outline-offset: 3px;
    border-radius: 3px;
  }
  /* la foto lleva a Sobre mí: al pasar el mouse se endereza y crece apenas */
  a.comp { transition: rotate 0.25s ease, scale 0.25s ease; }
  a.comp:hover { rotate: 0deg; scale: 1.08; }
  a.comp:focus-visible { outline-width: 2.5px; }
  .ph { position: absolute; inset: 0; border-radius: 3px; background: #d9d7e0 center/cover no-repeat; }
  .hd { position: absolute; width: 7px; height: 7px; background: #fff; border: 1.5px solid #8b5cf6; }
  .hd.a { top: -7px; left: -7px; } .hd.b { top: -7px; right: -7px; } .hd.c { bottom: -7px; left: -7px; } .hd.d { bottom: -7px; right: -7px; }
  .cta { display: flex; gap: 12px; align-items: flex-start; justify-content: flex-start; margin-top: 28px; flex-wrap: wrap; }
  .termo { position: relative; z-index: 1; height: clamp(520px, 72vh, 680px); }
  /* entrada: cada palabra sube apenas y aparece, una tras otra; después los botones */
  .w { display: inline-block; animation: rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: calc(var(--i) * 35ms + 0.1s); }
  .cta { animation: rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: calc(var(--i) * 35ms + 0.15s); }
  @keyframes rise { from { opacity: 0; translate: 0 0.35em; } }
  /* el termo aparece con un fade suave cuando ya está armado */
  .termo { opacity: 0; translate: 0 12px; transition: opacity 0.9s ease, translate 0.9s cubic-bezier(0.2, 0.7, 0.2, 1); }
  .termo.listo { opacity: 1; translate: 0 0; }
  @media (prefers-reduced-motion: reduce) {
    .w, .cta { animation: none; }
    .termo { translate: none; transition: opacity 0.3s ease; }
  }

  @media (max-width: 860px) {
    .hero { grid-template-columns: 1fr; width: auto; min-height: 0; gap: 8px; padding-top: 32px; }
    .termo { height: 460px; }
  }
  @media (max-width: 420px) {
    .line { font-size: 26px; }
    .termo { height: 420px; }
  }
</style>
