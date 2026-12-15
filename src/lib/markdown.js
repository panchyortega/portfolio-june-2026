import { marked } from 'marked';
import { videoMarkup } from './videoFrame.js';
import { lucideSvg, hasLucideIcon } from './lucideSvg.js';
import imageSizes from 'virtual:image-sizes';

/**
 * Bloques contenedores en markdown (mismas clases que Columns y DataCard):
 *
 *   ::::columnas 3        (2, 3 o 4; por defecto 2)
 *   :::tarjeta search     (ícono Lucide opcional, en kebab-case; ver lucideSvg.js)
 *   :::tarjeta dato       (card de resultado: #### con el número grande + texto en gris)
 *   cualquier markdown
 *   :::
 *   ::::
 *
 *   :::flujo              (esquema de pasos; ver flujoHtml)
 *   Etiqueta opcional
 *   - Paso 1
 *   - **Paso destacado**
 *   ↓
 *   - Otra fila
 *   Pie opcional
 *   :::
 *
 *   :::anotada /images/…/pantalla.png | Texto alternativo   (imagen con anotaciones; ver anotadaHtml)
 *   izq 16 18 | Etiqueta        (lado, x e y en % de la imagen, y el texto)
 *   der 74 41 | Otra etiqueta
 *   pie | Pie de figura opcional
 *   :::
 *
 *   :::titulo 01. Problema            (título de sección; ver tituloHtml)
 *   Título largo y conversacional
 *   :::
 *   :::titulo solo-indice 01. Problema  (la etiqueta se oculta en el contenido, sigue en el índice)
 *
 *   :::figura             (imagen, video o placeholder + texto libre debajo = pie de figura)
 *   ![alt](ruta)
 *   **Título** y cualquier markdown
 *   :::
 *
 * El contenedor externo usa más ":" que los internos (4 vs 3) para poder anidarse.
 */
