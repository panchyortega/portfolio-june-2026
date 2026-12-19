# AGENTS.md

Contexto para agentes de IA que trabajen en este repo. Es el portafolio
personal de Francisca Ortega (product designer). Lee esto antes de hacer cambios.

## Acceso al repo

Para editar el repo (clonar, commitear, pushear, abrir PRs) **no hace falta un
token**. En las sesiones de Claude se adjunta con la integración de GitHub
conectada a la cuenta de Panchy:

1. Adjuntar el repo con acceso `push` (herramienta `add_repo`) y clonarlo.
2. Si falla por permisos, pedirle a Panchy que reconecte GitHub en
   Configuración → Conectores, o que habilite este repo para su organización.
3. Solo si la integración no está disponible, pedirle un Personal Access Token
   fine-grained limitado a `panchyortega/portfolio-june-2026`, con
   **Contents** y **Workflows** en Read and write (Workflows es necesario para
   tocar `.github/workflows/`), expiración corta, y recordarle revocarlo al
   terminar.

Nunca pidas ni pegues tokens en el chat si la integración funciona.

## Stack

- **SvelteKit** con **Svelte 5** (usa runes: `$props`, `$state`, `$derived`, `$effect`; NO la API vieja `export let`).
- **adapter-static**: el sitio se prerenderiza a HTML estático. No hay servidor.
- Estilos en **CSS plano con custom properties** (tokens). No hay Tailwind ni preprocesador.
- Íconos: **@lucide/svelte** (componentes, no fuente web).
- Markdown de contenido: **marked**.
- Se publica en **GitHub Pages** bajo el base path `/{nombre-del-repo}` (hoy `/portfolio-june-2026`). En el deploy, `BASE_PATH` sale del nombre del repo, así que renombrarlo no rompe el sitio (cambia la URL).

## Comandos

```bash
npm install        # instalar
npm run dev        # desarrollo local
npm run build      # build de producción (genera build/) — corre esto para verificar antes de commitear
npm run preview    # previsualizar el build
```

Verifica SIEMPRE que `npm run build` pase antes de commitear. El prerender es **estricto**: si un `<a>` apunta a una ruta que no existe, el build falla.

## Arquitectura de tokens (lo más importante)

Tres capas, en este orden estricto:

1. `src/styles/primitives.css` — valores crudos (`--neutral-500`, `--primary-600`, `--size-lg`, `--space-16`...). **Nunca se usan directo en componentes**, salvo tipografía.
2. `src/styles/semantics.css` — tokens por contexto que referencian primitivos (`--bg-accent`, `--text-primary`, `--border-error`...). **Esto es lo que usan los componentes.**
3. Componentes — su `<style>` usa solo tokens semánticos para color/radius, y primitivos solo para tipografía.

Reglas:
- Nunca pongas un color hex ni un primitivo de color directo en un componente. Usa el semántico.
- Si falta un semántico para tu caso, agrégalo en `semantics.css`, no improvises en el componente.
- El **modo oscuro** funciona remapeando semánticos bajo `:root[data-theme='dark']` en `semantics.css`. No toca componentes. Si agregas un semántico de color nuevo, considera su versión oscura.
- Las clases de tipografía compuestas (`.type-h1`, `.type-body`, etc.) son globales y viven en `semantics.css`. Úsalas en vez de redefinir font-size/weight. El markdown de los proyectos ya sale con ellas (`markdown.js` agrega `.type-h2`, `.type-h3`, `.type-body`, y `.type-card` / `.type-card-small` dentro de las tarjetas): no redefinas tipografía en `.prose`.
- **Íconos**: siempre con `<Icon icon={NombreLucide} size="sm|md|lg" />` (nunca `<Lucide size={n}>` suelto). Es un contenedor fijo (`--icon-size-*`, que salen de `--space-*`) que el ícono llena sin deformarse; cada tamaño trae su grosor (`--icon-stroke-*`, en px reales). sm: junto a texto pequeño · md: botones y nav · lg: cards. El color lo define el contexto con `--icon-color: var(--icon-*)` junto al `color` del texto (incluye hover/active/disabled). En HTML del markdown: `<span class="icon icon-lg">${lucideSvg(...)}</span>`.
- **Espaciado**: nunca `--space-*` en componentes. Escala de 7 pasos (2xs 4 · xs 8 · sm 12 · md 16 · lg 24 · xl 32 · 2xl 48) en tres familias según la propiedad: `--spacing-inset-*` para padding y desplazamientos (top/left…), `--spacing-gap-*` para gap, `--spacing-stack-*` para margin. Para layout: `--spacing-gutter`, `--spacing-sidebar-pad`, `--spacing-content-pad-x/y` (responsive) y `--spacing-section-*`. Si un valor no calza, redondea al paso más cercano; si no calza con ninguno, agrega el token en `semantics.css`. Excepción: el home (`routes/+page.svelte`, HeroPhotos, HeroDesk, HeroClasico, ProjectRow, ProjectCard*).
- **Títulos responsive**: los tamaños de `.type-display/h1/h2/h3` salen de `--font-size-*` en `semantics.css`, que cambian en mobile. Los primitivos `--size-*` son fijos: nunca los redefinas por breakpoint.
- **Grosores de línea**: los valores viven en primitivos `--stroke-*`; los bordes usan `--border-width-sm|md|lg`. Excepción: el home y sus cards de papel (HeroPhotos, ProjectCard*) pueden tener grosores propios.

