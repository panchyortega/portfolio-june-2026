<!--
  Cierre de la home: "¿No sabes por dónde partir?" con dos caminos (dic 2026, pedido de Panchy).
  Uno lleva al caso completo (Referidos) y el otro al más ligero (Movimientos). Cada opción es un link entero:
  foto a la izquierda y, a la derecha, lo que la persona quiere leer, de qué va, minutos y a dónde lleva.
  Para cambiar los casos: OPCIONES (slug y foto) y los textos `partida.*` de ui.js.
  Excepción de tokens: el home puede usar valores propios (ver AGENTS.md).
-->
<script>
  import { base } from '$app/paths';
  import { ArrowRight, Clock } from '@lucide/svelte';
  import Icon from './Icon.svelte';
  import { t } from '$lib/i18n/ui.js';
  import { lang } from '$lib/stores/lang.js';
  import { readingTime } from '$lib/markdown.js';

  /** @prop {Array} projects - proyectos ya en el idioma actual (para calcular los minutos) */
  let { projects = [] } = $props();

  // fondo: el color de la foto, para achicarla en mobile sin que se note el borde. origen: de dónde se achica
  // ('bottom' si el teléfono sale cortado por abajo)
  const OPCIONES = [
    { id: 'completo', slug: 'racional-referidos', foto: '/images/home/partida/referidos.webp', fondo: '#dcefeb', origen: 'bottom' },
    { id: 'ligero', slug: 'racional-movimientos', foto: '/images/home/partida/movimientos.webp', fondo: '#f5cad7', origen: 'center' }
  ];
  const opciones = $derived(
    OPCIONES.map((o) => ({ ...o, p: projects.find((p) => p.slug === o.slug) })).filter((o) => o.p)
  );
</script>

<section class="partida" aria-labelledby="partida-titulo">
  <h2 id="partida-titulo" class="type-h2">{$t('partida.titulo')}</h2>
  <ul>
    {#each opciones as o}
      <li>
        <a class="opcion" href="{base}/proyectos/{o.slug}">
          <span class="foto" style="--fondo:{o.fondo}; --origen:{o.origen}"><img src="{base}{o.foto}" alt="" loading="lazy" /></span>
          <span class="texto">
            <span class="quiero type-h3">{$t(`partida.${o.id}.titulo`)}</span>
            <span class="desc">{$t(`partida.${o.id}.desc`)}</span>
            <span class="min type-small"><Icon icon={Clock} size="sm" /> {readingTime(o.p.content, o.p, $lang)}</span>
            <span class="ir">{$t(`partida.${o.id}.ir`)} <Icon icon={ArrowRight} size="sm" /></span>
          </span>
        </a>
      </li>
    {/each}
  </ul>
</section>

<style>
  .partida { max-width: var(--col, 880px); margin: 0 auto; padding-bottom: var(--spacing-section-md); }
  h2 { color: var(--text-primary); margin-bottom: 24px; }
  ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 16px; }
  .opcion {
    display: grid;
    grid-template-columns: 280px minmax(0, 1fr);
    border: 1px solid var(--border-neutral-primary);
    border-radius: 20px;
    overflow: hidden;
    text-decoration: none;
    color: var(--text-primary);
    transition: border-color var(--duration-normal) var(--ease-default);
    -webkit-tap-highlight-color: transparent;
  }
  .opcion:focus-visible { outline: var(--border-width-lg) solid var(--border-accent); outline-offset: 4px; }
  .foto { position: relative; overflow: hidden; background: var(--fondo); min-height: 210px; }
  .foto img {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
    transition: transform var(--duration-slow) var(--ease-default);
  }
  .texto { display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: 24px 32px; }
  .desc { font: var(--weight-regular) var(--size-base) / var(--lh-normal) var(--font-body); color: var(--text-secondary); margin-top: 8px; }
  .min { display: flex; align-items: center; gap: 6px; margin-top: 12px; color: var(--text-secondary); --icon-color: var(--icon-secondary); }
  .ir {
    display: inline-flex; align-items: center; gap: 6px; margin-top: 16px;
    font: var(--weight-medium) var(--size-base) / var(--lh-snug) var(--font-body);
    color: var(--text-accent); --icon-color: var(--icon-accent);
  }
  .ir :global(.icon) { transition: transform var(--duration-fast) var(--ease-default); }
  @media (hover: hover) and (pointer: fine) {
    .opcion:hover { border-color: var(--border-accent); }
    .opcion:hover .foto img { transform: scale(1.04); }
    .opcion:hover .ir :global(.icon) { transform: translateX(3px); }
  }
  @media (max-width: 600px) {
    .opcion { grid-template-columns: 112px minmax(0, 1fr); }
    .foto { min-height: 0; }
    .foto img { transform: scale(0.76); transform-origin: var(--origen); }
    .texto { padding: 16px; }
    .quiero { font-size: var(--size-lg); }
    .desc { font-size: var(--size-sm); margin-top: 6px; }
    .min { margin-top: 10px; }
    .ir { font-size: var(--size-sm); margin-top: 12px; }
  }
  @media (prefers-reduced-motion: reduce) {
    .foto img, .ir :global(.icon) { transition: none; }
    .opcion:hover .foto img { transform: none; }
  }
</style>
