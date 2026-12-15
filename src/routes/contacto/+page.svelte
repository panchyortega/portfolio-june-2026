<script>
  import { Mail, MessageCircle, BriefcaseBusiness } from '@lucide/svelte';
  import ContentLayout from '$lib/components/ContentLayout.svelte';
  import PageHeader from '$lib/components/PageHeader.svelte';
  import ContactAction from '$lib/components/ContactAction.svelte';
  import { contact } from '$lib/data/contact.js';
  import { t } from '$lib/i18n/ui.js';

  let waText = $derived(encodeURIComponent($t('contacto.waMensaje')));
</script>

<svelte:head>
  <title>{$t('nav.contacto')} — {$t('site.fullName')}</title>
  <meta name="description" content={$t('contacto.bajada')} />
</svelte:head>

<ContentLayout>
  <PageHeader title={$t('contacto.titulo')} subtitle={$t('contacto.bajada')} />

  <div class="contact-list">
    <ContactAction icon={Mail} title={$t('contacto.mail')} detail={contact.email} copy={contact.email} copiedLabel={$t('contacto.copiado')} />
    <ContactAction icon={MessageCircle} title={$t('contacto.whatsapp')} detail={contact.whatsappLabel} href={`https://wa.me/${contact.whatsapp}?text=${waText}`} />
    <ContactAction icon={BriefcaseBusiness} title={$t('contacto.linkedin')} detail={contact.linkedinLabel} href={contact.linkedin} />
  </div>
</ContentLayout>

<style>
  .contact-list {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-gap-sm);
  }
</style>
