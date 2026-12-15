import { writable } from 'svelte/store';
import { browser } from '$app/environment';

/*
  Idioma del sitio: 'es' (por defecto) o 'en'.
  El HTML se prerenderiza en español; al montar, initLang() aplica el idioma
  guardado. Se parte siempre en 'es' para que la hidratación calce con el HTML
  estático y recién después se cambia (si no, Svelte deja textos mezclados).
*/
export const LANGS = ['es', 'en'];
export const lang = writable('es');

let ready = false;

export function initLang() {
  if (!browser || ready) return;
  ready = true;
  // Un link con ?lang=en (o ?lang=es) manda sobre lo guardado: sirve para
  // compartir el portafolio ya en inglés. Queda guardado para el resto de la visita.
  const fromUrl = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const initial = LANGS.includes(fromUrl) ? fromUrl : saved;
  if (initial === 'en') lang.set('en');
  lang.subscribe((value) => {
    try { localStorage.setItem('lang', value); } catch (e) {}
    document.documentElement.lang = value;
  });
}

export function toggleLang() {
  lang.update((l) => (l === 'es' ? 'en' : 'es'));
}
