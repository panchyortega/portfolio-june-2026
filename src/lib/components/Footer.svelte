<script>
  import { base } from '$app/paths';
  import { t } from '$lib/i18n/ui.js';

  const year = new Date().getFullYear();
</script>

<footer>
  <div class="footer-inner">
    <div>
      <p class="footer-name type-h3">{$t('site.fullName')}</p>
      <p class="footer-tagline type-small">Product Designer</p>
    </div>
    <nav class="footer-links">
      <a class="footer-link type-small" href="{base}/">{$t('nav.inicio')}</a>
      <a class="footer-link type-small" href="{base}/sobre-mi">{$t('nav.sobreMi')}</a>
      <a class="footer-link type-small" href="{base}/contacto">{$t('nav.contacto')}</a>
    </nav>
  </div>
  <div class="footer-bottom type-caption">
    © {year} {$t('site.fullName')} — {$t('footer.hecho')}
    <a class="footer-ds" href="{base}/sistema" title={$t('footer.sistema')}>DS</a>
    <!-- crédito que pide la licencia CC-BY del modelo 3D de la botella del hero -->
    <a class="footer-credit" href="https://sketchfab.com/3d-models/32oz-water-flask-8a5c0fd0d4bc45128f3ee5c65a32e54f" target="_blank" rel="noopener noreferrer">{$t('footer.termo')}</a>
  </div>
</footer>

<style>
  /* Acceso discreto a la página del sistema de diseño (fuera de la nav) */
  .footer-ds {
    margin-left: var(--spacing-inset-xs);
    color: var(--text-disabled);
    text-decoration: none;
  }
  .footer-ds:hover { color: var(--text-secondary); }
  .footer-credit {
    display: block;
    margin-top: var(--spacing-stack-2xs);
    color: var(--text-disabled);
    text-decoration: none;
  }
  .footer-credit:hover { color: var(--text-secondary); }

  footer {
    border-top: var(--border-width-sm) solid var(--border-neutral-primary);
    padding: var(--spacing-inset-2xl) 0 var(--spacing-inset-xl);
  }
  .footer-inner {
    max-width: var(--site-max);
    margin: 0 auto;
    padding: 0 var(--spacing-gutter);
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    gap: var(--spacing-gap-xl);
  }
  .footer-name {
    color: var(--text-primary);
    margin-bottom: var(--spacing-stack-2xs);
  }
  .footer-tagline {
    color: var(--text-secondary);
  }
  .footer-links {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-gap-xs);
  }
  .footer-link {
    color: var(--text-secondary);
    transition: color var(--duration-fast) var(--ease-default);
  }
  .footer-link:hover {
    color: var(--text-accent);
  }
  .footer-bottom {
    max-width: var(--site-max);
    margin: var(--spacing-stack-xl) auto 0;
    padding: var(--spacing-inset-md) var(--spacing-gutter) 0;
    border-top: var(--border-width-sm) solid var(--border-neutral-primary);
    color: var(--text-secondary);
  }
</style>
