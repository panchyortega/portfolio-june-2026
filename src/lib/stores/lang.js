import { writable } from 'svelte/store';
import { tick } from 'svelte';
import { browser } from '$app/environment';

/*
  Idioma del sitio: 'es' (por defecto) o 'en'.
  El HTML se prerenderiza en español; un script en app.html resuelve el idioma
  antes de pintar (?lang= > elección guardada > idioma del dispositivo) y al
  montar, initLang() lo aplica. Se parte siempre en 'es' para que la hidratación calce con el HTML
  estático y recién después se cambia (si no, Svelte deja textos mezclados).
*/
export const LANGS = ['es', 'en'];
export const lang = writable('es');

let ready = false;
let persist = false;

export function initLang() {
  if (!browser || ready) return;
  ready = true;
  // El idioma lo resuelve un script en app.html antes de pintar (window.__lang):
  // un link con ?lang=en|es manda sobre lo guardado, y sin ninguno de los dos se usa
  // el idioma del dispositivo (navigator.languages). Aquí solo se aplica.
  const pre = window.__lang;
  let initial = pre?.value;
  let save = pre?.source !== 'device';
  if (!pre) {
    const fromUrl = new URLSearchParams(location.search).get('lang');
    let saved = null;
    try { saved = localStorage.getItem('lang'); } catch (e) {}
    initial = LANGS.includes(fromUrl) ? fromUrl : saved;
    save = !!initial;
  }
  if (initial === 'en') lang.set('en');
  lang.subscribe((value) => {
    // Lo detectado del dispositivo no se guarda: solo cuenta como elección
    // si viene de un link o del botón de idioma.
    if (save || persist) {
      try { localStorage.setItem('lang', value); } catch (e) {}
    }
    document.documentElement.lang = value;
  });
  // Ya con el idioma aplicado, muestra la página.
  tick().then(() => document.documentElement.removeAttribute('data-lang-pending'));
}

export function toggleLang() {
  persist = true;
  lang.update((l) => (l === 'es' ? 'en' : 'es'));
}
