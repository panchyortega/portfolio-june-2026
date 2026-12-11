<!--
  Hero de la home: escritorio interactivo.
  - Los objetos se arrastran (posiciones iniciales en LAYOUT: x, y como fracción del hero, y giro).
  - En el fondo se puede dibujar con el mouse; cada trazo se desvanece solo.
  - La lámpara cambia el tema claro/oscuro del sitio.
  - El vinilo gira y se detiene mientras se arrastra.
  - Los stickers metálicos tienen un brillo que sigue al cursor.
  Excepción de tokens: el home puede usar valores propios (ver AGENTS.md).
-->
<script>
  import { base } from '$app/paths';
  import { onMount } from 'svelte';
  import { toggleTheme } from '$lib/stores/theme.js';

  // textWidth: ancho del bloque de texto central (ej. para calzar con la columna de proyectos)
  let { textWidth = undefined } = $props();

  let stage;
  let ink;

  // [x, y, giro] — x/y como fracción del ancho/alto del hero
  const LAYOUT = {
    web:{photo:[.089,.19,0],ufirst:[.264,.114,-15],metal:[.216,.215,0],page:[.056,.493,0],pencil2:[.171,.493,0],pencil1:[.154,.562,-2],lamp:[.223,.583,0],chat:[.148,.769,0],cmd:[.33,.769,0],cd:[.745,.156,0],sticky:[.943,.183,0],ticket:[.886,.348,0],stk1:[.792,.534,-8],stk2:[.841,.507,9],hallo:[.921,.69,-3],pxcur:[.704,.762,0],perf:[.815,.773,0]},
    mobile:{lamp:[.065,.152,0],photo:[.259,.103,-3],stk1:[.428,.135,-5],stk2:[.5,.094,5],cd:[.724,.098,0],page:[.965,.17,0],ufirst:[.088,.403,-15],metal:[.037,.475,0],pxcur:[.926,.429,0],pencil2:[.105,.704,0],pencil1:[.07,.764,0],ticket:[.384,.773,0],perf:[.694,.76,0],hallo:[.88,.779,-3],sticky:[.223,.89,0],chat:[.568,.882,0],cmd:[.919,.921,4]}
  };

  onMount(() => {
    const ctx = ink.getContext('2d');
    const els = {};
    stage.querySelectorAll('.obj').forEach((e) => (els[e.dataset.id] = e));
    const ids = Object.keys(els);
    let st = {}, W = 0, H = 0, S = 1, z = 10, strokes = [], cur = null, raf = 0, drag = null, mode = '';

    const place = (id) => {
      const o = st[id], e = els[id];
      e.style.left = o.fx * W + 'px';
      e.style.top = o.fy * H + 'px';
      e.style.transform = `translate(-50%,-50%) rotate(${o.r}deg) scale(${S})`;
    };
    const placeAll = () => ids.forEach(place);

    function measure() {
      W = stage.clientWidth; H = stage.clientHeight;
      S = Math.max(0.5, Math.min(1, W / 1250));
      const d = devicePixelRatio || 1;
      ink.width = W * d; ink.height = H * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      redraw();
      const m = W < 700 ? 'mobile' : 'web';
      if (m !== mode) {
        mode = m;
        st = {};
        ids.forEach((id) => {
          const v = LAYOUT[mode][id] || [0.5, 0.5, 0];
          st[id] = { fx: v[0], fy: v[1], r: v[2] };
        });
      }
      placeAll();
    }

    /* mover objetos */
    function down(e) {
      const el = e.target.closest('.obj');
      if (!el) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      const id = el.dataset.id, R = stage.getBoundingClientRect();
      drag = { id, el, sx: e.clientX, sy: e.clientY, ox: e.clientX - R.left - st[id].fx * W, oy: e.clientY - R.top - st[id].fy * H, moved: false };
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
      o.fy = Math.max(0, Math.min(H, e.clientY - R.top - drag.oy)) / H;
      place(drag.id);
    }
    function up() {
      if (!drag) return;
      drag.el.classList.remove('held');
      if (!drag.moved && drag.id === 'lamp') { toggleTheme(); redraw(); }
      drag = null;
    }

    /* pincel: trazos que se desvanecen */
    const LIFE = 7000, FADE = 2500;
    function redraw() {
      ctx.clearRect(0, 0, W, H);
      ctx.lineCap = ctx.lineJoin = 'round';
      ctx.strokeStyle = document.documentElement.getAttribute('data-theme') === 'dark' ? '#b3abff' : '#6f63d9';
      ctx.lineWidth = 3;
      const now = performance.now();
      strokes = strokes.filter((s) => !s.t || now - s.t < LIFE + FADE);
      for (const s of strokes) {
        ctx.globalAlpha = 0.85 * (s.t ? Math.min(1, 1 - (now - s.t - LIFE) / FADE) : 1);
        ctx.beginPath();
        s.p.forEach((p, i) => (i ? ctx.lineTo(p[0] * W, p[1] * H) : ctx.moveTo(p[0] * W, p[1] * H)));
        ctx.stroke();
      }
      cancelAnimationFrame(raf);
      if (strokes.length) raf = requestAnimationFrame(redraw);
    }
    const pt = (e) => {
      const R = ink.getBoundingClientRect();
      return [(e.clientX - R.left) / R.width, (e.clientY - R.top) / R.height];
    };
    function inkDown(e) {
      if (e.pointerType === 'touch') return;
      ink.setPointerCapture(e.pointerId);
      cur = { p: [pt(e)], t: 0 };
      strokes.push(cur);
      redraw();
    }
    const inkMove = (e) => { if (cur) cur.p.push(pt(e)); };
    const inkUp = () => { if (cur) cur.t = performance.now(); cur = null; };

    stage.addEventListener('pointerdown', down);
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerup', up);
    stage.addEventListener('pointercancel', up);
    ink.addEventListener('pointerdown', inkDown);
    ink.addEventListener('pointermove', inkMove);
    ink.addEventListener('pointerup', inkUp);
    ink.addEventListener('pointercancel', inkUp);
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    measure();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  });
</script>