## Contenido (cómo se agregan cosas)

- **Proyectos**: se editan en `src/lib/data/projects.js`. Cada proyecto tiene `slug`, `label`, `title`, `desc`, `tags`, `meta` (sidebar) y `content` (markdown). La página, la nav y la TOC se generan solos. El tiempo de lectura se calcula automáticamente con `readingTime(content, project)` (en `markdown.js`) y se muestra como rango, ej. "2–4 min de lectura". Cuenta ~200 palabras/min más el tiempo de mirar imágenes y videos (12 s la primera, 1 s menos cada una, piso de 3 s). El mínimo es escanear: título, bajada, títulos de sección (etiqueta y título largo de `:::titulo`, `##`/`###`/`####`) y pies de figura, más las imágenes. El máximo es todo el texto visible (sin rutas, textos alternativos ni sintaxis de bloques), más las imágenes. Si ambos dan lo mismo muestra un solo número — no lo agregues a mano en los datos del proyecto; se muestra solo en el home (`ProjectCard` y `ProjectRow`); Panchy lo sacó del encabezado de los casos (dic 2026).
- **Contenido en archivo `.md` aparte**: los proyectos nuevos guardan el cuerpo en `src/lib/data/proyectos/{slug}.md` y `projects.js` lo importa con `?raw` (`content: miMarkdown`). Es lo más cómodo para editar a mano (también desde el lápiz de GitHub). Los comentarios `<!-- PENDIENTE ... -->` marcan huecos de imagen/dato: no se ven en el sitio ni cuentan para el tiempo de lectura. Los proyectos viejos siguen con el markdown dentro de `projects.js`.
- **Bloques de contenido (`Columns`, `DataCard`)**: en el markdown de un proyecto se escriben con `:::`. `::::columnas 3` (2, 3 o 4) agrupa en columnas y `:::tarjeta` es una card que apila su contenido de arriba abajo; el contenedor externo lleva un `:` más que los internos para poder anidarse (`::::columnas` → `:::tarjeta`). Cada uno se cierra con la misma cantidad de `:` con que abrió. Dentro de una tarjeta, `####` es un título grande (úsalo poco; en las cards de los casos van mejor **negrita** + `<small>…</small>`, una bajada en texto pequeño: estilo `.type-small`, color secundario). `:::item nombre-icono` (componente `ListItem`) se ve como tarjeta con el ícono a la izquierda y el texto (negrita + `<small>`) al costado, igual en web y mobile; va mejor a ancho completo que en 3 columnas (queda muy angosto): úsalo para hallazgos, necesidades o aprendizajes con ícono; deja `:::tarjeta` para contenido que necesita caja (listas, imágenes). `:::tarjeta dato` es una card de resultado: `#### ×4` como número grande (sale en tamaño h2) y debajo un párrafo normal en gris (`.data-card-stat`), ideal en `::::columnas 3`. `:::tarjeta nombre-icono` pone un ícono Lucide arriba (solo los registrados en `src/lib/lucideSvg.js`; para agregar uno, copia su `iconNode` ahí). Las columnas usan el gap `--spacing-gap-lg` (el de la grilla de la home) y se apilan según el ancho del contenido (container query). Excepción a "estilos en cada .svelte": sus estilos (y los de `ImagePlaceholder` y `VideoFrame`) son globales en `src/styles/blocks.css` porque el markdown emite el mismo HTML que los componentes Svelte; si cambias uno, cambia el otro (`markdown.js` y los `.svelte`).
- **Títulos de sección (`:::titulo`, componente `SectionTitle`)**: título en dos partes para que el índice tenga entradas cortas y el contenido pueda tener títulos largos y conversacionales. `:::titulo 01. Problema` / `Título largo en la línea siguiente` / `:::`. La etiqueta corta (`type-body-lg`, color `--text-accent`) es el `<h2>`, lleva el `id` y es lo único que entra al índice; el título largo es un `<p>` con `.type-h2` y no entra al índice. Con `:::titulo solo-indice 01. Problema` la etiqueta se oculta a la vista (queda para lectores de pantalla) pero el índice la sigue mostrando. Lógica en `tituloHtml()` de `markdown.js`, estilos `.section-title*` en `blocks.css`; los `h2`/`p` de `.prose` lo excluyen con `:not()`. Los `##` normales siguen funcionando igual. Criterios de Panchy para escribirlos: la etiqueta tiene de 1 a 3 palabras (idealmente una), numerada, y no sigue una estructura fija entre casos (cada caso tiene la suya); el título largo es una sola frase que cuenta la conclusión, el hallazgo o la decisión central de la sección, lo más corta posible sin perder claridad. Por ahora todos los casos muestran etiqueta y título (no se usa `solo-indice`).
- **Esquemas de flujo (`:::flujo`)**: pasos en cajas unidos por flechas, hechos con HTML + CSS (grilla), sin coordenadas fijas. Un párrafo antes de la primera lista es la etiqueta de arriba; cada lista es una fila (sus ítems van en línea con →); una línea `↓` separa filas (sin ella Markdown junta las listas); un ítem entero en **negrita** es un paso destacado (fondo acento); el título de un esquema va como etiqueta de arriba, en **negrita** (no como párrafo suelto antes del bloque); los párrafos después de la última lista son el pie. Si una fila de varios pasos tiene otra debajo, todos convergen con una línea punteada (se puede llegar desde cualquiera); si tiene un paso, es flecha normal. En contenedores angostos (<560px) las filas de varios pasos se apilan y la línea punteada corre por el costado. Lógica en `flujoHtml()` de `markdown.js`, estilos `.flow-*` en `blocks.css`. Úsalo en vez de mermaid para flujos lineales simples.
- **Imagen anotada (`:::anotada`)**: una pantalla con etiquetas que apuntan a partes de ella, hecha con HTML + CSS (no se hornean las anotaciones en el PNG, así el texto se puede traducir y se lee bien en cualquier ancho). La primera línea es la ruta de la imagen y, tras `|`, el texto alternativo; cada línea siguiente es una anotación `izq|der x y | Etiqueta` (x e y son el punto en % de la imagen); una línea `pie | texto` agrega un pie de figura. La imagen debe ser la pantalla ya recortada y con fondo transparente (ej. `mis-referidos-pantalla.png`); el marco es **siempre 3:2** y todo va dentro de él; además es un `.zoom-image` (pan + zoom con los mismos controles y la misma activación táctil que las imágenes normales; los puntos mantienen su tamaño al hacer zoom vía `--zoom`). Desde 560px las etiquetas se ven a los lados; bajo eso solo quedan los puntos, que se tocan para abrir su etiqueta (una a la vez; tocar fuera o Esc la cierra). Las etiquetas usan `--size-sm` y se separan del borde con un paso del espaciado (`--spacing-inset-lg`, y `--spacing-inset-sm` en angosto). Lógica en `annotadaHtml()` de `markdown.js`, comportamiento táctil en `src/lib/annotations.js` (`setupAnnotations()`, llamado en la página de proyecto) y estilos `.annot-*` en `blocks.css`.
- **Placeholders de imagen**: `![texto](placeholder)` en el markdown renderiza el mismo `.img-placeholder` del componente `ImagePlaceholder` (16/9 por defecto; `![texto](placeholder "4/3")` para otra proporción). Con texto en el título también muestra su pie: `![texto](placeholder "Pie")` o `![texto](placeholder "4/3 | Pie")`. Sirve para reservar el lugar de una imagen que todavía no existe; se reemplaza por la ruta real cuando esté.
- **Cards de proyecto**: el listado del home usa **solo** `ProjectCard` con `variant="clasica"` (es también el valor por defecto). Es una decisión de Panchy (nov 2026: volvió a la clásica después de probar el sobre): no lo cambies a `sobre`, `ticket` ni `clip` a menos que ella lo pida explícitamente. Las otras variantes siguen documentadas en `/sistema`.
- **Propuestas de hero**: desde dic 2026 "Inicio" en la nav es un link simple y el desplegable de propuestas está oculto (decisión de Panchy); el sitio muestra solo la primera de `HERO_VERSIONS`. Las otras siguen en el código por si se quieren volver a comparar. Antes, "Inicio" era un desplegable para cambiar entre versiones del hero y compararlas (por defecto "Foto + stickers", decisión de Panchy dic 2026, ver más abajo; segunda "Escritorio + columna" = `HeroDesk` con los proyectos en una sola columna de filas `ProjectRow`; "Escritorio + grilla" = `HeroDesk` con la grilla de `ProjectCard`; `HeroClasico` = texto + fotos, la más antigua; "Foto + stickers" = `HeroDesk` con el texto y solo la foto, el cursor pixel y los dos stickers de destello en diagonal (foto con el destello lila arriba a la izquierda, estrella y cursor abajo a la derecha), con los proyectos en columna: sus posiciones viven en `MIN_LAYOUT` (`[x, y, giro, escala]`; en web la foto va a 1.35; en mobile la diagonal va al revés, con foto y destello arriba a la derecha y estrella y cursor abajo a la izquierda, decisión de Panchy dic 2026) de `routes/+page.svelte` y usa las props `only`, `layout` y `minScale` de `HeroDesk` más `height` y `textTop`; `HeroDesk` también acepta `showText`, `heightMobile` y `textTopMobile`; dic 2026: alto fijo 640px en web y 590px en mobile, y el cursor y la estrella van debajo de los botones de CV y LinkedIn sin tocarlos, ver `MIN_H`, `MIN_H_MOBILE` y `MIN_LAYOUT`). La primera de `HERO_VERSIONS` es la que se ve por defecto. En la propuesta en columna, el texto del hero (`HeroDesk textWidth`, `COL`, tope de la mitad de la pantalla para no chocar con los objetos) y la columna de proyectos (`COL_PROYECTOS`, más ancha) se definen en `routes/+page.svelte`; bajo 700px ambos usan todo el ancho. Las filas no van en card: imagen arriba con marco y el texto suelto debajo. Espaciado decidido por Panchy (dic 2026), en px propios del home: web 132 (último objeto del hero → título "Proyectos"), 80 (título → primer proyecto) y 80 (entre proyectos); mobile 80, 64 y 64. El primero depende del aire que queda al final del hero, así que se logra con `padding-top` del título. La portada (`image` en `projects.js`) puede ser imagen o video (`.mp4/.webm/.mov/.m4v`): el video va en loop mudo sin controles y el clic lleva al caso; el marco de la portada toma la proporción real de la imagen o video (cualquier tamaño, sin recorte; solo el placeholder sin imagen reserva 16:10); en hover el contenido hace un zoom suave dentro del marco (solo con mouse). Bajo los chips va el tiempo de lectura (igual que en `ProjectCard`). Cada fila usa `ficha` de `projects.js`: `resumen` (desde dic 2026 es el mismo texto que la bajada `desc` de cada caso, por pedido de Panchy; siguen siendo campos independientes a propósito, por si después quiere volver a diferenciarlos; si falta, usa `desc`), `chips` y `datos` (rol, etapa, métricas; solo en desktop, en mobile se ocultan). Los chips de la fila usan `Tag size="md"` (14px; el `sm` de 12px se quedaba chico junto a la bajada y el `lg` de 16px se veía grande, decisión de Panchy dic 2026, web y mobile); `Tag` tiene `size` `sm` (por defecto, cards y metadatos), `md` (14px) y `lg` (16px). Los chips de la fila (decisión de Panchy, dic 2026) son siempre empresa y año, de color (salen de `tags`, variante `primary`), y después plataforma (`Mobile` y/o `Web`, chips separados) e industria (`Fintech`, `Edtech`…), en neutro (salen de `ficha.chips`). Aurora usa "Proyecto de título" en vez de empresa y "Sistema de diseño" en vez de industria. No agregues chips descriptivos (research, motion, etc.): eso va dentro del caso. No inventes métricas: solo las que están en el caso. La lista vive en `src/lib/stores/heroVersion.js` (`HERO_VERSIONS`) y la home elige el componente según `heroVersion`. La elección queda solo en memoria (al recargar vuelve a la primera). Para sumar una propuesta: agrégala a la lista y al `{#if}` de `routes/+page.svelte`.
- **Bajada del hero y enlace con vista previa** (dic 2026): el texto del home bajo el nombre tiene tres niveles (dic 2026): una frase destacada (`hero.headline`, 16px semibold, `--text-primary`), el párrafo (`hero.bio`, 16px regular, secundario) y la línea de cargo (`hero.roleLine`, 16px, secundario: "Product Designer en {racional} · Santiago, Chile"). Sin negrita suelta ni más líneas. "Racional" es un enlace a https://racional.cl/ (`LinkPreview`, con estilo propio a propósito: mismo color que el texto, subrayado y un ícono `ArrowUpRight` sm en `--icon-secondary`; no usa el color de acento): al pasar el mouse o enfocarlo con teclado sale sobre el enlace una card con la vista previa de la página, solo la imagen y sin texto (no hacia abajo: el hero recorta lo que se sale). En celular, tablet y pantallas angostas (≤900px) la card nunca se muestra: el enlace solo abre la pestaña nueva. El texto de `hero.roleLine` lleva `{racional}` donde va el enlace (`HeroDesk` lo parte con `split`). La vista previa es una captura guardada en `static/images/home/racional-preview.webp` (1508×855, la captura tal cual sin recortar; la card mide 320 px de ancho y toma su alto del ratio): el sitio es estático y no puede pedir la página en vivo, así que si el sitio de Racional cambia mucho, reemplaza el archivo con el mismo nombre. Mientras la card se ve, `.hello` sube a z-index 50 (`:has`) para quedar sobre los objetos del hero.
- **Botones**: `Button` tiene `variant` (`primary`, `ghost`, `link`) y `size` (`md` por defecto, `sm` compacto). Los dos botones del hero (Descargar CV y LinkedIn) son `ghost` + `sm` (decisión de Panchy dic 2026: ambos secundarios y chicos, sobre todo en mobile).
- **Proyectos ocultos**: un proyecto con `oculto: true` en `projects.js` sigue existiendo (su URL se prerenderiza y el archivo `.md` se conserva) pero no sale en la home ni en la navegación, ni en anterior/siguiente (`localizedProjects()` y `visibleProjects` filtran). Glukko está así desde dic 2026: su caso completo queda guardado y una versión resumida vive en `otros.md` (sección 05, entre Mailing y Voluntariado PUCV, en español e inglés). Si cambias esa sección, revisa si también corresponde al caso completo.
- **Sobre mí**: datos en `src/lib/data/about.js`.
- **Imágenes**: se suben a `static/images/proyectos/{slug}/` y se referencian en el markdown con `![alt](/images/proyectos/{slug}/archivo.png "Caption opcional")`. El render (`markdown.js`) las envuelve en un marco `.zoom-image` con fondo punteado; el comportamiento de pan + zoom in-situ vive en `src/lib/zoomImage.js` (`setupZoomImages()`, llamado en `onMount` de la página de proyecto junto a `setupMermaid()`). El marco toma el aspect ratio real de la imagen (fijado por JS al cargar, no un valor fijo). No uses `<img>` a mano en el contenido, y no reintroduzcas el patrón de lightbox/overlay: la interacción es siempre dentro del propio marco. **En táctil el marco parte "dormido"** para no atrapar el scroll de la página: un toque lo activa (borde de acento, aparecen los botones de zoom), y recién ahí un dedo arrastra la imagen; el zoom es solo con los botones (sin pellizco ni doble toque). Un toque o un scroll fuera del marco lo duerme otra vez. Con mouse no hay activación (arrastre y rueda siempre disponibles).
- **Pie de figura (texto bajo imagen, video o placeholder)**: dos formas. Todas se ven igual: alineadas a la izquierda, small, color secundario y la negrita en color primario (sirve como título del pie). (1) El "título" del markdown (`![alt](ruta "Pie")`) es una línea de pie; admite **negrita**, *cursiva* y links. (2) El bloque `:::figura` es un slot de texto libre: la primera línea es el medio (imagen, video o `placeholder`) y todo lo que sigue es el pie, alineado a la izquierda, con los párrafos en small, color secundario y casi sin espacio entre ellos (gap `--spacing-gap-2xs`); admite cualquier markdown (negrita, listas, `<small>`…) y las negritas salen en color primario. Ej.: `:::figura` / `![Prototipo A](/images/…/a.png)` / `**Alternativa A**` / `Qué la distingue.` / `:::`. Estilos globales `.content-caption` y `.content-caption-slot` en `src/styles/blocks.css`; `ImagePlaceholder.svelte` acepta `caption` o contenido (slot) para lo mismo.
- **Videos**: se suben a `static/videos/proyectos/{slug}/` (MP4 H.264, idealmente 5–15 MB; GitHub rechaza archivos de más de 100 MB) y se escriben igual que una imagen: `![alt](/videos/proyectos/{slug}/archivo.mp4 "Caption opcional")` (también `.webm`, `.mov`, `.m4v`). `markdown.js` los detecta por la extensión y renderiza un marco propio `.video-frame` (mismo radio que las imágenes, sin el fondo punteado ni el zoom). Siempre en loop y silenciados, sin controles nativos: clic o Espacio pausa/reanuda, y en hover aparece una línea de progreso superpuesta que se arrastra para saltar. Solo se reproducen mientras se ven, y con `prefers-reduced-motion` parten en pausa. El comportamiento y el HTML (`videoMarkup()`) viven en `src/lib/videoFrame.js` (`setupVideos()`, llamado en `onMount` de la página de proyecto); el componente `VideoFrame.svelte` usa ese mismo markup, y los estilos son globales en `src/styles/blocks.css`. Un GIF no se puede pausar ni recorrer: conviértelo a MP4 (`ffmpeg -i in.gif -movflags +faststart -pix_fmt yuv420p -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2" out.mp4`).
- **Diagramas**: bloques ` ```mermaid ` en el markdown se renderizan como diagramas de flujo. Se estilizan con tokens (borde y líneas `--border-accent`, relleno `--bg-neutral-primary`, texto `--text-primary` en `--size-sm` con `--font-body`) vía `themeVariables` leídos en `proyectos/[slug]/+page.svelte`, y se re-renderizan al cambiar de tema. No agregues otros colores ni una sección de simbología.

## Idiomas (español / inglés)

El sitio está en español y en inglés. El botón de idioma (ícono `Languages` + "EN"/"ES") va en la nav junto al del tema, en desktop y mobile.

- **Store**: `src/lib/stores/lang.js` (`lang`, `toggleLang`, `initLang`). El HTML se prerenderiza en español; `initLang()` (en `onMount` de `+layout.svelte`) aplica el idioma guardado en `localStorage` (`lang`) y actualiza `<html lang>`. Un link con `?lang=en` (o `?lang=es`) manda sobre lo guardado, para compartir el sitio ya en inglés (ej. `/portfolio-june-2026/?lang=en`, o un caso: `/proyectos/{slug}?lang=en#k=CLAVE`). El store parte siempre en `'es'` para que la hidratación calce con el HTML estático.
- **Detección de idioma** (dic 2026): un script inline en `src/app.html` resuelve el idioma antes de pintar, en este orden: `?lang=en|es` > elección guardada (`localStorage`) > idioma del dispositivo (`navigator.languages`: si empieza con `es` → español, cualquier otro → inglés). Deja el resultado en `window.__lang` y, si no es español, oculta la página con `html[data-lang-pending]` hasta que `initLang()` lo aplica (tope de 500 ms, por si algo falla). Lo detectado del dispositivo **no** se guarda: solo se guarda si viene de un link `?lang=` o del botón de idioma. No agregues pantalla de carga para esto (decisión de Panchy: la detección es instantánea).
- **Textos de interfaz** (nav, footer, botones, hero, PasswordGate…): diccionario en `src/lib/i18n/ui.js`. En componentes: `import { t } from '$lib/i18n/ui.js'` y `{$t('clave')}`. Nunca escribas texto visible suelto en un componente: agrégalo al diccionario en ambos idiomas. Si falta la clave en inglés se muestra la española.
- **Proyectos**: `src/lib/data/projects.en.js` tiene, por slug, los campos de texto en inglés (`label`, `title`, `desc`, `ficha`, `meta`, `imageLabel`, `tags`, `content`) y pisa a `projects.js` con `localizeProject()` / `localizedProjects(lang)`. El cuerpo en inglés de cada caso vive en `src/lib/data/proyectos/en/{slug}.md` (mismas imágenes y bloques; se traduce el texto, los alt, los pies y las etiquetas de `:::anotada`). **Si cambias un caso en español, actualiza también su versión en inglés.** La página de proyecto (`+page.js`) renderiza ambos idiomas y el `.svelte` elige según `$lang`.
- **Sobre mí**: `src/lib/data/about.en.js`, misma forma que `about.js` (`aboutFor(lang)`).
- `readingTime(md, project, lang)` y `renderMarkdown(md, { base, lang })` reciben el idioma (textos accesibles y "min read").
- La página `/sistema` (documentación interna del DS) queda solo en español, salvo la nav y el footer.

