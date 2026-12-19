/**
 * Motor de los stickers: brillo que sigue al cursor (ángulo fijo), despegue con el dorso
 * enrollado, arrastre con resorte e inclinación según la velocidad, y sombra al levantarlo.
 *
 * Es una acción de Svelte (use:sticker) pero no depende de Svelte: sirve también en HTML suelto.
 * Estructura que espera dentro del nodo:
 *   [data-tf]     gira y escala (giro base = CSS var --sticker-rot)
 *     [data-face]   el sticker (svg, img o cualquier html) + [data-sheen] encima
 *     [data-flap]   el dorso que se dobla (se llena solo al despegar)
 * El sticker se mueve sin salir del [data-sticker-bounds] más cercano.
 * Opciones: material, tint, peel (false = se levanta sin despegarse, ej. la foto), shine (false = sin brillo).
 */
import { CONFIG, MATERIALS } from './config.js';

const spring = (x, v, t, k, z, dt) => {
  const c = 2 * Math.sqrt(k) * z;
  v += (k * (t - x) - c * v) * dt;
  return [x + v * dt, v];
};
const ease = (r, dt) => 1 - Math.pow(1 - r, dt * 60);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function sticker(node, params = {}) {
  let opts = params;
  const P = () => ({ ...CONFIG, ...(opts.config || {}) });
  const tf = node.querySelector('[data-tf]');
  const face = node.querySelector('[data-face]');
  const flap = node.querySelector('[data-flap]');
  const sheen = node.querySelector('[data-sheen]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const host = () => node.closest('[data-sticker-host]') || node;

  const s = {
    dx: 0, dy: 0, vx: 0, vy: 0, tx: 0, ty: 0,
    tilt: 0, tiltV: 0, lift: 0, liftV: 0, peel: 0, peelV: 0,
    phase: 'rest', G: [0, 0], dir: [1, 0], hx: 0, hy: 0, hi: 0, hov: false
  };
  let W = 0, H = 0, pts = [], ratio = 1, rot = 0, maskUrl = '';
  let drag = null, ptr = null, vel = [0, 0], lastT = 0, lastMove = 0;
  let raf = 0, prev = 0;

  /* ---------- medidas ---------- */
  function readRot() {
    const r = getComputedStyle(tf).rotate;
    rot = r && r !== 'none' ? parseFloat(r) || 0 : 0;
  }
  function readRatio() {
    const p = node.parentElement;
    const w = p && p.offsetWidth;
    ratio = w ? p.getBoundingClientRect().width / w : 1;
    if (!isFinite(ratio) || ratio <= 0) ratio = 1;
  }
  function samplePoints() {
    const svg = face.querySelector(':scope > svg');
    const out = [];
    if (svg) {
      svg.querySelectorAll('path,polygon,rect,circle,ellipse').forEach((el) => {
        if (!el.getTotalLength) return;
        let len = 0;
        try { len = el.getTotalLength(); } catch { return; }
        const m = el.getCTM();
        for (let i = 0; i < 32; i++) {
          const p = el.getPointAtLength((len * i) / 32);
          const q = m ? new DOMPoint(p.x, p.y).matrixTransform(m) : p;
          out.push([q.x - W / 2, q.y - H / 2]);
        }
      });
    }
    return out.length ? out : [[-W / 2, -H / 2], [W / 2, -H / 2], [W / 2, H / 2], [-W / 2, H / 2]];
  }
  function makeMask() {
    const img = face.querySelector(':scope > img');
    const svg = face.querySelector(':scope > svg');
    if (img) return `url("${img.currentSrc || img.src}")`;
    if (svg) {
      const c = svg.cloneNode(true);
      c.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
      c.setAttribute('width', W);
      c.setAttribute('height', H);
      return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(c))}")`;
    }
    return '';
  }
  function measure() {
    W = face.offsetWidth; H = face.offsetHeight;
    if (!W || !H) return;
    pts = samplePoints();
    maskUrl = makeMask();
    for (const el of [sheen, flap.querySelector('[data-shade]')]) {
      if (!el) continue;
      if (maskUrl) {
        el.style.webkitMaskImage = el.style.maskImage = maskUrl;
      } else {
        const first = face.firstElementChild;
        el.style.borderRadius = first ? getComputedStyle(first).borderRadius : '';
      }
    }
    s.hx = -W * 0.18; s.hy = -H * 0.22;
    readRot(); readRatio();
    render();
  }

  /* ---------- puntero ---------- */
  function toLocal(px, py) {
    const r = node.getBoundingClientRect();
    const sc = (1 + (P().lift / 100) * s.lift) * ratio;
    const a = (-(rot + s.tilt) * Math.PI) / 180;
    const dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height / 2);
    return [(dx * Math.cos(a) - dy * Math.sin(a)) / sc, (dx * Math.sin(a) + dy * Math.cos(a)) / sc];
  }
  function down(e) {
    if (e.button > 0 || !face.contains(e.target)) return;
    e.preventDefault();
    node.setPointerCapture(e.pointerId);
    readRot(); readRatio();
    const r = node.getBoundingClientRect();
    const b = (node.closest('[data-sticker-bounds]') || document.documentElement).getBoundingClientRect();
    drag = {
      sx: e.clientX, sy: e.clientY, bx: s.dx, by: s.dy,
      minX: s.dx + (b.left - r.left) / ratio, maxX: s.dx + (b.right - r.right) / ratio,
      minY: s.dy + (b.top - r.top) / ratio, maxY: s.dy + (b.bottom - r.bottom) / ratio
    };
    ptr = [e.clientX, e.clientY]; lastT = e.timeStamp; vel = [0, 0];
    s.G = toLocal(e.clientX, e.clientY);
    s.phase = reduce || opts.peel === false ? 'held' : 'peel';
    s.hov = true;
    if (!reduce && opts.peel !== false) fillFlap();
    const h = host();
    window.__stickerZ = Math.min((window.__stickerZ ?? 10) + 1, 45); // tope bajo la nav (z 50)
    h.style.zIndex = window.__stickerZ;
    node.classList.add('held');
    wake();
  }
  function move(e) {
    if (drag && e.timeStamp > lastT) {
      const dt = (e.timeStamp - lastT) / 1000, a = 1 - Math.exp(-dt / 0.045);
      vel[0] += ((e.clientX - ptr[0]) / dt - vel[0]) * a;
      vel[1] += ((e.clientY - ptr[1]) / dt - vel[1]) * a;
      lastT = e.timeStamp; lastMove = performance.now();
    }
    ptr = [e.clientX, e.clientY];
    if (!drag) s.hov = face.contains(e.target);
    wake();
  }
  function leave() { if (!drag) { s.hov = false; wake(); } }
  function up() {
    if (!drag) return;
    drag = null;
    s.phase = s.phase === 'held' ? 'drop' : 'unpeel';
    s.hov = false;
    node.classList.remove('held');
    wake();
  }

  /* ---------- dorso ---------- */
  function fillFlap() {
    const inner = flap.querySelector('[data-flap-in]');
    if (!inner) return;
    inner.innerHTML = '';
    for (const ch of face.children) if (ch !== sheen) inner.appendChild(ch.cloneNode(true));
  }

  /* ---------- animación ---------- */
  function wake() { if (!raf) { prev = performance.now(); raf = requestAnimationFrame(tick); } }
  function tick(now) {
    raf = 0;
    const p = P(), sm = p.smooth && !reduce;
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
    const steps = Math.ceil(dt / (1 / 240)), h = dt / steps;
    if (drag && now - lastMove > 40) { const a = 1 - Math.exp(-dt / 0.045); vel[0] -= vel[0] * a; vel[1] -= vel[1] * a; }

    let peelT = 0, liftT = 0;
    if (drag) {
      if (s.phase === 'peel') {
        const C = toLocal(ptr[0], ptr[1]);
        const dx = C[0] - s.G[0], dy = C[1] - s.G[1], dist = Math.hypot(dx, dy);
        if (dist > 0.5) s.dir = [dx / dist, dy / dist];
        const lim = (p.thr / 100) * W;
        peelT = (dist * p.rate) / 100;
        liftT = sm ? 0.3 * Math.min(1, dist / lim) : 0;
        if (dist > lim) {
          s.phase = 'held';
          if (!sm) { s.peel = 0; s.peelV = 0; s.lift = 1; s.liftV = 0; }
        }
      }
      if (s.phase === 'held') {
        liftT = 1; peelT = 0;
        s.tx = clamp(drag.bx + (ptr[0] - drag.sx) / ratio, drag.minX, drag.maxX);
        s.ty = clamp(drag.by + (ptr[1] - drag.sy) / ratio, drag.minY, drag.maxY);
        if (sm) {
          for (let i = 0; i < steps; i++) {
            [s.dx, s.vx] = spring(s.dx, s.vx, s.tx, p.springK, p.zeta, h);
            [s.dy, s.vy] = spring(s.dy, s.vy, s.ty, p.springK, p.zeta, h);
          }
        } else if (reduce) { s.dx = s.tx; s.dy = s.ty; }
        else { const e = ease(0.3, dt); s.dx += (s.tx - s.dx) * e; s.dy += (s.ty - s.dy) * e; }
      }
    }
    // al soltar, termina de llegar a donde quedó el cursor
    if (!drag && sm && (Math.abs(s.tx - s.dx) > 0.1 || Math.abs(s.vx) > 1)) {
      for (let i = 0; i < steps; i++) {
        [s.dx, s.vx] = spring(s.dx, s.vx, s.tx, p.springK, p.zeta, h);
        [s.dy, s.vy] = spring(s.dy, s.vy, s.ty, p.springK, p.zeta, h);
      }
    }
    // doblez
    if (sm) for (let i = 0; i < steps; i++) [s.peel, s.peelV] = spring(s.peel, s.peelV, peelT, s.phase === 'peel' ? 1400 : p.springK * 1.1, 0.9, h);
    else s.peel = s.phase === 'peel' ? peelT : 0;
    if (s.peel < 0) { s.peel = 0; s.peelV = 0; }
    // levantar
    if (sm) {
      for (let i = 0; i < steps; i++) [s.lift, s.liftV] = spring(s.lift, s.liftV, liftT, s.phase === 'drop' ? 520 : 420, s.phase === 'drop' ? 0.55 : 0.8, h);
      s.lift = Math.max(-0.25, s.lift);
    } else s.lift += (liftT - s.lift) * (liftT ? 1 : ease(0.22, dt));
    // inclinación por velocidad (en anchos de sticker por segundo)
    const wps = drag && s.phase === 'held' && !reduce ? vel[0] / (W * ratio) : 0;
    const tT = clamp(wps * p.tiltK, -p.tiltMax, p.tiltMax);
    if (sm) for (let i = 0; i < steps; i++) [s.tilt, s.tiltV] = spring(s.tilt, s.tiltV, tT, 260, 0.42, h);
    else s.tilt += (tT - s.tilt) * ease(0.16, dt);
    // brillo
    let hx = -W * 0.18, hy = -H * 0.22, hi = p.sheenIdle / 100;
    if (s.hov && ptr) { [hx, hy] = toLocal(ptr[0], ptr[1]); hi = 1; }
    const e = ease(0.35, dt);
    s.hx += (hx - s.hx) * e; s.hy += (hy - s.hy) * e; s.hi += (hi - s.hi) * ease(0.2, dt);

    render();

    if ((s.phase === 'drop' || s.phase === 'unpeel') && Math.abs(s.lift) < 0.002 && Math.abs(s.liftV) < 0.01 && s.peel < 0.05 && Math.abs(s.peelV) < 0.05) {
      s.phase = 'rest'; s.lift = 0; s.peel = 0; render();
    }
    const busy = drag || s.phase !== 'rest' || Math.abs(s.tilt) > 0.01 || Math.abs(s.tiltV) > 0.01 ||
      Math.abs(s.tx - s.dx) > 0.1 || Math.abs(s.hx - hx) + Math.abs(s.hy - hy) > 0.05 || Math.abs(s.hi - hi) > 0.005;
    if (busy) wake();
  }

  /* ---------- dibujo ---------- */
  const halfPlane = (d, f) => {
    const L = (W + H) * 3, tx = -d[1], ty = d[0], x = d[0] * f + W / 2, y = d[1] * f + H / 2;
    return 'polygon(' + [[x + tx * L, y + ty * L], [x - tx * L, y - ty * L], [x - tx * L + d[0] * L, y - ty * L + d[1] * L], [x + tx * L + d[0] * L, y + ty * L + d[1] * L]]
      .map(([a, b]) => `${a.toFixed(1)}px ${b.toFixed(1)}px`).join(',') + ')';
  };
  function render() {
    if (!W) return;
    const p = P();
    const sc = 1 + (p.lift / 100) * s.lift, L = Math.max(0, s.lift) * (p.shadow / 100);
    node.style.transform = `translate(${s.dx.toFixed(2)}px,${s.dy.toFixed(2)}px)`;
    node.style.filter = `drop-shadow(${((0.006 + 0.02 * L) * W).toFixed(1)}px ${((0.012 + 0.04 * L) * W).toFixed(1)}px ${((0.02 + 0.07 * L) * W).toFixed(1)}px rgba(0,0,0,${(0.14 + 0.08 * L).toFixed(3)}))`;
    tf.style.transform = `perspective(${W * 6}px) rotateY(${(-s.tilt * (p.depth / 100) * 1.2).toFixed(2)}deg) rotate(${s.tilt.toFixed(2)}deg) scale(${sc.toFixed(4)})`;

    // despegue: la parte de atrás del tirón se enrolla sobre el sticker y muestra el dorso
    if (s.peel > 0.05) {
      const d = s.dir, k = 1 + p.curl / 100;
      const minP = Math.min(...pts.map((q) => q[0] * d[0] + q[1] * d[1])) - 2;
      const f = minP + s.peel;
      face.style.clipPath = halfPlane(d, f);
      flap.style.clipPath = halfPlane([-d[0], -d[1]], -f);
      flap.style.transform = `matrix(${1 - k * d[0] * d[0]},${-k * d[0] * d[1]},${-k * d[0] * d[1]},${1 - k * d[1] * d[1]},${k * f * d[0]},${k * f * d[1]})`;
      const shade = flap.querySelector('[data-shade]');
      if (shade) {
        const ang = (Math.atan2(d[1], d[0]) * 180) / Math.PI + 90 + 180;
        shade.style.background = `linear-gradient(${ang}deg, rgba(0,0,0,.2), rgba(0,0,0,.05) 25%, rgba(0,0,0,0) 60%)`;
      }
      flap.style.display = 'block';
    } else {
      face.style.clipPath = '';
      flap.style.display = 'none';
    }

    if (opts.shine === false) { sheen.style.display = 'none'; return; }
    // brillo: bandas con ángulo fijo que solo se desplazan, y un reflejo redondo en el cursor
    const m = MATERIALS[opts.material] || MATERIALS.foil;
    const tint = opts.tint || 'rgba(255,255,255,.5)';
    const a = (p.sheenAng * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a);
    const len = Math.abs(W * ux) + Math.abs(H * uy) || 1;
    const c = 50 + ((s.hx * ux + s.hy * uy) / len) * 100;
    const bands = m.bands.map(([o, col]) => `${col === 'tint' ? tint : col} ${(c + o).toFixed(1)}%`).join(',');
    const R = Math.max(W, H) * 0.75;
    sheen.style.background =
      `radial-gradient(circle ${R.toFixed(0)}px at ${(s.hx + W / 2).toFixed(1)}px ${(s.hy + H / 2).toFixed(1)}px, rgba(255,255,255,${m.glow}) 0%, rgba(255,255,255,${(m.glow * 0.3).toFixed(2)}) 45%, rgba(255,255,255,0) 100%),` +
      `linear-gradient(${p.sheenAng + 90}deg, ${bands})`;
    sheen.style.mixBlendMode = m.blend;
    sheen.style.opacity = Math.min(1, s.hi * (p.sheen / 100)).toFixed(3);
  }

  node.addEventListener('pointerdown', down);
  node.addEventListener('pointermove', move);
  node.addEventListener('pointerleave', leave);
  node.addEventListener('pointerup', up);
  node.addEventListener('pointercancel', up);
  const ro = new ResizeObserver(measure);
  ro.observe(face);
  const imgs = face.querySelectorAll('img');
  imgs.forEach((i) => i.complete || i.addEventListener('load', measure, { once: true }));
  requestAnimationFrame(measure);

  return {
    update(next) { opts = next || {}; measure(); },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      node.removeEventListener('pointerdown', down);
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
      node.removeEventListener('pointerup', up);
      node.removeEventListener('pointercancel', up);
    }
  };
}
