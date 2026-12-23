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
  import { precargarTermo } from '$lib/termo/archivos.js';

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

  // El termo 3D se arma desde que abre la página, en paralelo con el texto (three.js en su propio archivo), pero
  // recién se muestra cuando el texto terminó de entrar Y el termo está listo: así aparece justo después del
  // texto, sin esperar de más, y armarlo no le quita fluidez a las palabras (termo.js cede el hilo entre pasos).
  let listo = $state(false);       // el termo ya está armado (invisible)
  let textoListo = $state(false);  // las palabras y los botones terminaron de entrar
  let visto = $state(false);       // ya se muestra
  let agarrado = $state(false);    // la persona ya lo giró alguna vez: la notita se va
  let fallo = $state(false);       // no hay 3D (sin WebGL, no cargó o el navegador lo cortó): queda la foto fija
  // foto fija de la botella en la misma pose: tapa el hueco mientras el 3D se arma y se queda si el 3D falla
  const foto = $derived(textoListo && (!visto || fallo));
  let huboFoto = $state(false);    // la foto alcanzó a verse: el 3D la reemplaza en el mismo lugar, sin subir
  let caja, txt, termo = null;

  // espera a que no quede ninguna animación del texto corriendo. Se deja pasar un cuadro al inicio para que, al cargar
  // en inglés, el texto ya se haya armado de nuevo; después, apenas termina la última, resuelve en el mismo instante
  // (sin cuadros de más) para que la botella aparezca justo cuando el texto termina.
  async function esperarTexto() {
    await new Promise((r) => requestAnimationFrame(() => r()));
    for (;;) {
      const corriendo = txt ? txt.getAnimations({ subtree: true }).filter((a) => a.playState === 'running' || a.playState === 'pending') : [];
      if (!corriendo.length) return;
      await Promise.allSettled(corriendo.map((a) => a.finished));
    }
  }

  onMount(() => {
    let vivo = true;
    /* modelo y stickers se piden ya, en paralelo con el archivo de three.js */
    precargarTermo(base);
    import('$lib/termo/termo.js').then(({ mountTermo }) => {
      if (vivo) termo = mountTermo(caja, { base, onReady: () => (listo = true), onError: () => (fallo = true), onRestore: () => (fallo = false), onGrab: () => (agarrado = true) });
    }).catch(() => { if (vivo) fallo = true; });
    esperarTexto().then(() => { if (vivo) textoListo = true; });
    return () => { vivo = false; termo?.(); };
  });
  $effect(() => {
    if (listo && textoListo && !visto) { termo?.mostrar(); visto = true; }
  });
  $effect(() => { if (foto) huboFoto = true; });
</script>

<!-- el canvas del termo se sale de su columna: el recorte va al ancho de la ventana, no al del hero -->
<div class="hero-wrap">
<section class="hero" aria-label={$t('heroT.aria')}>
  <div class="txt" bind:this={txt}>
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
  <div class="termo-col">
    <img class="foto" class:on={foto} src="{base}/termo/{fallo ? 'botella-ranita' : 'botella'}.webp" alt="" aria-hidden="true" draggable="false" />
    <div class="termo" class:listo={visto && !fallo} class:quieto={huboFoto} bind:this={caja} role="img" aria-label={$t('heroT.termo')}></div>
    <!-- notita sutil: solo flota, no gira solo; se va cuando la persona lo gira -->
    <p class="nota" class:on={visto && !agarrado && !fallo} aria-hidden="true">
      <span>{$t('heroT.arrastra')}</span>
      <svg viewBox="0 0 56 40" width="44" height="32" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5 C 6 24, 24 35, 49 20" /><path d="M41 18.5 L49.5 19.8 L45.5 27.5" /></svg>
    </p>
  </div>
</section>
</div>

<style>
  .hero-wrap { overflow-x: clip; }
  .hero {
    max-width: var(--site-max);
    margin: 0 auto;
    padding: 0 var(--spacing-gutter);
    /* el alto sale de la pantalla: abajo se asoman ~80px del primer proyecto para que se note que se puede seguir
       bajando. 91px = título "Proyectos" (43) + su separación con el primer proyecto (48); el aire de arriba y de
       abajo del hero es el que sobra (decisión de Panchy, dic 2026) */
    min-height: clamp(540px, calc(100svh - var(--nav-height) - 80px - 91px), 720px);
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
  /* el canvas tiene aire vacío arriba y abajo de la botella: el margen negativo deja que ese aire se salga del hero
     sin estirarlo. top: -18px sube la botella un poco sobre el centro de la columna de texto (efecto visual) */
  .termo-col { position: relative; z-index: 1; height: clamp(520px, 72vh, 680px); margin-block: -50px; top: -18px; }
  .termo { position: absolute; inset: 0; }
  /* notita "Arrastra para girar": sutil, a la derecha de la botella (pedido de Panchy), en dos líneas para caber
     entre la botella y el borde, con una flecha que vuelve hacia la botella */
  .termo { z-index: 0; }
  .nota {
    position: absolute; right: -14px; bottom: 22%; width: 6.4em; margin: 0; z-index: 2; pointer-events: none;
    display: flex; flex-direction: column; align-items: flex-start; gap: 2px;
    font: italic 400 15px/1.2 var(--font-display); color: var(--text-secondary);
    opacity: 0; translate: 0 6px; transition: opacity 0.6s ease, translate 0.6s ease;
  }
  .nota svg { margin-left: -6px; opacity: 0.8; transform: scaleX(-1); }
  .nota.on { opacity: 0.6; translate: 0 0; transition-delay: 0.7s, 0.7s; }
  /* entrada: cada palabra sube apenas y aparece, una tras otra; después los botones */
  .w { display: inline-block; animation: rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: calc(var(--i) * 35ms + 0.1s); }
  .cta { animation: rise 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: calc(var(--i) * 35ms + 0.15s); }
  @keyframes rise { from { opacity: 0; translate: 0 0.35em; } }
  /* el termo aparece con un fade suave cuando ya está armado */
  .termo { opacity: 0; translate: 0 12px; transition: opacity 0.6s ease, translate 0.6s cubic-bezier(0.2, 0.7, 0.2, 1); }
  .termo.listo { opacity: 1; translate: 0 0; }
  /* foto fija: mismo encuadre que el canvas (los BLEED de termo.js: 35% por lado y 20% arriba y abajo). Espera a que
     el 3D esté encima antes de irse, para que el cambio no se note */
  .foto {
    position: absolute; left: -35%; top: -20%; width: 170%; height: 140%; max-width: none;
    object-fit: contain; pointer-events: none; user-select: none;
    opacity: 0; transition: opacity 0.25s ease 0.4s;
  }
  .foto.on { opacity: 1; transition: opacity 0.6s ease; }
  .termo.quieto { translate: none; transition: opacity 0.4s ease; }
  @media (prefers-reduced-motion: reduce) {
    .w, .cta { animation: none; }
    .termo { translate: none; transition: opacity 0.3s ease; }
    .nota { translate: none; transition: opacity 0.3s ease; }
  }

  @media (max-width: 860px) {
    .hero { grid-template-columns: 1fr; width: auto; min-height: 0; gap: 8px; padding: 32px var(--spacing-gutter) 8px; }
    .termo-col { height: 460px; margin-block: 0; top: 0; }
  }
  @media (max-width: 420px) {
    .line { font-size: 26px; }
    .termo-col { height: 420px; margin-block: 0; top: 0; }
  }
</style>