## Navegación y contacto

- Nav: logo "Panchi" en cursiva (`--font-display`, como el nombre del hero), Inicio, Proyectos (desplegable), Sobre mí y Contacto, más los botones de idioma y tema. En mobile (≤900px) la barra va arriba: logo "Panchi" a la izquierda y, a la derecha, un link directo a Contacto junto al menú hamburguesa (dic 2026), que despliega bajo la barra todo junto: Inicio, Proyectos (con sus casos un nivel adentro), Sobre mí, Contacto y, separados por una línea, idioma y tema (decisión de Panchy dic 2026; antes era una barra inferior con un menú "Ajustes", que descartó por sonar técnico; esa barra quedó archivada en `NavMobileInferior.svelte`, sin usar, por si la quiere de vuelta). El DS **no** va en la nav: se llega desde un link discreto "DS" al final del footer.
- **Contacto** (`routes/contacto/+page.svelte`): a propósito mínima (decisión de Panchy). Dos columnas: "Contáctame" grande a la izquierda y, a la derecha, solo tres filas `ContactAction` separadas por líneas: el correo con ícono de copiar, "LinkedIn" y "Escríbeme al WhatsApp" (`wa.me` con un mensaje inicial), ambos con flecha diagonal. Bajo 700px se apila. Dos stickers (`Sticker`: destello lila y estrella rosada, los mismos del hero) adornan el título y se comportan igual que los del home (ver **Stickers** más abajo), quedan siempre encima del contenido de la página (z-index 10, tope 45, bajo la nav que es 50) y se pueden arrastrar por toda la zona entre la nav y el footer (`data-sticker-bounds` está en el `.page` del layout), nunca sobre la nav ni el footer. En el home ya no se dibuja con el mouse ni hay cursor de pincel (se sacó en dic 2026). No agregues bajadas ni más información. `Sticker` es una ilustración: lleva los colores del hero en hex y no cambia con el tema (excepción a la regla de tokens, como los objetos del hero). Los datos viven en `src/lib/data/contact.js`. Desde dic 2026 la primera fila es "Descargar CV" (`CvDownload variant="row"`): el disparador es una fila, pero las opciones salen siempre como el mismo menú flotante del hero (nunca como filas); despliega "Descargar CV en español" y "Download English CV" (cada opción siempre en su idioma). El mismo desplegable va como botón en el hero, junto a un botón "LinkedIn", bajo el texto (`HeroDesk`, `.hello-cta`, aparte del bloque de texto para quedar sobre los objetos). Los PDF viven en `static/cv/Francisca-Ortega-CV-es.pdf` y `-en.pdf`; para actualizarlos, reemplaza el archivo con el mismo nombre. Incluyen las referencias con teléfono, con permiso de ellas (Panchy, dic 2026).