<section class="desk" bind:this={stage} aria-label="Escritorio interactivo">
  <div class="hello" class:hello-wide={textWidth} style={textWidth ? `--hello-w:${textWidth}` : undefined}>
    <h1>Panchi Ortega</h1>
    <p class="role">Product Designer<span>en Racional, Santiago</span></p>
    <p class="bio">Diseño productos que se entienden a la primera. Parto investigando antes de dibujar, ordeno lo complejo hasta que se vuelve simple y uso IA donde de verdad ahorra pasos.</p>
  </div>

    <div class="obj" role="presentation" data-id="cd" data-w="190" data-h="190">
        <div class="in vin"><span class="rec"><span class="lbl" style="background-image:url({base}/images/home/escritorio/rebeldes.jpg)"></span></span><span class="shine"></span></div>
      </div>
    <div class="obj" role="presentation" data-id="photo" data-w="150" data-h="185">
        <div class="in pola"><span class="slot filled" data-slot="photo" style="background-image:url({base}/images/home/escritorio/foto-panchi.jpg)"><span><svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="20" r="10" fill="#b9b5c6"></circle><path d="M8 52c2-12 10-18 19-18s17 6 19 18" fill="#b9b5c6"></path></svg>toca para subir tu foto</span></span><span class="cap hand">yo, en Stgo</span></div>
      </div>
    <div class="obj" role="presentation" data-id="page" data-w="154" data-h="250"><div class="in"><img src="{base}/images/home/escritorio/paleta.png" width="154" height="250" alt="Paleta de acuarelas" style="display:block" draggable="false"></div></div>
    <div class="obj" role="presentation" data-id="sticky" data-w="150" data-h="150"><div class="in sticky"><b>to do</b><ul><li class="ok">handoff</li><li>casos borde</li><li>QA con dev</li></ul></div></div>
    <div class="obj" role="presentation" data-id="ticket" data-w="260" data-h="104">
        <div class="in tkw"><div class="tk3"><div><div class="tkh"><span>BUS · SALÓN CAMA</span><span>Nº 004812</span></div><div class="tkr"><div><b>ANF</b><small>Antofagasta</small></div><svg width="46" height="14" viewBox="0 0 46 14" aria-hidden="true"><path d="M1 7h40" stroke="#b9b5c6" stroke-width="1.5" stroke-dasharray="2 3"></path><path d="M38 2l6 5-6 5" fill="none" stroke="#5b4fd6" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg><div style="text-align:right"><b>SCL</b><small>Santiago</small></div></div><div class="tkd"><span>Salida<b>22:40</b></span><span>Asiento<b>14</b></span><span>Andén<b>3</b></span></div></div><div class="tks"><span>IDA</span><svg width="40" height="34" viewBox="0 0 40 34" fill="#2b2a30" aria-hidden="true"><rect x="0" y="0" width="1" height="34"></rect><rect x="2.5" y="0" width="1" height="34"></rect><rect x="5.5" y="0" width="2" height="34"></rect><rect x="9.0" y="0" width="1" height="34"></rect><rect x="11.0" y="0" width="1" height="34"></rect><rect x="13.0" y="0" width="2" height="34"></rect><rect x="17.0" y="0" width="1.5" height="34"></rect><rect x="19.5" y="0" width="1" height="34"></rect><rect x="22.5" y="0" width="3" height="34"></rect><rect x="27.0" y="0" width="1.5" height="34"></rect><rect x="29.5" y="0" width="1" height="34"></rect><rect x="32.0" y="0" width="1" height="34"></rect><rect x="34.0" y="0" width="1.5" height="34"></rect><rect x="37.0" y="0" width="1" height="34"></rect><rect x="39.0" y="0" width="1.5" height="34"></rect></svg></div></div></div>
      </div>
    <div class="obj" role="presentation" data-id="pencil1" data-w="17" data-h="230"><div class="in"><img src="{base}/images/home/escritorio/pencil-pilot.png" width="17" height="230" alt="Portaminas Pilot azul" style="display:block" draggable="false"></div></div>
    <div class="obj" role="presentation" data-id="pencil2" data-w="17" data-h="230"><div class="in"><img src="{base}/images/home/escritorio/pen-gel.png" width="17" height="230" alt="Lápiz gel negro" style="display:block" draggable="false"></div></div>
    <div class="obj" role="presentation" data-id="stk1" data-w="76" data-h="108"><div class="in"><img class="tk" draggable="false" src="{base}/images/home/escritorio/sticker-vinabus.png" width="76" height="108" alt="Boleto de micro de Viña del Mar"></div></div>
    <div class="obj" role="presentation" data-id="stk2" data-w="71" data-h="108"><div class="in"><img class="tk" draggable="false" src="{base}/images/home/escritorio/sticker-directo.png" width="71" height="108" alt="Boleto de micro Directo, Valparaíso"></div></div>
    <div class="obj" role="presentation" data-id="perf" data-w="64" data-h="150"><div class="in"><img src="{base}/images/home/escritorio/perfume.png" width="64" height="150" alt="Perfume" style="display:block" draggable="false"></div></div>
    <div class="obj" role="presentation" data-id="lamp" data-w="80" data-h="170"><div class="in" id="lampIn"><img src="{base}/images/home/escritorio/lampara.png" width="80" height="170" alt="Lámpara" style="display:block" draggable="false"></div></div>
    <div class="obj" role="presentation" data-id="chat" data-w="300" data-h="80"><div class="in chat"><div class="cbox"><span class="cic"><img src="{base}/images/home/escritorio/claude-logo.png" width="20" height="20" alt="" draggable="false"></span><span class="ctx">Claudio, lávame la loza<i></i></span><span class="csend"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"></path></svg></span><b class="hd a"></b><b class="hd b"></b><b class="hd c"></b><b class="hd d"></b></div></div></div>
    <div class="obj" role="presentation" data-id="hallo" data-w="150" data-h="248"><div class="in" style="color:var(--ink)"><svg width="150" height="248" viewBox="0 0 200 330" overflow="visible" role="img" aria-label="Yo disfrazada de bruja, Halloween 2005"><defs><clipPath id="hwc"><ellipse cx="96" cy="62" rx="96" ry="58" transform="rotate(-4 96 62)"></ellipse><ellipse cx="104" cy="150" rx="96" ry="58" transform="rotate(3 104 150)"></ellipse><ellipse cx="98" cy="238" rx="96" ry="58" transform="rotate(-3 98 238)"></ellipse></clipPath></defs><image href="{base}/images/home/escritorio/halloween.jpg" x="0" y="0" width="200" height="300" preserveAspectRatio="xMidYMin slice" clip-path="url(#hwc)"></image><path id="hwp" d="M-22,238 A120,82 0 0 0 218,238" fill="none"></path><text font-family="'DM Serif Display',serif" font-style="italic" font-size="24" fill="currentColor" transform="rotate(-3 98 238)"><textPath href="#hwp" startOffset="50%" text-anchor="middle">halloween 2005</textPath></text></svg></div></div>
    <div class="obj" role="presentation" data-id="metal" data-w="92" data-h="92"><div class="in" data-svg="metal"><svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="Sticker metálico"><defs><linearGradient id="mt10" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="96" y2="96"><stop offset="0" stop-color="#d9dbe6"></stop><stop offset=".2" stop-color="#b9c7ff"></stop><stop offset=".38" stop-color="#f6d3ff"></stop><stop offset=".52" stop-color="#ffffff"></stop><stop offset=".66" stop-color="#cdfff0"></stop><stop offset=".82" stop-color="#a9b1c9"></stop><stop offset="1" stop-color="#eceef5"></stop><animateTransform attributeName="gradientTransform" type="rotate" from="0 48 48" to="360 48 48" dur="7s" repeatCount="indefinite"></animateTransform></linearGradient><radialGradient id="mh10" cx=".3" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".8"></stop><stop offset=".5" stop-color="#fff" stop-opacity="0"></stop></radialGradient><clipPath id="mc10"><circle cx="48" cy="48" r="46"></circle></clipPath><filter id="mb10"><feGaussianBlur stdDeviation="3"></feGaussianBlur></filter></defs><circle cx="48" cy="48" r="46" fill="url(#mt10)"></circle><circle cx="48" cy="48" r="46" fill="url(#mh10)"></circle><g clip-path="url(#mc10)"><g data-glint="" transform="translate(-90 0)"><rect x="38" y="-40" width="20" height="176" fill="#fff" opacity=".7" filter="url(#mb10)" transform="rotate(25 48 48)"></rect></g></g><circle cx="48" cy="48" r="46" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.4"></circle><path d="M48 28C51 45 51 45 68 48C51 51 51 51 48 68C45 51 45 51 28 48C45 45 45 45 48 28Z" fill="#141416"></path></svg></div></div>
    <div class="obj" role="presentation" data-id="cmd" data-w="92" data-h="92"><div class="in" data-svg="cmdz"><svg width="92" height="92" viewBox="0 0 92 92" role="img" aria-label="Sticker tecla comando"><rect x="1" y="1" width="90" height="90" rx="22" fill="#fff"></rect><rect x="8" y="10" width="76" height="74" rx="16" fill="#18181b"></rect><rect x="12" y="10" width="68" height="62" rx="13" fill="#3a3842"></rect><rect x="14" y="12" width="64" height="56" rx="11" fill="#2f2e35"></rect><path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" transform="translate(26 20) scale(1.67)" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></div></div>
    <div class="obj" role="presentation" data-id="ufirst" data-w="160" data-h="74"><div class="in" data-svg="userfirst"><svg width="160" height="74" viewBox="0 0 160 74" role="img" aria-label="Sticker user first"><polygon points="159.0,37.0 154.8,39.3 158.3,41.9 153.4,44.0 156.1,46.7 150.7,48.4 152.5,51.3 146.6,52.7 147.5,55.7 141.3,56.7 141.3,59.7 134.8,60.3 133.9,63.3 127.3,63.5 125.6,66.4 119.0,66.2 116.3,69.0 109.9,68.3 106.5,70.9 100.2,69.9 96.1,72.2 90.2,70.9 85.4,72.9 80.0,71.2 74.6,72.9 69.8,70.9 63.9,72.2 59.8,69.9 53.5,70.9 50.1,68.3 43.7,69.0 41.0,66.2 34.4,66.4 32.7,63.5 26.1,63.3 25.2,60.3 18.7,59.7 18.7,56.7 12.5,55.7 13.4,52.7 7.5,51.3 9.3,48.4 3.9,46.7 6.6,44.0 1.7,41.9 5.2,39.3 1.0,37.0 5.2,34.7 1.7,32.1 6.6,30.0 3.9,27.3 9.3,25.6 7.5,22.7 13.4,21.3 12.5,18.3 18.7,17.3 18.7,14.3 25.2,13.7 26.1,10.7 32.7,10.5 34.4,7.6 41.0,7.8 43.7,5.0 50.1,5.7 53.5,3.1 59.8,4.1 63.9,1.8 69.8,3.1 74.6,1.1 80.0,2.8 85.4,1.1 90.2,3.1 96.1,1.8 100.2,4.1 106.5,3.1 109.9,5.7 116.3,5.0 119.0,7.8 125.6,7.6 127.3,10.5 133.9,10.7 134.8,13.7 141.3,14.3 141.3,17.3 147.5,18.3 146.6,21.3 152.5,22.7 150.7,25.6 156.1,27.3 153.4,30.0 158.3,32.1 154.8,34.7" fill="#ff8ae0" transform="rotate(-8 80 37)"></polygon><g transform="rotate(-8 80 37)"><text x="80" y="34" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-size="15" fill="#4a0d6b">USER</text><text x="80" y="48" text-anchor="middle" font-family="'Space Grotesk',sans-serif" font-size="15" fill="#4a0d6b">FIRST</text><path d="M30 34C30.9 39.1 30.9 39.1 36 40C30.9 40.9 30.9 40.9 30 46C29.1 40.9 29.1 40.9 24 40C29.1 39.1 29.1 39.1 30 34Z" fill="#4a0d6b"></path><path d="M130 28C130.9 33.1 130.9 33.1 136 34C130.9 34.9 130.9 34.9 130 40C129.1 34.9 129.1 34.9 124 34C129.1 33.1 129.1 33.1 130 28Z" fill="#4a0d6b"></path></g></svg></div></div>
    <div class="obj" role="presentation" data-id="pxcur" data-w="63" data-h="93"><div class="in" data-svg="pxl"><svg width="63" height="93" viewBox="0 0 63 93" role="img" aria-label="Sticker cursor pixel"><defs><linearGradient id="pg12" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="63" y2="93"><stop offset="0" stop-color="#d9dbe6"></stop><stop offset=".25" stop-color="#b9c7ff"></stop><stop offset=".45" stop-color="#f6d3ff"></stop><stop offset=".6" stop-color="#ffffff"></stop><stop offset=".75" stop-color="#cdfff0"></stop><stop offset="1" stop-color="#a9b1c9"></stop><animateTransform attributeName="gradientTransform" type="rotate" from="0 31.5 46.5" to="360 31.5 46.5" dur="7s" repeatCount="indefinite"></animateTransform></linearGradient><clipPath id="pc12"><rect x="9" y="14" width="5.2" height="5.2"></rect><rect x="9" y="19" width="5.2" height="5.2"></rect><rect x="14" y="19" width="5.2" height="5.2"></rect><rect x="9" y="24" width="5.2" height="5.2"></rect><rect x="14" y="24" width="5.2" height="5.2"></rect><rect x="19" y="24" width="5.2" height="5.2"></rect><rect x="9" y="29" width="5.2" height="5.2"></rect><rect x="14" y="29" width="5.2" height="5.2"></rect><rect x="19" y="29" width="5.2" height="5.2"></rect><rect x="24" y="29" width="5.2" height="5.2"></rect><rect x="9" y="34" width="5.2" height="5.2"></rect><rect x="14" y="34" width="5.2" height="5.2"></rect><rect x="19" y="34" width="5.2" height="5.2"></rect><rect x="24" y="34" width="5.2" height="5.2"></rect><rect x="29" y="34" width="5.2" height="5.2"></rect><rect x="9" y="39" width="5.2" height="5.2"></rect><rect x="14" y="39" width="5.2" height="5.2"></rect><rect x="19" y="39" width="5.2" height="5.2"></rect><rect x="24" y="39" width="5.2" height="5.2"></rect><rect x="29" y="39" width="5.2" height="5.2"></rect><rect x="34" y="39" width="5.2" height="5.2"></rect><rect x="9" y="44" width="5.2" height="5.2"></rect><rect x="14" y="44" width="5.2" height="5.2"></rect><rect x="19" y="44" width="5.2" height="5.2"></rect><rect x="24" y="44" width="5.2" height="5.2"></rect><rect x="29" y="44" width="5.2" height="5.2"></rect><rect x="34" y="44" width="5.2" height="5.2"></rect><rect x="39" y="44" width="5.2" height="5.2"></rect><rect x="9" y="49" width="5.2" height="5.2"></rect><rect x="14" y="49" width="5.2" height="5.2"></rect><rect x="19" y="49" width="5.2" height="5.2"></rect><rect x="24" y="49" width="5.2" height="5.2"></rect><rect x="29" y="49" width="5.2" height="5.2"></rect><rect x="34" y="49" width="5.2" height="5.2"></rect><rect x="39" y="49" width="5.2" height="5.2"></rect><rect x="44" y="49" width="5.2" height="5.2"></rect><rect x="9" y="54" width="5.2" height="5.2"></rect><rect x="14" y="54" width="5.2" height="5.2"></rect><rect x="19" y="54" width="5.2" height="5.2"></rect><rect x="24" y="54" width="5.2" height="5.2"></rect><rect x="29" y="54" width="5.2" height="5.2"></rect><rect x="9" y="59" width="5.2" height="5.2"></rect><rect x="14" y="59" width="5.2" height="5.2"></rect><rect x="24" y="59" width="5.2" height="5.2"></rect><rect x="29" y="59" width="5.2" height="5.2"></rect><rect x="9" y="64" width="5.2" height="5.2"></rect><rect x="29" y="64" width="5.2" height="5.2"></rect><rect x="34" y="64" width="5.2" height="5.2"></rect><rect x="29" y="69" width="5.2" height="5.2"></rect><rect x="34" y="69" width="5.2" height="5.2"></rect><rect x="34" y="74" width="5.2" height="5.2"></rect><rect x="39" y="74" width="5.2" height="5.2"></rect><rect x="34" y="79" width="5.2" height="5.2"></rect><rect x="39" y="79" width="5.2" height="5.2"></rect></clipPath><filter id="pb12"><feGaussianBlur stdDeviation="2.5"></feGaussianBlur></filter></defs><g fill="#fff"><rect x="0" y="0" width="13" height="13" rx="2"></rect><rect x="0" y="5" width="13" height="13" rx="2"></rect><rect x="5" y="5" width="13" height="13" rx="2"></rect><rect x="0" y="10" width="13" height="13" rx="2"></rect><rect x="5" y="10" width="13" height="13" rx="2"></rect><rect x="10" y="10" width="13" height="13" rx="2"></rect><rect x="0" y="15" width="13" height="13" rx="2"></rect><rect x="5" y="15" width="13" height="13" rx="2"></rect><rect x="10" y="15" width="13" height="13" rx="2"></rect><rect x="15" y="15" width="13" height="13" rx="2"></rect><rect x="0" y="20" width="13" height="13" rx="2"></rect><rect x="5" y="20" width="13" height="13" rx="2"></rect><rect x="10" y="20" width="13" height="13" rx="2"></rect><rect x="15" y="20" width="13" height="13" rx="2"></rect><rect x="20" y="20" width="13" height="13" rx="2"></rect><rect x="0" y="25" width="13" height="13" rx="2"></rect><rect x="5" y="25" width="13" height="13" rx="2"></rect><rect x="10" y="25" width="13" height="13" rx="2"></rect><rect x="15" y="25" width="13" height="13" rx="2"></rect><rect x="20" y="25" width="13" height="13" rx="2"></rect><rect x="25" y="25" width="13" height="13" rx="2"></rect><rect x="0" y="30" width="13" height="13" rx="2"></rect><rect x="5" y="30" width="13" height="13" rx="2"></rect><rect x="10" y="30" width="13" height="13" rx="2"></rect><rect x="15" y="30" width="13" height="13" rx="2"></rect><rect x="20" y="30" width="13" height="13" rx="2"></rect><rect x="25" y="30" width="13" height="13" rx="2"></rect><rect x="30" y="30" width="13" height="13" rx="2"></rect><rect x="0" y="35" width="13" height="13" rx="2"></rect><rect x="5" y="35" width="13" height="13" rx="2"></rect><rect x="10" y="35" width="13" height="13" rx="2"></rect><rect x="15" y="35" width="13" height="13" rx="2"></rect><rect x="20" y="35" width="13" height="13" rx="2"></rect><rect x="25" y="35" width="13" height="13" rx="2"></rect><rect x="30" y="35" width="13" height="13" rx="2"></rect><rect x="35" y="35" width="13" height="13" rx="2"></rect><rect x="0" y="40" width="13" height="13" rx="2"></rect><rect x="5" y="40" width="13" height="13" rx="2"></rect><rect x="10" y="40" width="13" height="13" rx="2"></rect><rect x="15" y="40" width="13" height="13" rx="2"></rect><rect x="20" y="40" width="13" height="13" rx="2"></rect><rect x="25" y="40" width="13" height="13" rx="2"></rect><rect x="30" y="40" width="13" height="13" rx="2"></rect><rect x="35" y="40" width="13" height="13" rx="2"></rect><rect x="40" y="40" width="13" height="13" rx="2"></rect><rect x="0" y="45" width="13" height="13" rx="2"></rect><rect x="5" y="45" width="13" height="13" rx="2"></rect><rect x="10" y="45" width="13" height="13" rx="2"></rect><rect x="15" y="45" width="13" height="13" rx="2"></rect><rect x="20" y="45" width="13" height="13" rx="2"></rect><rect x="25" y="45" width="13" height="13" rx="2"></rect><rect x="30" y="45" width="13" height="13" rx="2"></rect><rect x="35" y="45" width="13" height="13" rx="2"></rect><rect x="40" y="45" width="13" height="13" rx="2"></rect><rect x="45" y="45" width="13" height="13" rx="2"></rect><rect x="0" y="50" width="13" height="13" rx="2"></rect><rect x="5" y="50" width="13" height="13" rx="2"></rect><rect x="10" y="50" width="13" height="13" rx="2"></rect><rect x="15" y="50" width="13" height="13" rx="2"></rect><rect x="20" y="50" width="13" height="13" rx="2"></rect><rect x="25" y="50" width="13" height="13" rx="2"></rect><rect x="30" y="50" width="13" height="13" rx="2"></rect><rect x="35" y="50" width="13" height="13" rx="2"></rect><rect x="40" y="50" width="13" height="13" rx="2"></rect><rect x="45" y="50" width="13" height="13" rx="2"></rect><rect x="50" y="50" width="13" height="13" rx="2"></rect><rect x="0" y="55" width="13" height="13" rx="2"></rect><rect x="5" y="55" width="13" height="13" rx="2"></rect><rect x="10" y="55" width="13" height="13" rx="2"></rect><rect x="15" y="55" width="13" height="13" rx="2"></rect><rect x="20" y="55" width="13" height="13" rx="2"></rect><rect x="25" y="55" width="13" height="13" rx="2"></rect><rect x="30" y="55" width="13" height="13" rx="2"></rect><rect x="0" y="60" width="13" height="13" rx="2"></rect><rect x="5" y="60" width="13" height="13" rx="2"></rect><rect x="10" y="60" width="13" height="13" rx="2"></rect><rect x="20" y="60" width="13" height="13" rx="2"></rect><rect x="25" y="60" width="13" height="13" rx="2"></rect><rect x="30" y="60" width="13" height="13" rx="2"></rect><rect x="35" y="60" width="13" height="13" rx="2"></rect><rect x="0" y="65" width="13" height="13" rx="2"></rect><rect x="5" y="65" width="13" height="13" rx="2"></rect><rect x="20" y="65" width="13" height="13" rx="2"></rect><rect x="25" y="65" width="13" height="13" rx="2"></rect><rect x="30" y="65" width="13" height="13" rx="2"></rect><rect x="35" y="65" width="13" height="13" rx="2"></rect><rect x="0" y="70" width="13" height="13" rx="2"></rect><rect x="25" y="70" width="13" height="13" rx="2"></rect><rect x="30" y="70" width="13" height="13" rx="2"></rect><rect x="35" y="70" width="13" height="13" rx="2"></rect><rect x="40" y="70" width="13" height="13" rx="2"></rect><rect x="25" y="75" width="13" height="13" rx="2"></rect><rect x="30" y="75" width="13" height="13" rx="2"></rect><rect x="35" y="75" width="13" height="13" rx="2"></rect><rect x="40" y="75" width="13" height="13" rx="2"></rect><rect x="30" y="80" width="13" height="13" rx="2"></rect><rect x="35" y="80" width="13" height="13" rx="2"></rect></g><g fill="#141416"><rect x="4" y="4" width="5.2" height="5.2"></rect><rect x="4" y="9" width="5.2" height="5.2"></rect><rect x="9" y="9" width="5.2" height="5.2"></rect><rect x="4" y="14" width="5.2" height="5.2"></rect><rect x="14" y="14" width="5.2" height="5.2"></rect><rect x="4" y="19" width="5.2" height="5.2"></rect><rect x="19" y="19" width="5.2" height="5.2"></rect><rect x="4" y="24" width="5.2" height="5.2"></rect><rect x="24" y="24" width="5.2" height="5.2"></rect><rect x="4" y="29" width="5.2" height="5.2"></rect><rect x="29" y="29" width="5.2" height="5.2"></rect><rect x="4" y="34" width="5.2" height="5.2"></rect><rect x="34" y="34" width="5.2" height="5.2"></rect><rect x="4" y="39" width="5.2" height="5.2"></rect><rect x="39" y="39" width="5.2" height="5.2"></rect><rect x="4" y="44" width="5.2" height="5.2"></rect><rect x="44" y="44" width="5.2" height="5.2"></rect><rect x="4" y="49" width="5.2" height="5.2"></rect><rect x="49" y="49" width="5.2" height="5.2"></rect><rect x="4" y="54" width="5.2" height="5.2"></rect><rect x="34" y="54" width="5.2" height="5.2"></rect><rect x="39" y="54" width="5.2" height="5.2"></rect><rect x="44" y="54" width="5.2" height="5.2"></rect><rect x="49" y="54" width="5.2" height="5.2"></rect><rect x="54" y="54" width="5.2" height="5.2"></rect><rect x="4" y="59" width="5.2" height="5.2"></rect><rect x="19" y="59" width="5.2" height="5.2"></rect><rect x="34" y="59" width="5.2" height="5.2"></rect><rect x="4" y="64" width="5.2" height="5.2"></rect><rect x="14" y="64" width="5.2" height="5.2"></rect><rect x="24" y="64" width="5.2" height="5.2"></rect><rect x="39" y="64" width="5.2" height="5.2"></rect><rect x="4" y="69" width="5.2" height="5.2"></rect><rect x="9" y="69" width="5.2" height="5.2"></rect><rect x="24" y="69" width="5.2" height="5.2"></rect><rect x="39" y="69" width="5.2" height="5.2"></rect><rect x="4" y="74" width="5.2" height="5.2"></rect><rect x="29" y="74" width="5.2" height="5.2"></rect><rect x="44" y="74" width="5.2" height="5.2"></rect><rect x="29" y="79" width="5.2" height="5.2"></rect><rect x="44" y="79" width="5.2" height="5.2"></rect><rect x="34" y="84" width="5.2" height="5.2"></rect><rect x="39" y="84" width="5.2" height="5.2"></rect></g><g fill="url(#pg12)"><rect x="9" y="14" width="5.2" height="5.2"></rect><rect x="9" y="19" width="5.2" height="5.2"></rect><rect x="14" y="19" width="5.2" height="5.2"></rect><rect x="9" y="24" width="5.2" height="5.2"></rect><rect x="14" y="24" width="5.2" height="5.2"></rect><rect x="19" y="24" width="5.2" height="5.2"></rect><rect x="9" y="29" width="5.2" height="5.2"></rect><rect x="14" y="29" width="5.2" height="5.2"></rect><rect x="19" y="29" width="5.2" height="5.2"></rect><rect x="24" y="29" width="5.2" height="5.2"></rect><rect x="9" y="34" width="5.2" height="5.2"></rect><rect x="14" y="34" width="5.2" height="5.2"></rect><rect x="19" y="34" width="5.2" height="5.2"></rect><rect x="24" y="34" width="5.2" height="5.2"></rect><rect x="29" y="34" width="5.2" height="5.2"></rect><rect x="9" y="39" width="5.2" height="5.2"></rect><rect x="14" y="39" width="5.2" height="5.2"></rect><rect x="19" y="39" width="5.2" height="5.2"></rect><rect x="24" y="39" width="5.2" height="5.2"></rect><rect x="29" y="39" width="5.2" height="5.2"></rect><rect x="34" y="39" width="5.2" height="5.2"></rect><rect x="9" y="44" width="5.2" height="5.2"></rect><rect x="14" y="44" width="5.2" height="5.2"></rect><rect x="19" y="44" width="5.2" height="5.2"></rect><rect x="24" y="44" width="5.2" height="5.2"></rect><rect x="29" y="44" width="5.2" height="5.2"></rect><rect x="34" y="44" width="5.2" height="5.2"></rect><rect x="39" y="44" width="5.2" height="5.2"></rect><rect x="9" y="49" width="5.2" height="5.2"></rect><rect x="14" y="49" width="5.2" height="5.2"></rect><rect x="19" y="49" width="5.2" height="5.2"></rect><rect x="24" y="49" width="5.2" height="5.2"></rect><rect x="29" y="49" width="5.2" height="5.2"></rect><rect x="34" y="49" width="5.2" height="5.2"></rect><rect x="39" y="49" width="5.2" height="5.2"></rect><rect x="44" y="49" width="5.2" height="5.2"></rect><rect x="9" y="54" width="5.2" height="5.2"></rect><rect x="14" y="54" width="5.2" height="5.2"></rect><rect x="19" y="54" width="5.2" height="5.2"></rect><rect x="24" y="54" width="5.2" height="5.2"></rect><rect x="29" y="54" width="5.2" height="5.2"></rect><rect x="9" y="59" width="5.2" height="5.2"></rect><rect x="14" y="59" width="5.2" height="5.2"></rect><rect x="24" y="59" width="5.2" height="5.2"></rect><rect x="29" y="59" width="5.2" height="5.2"></rect><rect x="9" y="64" width="5.2" height="5.2"></rect><rect x="29" y="64" width="5.2" height="5.2"></rect><rect x="34" y="64" width="5.2" height="5.2"></rect><rect x="29" y="69" width="5.2" height="5.2"></rect><rect x="34" y="69" width="5.2" height="5.2"></rect><rect x="34" y="74" width="5.2" height="5.2"></rect><rect x="39" y="74" width="5.2" height="5.2"></rect><rect x="34" y="79" width="5.2" height="5.2"></rect><rect x="39" y="79" width="5.2" height="5.2"></rect></g><g clip-path="url(#pc12)"><g data-glint="" transform="translate(-90 0)"><rect x="23.5" y="-30" width="14" height="153" fill="#fff" opacity=".8" filter="url(#pb12)" transform="rotate(25 31.5 46.5)"></rect></g></g></svg></div></div>

  <canvas class="ink" bind:this={ink}></canvas>