marked.use({
  extensions: [
    {
      name: 'titulo',
      level: 'block',
      start(src) {
        return src.match(/^:{3,}titulo/m)?.index;
      },
      tokenizer(src) {
        const m = /^(:{3,})titulo(?:[ \t]+(solo-indice))?[ \t]+([^\n]+)\n([\s\S]*?)\n\1[ \t]*(?:\n|$)/.exec(src);
        if (!m) return;
        return {
          type: 'titulo',
          raw: m[0],
          label: m[3].trim(),
          showLabel: !m[2],
          tokens: this.lexer.inlineTokens(m[4].trim())
        };
      },
      renderer(token) {
        return tituloHtml(token.label, this.parser.parseInline(token.tokens), token.showLabel);
      }
    },
    {
      name: 'anotada',
      level: 'block',
      start(src) {
        return src.match(/^:{3,}anotada/m)?.index;
      },
      tokenizer(src) {
        const m = /^(:{3,})anotada[ \t]+(\S+)(?:[ \t]*\|[ \t]*([^\n]*))?[ \t]*\n([\s\S]*?)\n\1[ \t]*(?:\n|$)/.exec(src);
        if (!m) return;
        return { type: 'anotada', raw: m[0], src: m[2], alt: (m[3] || '').trim(), body: m[4] };
      },
      renderer(token) {
        return annotadaHtml(token);
      }
    },
    {
      name: 'bloque',
      level: 'block',
      start(src) {
        return src.match(/^:{3,}(?:columnas|tarjeta|item|figura|flujo)/m)?.index;
      },
      tokenizer(src) {
        const m = /^(:{3,})(columnas|tarjeta|item|figura|flujo)[ \t]*([\w-]+)?[ \t]*(\n[\s\S]*?)?\n\1[ \t]*(?:\n|$)/.exec(src);
        if (!m) return;
        const cols = Math.min(4, Math.max(2, Number(m[3]) || 2));
        const icon = (m[2] === 'tarjeta' || m[2] === 'item') && hasLucideIcon(m[3]) ? m[3] : undefined;
        const stat = m[2] === 'tarjeta' && m[3] === 'dato';
        return {
          stat,
          type: 'bloque',
          raw: m[0],
          kind: m[2],
          cols,
          icon,
          tokens: this.lexer.blockTokens((m[4] || '').trim())
        };
      },
      renderer(token) {
        if (token.kind === 'flujo') return flujoHtml(token.tokens, this.parser);
        const inner = this.parser.parse(token.tokens);
        if (token.kind === 'figura') {
          // Imagen, video o placeholder + un slot de texto libre debajo (pie de figura)
          return figuraHtml(inner);
        }
        if (token.kind === 'columnas') {
          return `<div class="columns-wrap"><div class="columns columns-${token.cols}">${inner}</div></div>`;
        }
        // Texto de tarjeta e item: estilos de card (interlineado más apretado)
        const asCardText = (html) => html
          .replace(/<p class="type-body">/g, '<p class="type-card">')
          .replace(/<small>/g, '<small class="type-card-small">');
        if (token.kind === 'item') {
          // ListItem: ícono a la izquierda, título y bajada al costado (mismo HTML que ListItem.svelte)
          const itemIcon = token.icon
            ? `<span class="icon icon-lg list-item-icon" aria-hidden="true">${lucideSvg(token.icon)}</span>`
            : '';
          return `<div class="list-item">${itemIcon}<div class="list-item-text">${asCardText(inner)}</div></div>`;
        }
        // Mismo contenedor que Icon.svelte (tamaño lg)
        const icon = token.icon
          ? `<span class="icon icon-lg data-card-icon" aria-hidden="true">${lucideSvg(token.icon)}</span>`
          : '';
        // Título en negrita + bajada <small> van juntos en un div con gap propio (más chico que el de la tarjeta)
        const grouped = inner.replace(
          /(<p[^>]*><strong>[^<]*<\/strong><\/p>\s*)(<p[^>]*><small>[\s\S]*?<\/small><\/p>)/g,
          '<div class="data-card-text">$1$2</div>'
        );
        // Dentro de la card el texto usa los estilos de card (interlineado más apretado)
        const cardText = asCardText(grouped);
        if (token.stat) {
          // Card de resultado: el número (####) sube a tamaño h2 y el texto va en gris (blocks.css)
          return `<div class="data-card data-card-stat">${cardText.replace(/<h4([^>]*) class="type-h3"/, '<h4$1 class="type-h2"')}</div>`;
        }
        return `<div class="data-card">${icon}${cardText}</div>`;
      }
    }
  ]
});

/**
 * Esquema de flujo hecho con HTML + CSS (sin coordenadas fijas: se adapta al
 * ancho y a la cantidad de pasos). Estilos en blocks.css (.flow-*).
 *
 *   :::flujo
 *   Etiqueta (párrafo antes de la primera lista, opcional)
 *   - Paso A          ← cada lista es una fila; sus ítems van en línea con →
 *   - Paso B
 *   - Paso C
 *
 *   ↓                 ← separa una fila de la siguiente (sin esto, Markdown junta las listas)
 *
 *   - Paso D
 *   - **Paso E**      ← ítem entero en negrita = paso destacado
 *
 *   Pie (párrafos después de la última lista, opcional)
 *   :::
 *
 * Entre filas: si la de arriba tiene varios pasos, todos convergen con una
 * línea punteada hacia la de abajo (se puede llegar desde cualquiera); si
 * tiene uno solo, es una flecha normal. En pantallas angostas las filas de
 * varios pasos se apilan en vertical y la línea punteada pasa al costado.
 */