## Página de sistema de diseño

`src/routes/sistema/+page.svelte` detecta automáticamente los componentes vía `import.meta.glob`. Si creas un componente nuevo, agrégalo a la lista `documented` (con un ejemplo en el showcase) o a `inContext` (si es estructural como Nav/Footer/ContentLayout). Si no, la página lo marcará en amarillo como "sin documentar".

## Clave (enlace `?privado`)

Desde dic 2026 el sitio es abierto: los casos ya no piden clave por defecto (`src/routes/proyectos/+layout.svelte` solo pone `noindex`). El componente `PasswordGate` se conserva y se activa **solo** con un link que lleve `?privado`: `src/routes/+layout.svelte` lo detecta en el cliente y envuelve todo el sitio (nav, páginas y footer) en `<PasswordGate forzar>`, que pide la clave siempre, aunque ya se haya ingresado antes (ignora el acceso guardado). Ejemplo: `https://panchyortega.github.io/portfolio-june-2026/?privado`. El link normal sigue sin clave. Funciona en cualquier página (ej. `/proyectos/{slug}?privado`).

### Detalle del gate

`PasswordGate` es un modal con clave numérica de 4 dígitos. **Es un gate de UX, no de seguridad**: el sitio es estático y el repo público, así que el contenido se puede leer igual en el código. Sirve para señalar que el trabajo es confidencial (NDA) y para que Google no lo indexe (`noindex`). La home y Sobre mí quedan abiertas.

