<script>
  /**
   * Lanyard — credencial colgante con física (cordón Verlet). Se arrastra y se lanza, se balancea,
   * y un clic (o Enter) la da vuelta. Llena el ancho de su contenedor; el alto lo define `height`.
   * Es una ilustración: el papel y la tinta llevan colores propios que no cambian con el tema
   * (excepción a la regla de tokens, como los stickers). Respeta prefers-reduced-motion.
   * @prop {string} photo - ruta de la foto de la credencial
   */
  import { onMount } from 'svelte';
  import { t } from '$lib/i18n/ui.js';

  let { photo } = $props();

  let hang, badge, path, clip;
  let flipped = $state(false);
  let dragging = $state(false);

  onMount(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = 12, G = 2600, DT = 1 / 120;
    let W, H, pts, links, grab = null, down, lastW = 0, lastH = 0;
    const P = (x, y, w) => ({ x, y, px: x, py: y, w });
    const link = (a, b) => ({ a, b, d: Math.hypot(a.x - b.x, a.y - b.y) });

    function build() {
      const cw = hang.clientWidth, ch = hang.clientHeight;
      if (Math.abs(cw - lastW) < 2 && Math.abs(ch - lastH) < 90) return;
      lastW = cw; lastH = ch;
      W = Math.min(cw * 0.86, 270, ch * 0.36); H = W * 1.55;
      badge.style.width = W + 'px'; badge.style.height = H + 'px'; badge.style.fontSize = W / 19 + 'px';
      const ax = cw / 2, top = -30, ringY = Math.max(70, ch * 0.5 - H / 2 - 10);
      const seg = (ringY - top) / N;
      path.style.strokeWidth = Math.max(3.5, W * 0.022) + 'px';
      const tilt = calm ? 0 : 0.6;
      pts = [];
      for (let i = 0; i <= N; i++) pts.push(P(ax + Math.sin(tilt) * seg * i, top + Math.cos(tilt) * seg * i, i ? 1 : 0));
      const R = pts[N]; R.w = 0.3;
      const dx = Math.sin(tilt), dy = Math.cos(tilt);
      const at = (u, v) => P(R.x + dx * v + dy * u, R.y + dy * v - dx * u, 0.25);
      pts.push(at(-W / 2, H * 0.95), at(W / 2, H * 0.95));
      links = [];
      for (let i = 0; i < N; i++) links.push(link(pts[i], pts[i + 1]));
      links.push(link(R, pts[N + 1]), link(R, pts[N + 2]), link(pts[N + 1], pts[N + 2]));
    }
    const card = () => {
      const R = pts[N], L = pts[N + 1], Q = pts[N + 2];
      return { R, a: Math.atan2(R.x - (L.x + Q.x) / 2, (L.y + Q.y) / 2 - R.y) };
    };
    function solve(a, b, d, wa, wb) {
      const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1e-4, k = (l - d) / l / ((wa + wb) || 1);
      a.x += dx * k * wa; a.y += dy * k * wa; b.x -= dx * k * wb; b.y -= dy * k * wb;
    }
    function step() {
      for (const p of pts) {
        if (!p.w) continue;
        const vx = (p.x - p.px) * 0.993, vy = (p.y - p.py) * 0.993;
        p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + G * DT * DT;
      }
      for (let i = 0; i < 24; i++) {
        if (grab) for (const g of grab.links) solve(grab, g.b, g.d, 0, g.b.w);
        for (const l of links) solve(l.a, l.b, l.d, l.a.w, l.b.w);
      }
    }
    function draw() {
      const { R, a } = card();
      badge.style.transformOrigin = `${W / 2}px 0px`;
      badge.style.transform = `translate(${R.x - W / 2}px,${R.y}px) rotate(${a}rad) translateY(${-W * 0.02}px)`;
      badge.style.setProperty('--sheen', 50 + a * 90 + (R.x - lastW / 2) * 0.25 + '%');
      let d = `M${pts[0].x},${pts[0].y}`;
      for (let i = 1; i < N - 1; i++) {
        const p = pts[i], q = pts[i + 1];
        d += `Q${p.x},${p.y} ${(p.x + q.x) / 2},${(p.y + q.y) / 2}`;
      }
      const b = pts[N - 1];
      d += `Q${b.x},${b.y} ${R.x + Math.sin(a) * 14},${R.y - Math.cos(a) * 14}`;
      path.setAttribute('d', d);
      clip.setAttribute('transform', `translate(${R.x},${R.y}) rotate(${(a * 180) / Math.PI})`);
    }
    const local = (e) => { const r = hang.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

    function onDown(e) {
      if (!e.isPrimary || e.button) return;
      e.preventDefault();
      try { badge.setPointerCapture(e.pointerId); } catch {}
      const m = local(e);
      grab = { x: m.x, y: m.y, links: [pts[N], pts[N + 1], pts[N + 2]].map((b) => ({ b, d: Math.hypot(b.x - m.x, b.y - m.y) })) };
      down = { x: e.clientX, y: e.clientY, t: performance.now(), moved: false };
      dragging = true;
    }
    function onMove(e) {
      if (!grab) return;
      const m = local(e);
      grab.x = m.x; grab.y = m.y;
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7) down.moved = true;
    }
    function onUp(e) {
      if (!grab) return;
      grab = null; dragging = false;
      if (e.type === 'pointerup' && !down.moved && performance.now() - down.t < 350) flipped = !flipped;
    }
    badge.addEventListener('pointerdown', onDown);
    badge.addEventListener('pointermove', onMove);
    badge.addEventListener('pointerup', onUp);
    badge.addEventListener('pointercancel', onUp);
    badge.addEventListener('lostpointercapture', onUp);

    let acc = 0, last = 0, vis = true, raf = 0;
    function loop(time) {
      acc += Math.min((time - last) / 1000 || 0, 0.05); last = time;
      if (vis) { while (acc >= DT) { step(); acc -= DT; } draw(); } else acc = 0;
      raf = requestAnimationFrame(loop);
    }
    const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting));
    io.observe(hang);
    const ro = new ResizeObserver(build);
    ro.observe(hang);
    build(); draw();
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      badge.removeEventListener('pointerdown', onDown);
      badge.removeEventListener('pointermove', onMove);
      badge.removeEventListener('pointerup', onUp);
      badge.removeEventListener('pointercancel', onUp);
      badge.removeEventListener('lostpointercapture', onUp);
    };
  });

  function onKey(e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flipped = !flipped; }
  }
