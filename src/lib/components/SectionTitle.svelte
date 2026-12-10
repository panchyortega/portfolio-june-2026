<script>
  /**
   * SectionTitle
   * Título de sección en dos partes:
   * - label: etiqueta corta ("01. Problema"), en acento. Es el <h2> y lo único
   *   que aparece en el índice (TOC).
   * - title: título largo y conversacional, con estilo h2 pero como párrafo,
   *   así no entra al índice.
   * Con showLabel={false} la etiqueta se oculta a la vista (queda para lectores
   * de pantalla) y el índice la sigue mostrando.
   * Estilos globales en src/styles/blocks.css (también se usa desde markdown: :::titulo).
   * @prop {string} label
   * @prop {string} title
   * @prop {boolean} showLabel - por defecto true
   * @prop {string} id - ancla para el índice (opcional)
   */
  let { label, title, showLabel = true, id = undefined } = $props();
</script>

<div class="section-title" {id}>
  <h2 class="section-title-label type-body-lg" class:is-hidden={!showLabel}>{label}</h2>
  <p class="section-title-text type-h2">{title}</p>
</div>
