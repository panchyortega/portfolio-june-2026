<script>
  import { base } from '$app/paths';
  import { aboutFor, EXP_WEB } from '$lib/data/about.js';
  import { EXP_STICKERS, EDU_STICKERS, EDU_MOBILE_H, TOOL_ROT, PHOTO_STACK } from '$lib/data/aboutStickers.js';
  import { conDuracion } from '$lib/duracion.js';
  import { encajarStickers } from '$lib/encajarStickers.js';
  import { onMount } from 'svelte';
  import { lang } from '$lib/stores/lang.js';
  import { t } from '$lib/i18n/ui.js';
  import ExperienceItem from '$lib/components/ExperienceItem.svelte';
  import PhotoStack from '$lib/components/PhotoStack.svelte';
  import Sticker from '$lib/components/Sticker.svelte';
  import Tag from '$lib/components/Tag.svelte';

  let { intro, experience, education, tools, skills, fotos } = $derived(aboutFor($lang));
  const img = (src) => `${base}/images/sobre-mi/${src}`;
  // Ajuste mobile de cada sticker (ver `m` en aboutStickers.js), como variables CSS
  const mob = (st) => (st.m ? `--mx:${st.m.x}px;--my:${st.m.y}px;--ms:${st.m.s};--mr:${st.m.r}deg` : '');

  // "presente" se cuenta hasta hoy: el HTML estático trae la fecha del build y al abrir se recalcula
  let hoy = $state(new Date());
  onMount(() => { hoy = new Date(); });
  const fecha = (txt) => conDuracion(txt, $lang, hoy);
  // Educación: solo los años, con guion normal y sin duración (los años de carrera no salen de restar las fechas)
  const soloAnios = (txt) => txt.replace(/\s*[—–]\s*/, ' - ');

  // Pila de fotos: posiciones de aboutStickers.js + pies de foto del idioma
  let pila = $derived(PHOTO_STACK.map((f, i) => ({ ...f, src: img(`fotos/${f.src}`), ...fotos[i] })));

  // Enlace con vista previa del nombre de cada empresa (EXP_WEB en about.js)
  const web = (exp) => {
    const w = EXP_WEB[exp.id];
    return w && { href: w.href, image: `${base}/images/${w.img}`, alt: $t('about.previewAlt').replace('{empresa}', exp.empresa), width: w.w, height: w.h };
  };

  // "AI-first" no se corta en el guion
  const enfoque = (txt) => txt.split('AI-first');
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
    <header class="hero-txt">
      <h1 class="hero-titulo type-display">{$t('about.titulo')}</h1>
      <p class="hero-lead">
        {#each enfoque($t('hero.headline')) as parte, i}{#if i > 0}<span class="nowrap">AI-first</span>{/if}{parte}{/each}
      </p>
      <p class="hero-bio type-body">{intro.bio}</p>
      <p class="hero-bio type-body">{$t('hero.bio')}</p>
    </header>
    <PhotoStack fotos={pila} label={$t('about.fotos')} />
  </section>

  <section class="section" id="experiencia">
    <h2 class="section-title type-h2">{$t('about.experiencia')}</h2>
    <div class="exp-list">
      {#each experience as exp}
        <ExperienceItem exp={{ ...exp, fecha: fecha(exp.fecha) }} web={web(exp)}>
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
      <div class="edu-st" style="--mh:{EDU_MOBILE_H}px" use:encajarStickers>
        <div
          class="slot"
          style="left:{EDU_STICKERS.polaroid.x}px;top:{EDU_STICKERS.polaroid.y}px;--s:{EDU_STICKERS.polaroid.s};--w:{EDU_STICKERS.polaroid.w}px;--mw:{EDU_STICKERS.polaroid.mw}px;{mob(EDU_STICKERS.polaroid)}"
          onpointerdowncapture={alFrente}
        >
          <Sticker peel={false} tint="rgba(255,255,255,.6)" rotate={EDU_STICKERS.polaroid.r}>
            <div class="pola">
              <img src={img(EDU_STICKERS.polaroid.src)} alt={$t('about.polaroidAlt')} draggable="false" />
              <span>{$t('about.polaroid')}</span>
            </div>
          </Sticker>
        </div>
        <div
          class="slot"
          style="left:{EDU_STICKERS.pucv.x}px;top:{EDU_STICKERS.pucv.y}px;--s:{EDU_STICKERS.pucv.s};--w:{EDU_STICKERS.pucv.w}px;--mw:{EDU_STICKERS.pucv.mw}px;{mob(EDU_STICKERS.pucv)}"
          onpointerdowncapture={alFrente}
        >
          <Sticker material="chrome" tint={tint(EDU_STICKERS.pucv)} rotate={EDU_STICKERS.pucv.r}>
            <img src={img(EDU_STICKERS.pucv.src)} alt="" draggable="false" />
          </Sticker>
        </div>
      </div>
      <div class="edu-list">
        {#each education as edu}
          <div class="edu-item">
            <div>
              <p class="edu-titulo type-h3">{edu.titulo}</p>
              <p class="edu-inst type-body">{edu.institucion}</p>
            </div>
            <span class="edu-periodo type-small">{soloAnios(edu.periodo)}</span>
          </div>
        {/each}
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
  /* Una sola columna de 860 px centrada (sin sidebar ni índice) */
  .about {
    max-width: 860px;
    margin: 0 auto;
    padding: var(--spacing-content-pad-y) var(--spacing-content-pad-x) var(--spacing-inset-2xl);
    box-sizing: content-box;
  }

  /* "Sobre mí" y la bajada a la izquierda, pila de polaroids a la derecha */
  .hero {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 432px;
    gap: var(--spacing-gap-2xl);
    align-items: start;
    margin-bottom: var(--spacing-section-sm);
  }
  .hero-txt { padding-top: var(--spacing-inset-lg); }
  .hero-titulo { color: var(--text-primary); margin-bottom: var(--spacing-stack-lg); }
  .hero-lead {
    font-family: var(--font-body);
    font-size: var(--size-2xl);
    font-weight: var(--weight-medium);
    line-height: var(--lh-snug);
    color: var(--text-primary);
    margin-bottom: var(--spacing-stack-md);
  }
  .nowrap { white-space: nowrap; }
  .hero-bio { color: var(--text-secondary); }
  .hero-bio + .hero-bio { margin-top: var(--spacing-stack-sm); }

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
    width: max-content; /* si queda cerca del borde no se angosta: la capa se achica entera (encajarStickers) */
    scale: var(--s, 1);
    line-height: 0;
    pointer-events: auto;
  }
  .slot :global(img) { width: var(--w); max-width: none; height: auto; }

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

  /* Educación: mismo layout que experiencia (stickers a la izquierda, títulos a la derecha con la fecha al costado) */
  .edu-grid {
    display: grid;
    grid-template-columns: minmax(0, 33%) minmax(0, 1fr);
    gap: var(--spacing-gap-xl);
    align-items: start;
  }
  .edu-st { position: relative; min-height: 190px; }
  .edu-list { display: grid; gap: var(--spacing-gap-xl); }
  /* título, universidad y los años debajo (en Educación la fecha no va en otra columna) */
  .edu-item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }
  .edu-titulo { color: var(--text-primary); margin-bottom: var(--spacing-stack-2xs); }
  .edu-inst { color: var(--text-secondary); }
  .edu-periodo {
    color: var(--text-secondary);
    margin-top: var(--spacing-stack-2xs);
  }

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
  .tool-desc { color: var(--text-secondary); max-width: 100%; overflow-wrap: anywhere; hyphens: auto; }

  .skills-grid { display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-gap-xl); }
  .skill-group-title { color: var(--text-secondary); margin-bottom: var(--spacing-stack-sm); }
  .skill-tags { display: flex; flex-wrap: wrap; gap: var(--spacing-gap-xs); }

  /* Tablet: la pila pasa bajo el texto */
  @media (max-width: 760px) {
    .hero { grid-template-columns: 1fr; gap: var(--spacing-gap-xs); }
    .hero-txt { padding-top: 0; }
  }

  /* En angosto los stickers van en una capa al costado del título (posiciones `m` de aboutStickers.js) */
  @media (max-width: 600px) {
    /* en pantallas muy angostas un sticker desplazado no debe ensanchar la página */
    .about { overflow-x: clip; }
    .hero-lead { font-size: var(--size-xl); }
    .edu-grid { grid-template-columns: 1fr; gap: var(--spacing-gap-md); }
    .edu-list { gap: var(--spacing-gap-lg); }
    .edu-st {
      min-height: 0;
      height: calc(var(--mh, 0px) * var(--k, 1));
      scale: var(--k, 1);
      transform-origin: 0 0;
      z-index: 1;
    }
    .slot {
      left: calc(var(--mx, 0px) - var(--spacing-inset-2xs)) !important;
      top: var(--my, 0px) !important;
      scale: var(--ms, 1);
    }
    .slot :global(.sticker) { --sticker-rot: var(--mr, 0deg) !important; }
    .slot :global(img) { width: calc(var(--w) * 0.75); }
    .edu-st .slot :global(img) { width: var(--mw); }
    .edu-st .pola { width: var(--mw); }
    .edu-st .pola :global(img) { width: 100%; }
    /* 2 por fila (5 filas), con el mismo ancho y espacio: en filas de 3 o 4 quedaba muy apretado (Panchy, dic 2026) */
    .tools { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--spacing-gap-lg) var(--spacing-gap-md); }
    .tool-stk { height: 50px; }
    .tool-stk :global(img) { height: 50px; }
    .skills-grid { grid-template-columns: 1fr; }
  }
</style>
