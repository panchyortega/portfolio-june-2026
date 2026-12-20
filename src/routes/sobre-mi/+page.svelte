<script>
  import { base } from '$app/paths';
  import { aboutFor } from '$lib/data/about.js';
  import { EXP_STICKERS, EDU_STICKERS, TOOL_ROT } from '$lib/data/aboutStickers.js';
  import { lang } from '$lib/stores/lang.js';
  import { t } from '$lib/i18n/ui.js';
  import PageHeader from '$lib/components/PageHeader.svelte';
  import ExperienceItem from '$lib/components/ExperienceItem.svelte';
  import Lanyard from '$lib/components/Lanyard.svelte';
  import Sticker from '$lib/components/Sticker.svelte';
  import Tag from '$lib/components/Tag.svelte';

  let { intro, experience, education, tools, skills } = $derived(aboutFor($lang));
  const img = (src) => `${base}/images/sobre-mi/${src}`;
  // Ajuste mobile de cada sticker (ver `m` en aboutStickers.js), como variables CSS
  const mob = (st) => (st.m ? `--mx:${st.m.x}px;--my:${st.m.y}px;--ms:${st.m.s};--mr:${st.m.r}deg` : '');
  const tint = (st) => (st.holo ? '#ece6ff' : '#ffffff');

  // Cada .slot tiene su propio contexto de apilado (por la escala), así que el z-index que el motor
  // le pone al sticker no alcanza para pasar sobre sus vecinos: se lo subimos también al .slot.
  // Mismo contador y tope que el motor (bajo la nav, que es z 50).
  function alFrente(e) {
    window.__stickerZ = Math.min((window.__stickerZ ?? 10) + 1, 45);
    e.currentTarget.style.zIndex = window.__stickerZ;
  }
</script>

<svelte:head>
  <title>{$t('about.titulo')} — {$t('site.fullName')}</title>
  <meta name="description" content={intro.bio} />
</svelte:head>