</section>

<style>
  .desk {
    position: relative;
    height: clamp(560px, calc(100svh - var(--nav-height)), 860px);
    overflow: hidden;
    touch-action: pan-y;
    user-select: none;
    -webkit-user-select: none;
    color: var(--text-primary);
  }
  .obj :global(svg) { display: block; }
.hello{position:absolute;left:50%;top:47%;transform:translate(-50%,-50%);width:min(560px,86%);text-align:center;z-index:1;pointer-events:none}
.hello h1{margin:0;font:italic 400 clamp(52px,8vw,92px)/1 var(--font-display);letter-spacing:-.01em}
.role{margin:14px 0 0;font-size:15px;font-weight:600}
.role span{display:block;font-weight:400;font-size:13px;color:var(--text-secondary);font-style:italic}
.hello-wide{width:min(var(--hello-w),50%)}
@media (max-width:700px){.hello-wide{width:86%}}
.hello-wide .bio{max-width:none;text-wrap:pretty}
.bio{margin:16px auto 0;max-width:46ch;font-size:16px;color:var(--text-secondary);text-wrap:balance}
.ink{position:absolute;inset:0;z-index:2;width:100%;height:100%;cursor:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cpath d='M15 17L27 4l2 2-13 11z' fill='%23c2563b' stroke='%23fff'/%3E%3Cpath d='M12 15l5 5-2 2-5-5z' fill='%23c9c9d1' stroke='%23fff'/%3E%3Cpath d='M10 17l5 5c-2 4-6 6-12 7 1-6 3-10 7-12z' fill='%236b4a3a' stroke='%23fff'/%3E%3C/svg%3E") 3 29,crosshair}
.obj{position:absolute;left:0;top:0;z-index:5;cursor:grab;touch-action:none;transform-origin:50% 50%}
.desk:global(.anim) .obj{transition:left .7s cubic-bezier(.3,1.3,.5,1),top .7s cubic-bezier(.3,1.3,.5,1),transform .7s ease}
.obj .in{transition:transform .25s ease,filter .25s ease;filter:drop-shadow(0 3px 4px rgba(0,0,0,.14))}
.obj:hover .in{transform:translateY(-4px) rotate(-1.5deg);filter:drop-shadow(0 10px 12px rgba(0,0,0,.18))}
.obj:global(.held){cursor:grabbing}
.obj:global(.held) .in{transform:scale(1.06) rotate(2deg);filter:drop-shadow(0 18px 20px rgba(0,0,0,.22))}
.obj svg{display:block}
.slot{background:#d9d7e0 center/cover no-repeat;display:grid;place-items:center;text-align:center;color:#6c6878;font-size:11px;line-height:1.25;padding:8px}
.slot.filled>*{display:none}
.vin{position:relative;width:190px;height:190px;border-radius:50%;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.rec{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle,transparent 0 40%,#0b0b0d 40% 42%,transparent 42%),repeating-radial-gradient(circle,#141416 0 1.6px,#1f1f23 1.6px 3.2px);animation:turn 5s linear infinite}
.lbl{position:absolute;left:50%;top:50%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;background:center/cover}
.lbl::after{content:"";position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;border-radius:50%;background:var(--bg-neutral-primary);box-shadow:inset 0 0 0 1px rgba(0,0,0,.3)}
.shine{position:absolute;inset:0;border-radius:50%;pointer-events:none;background:conic-gradient(from 20deg,transparent 0 8%,rgba(255,255,255,.14) 13%,transparent 19% 52%,rgba(255,255,255,.1) 60%,transparent 66%)}
.obj:global(.held) .rec{animation-play-state:paused}
@keyframes turn{to{transform:rotate(360deg)}}
.pola{width:150px;padding:9px 9px 36px;background:#fff;border-radius:2px;position:relative}
.pola .slot{width:132px;height:140px}
.pola .cap{position:absolute;left:0;right:0;bottom:4px;text-align:center;font-size:21px;color:#3a3845}
.sticky{width:150px;height:150px;background:#d9d3ff;padding:14px 14px;font:700 22px/1.05 Caveat,cursive;color:#2e2766;box-shadow:inset 0 -14px 18px -14px rgba(0,0,0,.18)}
.sticky b{display:block;font-size:27px;margin-bottom:7px}
.sticky ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.sticky li{display:flex;gap:7px;align-items:center;font-weight:500}
.sticky li::before{content:"";width:11px;height:11px;border:2px solid #2e2766;border-radius:3px;flex:none}
.sticky li.ok{text-decoration:line-through;opacity:.7}
.sticky li.ok::before{background:#2e2766 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10'%3E%3Cpath d='M2 5l2 2 4-4' stroke='%23d9d3ff' stroke-width='1.8' fill='none'/%3E%3C/svg%3E") center/9px no-repeat}
.tkw{width:260px;height:104px;transform:perspective(700px) rotateX(10deg) rotateY(-9deg) rotateZ(-1deg)}
.tk3{position:relative;width:100%;height:100%;display:grid;grid-template-columns:1fr 64px;border-radius:10px;overflow:hidden;color:#1d1c22;background:linear-gradient(165deg,#fff 0%,#f7f6f2 50%,#e6e3dc 100%);-webkit-mask:radial-gradient(circle 7px at 196px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 7px at 196px 100%,#0000 98%,#000) bottom/100% 51% no-repeat;mask:radial-gradient(circle 7px at 196px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 7px at 196px 100%,#0000 98%,#000) bottom/100% 51% no-repeat}
.tk3::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(115deg,transparent 25%,rgba(255,255,255,.75) 42%,transparent 58%),linear-gradient(0deg,rgba(0,0,0,.06),transparent 30%)}
.tkh{display:flex;justify-content:space-between;background:linear-gradient(90deg,#5b4fd6,#7a6ff0);color:#fff;font:600 9px/1 var(--font-body);padding:6px 12px;letter-spacing:.04em}
.tkr{display:flex;align-items:center;justify-content:space-between;padding:8px 12px 3px}
.tkr b{display:block;font:600 22px/1 var(--font-body);letter-spacing:-.02em}
.tkr small{font-size:9px;color:#6b6876}
.tkd{display:flex;gap:14px;padding:2px 12px;font-size:8.5px;color:#6b6876;line-height:1.2}.tkd b{display:block;color:#1d1c22;font-size:10.5px}
.tks{border-left:1.5px dashed #cfccd6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;background:linear-gradient(165deg,#f4f2ff,#e3dffa)}
.tks span{font:700 10px var(--font-body);letter-spacing:.25em;color:#5b4fd6;padding-left:.25em}
.chat{width:300px;padding-top:10px;position:relative}
.cbox{position:relative;display:flex;align-items:center;gap:10px;height:56px;padding:0 9px 0 11px;background:#fff;border-radius:16px;outline:1.5px solid #8b5cf6;outline-offset:3px;color:#18181b;font:15px var(--font-body);box-shadow:0 1px 2px rgba(0,0,0,.08)}
.cic{width:32px;height:32px;border-radius:10px;background:#fbeee8;display:grid;place-items:center;flex:none}
.ctx{flex:1;white-space:nowrap}
.ctx i{display:inline-block;width:1.5px;height:17px;background:#5b4fd6;margin-left:2px;vertical-align:-3px;animation:blink 1s steps(1) infinite}
@keyframes blink{50%{opacity:0}}
.csend{width:36px;height:36px;border-radius:50%;background:#18181b;display:grid;place-items:center;flex:none}
.hd{position:absolute;width:8px;height:8px;background:#fff;border:1.5px solid #8b5cf6}
.hd.a{top:-8px;left:-8px}.hd.b{top:-8px;right:-8px}.hd.c{bottom:-8px;left:-8px}.hd.d{bottom:-8px;right:-8px}
.tk{display:block;filter:saturate(1.05)}
@media(pointer:coarse){.ink{pointer-events:none}}
  @media (prefers-reduced-motion: reduce) {
    .rec, .ctx i { animation: none; }
  }
</style>
