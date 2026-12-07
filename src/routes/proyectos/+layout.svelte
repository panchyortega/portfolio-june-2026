<script>
  import PasswordGate from '$lib/components/PasswordGate.svelte';

  let { children } = $props();
</script>

<PasswordGate>{@render children()}</PasswordGate>