- Se pide una vez: al entrar queda guardado 30 días en el navegador y se abren todos los casos.
- Link directo para compartir sin modal: `/portfolio-june-2026/proyectos/{slug}#k=CLAVE` (la clave se borra de la URL al entrar).
- La clave se guarda como hash SHA-256 en `HASH`. Para cambiarla: `printf 'NUEVA' | sha256sum` y reemplaza el valor (y `LENGTH` si cambia el largo).

## Layout de páginas internas

Proyecto, Sobre mí y Sistema usan `ContentLayout` (grid de 3 columnas con divisores que llegan al footer) + `PageHeader`. El sidebar izquierdo es opcional (Sobre mí y Sistema lo dejan vacío a propósito). La TOC derecha hace scroll-spy sobre los `id` de los `<h2>`/`<h3>`. En mobile esa columna se oculta, y en proyectos y Sobre mí (prop `floatingToc` de `ContentLayout`) el índice pasa a `TocFloating`: un botón redondo con el ícono `List` abajo a la derecha, que se puede arrastrar a cualquier parte (la posición queda solo en memoria) y abre un panel chico (máx. 280 px de ancho y la mitad de la pantalla de alto, con scroll interno) hacia el lado donde hay espacio; los títulos se cortan en una línea y elegir uno cierra el panel. Sistema no lo usa.

