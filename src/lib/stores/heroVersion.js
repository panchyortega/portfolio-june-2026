import { writable } from 'svelte/store';

/*
  Versión de la home (hero y forma del listado). Se elige desde "Inicio" en la nav
  para comparar propuestas. Vive solo en memoria (al recargar vuelve a la actual).
  Para sumar una propuesta: agrégala a HERO_VERSIONS y a la home (+page.svelte).
*/
export const HERO_VERSIONS = [
  { id: 'minimo', label: 'Foto + stickers', note: 'Actual' },
  { id: 'columna', label: 'Escritorio + columna', note: 'Anterior' },
  { id: 'escritorio', label: 'Escritorio + grilla', note: 'Grilla' },
  { id: 'clasico', label: 'Texto + fotos', note: 'Antigua' }
];

export const heroVersion = writable(HERO_VERSIONS[0].id);
