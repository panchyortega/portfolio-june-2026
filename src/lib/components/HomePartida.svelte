<!--
  Cierre de la home: "¿No sabes por dónde empezar?" con dos caminos (dic 2026, pedido de Panchy).
  Uno lleva al caso completo (Referidos) y el otro al más ligero (Movimientos). Cada opción es un link entero:
  foto a la izquierda (1:1) y, al lado, lo que la persona quiere leer, de qué va, minutos y a dónde lleva.
  Para cambiar los casos: OPCIONES (slug y foto) y los textos `partida.*` de ui.js.
  Excepción de tokens: el home puede usar valores propios (ver AGENTS.md).
-->
<script>
  import { base } from '$app/paths';
  import { ArrowRight, ChevronRight, Clock } from '@lucide/svelte';
  import Icon from './Icon.svelte';
  import { t } from '$lib/i18n/ui.js';
  import { lang } from '$lib/stores/lang.js';
  import { readingTime } from '$lib/markdown.js';

  /** @prop {Array} projects - proyectos ya en el idioma actual (para calcular los minutos) */
  let { projects = [] } = $props();

  // fondo: el color de la foto, se ve mientras carga
  const OPCIONES = [
    { id: 'completo', slug: 'racional-referidos', foto: '/images/home/partida/referidos.webp', fondo: '#dcefeb' },
    { id: 'ligero', slug: 'racional-movimientos', foto: '/images/home/partida/movimientos.webp', fondo: '#f5cad7' }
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
        <!-- En mobile el título va fuera de la card; en web, dentro -->
        <h3 class="quiero-fuera type-h3">{$t(`partida.${o.id}.titulo`)}</h3>
        <a class="opcion" href="{base}/proyectos/{o.slug}">
          <span class="foto" style="--fondo:{o.fondo}"><img src="{base}{o.foto}" alt="" loading="lazy" /></span>
          <span class="texto">
            <span class="quiero type-h3">{$t(`partida.${o.id}.titulo`)}</span>
            <span class="desc">{$t(`partida.${o.id}.desc`)}</span>
            <span class="min type-small"><Icon icon={Clock} size="sm" /> {readingTime(o.p.content, o.p, $lang)}</span>
            <span class="ir">{$t(`partida.${o.id}.ir`)} <Icon icon={ArrowRight} size="sm" /></span>
          </span>
          <span class="chevron"><Icon icon={ChevronRight} size="md" /></span>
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
    position: relative;
    display: grid;
    grid-template-columns: 232px minmax(0, 1fr); /* foto 1:1 */
    border: 1px solid var(--border-neutral-primary);
    border-radius: 20px;
    overflow: hidden;
    text-decoration: none;
    color: var(--text-primary);
    transition: border-color var(--duration-normal) var(--ease-default);
    -webkit-tap-highlight-color: transparent;
  }
  .opcion:focus-visible { outline: var(--border-width-lg) solid var(--border-accent); outline-offset: 4px; }
  .foto { position: relative; overflow: hidden; background: var(--fondo); aspect-ratio: 1; }
  .foto img {
    position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover;
    transition: transform var(--duration-slow) var(--ease-default);
  }
  .quiero-fuera, .chevron { display: none; }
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
  /* Mobile (idea de Panchy, dic 2026): título fuera de la card; adentro, miniatura cuadrada a la izquierda,
     texto y minutos al lado, y un chevron centrado a la derecha en vez del link */
  @media (max-width: 700px) {
    ul { gap: 32px; }
    .quiero-fuera { display: block; color: var(--text-primary); margin-bottom: 12px; }
    .quiero { display: none; }
    .opcion { grid-template-columns: 96px minmax(0, 1fr) auto; gap: 12px; align-items: center; padding: 12px; }
    .foto { width: 96px; border-radius: 12px; }
    .texto { padding: 0; }
    .desc { font-size: var(--size-sm); margin-top: 0; }
    .min { margin-top: 8px; }
    .chevron { display: flex; --icon-color: var(--icon-secondary); }
    /* a dónde lleva: no se ve, pero lo leen los lectores de pantalla */
    .ir { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  }
  @media (prefers-reduced-motion: reduce) {
    .foto img, .ir :global(.icon) { transition: none; }
    .opcion:hover .foto img { transform: none; }
  }
</style>