## Ideas futuras (no construidas aún)

El repo tiene **dos** carpetas de ideas, con propósitos distintos —
distínguelas antes de asumir cuál aplica:

- **`ideas/`** — ideas sobre features/arquitectura de **este sitio**
  (el portafolio en sí: componentes, layout, contenido interactivo).
  Ver `ideas/README.md` para el índice y cómo agregar una idea nueva.
- **`proyectos-futuros/`** — banco de ideas de **proyectos de diseño**
  que Panchy podría hacer a futuro (posibles casos de estudio) — no
  tienen relación con el código del sitio. Ver
  `proyectos-futuros/README.md`.

**Consulta `ideas/` cuando:**
- La persona pida algo que suene a una conversación anterior sobre el
  sitio ("lo de los gráficos interactivos", "esa idea de los widgets").
- Vayas a proponer arquitectura para contenido no-texto/no-imagen en los
  proyectos, o cambios estructurales a la home/páginas — probablemente
  ya se pensó una dirección, no la reinventes desde cero.

**Consulta `proyectos-futuros/` cuando:**
- La persona diga que quiere diseñar algo nuevo pero no sepa qué, o
  pregunte "¿qué ideas tenía guardadas?" refiriéndose a proyectos (no a
  features del sitio).
- No confundas esta carpeta con `ideas/`: acá no hay nada que construir
  en el código de este repo — son ideas de proyectos de diseño en sí,
  ajenas al sitio. Si alguna se convierte en proyecto real, se agrega a
  `src/lib/data/projects.js` como cualquier otro proyecto.

