// Stickers y fotos de la página Sobre mí. Las imágenes viven en static/images/sobre-mi/.
//
// Experiencia y educación tienen dos columnas: los stickers a la izquierda y el texto a la derecha.
// En web cada sticker va suelto en la columna izquierda (≈ 1/3 del ancho):
//   w = ancho base (px) · x, y = posición (px) dentro de esa columna · s = escala · r = giro (°)
// Las posiciones las acomodó Panchy con el editor de la maqueta (propuesta 7, dic 2026, ventana de 1091 px).
//
// En mobile los stickers van a la derecha del título de cada experiencia, a 3/4 de su ancho base:
//   m = { x, y } posición (px) en la capa de stickers, que parte en el borde de arriba de la experiencia
//   (el título queda debajo, así que los stickers lo acompañan al costado), s = escala, r = giro (°).
// Acomodado por Panchy en la maqueta a 390 px. Si en un celular más angosto no caben, la capa entera
// se achica en proporción (ver encajarStickers en sobre-mi/+page.svelte).
// holo = reflejo lila del brillo (stickers holográficos); el resto refleja blanco.

export const EXP_STICKERS = {
  racional: [
    { src: 'st-gc.svg', w: 138, x: 23, y: 75, s: 1.1, r: 9, m: { x: 246, y: -2, s: 0.75, r: 9 } },
    { src: 'st-r2.svg', w: 146, x: 113, y: -12, s: 1.14, r: 0, holo: true, m: { x: 188, y: 33, s: 0.65, r: 0 } },
    { src: 'st-gn.svg', w: 128, x: 71, y: 130, s: 1.1, r: -11, holo: true, m: { x: 283, y: 31, s: 0.75, r: -11 } }
  ],
  ulern: [
    { src: 'st-ul.png', w: 150, x: 109, y: 9, s: 1.25, r: 0, holo: true, m: { x: 175, y: -2, s: 0.91, r: 0 } },
    { src: 'st-uh.svg', w: 92, x: 28, y: 90, s: 1.32, r: -4, m: { x: 233, y: 35, s: 0.92, r: -4 } },
    { src: 'st-ue.svg', w: 88, x: 117, y: 107, s: 1.21, r: 8, m: { x: 292, y: 29, s: 0.78, r: 8 } }
  ],
  freelance: [
    { src: 'st-ai.png', w: 90, x: 26, y: 6, s: 1.15, r: -7, holo: true, m: { x: 202, y: 15, s: 0.75, r: -7 } },
    { src: 'st-ps.png', w: 90, x: 120, y: 92, s: 1.15, r: 5, holo: true, m: { x: 245, y: -6, s: 0.75, r: 5 } },
    { src: 'st-id.png', w: 86, x: 179, y: 33, s: 1.15, r: -4, holo: true, m: { x: 282, y: 20, s: 0.75, r: -4 } }
  ],
  cortexia: [
    { src: 'st-an.svg', w: 214, x: 45, y: 41, s: 1, r: -7, holo: true, m: { x: 195, y: -7, s: 0.6, r: -7 } },
    { src: 'st-cx.svg', w: 200, x: 63, y: 124, s: 1, r: 5, holo: true, m: { x: 186, y: 55, s: 0.83, r: 5 } }
  ]
};

// Educación: mismo layout que experiencia. Polaroid (se levanta pero no se despega) y escudo PUCV.
// En mobile van sobre los títulos: h = alto (px) que ocupa la capa de stickers antes del primer título.
export const EDU_STICKERS = {
  polaroid: { src: 'polaroid.jpg', w: 170, mw: 128, x: 90, y: 48, s: 1, r: -5, m: { x: 173, y: -9, s: 0.85, r: -5 } },
  pucv: { src: 'st-pv.svg', w: 104, mw: 78, x: 8, y: 17, s: 1.31, r: 8, holo: true, m: { x: 70, y: 45, s: 1.61, r: 8 } }
};
export const EDU_MOBILE_H = 171;

// Herramientas: giro de cada sticker (todos con borde holográfico)
export const TOOL_ROT = { claude: -5, figma: 4, useberry: -3, mobbin: 6, github: -4, slack: -5, jira: 4, granola: -3, notion: 6, bigquery: -4 };

// Pila de polaroids del encabezado (static/images/sobre-mi/fotos/). Van de abajo hacia arriba: la última es la
// primera que se ve. Todas centradas en el mismo punto, con un desfase (dx, dy) y un giro chico.
// w = ancho (px, en una pila de 432 px de ancho) · ar = proporción de la foto · pos = encuadre (object-position)
// Sin pie de foto (Panchy, dic 2026): los textos alternativos están en about.js / about.en.js (fotos), en el mismo orden.
export const PHOTO_STACK = [
  { src: 'playa-antofa.jpg', dx: -4, dy: -2, w: 302, r: -3, ar: '4/3', pos: '50% 50%' },
  { src: 'halloween.jpg', dx: 4, dy: 4, w: 250, r: 3, ar: '4/5', pos: '50% 25%' },
  { src: 'cafecito.jpg', dx: -6, dy: 4, w: 250, r: -7, ar: '4/5', pos: '50% 55%' },
  { src: 'atacama.jpg', dx: -2, dy: 8, w: 302, r: 4, ar: '4/3', pos: '36% 50%' },
  { src: 'museo.jpg', dx: -5, dy: -3, w: 240, r: -4, ar: '2/3', pos: '50% 50%' },
  { src: 'comida-coreana.jpg', dx: 6, dy: 6, w: 250, r: 6, ar: '4/5', pos: '50% 50%' },
  { src: 'matri.jpg', dx: 2, dy: -2, w: 250, r: -4, ar: '4/5', pos: '50% 42%' },
  { src: 'matcha.jpg', dx: 8, dy: -4, w: 250, r: 5, ar: '4/5', pos: '50% 72%' },
  { src: 'yo.jpg', dx: 0, dy: 0, w: 232, r: -3, ar: '720/1126', pos: '50% 50%' }
];
