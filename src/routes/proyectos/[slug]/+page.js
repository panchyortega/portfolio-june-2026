import { error } from '@sveltejs/kit';
import { base } from '$app/paths';
import { projects, visibleProjects, localizeProject } from '$lib/data/projects.js';
import { renderMarkdown } from '$lib/markdown.js';

export function entries() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function load({ params }) {
  const idx = projects.findIndex((p) => p.slug === params.slug);
  if (idx === -1) error(404, 'Proyecto no encontrado');

  // Se renderizan ambos idiomas: el sitio es estático y el cambio de idioma
  // ocurre en el navegador (ver stores/lang.js).
  const byLang = (lang) => {
    const project = localizeProject(projects[idx], lang);
    // Anterior/siguiente solo entre los visibles (un caso oculto, como Glukko,
    // salta al último o al primero de la lista).
    const vis = visibleProjects;
    const vIdx = vis.findIndex((p) => p.slug === params.slug);
    const prevP = vIdx === -1 ? vis[vis.length - 1] : vis[(vIdx - 1 + vis.length) % vis.length];
    const nextP = vIdx === -1 ? vis[0] : vis[(vIdx + 1) % vis.length];
    const prev = localizeProject(prevP, lang);
    const next = localizeProject(nextP, lang);
    const { html, toc } = renderMarkdown(project.content, { base, lang });
    return {
      project,
      html,
      toc,
      prev: { slug: prev.slug, label: prev.label },
      next: { slug: next.slug, label: next.label }
    };
  };

  return { es: byLang('es'), en: byLang('en') };
}
