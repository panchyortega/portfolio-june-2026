<!--
  Hero de la home: escritorio interactivo.
  - Los objetos se arrastran (posiciones iniciales en LAYOUT: x, y como fracción del hero, y giro).
  - La lámpara cambia el tema claro/oscuro del sitio.
  - El vinilo gira y se detiene mientras se arrastra.
  - El cursor metálico tiene un brillo que sigue al mouse. Las fotos van como "componente" (marco de selección).
  - Diseño de los objetos y posiciones: se editan en el artefacto "editor del hero" (dic 2026).
  Excepción de tokens: el home puede usar valores propios (ver AGENTS.md).
-->
<script>
  import CvDownload from './CvDownload.svelte';
  import Button from './Button.svelte';
  import LinkPreview from './LinkPreview.svelte';
  import Sticker from './Sticker.svelte';
  import { contact } from '$lib/data/contact.js';
  import { t } from '$lib/i18n/ui.js';
  import { base } from '$app/paths';
  import { onMount } from 'svelte';
  import { toggleTheme } from '$lib/stores/theme.js';

  // textWidth: ancho del bloque de texto central (ej. para calzar con la columna de proyectos)
  // Propuesta 'minimo': only (ids de objetos que se muestran), layout (posiciones propias),
  // showText (texto del hero), textTop / textTopMobile (altura del centro del texto, ej. '55%'), height / heightMobile (alto del hero; Mobile aplica bajo 700px) y minScale (tamaño mínimo de los objetos en pantallas chicas).
  let helloH = $state(0);
  let { textWidth = undefined, only = undefined, layout = undefined, showText = true, height = undefined, heightMobile = undefined, minScale = 0.5, textTop = undefined, textTopMobile = undefined, flowMobile = false } = $props();
  // flowMobile: bajo 700px el texto y los botones van en flujo (el hero crece con el texto, así nada lo tapa).
  // Los objetos de la mitad de arriba del layout mobile mantienen su distancia al borde de arriba y los de la
  // mitad de abajo su distancia al borde de abajo, medidas sobre heightMobile (el alto con que se diseñaron).
  const show = (id) => !only || only.includes(id);
  // La bajada parte en dos donde va el enlace a Racional ({racional} en el diccionario)
  const role = $derived($t('hero.roleLine').split('{racional}'));

  let stage;

  // [x, y, giro, escala opcional] — x/y como fracción del ancho/alto del hero; la escala multiplica el tamaño del objeto (1 por defecto)
  const LAYOUT = {
    web:{photo:[.12,.25,-5],n9:[.178,.155,14],pencil1:[.225,.37,-8],pencil2:[.258,.33,6],chat:[.17,.73,-3],n11:[.3,.85,6],pxcur:[.69,.86,-12],cd:[.83,.24,0],lamp:[.945,.31,4],hallo:[.875,.72,5],n2:[.825,.615,-10]},
    mobile:{pencil1:[.07,.15,-6],pencil2:[.14,.17,8],photo:[.33,.14,-6],n9:[.42,.065,14],chat:[.7,.2,4],n11:[.8,.085,-6],pxcur:[.52,.885,-12],lamp:[.08,.82,-4],cd:[.3,.845,0],hallo:[.77,.8,6],n2:[.68,.735,-10]}
  };

  onMount(() => {
    const els = {};
    stage.querySelectorAll('.obj').forEach((e) => (els[e.dataset.id] = e));
    const ids = Object.keys(els);
    let st = {}, W = 0, H = 0, S = 1, z = 10, drag = null, mode = '';

    const REF = parseFloat(heightMobile) || 590;
    const yDe = (fy) => (flowMobile && mode === 'mobile' ? (fy < 0.5 ? fy * REF : H - (1 - fy) * REF) : fy * H);
    const place = (id) => {
      const o = st[id], e = els[id];
      e.style.left = o.fx * W + 'px';
      e.style.top = yDe(o.fy) + 'px';
      // Los stickers (data-self) se mueven solos con su propio motor: aquí solo se ubican, y el giro
      // va como CSS var para que el motor lo use como giro base.
      if (e.hasAttribute('data-self')) {
        e.style.setProperty('--sticker-rot', o.r + 'deg');
        e.style.transform = `translate(-50%,-50%) scale(${S * o.k})`;
      } else {
        e.style.transform = `translate(-50%,-50%) rotate(${o.r}deg) scale(${S * o.k})`;
      }
    };
    const placeAll = () => ids.forEach(place);

    function measure() {
      W = stage.clientWidth; H = stage.clientHeight;
      S = Math.max(minScale, Math.min(1, W / 1250));
      const m = W < 700 ? 'mobile' : 'web';
      if (m !== mode) {
        mode = m;
        st = {};
        ids.forEach((id) => {
          const v = (layout || LAYOUT)[mode][id] || [0.5, 0.5, 0];
          st[id] = { fx: v[0], fy: v[1], r: v[2], k: v[3] ?? 1 };
        });
      }
      placeAll();
    }

    /* mover objetos */
    function down(e) {
      const el = e.target.closest('.obj');
      if (!el || el.hasAttribute('data-self')) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      const id = el.dataset.id, R = stage.getBoundingClientRect();
      drag = { id, el, sx: e.clientX, sy: e.clientY, ox: e.clientX - R.left - st[id].fx * W, oy: e.clientY - R.top - yDe(st[id].fy), moved: false };
      el.style.zIndex = ++z;
      el.classList.add('held');
    }
    function move(e) {
      if (!drag) {
        const m = e.target.closest && e.target.closest('.obj');
        const gl = m && m.querySelector('[data-glint]');
        if (gl) {
          const r = m.getBoundingClientRect();
          gl.setAttribute('transform', `translate(${((e.clientX - r.left) / r.width - 0.5) * 170} 0)`);
        }
        return;
      }
      const R = stage.getBoundingClientRect();
      if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 5) drag.moved = true;
      const gl = drag.el.querySelector('[data-glint]');
      if (gl) gl.setAttribute('transform', `translate(${((e.clientX + e.clientY) * 0.6) % 240 - 120} 0)`);
      const o = st[drag.id];
      o.fx = Math.max(0, Math.min(W, e.clientX - R.left - drag.ox)) / W;
      const y = Math.max(0, Math.min(H, e.clientY - R.top - drag.oy));
      o.fy = flowMobile && mode === 'mobile' ? (y < H / 2 ? y / REF : 1 - (H - y) / REF) : y / H;
      place(drag.id);
    }
    function up() {
      if (!drag) return;
      drag.el.classList.remove('held');
      if (!drag.moved && drag.id === 'lamp') { toggleTheme(); }
      drag = null;
    }

    /* pincel: trazos que se desvanecen */
    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    measure();

    return () => {
      ro.disconnect();
    };
  });
