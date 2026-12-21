/* Archivos del termo, sin depender de three.js: así se piden apenas abre la página, en paralelo con el
   archivo de three.js y mientras entra el texto (el armado los toma después del caché del navegador). */

/* diseño de los stickers que eligió Panchy en el artefacto (dic 2026, "Copiar diseño"):
   [archivo, tamaño, ángulo (0 = al frente, el que mira a la cámara al partir), alto, giro] */
const F0 = 0.35;   /* ángulo del frente en el diseño copiado del artefacto */
const D = [
  ['st-r2', 2.63, -0.007, 6.138, 0], ['st-ai', 1.66, -2.834, 2.079, 0], ['tool-github', 1.92, -2.691, 6.308, 0],
  ['st-gn', 2.5, -0.334, 3.267, 0.255], ['tool-claude', 2.5, 1.622, 5.701, 0], ['st-pv', 3, -2.271, 3.848, 0],
  ['st-ul', 3.26, -0.104, 1.648, 0], ['tool-granola', 2.13, 2.384, 3.254, 0], ['st-gc', 2.5, -0.467, 4.262, -0.113],
  ['st-uh', 2.2, -1.513, 5.659, 0], ['tool-mobbin', 2.22, 1.725, 2.141, 0], ['st-ue', 2, -1.583, 2.071, 0],
  ['tool-notion', 1.84, 2.977, 5.542, 0], ['tool-figma', 2.5, 0.966, 3.475, 0]
];
export const START = D.map(([f, size, th, y, rot]) => [f, size, +(th - F0).toFixed(3), y, rot]);
export const PLAIN = new Set(['st-gc', 'st-uh', 'st-ue']);   /* sin borde metálico */

export const archivos = (base) => [`${base}/termo/models/flask-32oz.glb`, ...START.flatMap(([f]) => [`${base}/termo/stickers/${f}.webp`, ...(PLAIN.has(f) ? [] : [`${base}/termo/stickers/${f}.holo.webp`])])];
export function precargarTermo(base = '') {
  archivos(base).forEach((u) => fetch(u).catch(() => {}));
}
