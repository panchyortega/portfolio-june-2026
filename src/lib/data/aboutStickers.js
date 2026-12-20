// Stickers de la página Sobre mí. Las imágenes viven en static/images/sobre-mi/.
//
// Cada experiencia tiene dos columnas: los stickers a la izquierda y el texto a la derecha.
// En web cada sticker va suelto en la columna izquierda (≈ 1/3 del ancho):
//   w = ancho base (px) · x, y = posición (px) dentro de esa columna · s = escala · r = giro (°)
// Las posiciones las acomodó Panchy con el editor de la maqueta (propuesta 5, dic 2026, ventana de 1091 px).
// En mobile la columna pasa sobre el título y los stickers van en fila, a 3/4 de su ancho base.
// m = ajuste mobile sobre esa fila (propuesta 5, dic 2026, 390 px): x, y = desplazamiento en px · s = escala · r = giro (°)
// holo = reflejo lila del brillo (stickers holográficos); el resto refleja blanco.

export const EXP_STICKERS = {
  racional: [
    { src: 'st-gc.svg', w: 138, x: 19, y: 137, s: 1.21, r: 9, m: { x: 141, y: 2, s: 1, r: 9 } },
    { src: 'st-r2.svg', w: 146, x: 62, y: 21, s: 1.33, r: -9, holo: true, m: { x: -82, y: -22, s: 1, r: -7 } },
    { src: 'st-gn.svg', w: 128, x: 79, y: 189, s: 1.3, r: -11, holo: true, m: { x: -17, y: 34, s: 1, r: -11 } }
  ],
  ulern: [
    { src: 'st-ul.png', w: 150, x: 42, y: 25, s: 1.29, r: 0, holo: true, m: { x: -10, y: -20, s: 1.09, r: -7 } },
    { src: 'st-uh.svg', w: 92, x: 31, y: 130, s: 1.46, r: -4, m: { x: -2, y: 43, s: 1, r: -4 } },
    { src: 'st-ue.svg', w: 88, x: 118, y: 142, s: 1.32, r: 8, m: { x: 12, y: 14, s: 1, r: 8 } }
  ],
  freelance: [
    { src: 'st-ai.png', w: 90, x: 13, y: 11, s: 1.21, r: -7, holo: true, m: { x: 0, y: 0, s: 1, r: -7 } },
    { src: 'st-ps.png', w: 90, x: 78, y: 129, s: 1.26, r: 5, holo: true, m: { x: 0, y: 0, s: 1, r: 5 } },
    { src: 'st-id.png', w: 86, x: 147, y: 75, s: 1.34, r: -4, holo: true, m: { x: 0, y: 0, s: 1, r: -4 } }
  ],
  cortexia: [
    { src: 'st-an.svg', w: 214, x: 4, y: 51, s: 1, r: -7, holo: true, m: { x: -7, y: 0, s: 0.75, r: -7 } },
    { src: 'st-cx.svg', w: 200, x: 26, y: 132, s: 1, r: 5, holo: true, m: { x: -11, y: -6, s: 1, r: 5 } }
  ]
};

// Educación: títulos a la izquierda, polaroid (se levanta pero no se despega) y escudo PUCV a la derecha
export const EDU_STICKERS = {
  polaroid: { src: 'polaroid.jpg', w: 150, x: 8, y: 6, s: 1, r: -5, m: { x: 86, y: -6, s: 0.9, r: -5 } },
  pucv: { src: 'st-pv.svg', w: 92, x: 128, y: -6, s: 1, r: 8, holo: true, m: { x: -124, y: -53, s: 1.61, r: 0 } }
};

// Herramientas: giro de cada sticker (todos con borde holográfico)
export const TOOL_ROT = { claude: -5, figma: 4, useberry: -3, mobbin: 6, github: -4, slack: -5, jira: 4, granola: -3, notion: 6, bigquery: -4 };
