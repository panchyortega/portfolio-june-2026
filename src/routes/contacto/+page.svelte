<script>
  import ContactAction from '$lib/components/ContactAction.svelte';
  import CvDownload from '$lib/components/CvDownload.svelte';
  import Sticker from '$lib/components/Sticker.svelte';
  import { contact } from '$lib/data/contact.js';
  import { t } from '$lib/i18n/ui.js';

  let waText = $derived(encodeURIComponent($t('contacto.waMensaje')));
</script>

<svelte:head>
  <title>{$t('nav.contacto')} — {$t('site.fullName')}</title>
</svelte:head>

<!-- Dos columnas: el título a la izquierda y las tres formas de contacto a la derecha -->
<section class="contacto" data-sticker-bounds>
  <div class="contacto-titulo">
    <h1 class="type-display">{$t('contacto.titulo')}</h1>
    <span class="st st-destello"><Sticker variant="destello" size={72} rotate={-12} /></span>
    <span class="st st-estrella"><Sticker variant="estrella" size={56} rotate={14} /></span>
  </div>

  <div class="contacto-lista">
    <CvDownload variant="row" />
    <ContactAction label={contact.email} copy={contact.email} copiedLabel={$t('contacto.copiado')} ariaLabel={$t('contacto.mail')} />
    <ContactAction label="LinkedIn" href={contact.linkedin} />
    <ContactAction label={$t('contacto.whatsapp')} href={`https://wa.me/${contact.whatsapp}?text=${waText}`} />
  </div>
</section>

<style>
  .contacto {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: start;
    gap: var(--spacing-gap-2xl);
    max-width: 1024px;
    margin: 0 auto;
    padding: var(--spacing-section-lg) var(--spacing-content-pad-x);
  }
  h1 { margin: 0; }
  /* Stickers alrededor del título, solo de adorno */
  .contacto-titulo {
    position: relative;
    width: fit-content;
  }
  .st { position: absolute; line-height: 0; }
  .st-destello { top: -80px; left: -64px; }
  .st-estrella { bottom: -72px; right: -72px; }
  .contacto-lista {
    display: flex;
    flex-direction: column;
    border-top: var(--border-width-sm) solid var(--border-neutral-secondary);
  }
  @media (max-width: 700px) {
    .contacto {
      grid-template-columns: 1fr;
      gap: var(--spacing-gap-xl);
      padding: var(--spacing-section-lg) var(--spacing-content-pad-x) var(--spacing-section-sm);
    }
    .st-destello { top: -72px; left: -8px; }
    .st-estrella { right: -112px; bottom: -8px; }
  }
</style>