function flujoHtml(tokens, parser) {
  const firstList = tokens.findIndex((t) => t.type === 'list');
  if (firstList === -1) return parser.parse(tokens);
  let lastList = firstList;
  tokens.forEach((t, i) => { if (t.type === 'list') lastList = i; });

  const label = parser.parse(tokens.slice(0, firstList).filter((t) => t.type !== 'space'));
  const caption = parser.parse(tokens.slice(lastList + 1).filter((t) => t.type !== 'space'));
  const rows = tokens.slice(firstList, lastList + 1).filter((t) => t.type === 'list');

  const step = (item) => {
    const text = item.text.trim();
    const accent = /^\*\*[\s\S]+\*\*$/.test(text);
    const html = marked.parseInline(accent ? text.slice(2, -2) : text);
    return { html, accent };
  };

  const arrowRight = `<span class="icon icon-sm flow-arrow" aria-hidden="true">${lucideSvg('arrow-right')}</span>`;

  const body = rows.map((list, r) => {
    const steps = list.items.map(step);
    const isLast = r === rows.length - 1;
    const branch = steps.length > 1 && !isLast;
    let out;
    if (steps.length === 1) {
      const s = steps[0];
      out = `<div class="flow-step type-card-small${s.accent ? ' is-accent' : ''}">${s.html}</div>`;
    } else {
      // Grilla: paso, flecha, paso, flecha… La posición sale del orden, no de medidas.
      const cells = steps.map((s, i) => {
        const pos = i * 2 + 1;
        let html = `<div class="flow-step type-card-small${s.accent ? ' is-accent' : ''}" style="--pos: ${pos}">${s.html}</div>`;
        if (i < steps.length - 1) html += `<span class="flow-gap" style="--pos: ${pos + 1}">${arrowRight}</span>`;
        if (branch) {
          const where = i === 0 ? ' is-first' : i === steps.length - 1 ? ' is-last' : '';
          html += `<span class="flow-tick${where}" style="--pos: ${pos}"></span>`;
          if (i < steps.length - 1) html += `<span class="flow-tick is-gap" style="--pos: ${pos + 1}"></span>`;
        }
        return html;
      }).join('');
      out = `<div class="flow-row${branch ? ' has-branch' : ''}" style="--gaps: ${steps.length - 1}">${cells}</div>`;
    }
    if (!isLast) {
      out += branch
        ? `<div class="flow-join is-branch" aria-hidden="true"><span class="flow-join-line"></span><span class="icon icon-sm">${lucideSvg('chevron-down')}</span></div>`
        : `<div class="flow-join" aria-hidden="true"><span class="icon icon-sm">${lucideSvg('arrow-down')}</span></div>`;
    }
    return out;
  }).join('');

  const top = label ? `<div class="flow-label">${label.replace(/<p class="type-body">/g, '<p class="type-small">')}</div>` : '';
  const figure = `<figure class="flow"><div class="flow-box">${top}<div class="flow-body">${body}</div></div></figure>`;
  return withCaption(figure, caption.replace(/<p class="type-body">/g, '<p class="type-small">').trim(), true);
}

/**
 * Imagen con anotaciones (:::anotada). Estilos en blocks.css (.annot-*) y
 * comportamiento táctil en annotations.js.
 *
 *   :::anotada /images/proyectos/x/pantalla.png | Texto alternativo
 *   izq 16 18 | Resumen del programa
 *   der 74 41 | Recompensa obtenida
 *   :::
 *
 * La imagen es la pantalla ya recortada (sin fondo); el marco es siempre 3:2.
 * Cada línea: lado (izq|der), x e y del punto en % de la imagen, y el texto.
 * Una línea `pie | texto` agrega un pie de figura (como el "título" de una imagen).
 * Desde 560px de ancho las etiquetas se ven a los lados; bajo eso quedan solo
 * los puntos, que se tocan para abrir su etiqueta (todo dentro del marco).
 */
let currentLang = 'es'; // idioma de la página que se está renderizando (lo fija renderMarkdown)
// Textos accesibles que emite el markdown (aria-label de controles)
const A11Y = {
  es: { anotada: 'Imagen con anotaciones', imagen: 'Imagen', zoomHelp: 'Usa scroll o los controles para hacer zoom, arrastra para mover.', alejar: 'Alejar', acercar: 'Acercar', restablecer: 'Restablecer' },
  en: { anotada: 'Annotated image', imagen: 'Image', zoomHelp: 'Scroll or use the controls to zoom, drag to move.', alejar: 'Zoom out', acercar: 'Zoom in', restablecer: 'Reset' }
};
const a11y = (k) => A11Y[currentLang]?.[k] ?? A11Y.es[k];
let currentBase = ''; // base path de la página que se está renderizando (lo fija renderMarkdown)
const ANNOT_FRAME = 3 / 2; // proporción fija del marco
const ANNOT_PHONE_H = 82.8; // alto de la imagen, en % del alto del marco