Si implementas algo de una idea documentada en cualquiera de las dos
carpetas, actualiza ese archivo con una línea de estado en vez de
borrarlo (queda como registro de por qué se hizo así).

## Deploy

- Push a `main` dispara `.github/workflows/deploy.yml`, que hace build y publica a Pages.
- `build/`, `.svelte-kit/` y `node_modules/` están en `.gitignore`. **Nunca los commitees.**
- El base path está en `svelte.config.js` (`BASE_PATH` en el deploy; local, `/portfolio-june-2026`). Los links internos deben usar `import { base } from '$app/paths'` y construirse como `{base}/ruta`. Componentes como `Button` NO anteponen base solos; el que llama pasa la ruta completa.

## Convenciones

- Español en UI y comentarios.
- Componentes en PascalCase (`ProjectCard.svelte`), datos y utilidades en camelCase.
- Commits descriptivos con prefijo tipo `feat:`, `fix:`, `refactor:`, `chore:`, `ci:`.
- Mantén los componentes chicos y de una responsabilidad. Si un componente se vuelve una página entera, descomponlo.

## Límites

- No reintroduzcas el sitio viejo (HTML/CSS/JS estáticos): se eliminó, el sitio es 100% SvelteKit en `src/`.
- No uses `localStorage`/`sessionStorage` salvo el store de tema, el de idioma y el acceso de `PasswordGate`, y siempre con guarda de `browser`.
- No agregues dependencias pesadas sin necesidad real.
- Si algo no calza con la arquitectura de tokens o el flujo de contenido, pregunta antes de improvisar.

