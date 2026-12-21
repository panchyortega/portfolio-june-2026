<!--
  Hero de la home (dic 2026): texto a la izquierda y el termo 3D a la derecha.
  - El texto lleva la foto de Panchi como "componente" (marco de selección) dentro de la frase.
    "Panchi" y "Product Designer" van en DM Serif Display italic; el resto en DM Sans.
  - El termo es la página static/termo/index.html en modo hero (?hero): fondo transparente, gira sola y flota,
    se puede girar con el dedo (la inclinación vuelve sola) y los stickers no se mueven. Es la misma página del
    artefacto "Termo con stickers": para actualizarla se copia de ahí (ver AGENTS.md).
  Excepción de tokens: el home puede usar valores propios (ver AGENTS.md).
-->
<script>
  import CvDownload from './CvDownload.svelte';
  import Button from './Button.svelte';
  import LinkPreview from './LinkPreview.svelte';
  import { contact } from '$lib/data/contact.js';
  import { t } from '$lib/i18n/ui.js';
  import { base } from '$app/paths';
</script>

<section class="hero" aria-label={$t('heroT.aria')}>
  <div class="txt">
    <h1 class="line">
      {$t('heroT.hola')} <em>Panchi</em><span class="comp" aria-hidden="true"><span class="ph" style="background-image:url({base}/images/home/escritorio/foto-panchi.jpg)"></span><b class="hd a"></b><b class="hd b"></b><b class="hd c"></b><b class="hd d"></b></span>.
      <span class="rest">{$t('heroT.trabajo')} <em>Product Designer</em> {$t('heroT.en')} <LinkPreview href="https://racional.cl/" image="{base}/images/home/racional-preview.webp" alt={$t('hero.racionalPreview')}>Racional</LinkPreview> {$t('heroT.resto')}</span>
    </h1>
    <div class="cta">
      <CvDownload />
      <Button variant="ghost" size="sm" href={contact.linkedin} external>LinkedIn</Button>
    </div>
  </div>
  <div class="termo">
    <iframe src="{base}/termo/index.html?hero" title={$t('heroT.termo')} allowtransparency="true"></iframe>
  </div>
</section>

<style>
  .hero {
    max-width: var(--site-max);
    margin: 0 auto;
    padding: 24px var(--spacing-gutter) 8px;
    min-height: clamp(560px, calc(100svh - var(--nav-height)), 760px);
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr);
    align-items: center;
    gap: 32px;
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
  .ph { position: absolute; inset: 0; border-radius: 3px; background: #d9d7e0 center/cover no-repeat; }
  .hd { position: absolute; width: 7px; height: 7px; background: #fff; border: 1.5px solid #8b5cf6; }
  .hd.a { top: -7px; left: -7px; } .hd.b { top: -7px; right: -7px; } .hd.c { bottom: -7px; left: -7px; } .hd.d { bottom: -7px; right: -7px; }
  .cta { display: flex; gap: 12px; align-items: flex-start; justify-content: flex-start; margin-top: 28px; flex-wrap: wrap; }
  .termo { position: relative; height: clamp(520px, 72vh, 680px); }
  .termo iframe {
    position: absolute; inset: 0; width: 100%; height: 100%;
    border: 0; background: transparent; color-scheme: normal; display: block;
  }
  /* entrada sutil, como el resto del sitio */
  .txt > * { animation: rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .txt > :nth-child(2) { animation-delay: 0.12s; }
  @keyframes rise { from { opacity: 0; translate: 0 8px; } }
  @media (prefers-reduced-motion: reduce) { .txt > * { animation: none; } }

  @media (max-width: 860px) {
    .hero { grid-template-columns: 1fr; min-height: 0; gap: 8px; padding-top: 32px; }
    .termo { height: 460px; }
  }
  @media (max-width: 420px) {
    .line { font-size: 26px; }
    .termo { height: 420px; }
  }
</style>
