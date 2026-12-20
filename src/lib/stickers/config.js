/**
 * Ajustes de los stickers (despegue, inclinación, brillo, sombra).
 * Salen del banco de pruebas de stickers: si cambias algo allá, copia el JSON y pégalo aquí.
 *
 * thr        distancia de arrastre para que se suelte de la hoja (% del ancho)
 * rate       qué tan rápido se dobla el borde mientras tiras (%)
 * curl       ancho del rollo del dorso (100 = doblez plano completo)
 * lift       cuánto crece al levantarlo (%)
 * tiltK      grados de inclinación por cada ancho de sticker por segundo
 * tiltMax    inclinación máxima (grados)
 * depth      giro 3D en Y al moverlo (%)
 * springK    rigidez del resorte que sigue al cursor
 * zeta       amortiguación (bajo 1 deja un vaivén leve)
 * sheen      intensidad del brillo (%)
 * sheenAng   ángulo fijo de las bandas de brillo (grados, 0 = horizontal, 45 = diagonal bajando a la derecha)
 * sheenIdle  brillo sin el mouse encima (% del brillo con hover)
 * shadow     sombra al levantarlo (%)
 * smooth     true = transiciones con resorte; false = de golpe
 */
export const CONFIG = {
  thr: 72,
  rate: 79,
  curl: 91,
  lift: 6,
  tiltK: 1.4,
  tiltMax: 13,
  depth: 45,
  springK: 180,
  zeta: 0.72,
  sheen: 85,
  sheenAng: 45,
  sheenIdle: 50,
  shadow: 105,
  smooth: true
};

/**
 * Materiales: cómo se ve el brillo sobre el sticker.
 * bands = bandas a lo largo del ángulo fijo, [desplazamiento en % respecto del cursor, color].
 * 'tint' se reemplaza por el color de reflejo del sticker (prop tint).
 * - foil: vinilo brillante (estrella, destello, pastilla de IA). Bandas blancas suaves.
 * - chrome: stickers impresos de Sobre mí. Bandas suaves y un reflejo tenue, para que se note
 *   el material sin lavar los colores del sticker.
 * - metal: stickers metálicos/cromados. Bandas claras y oscuras con más contraste,
 *   mezcladas en modo overlay para que tomen el color del metal que hay debajo.
 */
export const MATERIALS = {
  foil: {
    blend: 'normal',
    glow: 0.85,
    bands: [
      [-22, 'rgba(255,255,255,0)'], [-9, 'rgba(255,255,255,.55)'], [0, 'tint'],
      [8, 'rgba(255,255,255,.7)'], [22, 'rgba(255,255,255,0)'],
      [36, 'rgba(255,255,255,.25)'], [50, 'rgba(255,255,255,0)']
    ]
  },
  metal: {
    blend: 'overlay',
    glow: 1,
    bands: [
      [-48, 'rgba(0,0,0,0)'], [-32, 'rgba(0,0,0,.45)'], [-15, 'rgba(255,255,255,0)'],
      [-6, 'rgba(255,255,255,.95)'], [0, 'tint'], [6, 'rgba(255,255,255,.95)'],
      [16, 'rgba(0,0,0,0)'], [30, 'rgba(0,0,0,.5)'], [46, 'rgba(0,0,0,0)'],
      [58, 'rgba(255,255,255,.5)'], [70, 'rgba(255,255,255,0)']
    ]
  },
  chrome: {
    blend: 'normal',
    glow: 0.22,
    bands: [
      [-50, 'rgba(0,0,0,0)'], [-34, 'rgba(20,20,40,.22)'], [-18, 'rgba(255,255,255,0)'],
      [-7, 'rgba(255,255,255,.7)'], [0, 'tint'], [7, 'rgba(255,255,255,.7)'],
      [18, 'rgba(255,255,255,0)'], [32, 'rgba(20,20,40,.26)'], [48, 'rgba(0,0,0,0)'],
      [60, 'rgba(255,255,255,.4)'], [72, 'rgba(255,255,255,0)']
    ]
  }
};
