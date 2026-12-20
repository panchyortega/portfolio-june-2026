<script>
  import { encajarStickers } from '$lib/encajarStickers.js';
  import LinkPreview from './LinkPreview.svelte';

  /**
   * Experience Item — una experiencia laboral en dos columnas: stickers a la izquierda y texto a la derecha.
   * La fecha va a la derecha del nombre de la empresa (ya viene con su duración, ver $lib/duracion.js).
   * @prop {object} exp - { id, empresa, rol, fecha, desc }
   * @prop {import('svelte').Snippet} [decor] - stickers de la columna izquierda (en mobile van al costado del título)
   * @prop {number} [mobileH] - en mobile, alto (px) de la capa de stickers antes del título (0 = van al costado)
   * @prop {{href:string, image:string, alt:string, width:number, height:number}} [web] - si viene, el nombre de la
   *   empresa es un enlace con vista previa (mismo estilo de texto, con la flecha diagonal)
   */
  let { exp, decor, mobileH = 0, web } = $props();
</script>

<article class="exp" id={exp.id}>
  <div class="exp-grid">
    <div class="exp-st" style="--mh:{mobileH}px" use:encajarStickers>
      {#if decor}{@render decor()}{/if}
    </div>
    <div class="exp-body">
      <header class="exp-header">
        <div>
          <p class="exp-empresa type-h3">
            {#if web?.href}<LinkPreview href={web.href} image={web.image} alt={web.alt} width={web.width} height={web.height} underline={false}>{exp.empresa}</LinkPreview>{:else}{exp.empresa}{/if}
          </p>
          <p class="exp-rol type-body">{exp.rol}</p>
        </div>
        <span class="exp-fecha type-small">{exp.fecha}</span>
      </header>

      <p class="exp-desc type-body">{exp.desc}</p>
    </div>
  </div>
</article>

<style>
  .exp {
    position: relative;
    padding: var(--spacing-inset-xl) 0;
    border-bottom: var(--border-width-sm) solid var(--border-neutral-primary);
  }
  .exp:last-child { border-bottom: none; }

  .exp-grid {
    display: grid;
    grid-template-columns: minmax(0, 33%) minmax(0, 1fr);
    gap: var(--spacing-gap-xl);
    align-items: start;
  }
  /* columna de stickers: los stickers se posicionan sueltos adentro */
  .exp-st { position: relative; min-height: 190px; }

  /* empresa y cargo a la izquierda, fecha a la derecha */
  .exp-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: var(--spacing-gap-md);
    margin-bottom: var(--spacing-stack-md);
  }
  .exp-empresa { color: var(--text-primary); }
  .exp-rol { color: var(--text-secondary); }
  .exp-fecha {
    color: var(--text-secondary);
    white-space: nowrap;
    flex: none;
    margin-top: var(--spacing-inset-2xs);
  }
  .exp-desc { color: var(--text-secondary); }

  /* en angosto los stickers van en una capa al costado del título y la fecha pasa bajo el cargo */
  @media (max-width: 600px) {
    .exp { padding-top: var(--spacing-inset-md); }
    .exp-grid { grid-template-columns: 1fr; gap: var(--spacing-gap-md); }
    .exp-st {
      min-height: 0;
      height: calc(var(--mh, 0px) * var(--k, 1));
      scale: var(--k, 1);
      transform-origin: 0 0;
      z-index: 1; /* sobre el encabezado, para poder agarrarlos */
    }
    .exp-header { flex-direction: column; gap: 0; }
  }
</style>