</script>

<div class="hang" bind:this={hang}>
  <svg class="cord" aria-hidden="true">
    <path bind:this={path} fill="none" stroke="#232326" stroke-linecap="round" stroke-linejoin="round" />
    <g bind:this={clip} fill="none" stroke="#a9abb3">
      <ellipse rx="7" ry="11" cy="-4" stroke-width="2.6" />
      <rect x="-4" y="5" width="8" height="11" rx="2.5" fill="#d9dbe0" stroke-width="1.4" />
    </g>
  </svg>
  <div
    class="badge"
    class:flipped
    class:drag={dragging}
    bind:this={badge}
    tabindex="0"
    role="button"
    aria-label={$t('id.aria')}
    onkeydown={onKey}
  >
    <div class="flip">
      <div class="face">
        <i class="hole" style="left:1.4em"></i><i class="hole" style="right:1.4em"></i>
        <div class="paper">
          <div class="big">{$t('id.titulo1')}<br />{$t('id.titulo2')}</div>
          <div class="sub">{$t('id.sub')}</div>
          <div class="photo"><img alt={$t('id.foto')} src={photo} draggable="false" /></div>
          <div class="field"><small>{$t('id.nombre')}</small><b>Panchi Ortega</b></div>
          <div class="field"><small>{$t('id.oficio')}</small><b>Product Designer</b></div>
          <div class="field"><small>{$t('id.ciudad')}</small><b>Santiago ♡</b></div>
        </div>
      </div>
      <div class="face back">
        <i class="hole" style="left:1.4em"></i><i class="hole" style="right:1.4em"></i>
        <div class="paper">
          <div class="sub">{$t('id.encuentras')}</div>
          <div class="note">{$t('id.nota1')}<br />{$t('id.nota2')}</div>
          <div class="access">{$t('id.acceso1')}<br />{$t('id.acceso2')}<br />{$t('id.acceso3')}</div>
          <div class="bars"></div>
          <div class="sub">{$t('id.pago')}</div>
        </div>
      </div>
    </div>
  </div>
