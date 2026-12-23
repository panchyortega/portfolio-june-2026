<script>
  import CaseContent from '$lib/components/CaseContent.svelte';
  import { lang } from '$lib/stores/lang.js';
  import { t } from '$lib/i18n/ui.js';

  let { data } = $props();
  let { project } = $derived(data[$lang] ?? data.es);
</script>

<svelte:head>
  <title>{project.title} — {$t('site.fullName')}</title>
  <meta name="description" content={project.desc} />
</svelte:head>

<CaseContent {data} />
