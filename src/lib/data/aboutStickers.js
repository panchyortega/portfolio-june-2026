// Stickers de la página Sobre mí. Las imágenes viven en static/images/sobre-mi/.
//
// En web cada sticker va suelto en el espacio en blanco a la derecha del encabezado:
//   w = ancho base (px) · x, y = posición (px) dentro de esa zona · s = escala · r = giro (°)
// Las posiciones las acomodó Panchy con el editor de la maqueta (dic 2026, ventana de 1091 px).
// En mobile van en fila sobre el título, a su ancho base reducido, sin escala.
// holo = reflejo lila del brillo (stickers holográficos); el resto refleja blanco.

export const EXP_STICKERS = {
  racional: [
    { src: 'st-gc.svg', w: 124, x: 38, y: 20, s: 1.23, r: 9 },
    { src: 'st-r2.svg', w: 124, x: 274, y: 11, s: 1.41, r: 2, holo: true },
    { src: 'st-gn.svg', w: 124, x: 110, y: 76, s: 1.19, r: -11, holo: true }
  ],
  ulern: [
    { src: 'st-ul.png', w: 112, x: 7, y: 45, s: 1.65, r: -7, holo: true },
    { src: 'st-uh.svg', w: 84, x: 181, y: 57, s: 1.44, r: -4 },
    { src: 'st-ue.svg', w: 84, x: 305, y: 35, s: 1.16, r: 8 }
  ],
  freelance: [
    { src: 'st-ai.png', w: 84, x: 63, y: 39, s: 1.36, r: -7, holo: true },
    { src: 'st-ps.png', w: 84, x: 203, y: 69, s: 1.34, r: 5, holo: true },
    { src: 'st-id.png', w: 84, x: 283, y: 35, s: 1.29, r: -4, holo: true }
  ],
  cortexia: [
    { src: 'st-an.svg', w: 124, x: 39, y: 54, s: 1.75, r: -7, holo: true },
    { src: 'st-cx.svg', w: 124, x: 186, y: 116, s: 1.96, r: 5, holo: true }
  ]
};

// Educación: la polaroid (se levanta pero no se despega) y el escudo de la PUCV
export const EDU_STICKERS = {
  polaroid: { src: 'polaroid.jpg', w: 170, x: 52, y: 26, s: 1.09, r: -5 },
  pucv: { src: 'st-pv.svg', w: 96, x: 222, y: 13, s: 1.39, r: 8, holo: true }
};

// Herramientas: giro de cada sticker (todos con borde holográfico)
export const TOOL_ROT = { claude: -5, figma: 4, useberry: -3, mobbin: 6, github: -4, slack: -5, jira: 4, granola: -3, notion: 6, bigquery: -4 };
