<!--
  Hero anterior de la home (hasta dic 2026): texto + dos fotos.
  Se conserva para compararlo con el actual desde "Inicio" en la nav.
  Excepción de tokens: el home puede usar valores propios (ver AGENTS.md).
-->
<script>
  import HeroPhotos from './HeroPhotos.svelte';
</script>

<section class="hero">
  <div class="hero-text">
    <p class="eyebrow type-label">UX/UI Designer — Santiago, Chile</p>
    <h1 class="hero-title">Diseño de productos que tienen sentido.</h1>
    <p class="hero-bio type-body-lg">
      Trabajo en el espacio entre UX y sistemas de diseño, con interés en cómo la
      IA puede integrarse de forma significativa en la experiencia.
    </p>
  </div>
  <div class="hero-photos">
    <HeroPhotos />
  </div>
</section>

<style>
  .hero {
    max-width: var(--site-max);
    margin: 0 auto;
    padding: var(--spacing-section-md) var(--spacing-gutter) var(--spacing-section-sm);
    display: grid;
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr);
    align-items: center;
    gap: var(--space-40);
  }
  .hero-text { max-width: 640px; }
  .hero-photos {
    display: flex;
    justify-content: center;
  }
  .eyebrow {
    color: var(--text-secondary);
    display: block;
    margin-bottom: var(--space-16);
  }
  .hero-title {
    font-family: var(--font-display);
    font-size: var(--font-size-display);
    font-weight: var(--weight-regular);
    letter-spacing: var(--tracking-tight);
    line-height: 1.05;
    color: var(--text-primary);
    margin-bottom: var(--space-24);
  }
  .hero-bio {
    color: var(--text-secondary);
    max-width: 480px;
  }

  @media (max-width: 760px) {
    .hero {
      grid-template-columns: 1fr;
      gap: var(--spacing-gap-lg);
      padding-bottom: var(--spacing-section-sm);
    }
    .hero-photos { padding: 0 var(--space-24); }
  }
</style>