- **Stickers** (dic 2026): todos los stickers del sitio usan `Sticker.svelte` con el motor `src/lib/stickers/sticker.js` (acción `use:sticker`, sin dependencias de Svelte para poder reusarlo en HTML suelto). Comportamiento definido por Panchy en el banco de pruebas de stickers: el brillo sigue al cursor pero sus bandas tienen un ángulo fijo (solo se desplazan, no giran); al agarrarlo, el borde contrario al tirón se enrolla mostrando el dorso blanco y se despega pasado `thr`; se arrastra con resorte, se inclina según la velocidad y crece con sombra al levantarlo. Los valores viven en `src/lib/stickers/config.js` (`CONFIG`, mismo JSON que exporta el banco de pruebas). Materiales en `MATERIALS`: `foil` (por defecto, todos los stickers actuales) y `metal` (bandas claras y oscuras en overlay, pensado para stickers metálicos futuros; no se usa todavía). `Sticker` acepta `variant` (`estrella`/`destello`) o contenido propio (svg, img o html) como hijos, más `material`, `tint` (color del reflejo), `rotate`, `label`, `peel` y `shine`. En `HeroDesk` los stickers (`n2`, `n9`, `n11`, el cursor pixel `pxcur`) y la foto (`photo`, con `peel={false}` y `shine={false}`: se mueve como sticker pero sin despegarse ni brillo, decisión de Panchy dic 2026) llevan `data-self`: `HeroDesk` solo los ubica y les pasa el giro como `--sticker-rot`; el arrastre, levantar y sombra los maneja el motor. Respeta `prefers-reduced-motion` (sin despegue ni inclinación).