function annotadaHtml(token) {
  const raw = token.src;
  const href = raw.startsWith('/') ? currentBase + raw : raw;
  const alt = escapeHtml(token.alt);
  const size = imageSizes[raw.split(/[?#]/)[0]];
  const aspect = size ? size[0] / size[1] : 0.4623;
  const pw = +(ANNOT_PHONE_H * aspect / ANNOT_FRAME).toFixed(2); // ancho de la imagen, % del marco
  const px = +((100 - pw) / 2).toFixed(2);
  const pt = +((100 - ANNOT_PHONE_H) / 2).toFixed(2);
  const imgSize = size ? ` width="${size[0]}" height="${size[1]}"` : '';

  const notes = token.body
    .split('\n')
    .map((line) => /^\s*(izq|der)\s+([\d.]+)\s+([\d.]+)\s*\|\s*(.+?)\s*$/.exec(line))
    .filter(Boolean)
    .map(([, side, x, y, text]) => {
      const label = escapeHtml(text);
      return (
        `<div class="annot-a ${side === 'izq' ? 'is-left' : 'is-right'}" style="--x: ${x}; --y: ${y}">` +
          `<span class="annot-label">${label}</span>` +
          `<span class="annot-line"></span>` +
          `<button class="annot-pin" type="button" aria-expanded="false" aria-label="${label}"></button>` +
        `</div>`
      );
    })
    .join('');

  const caption = /^\s*pie\s*\|\s*(.+?)\s*$/m.exec(token.body)?.[1];

  const figure = (
    `<figure class="content-image">` +
      `<div class="annot" role="group" aria-label="${a11y('anotada')}${alt ? ': ' + alt : ''}">` +
        `<div class="annot-frame zoom-image" data-fixed-ratio style="aspect-ratio: 3 / 2">` +
          `<div class="zoom-dots"></div>` +
          `<div class="zoom-canvas">` +
            `<div class="annot-stage" style="--px: ${px}; --pw: ${pw}; --pt: ${pt}; --ph: ${ANNOT_PHONE_H}">` +
              `<img class="annot-img" src="${href}" alt="${alt}"${imgSize} loading="lazy" />` +
              notes +
            `</div>` +
          `</div>` +
          `<span class="zoom-level">100%</span>` +
          `<div class="zoom-controls">` +
            `<button type="button" data-act="out" aria-label="${a11y('alejar')}">${lucideSvg('minus')}</button>` +
            `<button type="button" data-act="in" aria-label="${a11y('acercar')}">${lucideSvg('plus')}</button>` +
            `<button type="button" data-act="reset" aria-label="${a11y('restablecer')}">${lucideSvg('rotate-ccw')}</button>` +
          `</div>` +
        `</div>` +
      `</div>` +
    `</figure>`
  );
  return withCaption(figure, caption ? inlineCaption(caption) : '');
}

/**
 * Pie de figura: agrega un <figcaption> al final de un <figure>.
 * @param {string} figure  HTML de un <figure>…</figure>
 * @param {string} html    contenido ya renderizado del pie
 * @param {boolean} slot   true = slot de texto libre (alineado a la izquierda, estilo small)
 */
function withCaption(figure, html, slot = false) {
  if (!html) return figure;
  const cls = slot ? 'content-caption content-caption-slot' : 'content-caption';
  return figure.replace(/<\/figure>\s*$/, `<figcaption class="${cls}">${html}</figcaption></figure>`);
}

/** Pie de una imagen/video/placeholder escrito como "título" del markdown: admite negrita, cursiva y links. */
function inlineCaption(title = '') {
  return title ? marked.parseInline(title) : '';
}

/**
 * Cuerpo de :::figura. El primer elemento es el medio (imagen, video o
 * placeholder); todo lo demás es el slot de texto libre del pie.
 */
function figuraHtml(inner) {
  const m =
    /^\s*(<figure[\s\S]*?<\/figure>)\s*([\s\S]*)$/.exec(inner) ||
    /^\s*(<div class="img-placeholder[^>]*>[\s\S]*?<\/div>)\s*([\s\S]*)$/.exec(inner);
  if (!m) return inner;
  let [, media, rest] = m;
  if (!media.startsWith('<figure')) {
    media = `<figure class="content-placeholder">${media}</figure>`;
  }
  // El texto del pie usa el estilo small, no el de lectura larga
  rest = rest.replace(/<p class="type-body">/g, '<p class="type-small">').trim();
  return withCaption(media, rest, true);
}

/**
 * Título de sección en dos partes (mismo HTML que SectionTitle.svelte; estilos en blocks.css):
 * - Etiqueta corta ("01. Problema"): es el <h2>, lleva el id y es lo único que
 *   aparece en el índice. Con `solo-indice` se oculta a la vista (queda para
 *   lectores de pantalla), pero el índice la sigue mostrando.
 * - Título largo y conversacional: un párrafo con estilo h2, fuera del índice.
 */
export function tituloHtml(label, title, showLabel = true) {
  const hidden = showLabel ? '' : ' is-hidden';
  return (
    `<div class="section-title" id="${slugify(label)}">` +
      `<h2 class="section-title-label type-body-lg${hidden}">${escapeHtml(label)}</h2>` +
      `<p class="section-title-text type-h2">${title}</p>` +
    `</div>`
  );
}

export function slugify(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function escapeHtml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Estima el tiempo de lectura de un proyecto como rango (~200 palabras/min
 * + el tiempo de mirar imágenes y videos, como Medium: 12 s la primera y
 * 1 s menos cada una, con un piso de 3 s).
 * - Mínimo (escanear): título, bajada, títulos de sección (etiqueta y título
 *   largo de :::titulo, ## / ### / ####) y pies de figura, más las imágenes.
 * - Máximo (leer todo): todo el texto visible (sin rutas, textos
 *   alternativos ni sintaxis de bloques), más las imágenes.
 * Si ambos dan lo mismo, muestra un solo número.
 * @param {string} md - contenido markdown
 * @param {{ title?: string, desc?: string }} [opts] - título y bajada del proyecto
 * @param {'es'|'en'} [lang] - idioma del texto ("min de lectura" / "min read")
 * @returns {string} ej: "2–4 min de lectura"
 */
export function readingTime(md, { title = '', desc = '' } = {}, lang = 'es') {
  // Los comentarios HTML (huecos pendientes) no se ven, así que no cuentan
  const src = (md || '').replace(/<!--[\s\S]*?-->/g, '');
  // Solo cuentan palabras de verdad (no flechas, viñetas ni símbolos sueltos)
  const count = (text) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

  // Imágenes y videos (incluye imágenes anotadas)
  const media = (src.match(/!\[[^\]]*\]\([^)]*\)/g) || []).length + (src.match(/^:{3,}anotada/gm) || []).length;
  let mediaSeconds = 0;
  for (let i = 0; i < media; i++) mediaSeconds += Math.max(3, 12 - i);

  // Pies de figura
  const captions = [];
  for (const m of src.matchAll(/!\[[^\]]*\]\([^)\s]+\s+"([^"]*)"\)/g)) {
    captions.push(m[1].replace(/^\d+(?:\.\d+)?\s*\/\s*\d+(?:\.\d+)?\s*\|?/, '')); // sin la proporción de los placeholders
  }
  for (const m of src.matchAll(/^pie\s*\|\s*(.+)$/gm)) captions.push(m[1]);
  for (const m of src.matchAll(/^(:{3,})figura[ \t]*\n[^\n]*\n([\s\S]*?)\n\1[ \t]*$/gm)) captions.push(m[2]);
  for (const m of src.matchAll(/^(:{3,})flujo[ \t]*\n([\s\S]*?)\n\1[ \t]*$/gm)) {
    // Etiqueta de arriba y pie del esquema: lo que no es lista ni ↓
    captions.push(m[2].split('\n').filter((l) => !/^\s*(?:[-*]\s|↓)/.test(l)).join(' '));
  }

  // Títulos
  const headings = [];
  for (const m of src.matchAll(/^(:{3,})titulo(?:[ \t]+solo-indice)?[ \t]+([^\n]+)\n([\s\S]*?)\n\1[ \t]*$/gm)) {
    headings.push(m[2], m[3]);
  }
  for (const m of src.matchAll(/^#{2,4}[ \t]+(.+)$/gm)) headings.push(m[1]);

  // Texto visible completo
  const visible = src
    .replace(/^(:{3,})titulo(?:[ \t]+solo-indice)?[ \t]+([^\n]+)$/gm, '$2') // etiqueta del título
    .replace(/!\[[^\]]*\]\([^)\s]+(?:\s+"([^"]*)")?\)/g, ' $1 ')                // imagen → solo su pie
    .replace(/^(?:izq|der)\s+[\d.]+\s+[\d.]+\s*\|/gm, '')                   // anotaciones → solo su texto
    .replace(/^pie\s*\|/gm, '')
    .replace(/^:{3,}.*$/gm, '')                                              // aperturas y cierres de bloques
    .replace(/^```.*$/gm, '')
    .replace(/<[^>]+>/g, ' ');                                               // etiquetas HTML (<small>…)

  const minutes = (text) => Math.max(1, Math.round(count(text) / 200 + mediaSeconds / 60));
  const min = minutes([title, desc, ...headings, ...captions].join(' '));
  const max = minutes([title, desc, visible].join(' '));
  const suffix = lang === 'en' ? 'min read' : 'min de lectura';
  return min >= max ? `${max} ${suffix}` : `${min}–${max} ${suffix}`;
}

/**
 * Renderiza markdown a HTML y extrae la tabla de contenidos.
 * - Agrega id a h2/h3 para la TOC.
 * - Las imágenes salen envueltas en un <figure> con botón (para zoom + a11y).
 * - Los bloques ```mermaid salen como <pre class="mermaid"> para render en cliente.
 * - Antepone `base` a las rutas de imagen que empiezan con "/".
 *
 * @param {string} md
 * @param {{ base?: string, lang?: 'es'|'en' }} [opts]
 */
export function renderMarkdown(md, { base = '', lang = 'es' } = {}) {
  currentLang = lang;
  if (!md) return { html: '', toc: [] };
  currentBase = base;

  const tokens = marked.lexer(md);
  // Los :::titulo entran al índice solo con su etiqueta corta (nivel h2)
  const toc = tokens
    .filter((t) => t.type === 'titulo' || (t.type === 'heading' && (t.depth === 2 || t.depth === 3)))
    .map((t) => t.type === 'titulo'
      ? { text: t.label, id: slugify(t.label), depth: 2 }
      : { text: t.text, id: slugify(t.text), depth: t.depth });

  const renderer = new marked.Renderer();
  const originalParagraph = renderer.paragraph.bind(renderer);
  const originalHeading = renderer.heading.bind(renderer);
  const originalCode = renderer.code.bind(renderer);

  function renderImage(token) {
    const raw = token.href || '';
    const href = raw.startsWith('/') ? base + raw : raw;
    const alt = escapeHtml(token.text || '');
    // Tamaño real (calculado al hacer build): el marco nace con la proporción
    // correcta y la imagen no se deforma ni salta mientras carga.
    const size = imageSizes[raw.split(/[?#]/)[0]];
    const frameStyle = size ? ` style="aspect-ratio: ${size[0]} / ${size[1]}"` : '';
    const imgSize = size ? ` width="${size[0]}" height="${size[1]}"` : '';
    const figure = (
      `<figure class="content-image">` +
        `<div class="zoom-image"${frameStyle} role="group" aria-label="${a11y('imagen')}${alt ? ': ' + alt : ''}. ${a11y('zoomHelp')}">` +
          `<div class="zoom-dots"></div>` +
          `<div class="zoom-canvas">` +
            `<img src="${href}" alt="${alt}"${imgSize} loading="lazy" />` +
          `</div>` +
          `<span class="zoom-level">100%</span>` +
          `<div class="zoom-controls">` +
            `<button type="button" data-act="out" aria-label="${a11y('alejar')}">${lucideSvg('minus')}</button>` +
            `<button type="button" data-act="in" aria-label="${a11y('acercar')}">${lucideSvg('plus')}</button>` +
            `<button type="button" data-act="reset" aria-label="${a11y('restablecer')}">${lucideSvg('rotate-ccw')}</button>` +
          `</div>` +
        `</div>` +
      `</figure>`
    );
    return withCaption(figure, inlineCaption(token.title));
  }

  // Videos: mismo ![alt](ruta "caption") pero con extensión de video.
  // Marco propio (no el de las imágenes); el comportamiento vive en videoFrame.js.
  const VIDEO_RE = /\.(mp4|webm|mov|m4v)(?:[?#].*)?$/i;

  function renderVideo(token) {
    const raw = token.href || '';
    const src = raw.startsWith('/') ? base + raw : raw;
    return withCaption(videoMarkup({ src, alt: token.text || '', lang: currentLang }), inlineCaption(token.title));
  }

  // ![texto](placeholder), ![texto](placeholder "4/3"), ![texto](placeholder "Pie")
  // o ![texto](placeholder "4/3 | Pie"). Con pie, el placeholder muestra su slot de texto.
  const RATIO_RE = /^(\d+(?:\.\d+)?\s*\/\s*\d+(?:\.\d+)?)(?:\s*\|\s*([\s\S]*))?$/;

  function renderPlaceholder(token) {
    const m = RATIO_RE.exec((token.title || '').trim());
    const ratio = m ? m[1] : '16/9';
    const caption = m ? m[2] || '' : token.title || '';
    const box = `<div class="img-placeholder in-content" style="aspect-ratio: ${ratio}">${escapeHtml(token.text || '')}</div>`;
    return caption
      ? withCaption(`<figure class="content-placeholder">${box}</figure>`, inlineCaption(caption))
      : box;
  }

  function renderMedia(token) {
    if ((token.href || '').trim() === 'placeholder') return renderPlaceholder(token);
    return VIDEO_RE.test(token.href || '') ? renderVideo(token) : renderImage(token);
  }

  renderer.image = renderMedia;

  // Bloques ```mermaid → <pre class="mermaid"> para render en cliente.
  // El resto de los bloques de código se renderizan normal.
  renderer.code = function (token) {
    if (token.lang === 'mermaid') {
      return `<pre class="mermaid">${escapeHtml(token.text)}</pre>`;
    }
    return originalCode(token);
  };

  // Si un párrafo es solo una imagen, renderiza el figure sin <p> (figure en p es inválido).
  renderer.paragraph = function (token) {
    if (token.tokens && token.tokens.length === 1 && token.tokens[0].type === 'image') {
      return renderMedia(token.tokens[0]);
    }
    // Clase tipográfica global: el estilo vive en semantics.css, no en .prose
    return originalParagraph(token).replace(/^<p>/, '<p class="type-body">');
  };

  // Cada nivel usa su clase tipográfica global (semantics.css). h4 solo se usa
  // dentro de tarjetas y toma el estilo de h3.
  const HEADING_CLASS = { 2: 'type-h2', 3: 'type-h3', 4: 'type-h3' };

  renderer.heading = function (token) {
    const html = originalHeading(token);
    const cls = HEADING_CLASS[token.depth];
    const id = token.depth === 2 || token.depth === 3 ? ` id="${slugify(token.text)}"` : '';
    return cls ? html.replace(/^<h([234])/, `<h$1${id} class="${cls}"`) : html;
  };

  const html = marked.parse(md, { renderer });
  return { html, toc };
}