</div>

<style>
  /* colores de la credencial (ilustración, no cambian con el tema) */
  .hang {
    --ink: #1d1d1f;
    --lav: #c9c3f5;
    position: relative;
    height: 100%;
    z-index: 5;
  }
  .cord { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
  .badge {
    position: absolute;
    left: 0;
    top: 0;
    touch-action: none;
    cursor: grab;
    outline: none;
    user-select: none;
    -webkit-user-select: none;
    will-change: transform;
    perspective: 900px;
  }
  .badge.drag { cursor: grabbing; }
  .badge:focus-visible .face { outline: var(--border-width-md) solid var(--border-accent); outline-offset: 3px; }
  .flip {
    position: absolute;
    inset: 0;
    transform-style: preserve-3d;
    transition: transform 0.55s cubic-bezier(0.3, 1.25, 0.4, 1);
  }
  .flipped .flip { transform: rotateY(180deg); }
  .face {
    position: absolute;
    inset: 0;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
    border-radius: 1.1em;
    background: rgba(255, 255, 255, 0.82);
    border: 1px solid rgba(0, 0, 0, 0.08);
    box-shadow: 0 1.6em 2.6em -1em rgba(30, 25, 60, 0.28), 0 0.2em 0.5em rgba(0, 0, 0, 0.07), inset 0 0 0 0.25em rgba(255, 255, 255, 0.9);
    padding: 3.1em 1em 1em;
    overflow: hidden;
  }
  .face.back { transform: rotateY(180deg); }
  /* ranura del cordón */
  .face::before {
    content: '';
    position: absolute;
    top: 1em;
    left: 50%;
    width: 4.6em;
    height: 0.8em;
    margin-left: -2.3em;
    border-radius: 1em;
    background: var(--bg-neutral-primary);
    box-shadow: inset 0 0.1em 0.2em rgba(0, 0, 0, 0.2);
  }
  /* brillo de la mica, se mueve con el balanceo */
  .face::after {
    content: '';
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: linear-gradient(115deg, transparent 30%, rgba(255, 255, 255, 0.55) 46%, rgba(255, 255, 255, 0.08) 54%, transparent 68%);
    background-size: 260% 100%;
    background-position: var(--sheen, 50%) 0;
  }
  .hole {
    position: absolute;
    top: 1.05em;
    width: 0.7em;
    height: 0.7em;
    border-radius: 50%;
    background: var(--bg-neutral-primary);
    box-shadow: inset 0 0.1em 0.2em rgba(0, 0, 0, 0.2);
  }
  .paper {
    height: 100%;
    background: var(--lav);
    border-radius: 0.35em;
    padding: 1em 0.9em;
    display: flex;
    flex-direction: column;
    color: var(--ink);
    line-height: 1.2;
    font-family: var(--font-body);
  }
  .big { font: 900 2.45em/0.88 var(--font-body); letter-spacing: -0.04em; text-transform: uppercase; }
  .sub { font-weight: 600; font-size: 0.72em; letter-spacing: 0.06em; text-transform: uppercase; margin-top: 0.5em; }
  .photo { flex: 1; min-height: 0; margin: 0.8em 1.5em; position: relative; }
  .photo img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 30%;
    border-radius: 0.2em;
    pointer-events: none;
  }
  .field {
    display: grid;
    grid-template-columns: 4.6em 1fr;
    align-items: end;
    border-bottom: 1px solid rgba(29, 29, 31, 0.35);
    padding-top: 0.25em;
  }
  .field small { font-size: 0.62em; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; padding-bottom: 0.35em; }
  .field b { font: 500 0.92em var(--font-hand); white-space: nowrap; }
  .note { font: 500 2.2em/1.15 var(--font-hand); margin: 0.5em 0; transform: rotate(-4deg); }
  .access { font: 900 2.3em/0.95 var(--font-body); letter-spacing: -0.03em; text-transform: uppercase; margin-top: auto; }
  .bars {
    height: 3.6em;
    margin-top: 1em;
    background: repeating-linear-gradient(90deg, var(--ink) 0 2px, transparent 2px 4px, var(--ink) 4px 5px, transparent 5px 8px, var(--ink) 8px 11px, transparent 11px 13px);
  }
</style>