</script>

<section class="desk" class:flow={flowMobile} data-sticker-bounds bind:this={stage} aria-label={$t('hero.aria')} style={[height && `--desk-h:${height}`, heightMobile && `--desk-h-m:${heightMobile}`].filter(Boolean).join(';') || undefined}>
  {#if showText}
  <div class="hello" bind:clientHeight={helloH} class:hello-wide={textWidth} style={[textWidth && `--hello-w:${textWidth}`, textTop && `--hello-top:${textTop}`, textTopMobile && `--hello-top-m:${textTopMobile}`].filter(Boolean).join(';') || undefined}>
    <h1>Panchi Ortega</h1>
    <!-- "Racional" es un enlace con vista previa al pasar el mouse; el texto trae {racional} donde va -->
    <p class="bio-lead">{$t('hero.headline')}</p>
    <p class="bio">{$t('hero.bio')}</p>
    <p class="role">{role[0]}<LinkPreview href="https://racional.cl/" image="{base}/images/home/racional-preview.webp" alt={$t('hero.racionalPreview')}>Racional</LinkPreview>{role[1]}</p>
  </div>
  <!-- Botones bajo el texto. Van aparte (arriba del dibujo y de los objetos) para poder hacer clic;
       se ubican justo debajo del bloque de texto según su alto. -->
  <div class="hello-cta" style={[textTop && `--hello-top:${textTop}`, textTopMobile && `--hello-top-m:${textTopMobile}`, `--hello-h:${helloH}px`].filter(Boolean).join(';')}>
    <CvDownload />
    <Button variant="ghost" size="sm" href={contact.linkedin} external>LinkedIn</Button>
  </div>
  {/if}

    {#if show('cd')}
    <div class="obj" role="presentation" data-id="cd" data-w="190" data-h="190">
        <div class="in vin"><span class="rec"><span class="lbl" style="background-image:url({base}/images/home/escritorio/rebeldes.jpg)"></span></span><span class="shine"></span></div>
      </div>
    {/if}
    {#if show('photo')}
    <div class="obj self" role="presentation" data-id="photo" data-self data-sticker-host data-w="140" data-h="140">
        <div class="in"><Sticker peel={false} shine={false}><div class="comp" style="width:140px;height:140px"><span class="slot filled" data-slot="photo" style="background-image:url({base}/images/home/escritorio/foto-panchi.jpg)"><span><svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="20" r="10" fill="#b9b5c6"></circle><path d="M8 52c2-12 10-18 19-18s17 6 19 18" fill="#b9b5c6"></path></svg>toca para subir tu foto</span></span><b class="hd a"></b><b class="hd b"></b><b class="hd c"></b><b class="hd d"></b></div></Sticker></div>
      </div>
    {/if}
    {#if show('pencil1')}
    <div class="obj" role="presentation" data-id="pencil1" data-w="17" data-h="230"><div class="in"><img src="{base}/images/home/escritorio/pencil-pilot.png" width="17" height="230" alt={$t('hero.pilot')} style="display:block" draggable="false"></div></div>
    {/if}
    {#if show('pencil2')}
    <div class="obj" role="presentation" data-id="pencil2" data-w="17" data-h="230"><div class="in"><img src="{base}/images/home/escritorio/pen-gel.png" width="17" height="230" alt={$t('hero.gel')} style="display:block" draggable="false"></div></div>
    {/if}
    {#if show('lamp')}
    <div class="obj" role="presentation" data-id="lamp" data-w="80" data-h="170"><div class="in" id="lampIn"><img src="{base}/images/home/escritorio/lampara.png" width="80" height="170" alt={$t('hero.lampara')} style="display:block" draggable="false"></div></div>
    {/if}
    {#if show('chat')}
    <div class="obj" role="presentation" data-id="chat" data-w="300" data-h="80"><div class="in chat"><div class="cbox"><span class="cic"><img src="{base}/images/home/escritorio/claude-logo.png" width="20" height="20" alt="" draggable="false"></span><span class="ctx">{$t('hero.chat')}<i></i></span><span class="csend"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"></path></svg></span></div></div></div>
    {/if}
    {#if show('hallo')}
    <div class="obj" role="presentation" data-id="hallo" data-w="140" data-h="175"><div class="in comp" style="width:140px;height:175px" role="img" aria-label={$t('hero.halloween')}><span class="slot filled" style="background-image:url({base}/images/home/escritorio/halloween.jpg);background-position:50% 20%"></span><b class="hd a"></b><b class="hd b"></b><b class="hd c"></b><b class="hd d"></b></div></div>
    {/if}
    {#if show('pxcur')}
    <div class="obj self" role="presentation" data-id="pxcur" data-self data-sticker-host data-w="63" data-h="93"><div class="in" data-svg="pxl"><Sticker tint="#f6d3ff"><svg width="63" height="93" viewBox="0 0 63 93" role="img" aria-label={$t('hero.cursor')}><defs><linearGradient id="pg12" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="63" y2="93"><stop offset="0" stop-color="#d9dbe6"></stop><stop offset=".25" stop-color="#b9c7ff"></stop><stop offset=".45" stop-color="#f6d3ff"></stop><stop offset=".6" stop-color="#ffffff"></stop><stop offset=".75" stop-color="#cdfff0"></stop><stop offset="1" stop-color="#a9b1c9"></stop><animateTransform attributeName="gradientTransform" type="rotate" from="0 31.5 46.5" to="360 31.5 46.5" dur="7s" repeatCount="indefinite"></animateTransform></linearGradient><clipPath id="pc12"><rect x="9" y="14" width="5.2" height="5.2"></rect><rect x="9" y="19" width="5.2" height="5.2"></rect><rect x="14" y="19" width="5.2" height="5.2"></rect><rect x="9" y="24" width="5.2" height="5.2"></rect><rect x="14" y="24" width="5.2" height="5.2"></rect><rect x="19" y="24" width="5.2" height="5.2"></rect><rect x="9" y="29" width="5.2" height="5.2"></rect><rect x="14" y="29" width="5.2" height="5.2"></rect><rect x="19" y="29" width="5.2" height="5.2"></rect><rect x="24" y="29" width="5.2" height="5.2"></rect><rect x="9" y="34" width="5.2" height="5.2"></rect><rect x="14" y="34" width="5.2" height="5.2"></rect><rect x="19" y="34" width="5.2" height="5.2"></rect><rect x="24" y="34" width="5.2" height="5.2"></rect><rect x="29" y="34" width="5.2" height="5.2"></rect><rect x="9" y="39" width="5.2" height="5.2"></rect><rect x="14" y="39" width="5.2" height="5.2"></rect><rect x="19" y="39" width="5.2" height="5.2"></rect><rect x="24" y="39" width="5.2" height="5.2"></rect><rect x="29" y="39" width="5.2" height="5.2"></rect><rect x="34" y="39" width="5.2" height="5.2"></rect><rect x="9" y="44" width="5.2" height="5.2"></rect><rect x="14" y="44" width="5.2" height="5.2"></rect><rect x="19" y="44" width="5.2" height="5.2"></rect><rect x="24" y="44" width="5.2" height="5.2"></rect><rect x="29" y="44" width="5.2" height="5.2"></rect><rect x="34" y="44" width="5.2" height="5.2"></rect><rect x="39" y="44" width="5.2" height="5.2"></rect><rect x="9" y="49" width="5.2" height="5.2"></rect><rect x="14" y="49" width="5.2" height="5.2"></rect><rect x="19" y="49" width="5.2" height="5.2"></rect><rect x="24" y="49" width="5.2" height="5.2"></rect><rect x="29" y="49" width="5.2" height="5.2"></rect><rect x="34" y="49" width="5.2" height="5.2"></rect><rect x="39" y="49" width="5.2" height="5.2"></rect><rect x="44" y="49" width="5.2" height="5.2"></rect><rect x="9" y="54" width="5.2" height="5.2"></rect><rect x="14" y="54" width="5.2" height="5.2"></rect><rect x="19" y="54" width="5.2" height="5.2"></rect><rect x="24" y="54" width="5.2" height="5.2"></rect><rect x="29" y="54" width="5.2" height="5.2"></rect><rect x="9" y="59" width="5.2" height="5.2"></rect><rect x="14" y="59" width="5.2" height="5.2"></rect><rect x="24" y="59" width="5.2" height="5.2"></rect><rect x="29" y="59" width="5.2" height="5.2"></rect><rect x="9" y="64" width="5.2" height="5.2"></rect><rect x="29" y="64" width="5.2" height="5.2"></rect><rect x="34" y="64" width="5.2" height="5.2"></rect><rect x="29" y="69" width="5.2" height="5.2"></rect><rect x="34" y="69" width="5.2" height="5.2"></rect><rect x="34" y="74" width="5.2" height="5.2"></rect><rect x="39" y="74" width="5.2" height="5.2"></rect><rect x="34" y="79" width="5.2" height="5.2"></rect><rect x="39" y="79" width="5.2" height="5.2"></rect></clipPath><filter id="pb12"><feGaussianBlur stdDeviation="2.5"></feGaussianBlur></filter></defs><g fill="#fff"><rect x="0" y="0" width="13" height="13" rx="2"></rect><rect x="0" y="5" width="13" height="13" rx="2"></rect><rect x="5" y="5" width="13" height="13" rx="2"></rect><rect x="0" y="10" width="13" height="13" rx="2"></rect><rect x="5" y="10" width="13" height="13" rx="2"></rect><rect x="10" y="10" width="13" height="13" rx="2"></rect><rect x="0" y="15" width="13" height="13" rx="2"></rect><rect x="5" y="15" width="13" height="13" rx="2"></rect><rect x="10" y="15" width="13" height="13" rx="2"></rect><rect x="15" y="15" width="13" height="13" rx="2"></rect><rect x="0" y="20" width="13" height="13" rx="2"></rect><rect x="5" y="20" width="13" height="13" rx="2"></rect><rect x="10" y="20" width="13" height="13" rx="2"></rect><rect x="15" y="20" width="13" height="13" rx="2"></rect><rect x="20" y="20" width="13" height="13" rx="2"></rect><rect x="0" y="25" width="13" height="13" rx="2"></rect><rect x="5" y="25" width="13" height="13" rx="2"></rect><rect x="10" y="25" width="13" height="13" rx="2"></rect><rect x="15" y="25" width="13" height="13" rx="2"></rect><rect x="20" y="25" width="13" height="13" rx="2"></rect><rect x="25" y="25" width="13" height="13" rx="2"></rect><rect x="0" y="30" width="13" height="13" rx="2"></rect><rect x="5" y="30" width="13" height="13" rx="2"></rect><rect x="10" y="30" width="13" height="13" rx="2"></rect><rect x="15" y="30" width="13" height="13" rx="2"></rect><rect x="20" y="30" width="13" height="13" rx="2"></rect><rect x="25" y="30" width="13" height="13" rx="2"></rect><rect x="30" y="30" width="13" height="13" rx="2"></rect><rect x="0" y="35" width="13" height="13" rx="2"></rect><rect x="5" y="35" width="13" height="13" rx="2"></rect><rect x="10" y="35" width="13" height="13" rx="2"></rect><rect x="15" y="35" width="13" height="13" rx="2"></rect><rect x="20" y="35" width="13" height="13" rx="2"></rect><rect x="25" y="35" width="13" height="13" rx="2"></rect><rect x="30" y="35" width="13" height="13" rx="2"></rect><rect x="35" y="35" width="13" height="13" rx="2"></rect><rect x="0" y="40" width="13" height="13" rx="2"></rect><rect x="5" y="40" width="13" height="13" rx="2"></rect><rect x="10" y="40" width="13" height="13" rx="2"></rect><rect x="15" y="40" width="13" height="13" rx="2"></rect><rect x="20" y="40" width="13" height="13" rx="2"></rect><rect x="25" y="40" width="13" height="13" rx="2"></rect><rect x="30" y="40" width="13" height="13" rx="2"></rect><rect x="35" y="40" width="13" height="13" rx="2"></rect><rect x="40" y="40" width="13" height="13" rx="2"></rect><rect x="0" y="45" width="13" height="13" rx="2"></rect><rect x="5" y="45" width="13" height="13" rx="2"></rect><rect x="10" y="45" width="13" height="13" rx="2"></rect><rect x="15" y="45" width="13" height="13" rx="2"></rect><rect x="20" y="45" width="13" height="13" rx="2"></rect><rect x="25" y="45" width="13" height="13" rx="2"></rect><rect x="30" y="45" width="13" height="13" rx="2"></rect><rect x="35" y="45" width="13" height="13" rx="2"></rect><rect x="40" y="45" width="13" height="13" rx="2"></rect><rect x="45" y="45" width="13" height="13" rx="2"></rect><rect x="0" y="50" width="13" height="13" rx="2"></rect><rect x="5" y="50" width="13" height="13" rx="2"></rect><rect x="10" y="50" width="13" height="13" rx="2"></rect><rect x="15" y="50" width="13" height="13" rx="2"></rect><rect x="20" y="50" width="13" height="13" rx="2"></rect><rect x="25" y="50" width="13" height="13" rx="2"></rect><rect x="30" y="50" width="13" height="13" rx="2"></rect><rect x="35" y="50" width="13" height="13" rx="2"></rect><rect x="40" y="50" width="13" height="13" rx="2"></rect><rect x="45" y="50" width="13" height="13" rx="2"></rect><rect x="50" y="50" width="13" height="13" rx="2"></rect><rect x="0" y="55" width="13" height="13" rx="2"></rect><rect x="5" y="55" width="13" height="13" rx="2"></rect><rect x="10" y="55" width="13" height="13" rx="2"></rect><rect x="15" y="55" width="13" height="13" rx="2"></rect><rect x="20" y="55" width="13" height="13" rx="2"></rect><rect x="25" y="55" width="13" height="13" rx="2"></rect><rect x="30" y="55" width="13" height="13" rx="2"></rect><rect x="0" y="60" width="13" height="13" rx="2"></rect><rect x="5" y="60" width="13" height="13" rx="2"></rect><rect x="10" y="60" width="13" height="13" rx="2"></rect><rect x="20" y="60" width="13" height="13" rx="2"></rect><rect x="25" y="60" width="13" height="13" rx="2"></rect><rect x="30" y="60" width="13" height="13" rx="2"></rect><rect x="35" y="60" width="13" height="13" rx="2"></rect><rect x="0" y="65" width="13" height="13" rx="2"></rect><rect x="5" y="65" width="13" height="13" rx="2"></rect><rect x="20" y="65" width="13" height="13" rx="2"></rect><rect x="25" y="65" width="13" height="13" rx="2"></rect><rect x="30" y="65" width="13" height="13" rx="2"></rect><rect x="35" y="65" width="13" height="13" rx="2"></rect><rect x="0" y="70" width="13" height="13" rx="2"></rect><rect x="25" y="70" width="13" height="13" rx="2"></rect><rect x="30" y="70" width="13" height="13" rx="2"></rect><rect x="35" y="70" width="13" height="13" rx="2"></rect><rect x="40" y="70" width="13" height="13" rx="2"></rect><rect x="25" y="75" width="13" height="13" rx="2"></rect><rect x="30" y="75" width="13" height="13" rx="2"></rect><rect x="35" y="75" width="13" height="13" rx="2"></rect><rect x="40" y="75" width="13" height="13" rx="2"></rect><rect x="30" y="80" width="13" height="13" rx="2"></rect><rect x="35" y="80" width="13" height="13" rx="2"></rect></g><g fill="#141416"><rect x="4" y="4" width="5.2" height="5.2"></rect><rect x="4" y="9" width="5.2" height="5.2"></rect><rect x="9" y="9" width="5.2" height="5.2"></rect><rect x="4" y="14" width="5.2" height="5.2"></rect><rect x="14" y="14" width="5.2" height="5.2"></rect><rect x="4" y="19" width="5.2" height="5.2"></rect><rect x="19" y="19" width="5.2" height="5.2"></rect><rect x="4" y="24" width="5.2" height="5.2"></rect><rect x="24" y="24" width="5.2" height="5.2"></rect><rect x="4" y="29" width="5.2" height="5.2"></rect><rect x="29" y="29" width="5.2" height="5.2"></rect><rect x="4" y="34" width="5.2" height="5.2"></rect><rect x="34" y="34" width="5.2" height="5.2"></rect><rect x="4" y="39" width="5.2" height="5.2"></rect><rect x="39" y="39" width="5.2" height="5.2"></rect><rect x="4" y="44" width="5.2" height="5.2"></rect><rect x="44" y="44" width="5.2" height="5.2"></rect><rect x="4" y="49" width="5.2" height="5.2"></rect><rect x="49" y="49" width="5.2" height="5.2"></rect><rect x="4" y="54" width="5.2" height="5.2"></rect><rect x="34" y="54" width="5.2" height="5.2"></rect><rect x="39" y="54" width="5.2" height="5.2"></rect><rect x="44" y="54" width="5.2" height="5.2"></rect><rect x="49" y="54" width="5.2" height="5.2"></rect><rect x="54" y="54" width="5.2" height="5.2"></rect><rect x="4" y="59" width="5.2" height="5.2"></rect><rect x="19" y="59" width="5.2" height="5.2"></rect><rect x="34" y="59" width="5.2" height="5.2"></rect><rect x="4" y="64" width="5.2" height="5.2"></rect><rect x="14" y="64" width="5.2" height="5.2"></rect><rect x="24" y="64" width="5.2" height="5.2"></rect><rect x="39" y="64" width="5.2" height="5.2"></rect><rect x="4" y="69" width="5.2" height="5.2"></rect><rect x="9" y="69" width="5.2" height="5.2"></rect><rect x="24" y="69" width="5.2" height="5.2"></rect><rect x="39" y="69" width="5.2" height="5.2"></rect><rect x="4" y="74" width="5.2" height="5.2"></rect><rect x="29" y="74" width="5.2" height="5.2"></rect><rect x="44" y="74" width="5.2" height="5.2"></rect><rect x="29" y="79" width="5.2" height="5.2"></rect><rect x="44" y="79" width="5.2" height="5.2"></rect><rect x="34" y="84" width="5.2" height="5.2"></rect><rect x="39" y="84" width="5.2" height="5.2"></rect></g><g fill="url(#pg12)"><rect x="9" y="14" width="5.2" height="5.2"></rect><rect x="9" y="19" width="5.2" height="5.2"></rect><rect x="14" y="19" width="5.2" height="5.2"></rect><rect x="9" y="24" width="5.2" height="5.2"></rect><rect x="14" y="24" width="5.2" height="5.2"></rect><rect x="19" y="24" width="5.2" height="5.2"></rect><rect x="9" y="29" width="5.2" height="5.2"></rect><rect x="14" y="29" width="5.2" height="5.2"></rect><rect x="19" y="29" width="5.2" height="5.2"></rect><rect x="24" y="29" width="5.2" height="5.2"></rect><rect x="9" y="34" width="5.2" height="5.2"></rect><rect x="14" y="34" width="5.2" height="5.2"></rect><rect x="19" y="34" width="5.2" height="5.2"></rect><rect x="24" y="34" width="5.2" height="5.2"></rect><rect x="29" y="34" width="5.2" height="5.2"></rect><rect x="9" y="39" width="5.2" height="5.2"></rect><rect x="14" y="39" width="5.2" height="5.2"></rect><rect x="19" y="39" width="5.2" height="5.2"></rect><rect x="24" y="39" width="5.2" height="5.2"></rect><rect x="29" y="39" width="5.2" height="5.2"></rect><rect x="34" y="39" width="5.2" height="5.2"></rect><rect x="9" y="44" width="5.2" height="5.2"></rect><rect x="14" y="44" width="5.2" height="5.2"></rect><rect x="19" y="44" width="5.2" height="5.2"></rect><rect x="24" y="44" width="5.2" height="5.2"></rect><rect x="29" y="44" width="5.2" height="5.2"></rect><rect x="34" y="44" width="5.2" height="5.2"></rect><rect x="39" y="44" width="5.2" height="5.2"></rect><rect x="9" y="49" width="5.2" height="5.2"></rect><rect x="14" y="49" width="5.2" height="5.2"></rect><rect x="19" y="49" width="5.2" height="5.2"></rect><rect x="24" y="49" width="5.2" height="5.2"></rect><rect x="29" y="49" width="5.2" height="5.2"></rect><rect x="34" y="49" width="5.2" height="5.2"></rect><rect x="39" y="49" width="5.2" height="5.2"></rect><rect x="44" y="49" width="5.2" height="5.2"></rect><rect x="9" y="54" width="5.2" height="5.2"></rect><rect x="14" y="54" width="5.2" height="5.2"></rect><rect x="19" y="54" width="5.2" height="5.2"></rect><rect x="24" y="54" width="5.2" height="5.2"></rect><rect x="29" y="54" width="5.2" height="5.2"></rect><rect x="9" y="59" width="5.2" height="5.2"></rect><rect x="14" y="59" width="5.2" height="5.2"></rect><rect x="24" y="59" width="5.2" height="5.2"></rect><rect x="29" y="59" width="5.2" height="5.2"></rect><rect x="9" y="64" width="5.2" height="5.2"></rect><rect x="29" y="64" width="5.2" height="5.2"></rect><rect x="34" y="64" width="5.2" height="5.2"></rect><rect x="29" y="69" width="5.2" height="5.2"></rect><rect x="34" y="69" width="5.2" height="5.2"></rect><rect x="34" y="74" width="5.2" height="5.2"></rect><rect x="39" y="74" width="5.2" height="5.2"></rect><rect x="34" y="79" width="5.2" height="5.2"></rect><rect x="39" y="79" width="5.2" height="5.2"></rect></g><g clip-path="url(#pc12)"><g data-glint="" transform="translate(-90 0)"><rect x="23.5" y="-30" width="14" height="153" fill="#fff" opacity=".8" filter="url(#pb12)" transform="rotate(25 31.5 46.5)"></rect></g></g></svg></Sticker></div></div>
    {/if}

    {#if show('n2')}
    <div class="obj self" role="presentation" data-id="n2" data-self data-sticker-host data-w="74" data-h="74"><div class="in"><Sticker variant="estrella" size={74} label={$t('hero.estrella')} /></div></div>
    {/if}
    {#if show('n9')}
    <div class="obj self" role="presentation" data-id="n9" data-self data-sticker-host data-w="84" data-h="84"><div class="in"><Sticker variant="destello" size={84} label={$t('hero.destello')} /></div></div>
    {/if}
    {#if show('n11')}
    <div class="obj self" role="presentation" data-id="n11" data-self data-sticker-host data-w="156" data-h="68"><div class="in"><Sticker label={$t('hero.ia')} tint="#ffe3f6"><svg width="156" height="68" viewBox="0 0 156 68"><g transform="rotate(-4 78 34)"><rect x="8" y="9" width="140" height="50" rx="25" fill="#ff8ae0" stroke="#fff" stroke-width="7" stroke-linejoin="round"></rect><text x="78" y="31" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="13" fill="#18181b">{$t('hero.ia1')}</text><text x="78" y="47" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-weight="700" font-size="13" fill="#18181b">{$t('hero.ia2')}</text></g></svg></Sticker></div></div>
    {/if}
</section>

<style>
  .desk {
    position: relative;
    height: var(--desk-h, clamp(560px, calc(100svh - var(--nav-height)), 860px));
    --desk-h-fallback: var(--desk-h, clamp(560px, calc(100svh - var(--nav-height)), 860px));
    overflow: hidden;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
    color: var(--text-primary);
  }
  .obj :global(svg) { display: block; }
.hello{position:absolute;left:50%;top:var(--hello-top,47%);transform:translate(-50%,-50%);width:min(560px,86%);text-align:center;z-index:1;pointer-events:none}
.hello h1{margin:0;font:italic 400 clamp(52px,8vw,92px)/1 var(--font-display);letter-spacing:-.01em}
@media (max-width:349px){.hello h1{font-size:44px}}
/* Botones bajo los stickers (z 4 < objetos 5): un sticker que se arrastra encima pasa por arriba. Con el menú
   de descargar CV abierto la fila sube sobre todo (49), bajo la nav (50). */
.hello-cta{position:absolute;left:50%;top:calc(var(--hello-top,47%) + var(--hello-h,0px) / 2 + 24px);transform:translateX(-50%);z-index:4;display:flex;gap:12px;align-items:flex-start;justify-content:center}
.hello-cta:has(:global(.menu)){z-index:49}
@media (max-width:699px){.hello{top:var(--hello-top-m,var(--hello-top,47%))}.hello-cta{top:calc(var(--hello-top-m,var(--hello-top,47%)) + var(--hello-h,0px) / 2 + 24px)}}
.hello-wide{width:min(var(--hello-w),50%)}
/* La card de vista previa del enlace tiene que quedar sobre los objetos: mientras se ve, el texto sube de capa */
.hello:has(:global(.pv:hover), :global(.pv:focus-within)){z-index:50}
@media (max-width:699px){.desk{height:var(--desk-h-m,var(--desk-h-fallback))}}
/* flowMobile: texto y botones en flujo; arriba queda espacio para la foto y el destello, abajo para la estrella y el cursor */
@media (max-width:699px){
  .desk.flow{height:auto;padding:176px 0 150px}
  .desk.flow .hello{position:relative;left:auto;top:auto;transform:none;margin:0 auto}
  .desk.flow .hello-cta{position:relative;left:auto;top:auto;transform:none;margin-top:24px;flex-wrap:wrap}
}
@media (max-width:700px){.hello-wide{width:86%}}
.hello-wide .bio,.hello-wide .bio-lead{max-width:none;text-wrap:pretty}
.bio-lead{margin:16px auto 0;max-width:46ch;font-size:16px;font-weight:var(--weight-semibold);color:var(--text-primary);text-wrap:balance}
.bio{margin:8px auto 0;max-width:46ch;font-size:16px;color:var(--text-secondary);text-wrap:balance}
.role{margin:12px auto 0;font-size:16px;color:var(--text-secondary)}
.obj{position:absolute;left:0;top:0;z-index:5;cursor:grab;touch-action:none;transform-origin:50% 50%}
.desk:global(.anim) .obj{transition:left .7s cubic-bezier(.3,1.3,.5,1),top .7s cubic-bezier(.3,1.3,.5,1),transform .7s ease}
.obj .in{transition:transform .25s ease,filter .25s ease;filter:drop-shadow(0 3px 4px rgba(0,0,0,.14))}
.obj:hover .in{transform:translateY(-4px) rotate(-1.5deg);filter:drop-shadow(0 10px 12px rgba(0,0,0,.18))}
.obj:global(.held){cursor:grabbing}
.obj:global(.held) .in{transform:scale(1.06) rotate(2deg);filter:drop-shadow(0 18px 20px rgba(0,0,0,.22))}
.obj svg{display:block}
/* Stickers: tienen su propio levantar, sombra y brillo (Sticker.svelte), sin el hover de los objetos */
.obj.self{cursor:auto}
.obj.self .in,.obj.self:hover .in,.obj.self:global(.held) .in{transform:none;filter:none}
.slot{background:#d9d7e0 center/cover no-repeat;display:grid;place-items:center;text-align:center;color:#6c6878;font-size:11px;line-height:1.25;padding:8px}
.slot.filled>*{display:none}
/* fotos como "componente": marco de selección con esquinas */
.comp{position:relative;display:block;outline:1.5px solid #8b5cf6;outline-offset:3px;border-radius:3px;background:#fff}
.comp .slot{width:100%;height:100%;padding:0;border-radius:3px}
.vin{position:relative;width:190px;height:190px;border-radius:50%;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.rec{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,transparent 0 40%,#0b0b0d 40% 42%,transparent 42%),repeating-radial-gradient(circle,#141416 0 1.6px,#1f1f23 1.6px 3.2px);animation:turn 5s linear infinite}
.lbl{position:absolute;left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;background:center/cover}
.lbl::after{content:"";position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:var(--bg-neutral-primary);box-shadow:inset 0 0 0 1px rgba(0,0,0,.3)}
.shine{position:absolute;inset:0;border-radius:50%;pointer-events:none;background:conic-gradient(from 20deg,transparent 0 8%,rgba(255,255,255,.14) 13%,transparent 19% 52%,rgba(255,255,255,.1) 60%,transparent 66%)}
.obj:global(.held) .rec{animation-play-state:paused}
@keyframes turn{to{transform:rotate(360deg)}}
.chat{width:300px;padding-top:10px;position:relative}
.cbox{position:relative;display:flex;align-items:center;gap:10px;height:56px;padding:0 9px 0 11px;background:#fff;border-radius:16px;color:#18181b;font:15px var(--font-body);box-shadow:0 1px 2px rgba(0,0,0,.08)}
.cic{width:32px;height:32px;border-radius:10px;background:#fbeee8;display:grid;place-items:center;flex:none}
.ctx{flex:1;white-space:nowrap}
.ctx i{display:inline-block;width:1.5px;height:17px;background:#5b4fd6;margin-left:2px;vertical-align:-3px;animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.csend{width:36px;height:36px;border-radius:50%;background:#18181b;display:grid;place-items:center;flex:none}
.hd{position:absolute;width:8px;height:8px;background:#fff;border:1.5px solid #8b5cf6}
.hd.a{top:-8px;left:-8px}.hd.b{top:-8px;right:-8px}.hd.c{bottom:-8px;left:-8px}.hd.d{bottom:-8px;right:-8px}
/* Entrada muy sutil: el texto sube apenas y aparece; los objetos aparecen
   escalonados con un mínimo de escala. Usa las propiedades translate/scale
   (no transform) para no pisar el hover ni el arrastre. */
.hello>*{animation:rise .9s cubic-bezier(.2,.7,.2,1) both}
.hello>:nth-child(2){animation-delay:.08s}
.hello>:nth-child(3){animation-delay:.16s}
@keyframes rise{from{opacity:0;translate:0 8px}}
.obj .in{animation:appear 1s cubic-bezier(.2,.7,.2,1) both;animation-delay:.25s}
.obj:nth-of-type(3) .in{animation-delay:.33s}
.obj:nth-of-type(4) .in{animation-delay:.41s}
.obj:nth-of-type(5) .in{animation-delay:.49s}
.obj:nth-of-type(6) .in{animation-delay:.57s}
.obj:nth-of-type(n+7) .in{animation-delay:.65s}
@keyframes appear{from{opacity:0;scale:.96}}
  @media (prefers-reduced-motion: reduce) {
    .rec, .ctx i { animation: none; }
    .hello>*, .obj .in { animation: none; }
  }
</style>
