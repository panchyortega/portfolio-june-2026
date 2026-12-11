import { writable } from 'svelte/store';

/*
  Versión del hero que muestra la home. Se elige desde "Inicio" en la nav
  para comparar propuestas. Vive solo en memoria (al recargar vuelve a la actual).
  Para sumar una propuesta: agrégala a HERO_VERSIONS y a la home (+page.svelte).
*/
export const HERO_VERSIONS = [
  { id: 'escritorio', label: 'Escritorio', note: 'Actual' },
  { id: 'clasico', label: 'Texto + fotos', note: 'Anterior' }
];

export const heroVersion = writable(HERO_VERSIONS[0].id);