<!-- Un sticker suelto: en web va en su posición (x, y, escala); en mobile, en fila -->
{#snippet stk(st)}
  <div class="slot" style="left:{st.x}px;top:{st.y}px;--s:{st.s};--w:{st.w}px;{mob(st)}" onpointerdowncapture={alFrente}>
    <Sticker material="chrome" tint={tint(st)} rotate={st.r}>
      <img src={img(st.src)} alt="" draggable="false" />
    </Sticker>
  </div>
{/snippet}

<!-- data-sticker-bounds: los stickers se arrastran sin salir de la columna de contenido -->
<div class="about" data-sticker-bounds>
  <section class="hero">
    <PageHeader title={intro.name} subtitle={intro.bio} />
    <div class="hero-id"><Lanyard photo={img('foto-id.jpg')} /></div>
  </section>

  <section class="section" id="experiencia">
    <h2 class="section-title type-h2">{$t('about.experiencia')}</h2>
    <div class="exp-list">
      {#each experience as exp}
        <ExperienceItem {exp}>
          {#snippet decor()}
            {#each EXP_STICKERS[exp.id] ?? [] as st}{@render stk(st)}{/each}
          {/snippet}
        </ExperienceItem>
      {/each}
    </div>
  </section>

  <section class="section" id="educacion">
    <h2 class="section-title type-h2">{$t('about.educacion')}</h2>
    <div class="edu-grid">
      <div class="edu-list">
        {#each education as edu}
          <div class="edu-item">
            <p class="edu-titulo type-h3">{edu.titulo}</p>
            <p class="edu-inst type-body">{edu.institucion}</p>
            <p class="edu-periodo type-small">{edu.periodo}</p>
          </div>
        {/each}
      </div>
      <div class="edu-st">
        <div
          class="slot"
          style="left:{EDU_STICKERS.polaroid.x}px;top:{EDU_STICKERS.polaroid.y}px;--s:{EDU_STICKERS.polaroid.s};--w:{EDU_STICKERS.polaroid.w}px;{mob(EDU_STICKERS.polaroid)}"
          onpointerdowncapture={alFrente}
        >
          <Sticker peel={false} tint="rgba(255,255,255,.6)" rotate={EDU_STICKERS.polaroid.r}>
            <div class="pola">
              <img src={img(EDU_STICKERS.polaroid.src)} alt={$t('about.polaroidAlt')} draggable="false" />
              <span>{$t('about.polaroid')}</span>
            </div>
          </Sticker>
        </div>
        {@render stk(EDU_STICKERS.pucv)}
      </div>
    </div>
  </section>

  <section class="section" id="herramientas">
    <h2 class="section-title type-h2">{$t('about.herramientas')}</h2>
    <div class="tools">
      {#each tools as tool}
        <div class="tool">
          <div class="tool-stk">
            <Sticker material="chrome" tint="#ece6ff" rotate={TOOL_ROT[tool.id] ?? 0}>
              <img src={img(`tool-${tool.id}.png`)} alt="" draggable="false" />
            </Sticker>
          </div>
          <p class="tool-name type-label">{tool.name}</p>
          <p class="tool-desc type-small">{tool.desc}</p>
        </div>
      {/each}
    </div>
  </section>

  <section class="section" id="habilidades">
    <h2 class="section-title type-h2">{$t('about.habilidades')}</h2>
    <div class="skills-grid">
      {#each skills as group}
        <div class="skill-group">
          <p class="skill-group-title type-label">{group.group}</p>
          <div class="skill-tags">
            {#each group.items as item}
              <Tag variant="neutral">{item}</Tag>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </section>
</div>

<style>
  /* Una sola columna de 760 px centrada (sin sidebar ni índice) */
  .about {
    max-width: 760px;
    margin: 0 auto;
    padding: var(--spacing-content-pad-y) var(--spacing-content-pad-x) var(--spacing-inset-2xl);
    box-sizing: content-box;
  }

  /* Nombre y bajada a la izquierda, credencial a la derecha (también en mobile) */
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 38%);
    gap: var(--spacing-gap-xl);
    align-items: center;
    margin-bottom: var(--spacing-stack-lg);
  }
  .hero-id { height: 560px; }
  .hero :global(.page-header) { margin: 0; }

  /* Misma distancia entre todas las secciones: la última experiencia ya trae su padding
     (inset-xl) más el margen de la sección, así que las demás suman lo mismo. */
  .section { margin-bottom: calc(var(--spacing-section-sm) + var(--spacing-inset-xl)); }
  #experiencia { margin-bottom: var(--spacing-section-sm); }
  .section:last-child { margin-bottom: 0; }
  .section-title {
    color: var(--text-primary);
    margin-bottom: var(--spacing-stack-lg);
    padding-bottom: var(--spacing-inset-sm);
    border-bottom: var(--border-width-sm) solid var(--border-neutral-primary);
    scroll-margin-top: calc(var(--nav-height) + var(--spacing-stack-lg));
  }

  /* Stickers sueltos dentro de su columna (experiencia: .exp-st; educación: .edu-st) */
  .slot {
    position: absolute;
    scale: var(--s, 1);
    line-height: 0;
    pointer-events: auto;
  }
  .slot :global(img) { width: var(--w); height: auto; }

  /* Polaroid de la universidad (se levanta pero no se despega). Ilustración: colores propios */
  .pola {
    width: var(--w);
    background: #fdfdfb;
    border-radius: 3px;
    padding: 9px 9px 0;
    color: #2a2a2a;
    box-sizing: border-box;
  }
  .slot .pola :global(img),
  .pola img {
    display: block;
    width: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    filter: saturate(0.92) contrast(1.03);
  }
  .pola span {
    display: block;
    text-align: center;
    padding: 10px 4px 12px;
    font: 700 13px/1.3 var(--font-hand);
    letter-spacing: 0.02em;
  }

  /* Educación en dos columnas: títulos a la izquierda, stickers a la derecha */
  .edu-grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 33%);
    gap: var(--spacing-gap-xl);
    align-items: start;
  }
  .edu-st { position: relative; min-height: 190px; }
  .edu-list { display: grid; gap: var(--spacing-gap-lg); }
  .edu-titulo { color: var(--text-primary); margin-bottom: var(--spacing-stack-2xs); }
  .edu-inst { color: var(--text-secondary); }
  .edu-periodo { color: var(--text-secondary); margin-top: var(--spacing-stack-2xs); }

  /* Herramientas: 5 por fila, sticker + nombre + para qué la uso */
  .tools {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: var(--spacing-gap-lg) var(--spacing-gap-sm);
  }
  .tool { display: flex; flex-direction: column; align-items: center; text-align: center; min-width: 0; }
  .tool-stk {
    height: 74px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: var(--spacing-stack-xs);
  }
  .tool-stk :global(img) { height: 74px; width: auto; max-width: 100%; }
  .tool-name { color: var(--text-primary); }
  .tool-desc { color: var(--text-secondary); }

  .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-gap-xl); }
  .skill-group-title { color: var(--text-secondary); margin-bottom: var(--spacing-stack-sm); }
  .skill-tags { display: flex; flex-wrap: wrap; gap: var(--spacing-gap-xs); }

  /* En angosto los stickers pasan a una fila sobre el título */
  @media (max-width: 600px) {
    /* en pantallas muy angostas un sticker desplazado no debe ensanchar la página */
    .about { overflow-x: clip; }
    .edu-grid { grid-template-columns: 1fr; gap: var(--spacing-gap-xs); }
    .edu-st {
      order: -1;
      min-height: 0;
      display: flex;
      align-items: flex-end;
      margin-left: calc(-1 * var(--spacing-inset-2xs));
    }
    .slot {
      position: relative;
      left: auto !important;
      top: auto !important;
      translate: var(--mx, 0px) var(--my, 0px);
      scale: var(--ms, 1);
    }
    .slot :global(.sticker) { --sticker-rot: var(--mr, 0deg) !important; }
    .slot:not(:first-child) { margin-left: -6px; }
    .slot :global(img) { width: calc(var(--w) * 0.75); }
    .edu-st .pola { width: 120px; }
    .edu-st .pola :global(img) { width: 100%; }
    .edu-st .slot:last-child :global(img) { width: 64px; }
    .hero { gap: var(--spacing-gap-sm); }
    .hero-id { height: 440px; }
    .tools { gap: var(--spacing-gap-md) var(--spacing-gap-2xs); }
    .tool-stk { height: 50px; }
    .tool-stk :global(img) { height: 50px; }
    .skills-grid { grid-template-columns: 1fr; }
  }
</style>
