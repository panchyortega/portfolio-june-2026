/*
  Termo 3D del hero (componente nativo del sitio, sin iframe). Lo monta HeroTermo con mountTermo(contenedor).
  Es una versión solo para la web del artefacto "Termo con stickers": el flask de 32 oz blanco mate con tapa y base
  rosadas, los stickers del portafolio con borde metálico (efecto en vivo) y la ranita a crochet colgando del asa.
  - Gira sola y flota; se puede girar con el dedo o el mouse (a los lados queda donde la dejas; la inclinación tiene
    límite y vuelve sola). Los stickers no se mueven. Fondo transparente: toma el color de la página.
  - Archivos en static/termo/: models/flask-32oz.glb (sin texturas, geometría cuantizada) y stickers/*.png + *.holo.png.
  - Modelo 3D: "32oz Water Flask" de Discover (Sketchfab), CC-BY 4.0 — el crédito va en el footer.
*/
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { DecalGeometry } from 'three/examples/jsm/geometries/DecalGeometry.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

/* diseño de los stickers: [archivo, tamaño, giro desde el frente, alto, rotación] — tres filas que dan la vuelta */
const START = [
  ['st-r2', 2.6, 0, 6.55, -0.06], ['st-ai', 1.6, 1.26, 6.6, 0.12], ['tool-github', 1.65, 2.51, 6.5, -0.1],
  ['st-gn', 2.5, -2.51, 6.45, 0.08], ['tool-claude', 1.65, -1.26, 6.6, -0.12],
  ['st-pv', 2.05, 0.63, 4.4, 0.14], ['tool-figma', 1.4, 1.88, 4.5, 0.1], ['st-ul', 2.8, 3.14, 4.45, 0.05],
  ['tool-granola', 1.6, -1.88, 4.35, -0.12], ['st-gc', 2.5, -0.63, 4.4, -0.1],
  ['st-uh', 1.95, -0.05, 2.25, 0.15], ['tool-mobbin', 1.75, 1.57, 2.3, -0.14], ['st-ue', 1.85, 3.14, 2.2, -0.08],
  ['tool-notion', 1.6, -1.57, 2.25, 0.1]
];
const PLAIN = new Set(['st-gc', 'st-uh', 'st-ue']);   /* sin borde metálico */
/* el asa del flask como línea (en coordenadas del modelo, antes de girarlo FLASK_YAW) y el alto de la tapa */
const STRAP = { top: 10.45, bar: 0.18, pts: [[-1.05, 10.18, -2.15], [-0.9, 10.18, -2.38], [-0.6, 10.18, -2.58], [-0.3, 10.18, -2.65], [0, 10.18, -2.67], [0.3, 10.18, -2.65], [0.6, 10.18, -2.58], [0.9, 10.18, -2.38], [1.05, 10.18, -2.15]] };
const FLASK_YAW = -Math.PI / 2;

export function mountTermo(host, { base = '', onReady = () => {} } = {}) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* el canvas se sale de la columna (BLEED por lado) para que la ranita, al balancearse, nunca se corte en un borde;
     no recibe clics: el arrastre se toma sobre la columna (host) */
  const BLEED = { x: 0.35, y: 0.2 };
  const canvas = document.createElement('canvas');
  canvas.style.cssText = `position:absolute;left:${-BLEED.x * 100}%;top:${-BLEED.y * 100}%;width:${(1 + 2 * BLEED.x) * 100}%;height:${(1 + 2 * BLEED.y) * 100}%;display:block;pointer-events:none`;
  host.appendChild(canvas);
  host.style.touchAction = 'pan-y';
  const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  let alive = true, started = false;   /* started: ya se ve; recién ahí parte a girar sola, desde la pose inicial */

  /* ---------- escena ---------- */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 120);
  camera.position.set(0, 1.2, 27); camera.lookAt(0, 0, 0);
  const key = new THREE.DirectionalLight(0xffffff, 1.5); key.position.set(7, 12, 10);
  const rim = new THREE.DirectionalLight(0xbfd0ff, 0.9); rim.position.set(-9, 4, -8);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8890a8, 0.3);
  scene.add(key, rim, hemi);

  /* ---------- materiales y grupos ---------- */
  const bodyMat = new THREE.MeshPhysicalMaterial({ color: '#F3F1EC', metalness: 0.3, roughness: 0.55, clearcoat: 0, clearcoatRoughness: 0.3 });
  const lidMat = new THREE.MeshStandardMaterial({ color: '#F2A3C2', roughness: 0.78, metalness: 0 });
  const steelMat = new THREE.MeshStandardMaterial({ color: '#CDD0D6', metalness: 1, roughness: 0.22 });
  /* base de silicona */
  const boot = new THREE.Mesh(new THREE.LatheGeometry([[0, -0.03], [1.6, -0.03], [1.86, 0], [1.97, 0.1], [2.0, 0.24], [2.0, 0.68], [1.98, 0.76], [1.94, 0.8], [1.92, 0.82]].map(([x, y]) => new THREE.Vector2(x, y)), 120), lidMat);
  /* grab: lo que gira la persona · rig: flote · spin: de frente con el asa hacia la derecha · thermos: el objeto */
  const grab = new THREE.Group(), rig = new THREE.Group(), spin = new THREE.Group(), thermos = new THREE.Group();
  grab.add(rig); rig.add(spin); spin.add(thermos); thermos.add(boot); scene.add(grab);
  spin.rotation.y = -0.35;
  const active = { attach: () => null };   /* el llavero cuelga del asa cuando el modelo está cargado */
  let bodyMesh = null;

  /* los decals se calculan con el termo en su sistema local (sin inclinación ni giro) */
  function local(fn) {
    const nodes = [grab, rig, spin, thermos], saved = nodes.map((n) => [n.position.clone(), n.quaternion.clone()]);
    nodes.forEach((n) => { n.position.set(0, 0, 0); n.quaternion.identity(); });
    scene.updateMatrixWorld(true);
    const r = fn();
    nodes.forEach((n, i) => { n.position.copy(saved[i][0]); n.quaternion.copy(saved[i][1]); });
    scene.updateMatrixWorld(true);
    return r;
  }

  const stickers = [];
  /* ---------- material de los stickers: vinilo + holográfico en vivo ----------
     Cada sticker holográfico trae una máscara (stickers/x.holo.png) que marca dónde va el arcoíris. El color no viene
     pintado en la imagen: se calcula aquí, igual para todos, con la paleta del portafolio, y cambia con el ángulo
     de la superficie y de la luz. Los ajustes viven en LAB (se mueven desde el Laboratorio del panel). */
  const LAB_DEFAULT = {   /* ajustes que eligió Panchy en el Laboratorio (dic 2026) */
    holo: 0.68, rainbow: 0.42, metalLight: '#F6F7FB', metalDark: '#9BA1AD', tint: '#FFFFFF', bands: 4,
    freq: 0.4, angle: 2.4, glint: 1.65, holoGlow: 0.87, holoRough: 0.56,
    vinylRough: 0.41, vinylGlow: 0.43, reflect: 0.09, light: 0.35, lightDir: 4, lightElev: 25, lightColor: '#FFFFFF', rimLight: 1.4, ambient: 0.33, exposure: 0.83
  };
  const LAB = { ...LAB_DEFAULT };
  const HOLO_PAL = ['#F9C6E6', '#D6CBFF', '#BFE3FB', '#C9F5D9', '#FFF1B8'].map((c) => new THREE.Color(c));
  const holoU = {
    uHolo: { value: LAB.holo }, uFreq: { value: LAB.freq }, uAngle: { value: LAB.angle }, uGlint: { value: LAB.glint },
    uHoloGlow: { value: LAB.holoGlow }, uHoloRough: { value: LAB.holoRough }, uPal: { value: HOLO_PAL }, uLightV: { value: new THREE.Vector3(0.4, 0.6, 0.7) },
    uRainbow: { value: LAB.rainbow }, uBands: { value: LAB.bands },
    uMetalL: { value: new THREE.Color(LAB.metalLight) }, uMetalD: { value: new THREE.Color(LAB.metalDark) }, uTint: { value: new THREE.Color(LAB.tint) }
  };
  const NO_HOLO = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); NO_HOLO.needsUpdate = true;
  function stickerMaterial(tex, holoCanvas) {
    const holoTex = holoCanvas ? new THREE.CanvasTexture(holoCanvas) : NO_HOLO;
    const mat = new THREE.MeshStandardMaterial({
      map: tex, transparent: true, roughness: LAB.vinylRough, metalness: 0, depthWrite: false, toneMapped: false, envMapIntensity: LAB.reflect,
      emissiveMap: tex, emissive: new THREE.Color('#ffffff'), emissiveIntensity: LAB.vinylGlow,
      polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4
    });
    const uSize = { value: new THREE.Vector2(3, 3) };
    mat.userData.uSize = uSize;
    if (!holoCanvas) return mat;
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, holoU, { holoMap: { value: holoTex }, uSize });
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
  uniform sampler2D holoMap; uniform float uHolo, uFreq, uAngle, uGlint, uHoloGlow, uHoloRough, uRainbow, uBands; uniform vec3 uPal[5]; uniform vec3 uLightV, uMetalL, uMetalD, uTint; uniform vec2 uSize;
  vec3 holoPal(float t) { t = fract(t) * 5.0; int i = int(floor(t)); float f = smoothstep(0.0, 1.0, fract(t));
    vec3 a = uPal[0], b = uPal[1];
    if (i == 1) { a = uPal[1]; b = uPal[2]; } else if (i == 2) { a = uPal[2]; b = uPal[3]; } else if (i == 3) { a = uPal[3]; b = uPal[4]; } else if (i == 4) { a = uPal[4]; b = uPal[0]; }
    return mix(a, b, f); }
  float hm = 0.0; vec3 holoCol = vec3(0.0);`)
        .replace('#include <map_fragment>', `#include <map_fragment>
  hm = texture2D(holoMap, vMapUv).r * uHolo;
  {
    vec3 nV = normalize(vNormal);
    /* fase del arcoíris: diagonal sobre el sticker (en unidades del mundo, así todos repiten igual de seguido)
       + cuánto se inclina la superficie respecto de la cámara */
    float ph = (vMapUv.x * uSize.x + (1.0 - vMapUv.y) * uSize.y) * uFreq + (nV.x * 0.9 + nV.y * 0.6) * uAngle;
    /* metal: bandas claras y oscuras que corren con el ángulo; el arcoíris se mezcla encima según uRainbow */
    float band = pow(0.5 + 0.5 * cos(ph * 6.2831853), uBands);
    vec3 metal = mix(uMetalD, uMetalL, band) * uTint;
    holoCol = mix(metal, holoPal(ph), uRainbow);
    diffuseColor.rgb = mix(diffuseColor.rgb, holoCol, hm);
  }`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
  roughnessFactor = mix(roughnessFactor, uHoloRough, hm);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  {
    vec3 nV = normalize(vNormal), vV = normalize(vViewPosition);
    /* destello: donde el reflejo de la luz principal pega en la lámina, brilla más y más blanco */
    float g = pow(max(0.0, dot(reflect(-vV, nV), normalize(uLightV))), 14.0);
    totalEmissiveRadiance = mix(totalEmissiveRadiance, holoCol * uHoloGlow + mix(holoCol, vec3(1.0), 0.5) * g * uGlint, hm);
  }`);
    };
    return mat;
  }
  /* la dirección de la luz principal en coordenadas de la cámara (para el destello), cada cuadro */
  const _lv = new THREE.Vector3();
  function updateHoloLight() { _lv.copy(key.position).normalize().transformDirection(camera.matrixWorldInverse); holoU.uLightV.value.copy(_lv); }
  function applyLab() {
    holoU.uHolo.value = LAB.holo; holoU.uFreq.value = LAB.freq; holoU.uAngle.value = LAB.angle; holoU.uGlint.value = LAB.glint;
    holoU.uHoloGlow.value = LAB.holoGlow; holoU.uHoloRough.value = LAB.holoRough;
    holoU.uRainbow.value = LAB.rainbow; holoU.uBands.value = LAB.bands;
    holoU.uMetalL.value.set(LAB.metalLight); holoU.uMetalD.value.set(LAB.metalDark); holoU.uTint.value.set(LAB.tint);
    stickers.forEach((s) => { const m = s.mesh.material; m.roughness = LAB.vinylRough; m.emissiveIntensity = LAB.vinylGlow; m.envMapIntensity = LAB.reflect; });
    key.intensity = LAB.light; key.color.set(LAB.lightColor); rim.intensity = LAB.rimLight; hemi.intensity = LAB.ambient;
    const a = THREE.MathUtils.degToRad(LAB.lightDir), e = THREE.MathUtils.degToRad(LAB.lightElev), r = 16;
    key.position.set(Math.sin(a) * Math.cos(e) * r, Math.sin(e) * r, Math.cos(a) * Math.cos(e) * r);
    renderer.toneMappingExposure = LAB.exposure;
  }


  /* ---------- stickers sobre el cuerpo (decals) ---------- */
  const ray = new THREE.Raycaster(), projector = new THREE.Object3D();
  let order = 10;
  const dims = (s) => (s.aspect >= 1 ? [s.size, s.size / s.aspect] : [s.size * s.aspect, s.size]);
  function placeSticker(s) {
    s.mesh.material.userData.uSize?.value.set(s.size, s.size / s.aspect);
    const geo = local(() => {
      const o = new THREE.Vector3(Math.sin(s.theta) * 14, s.y, Math.cos(s.theta) * 14);
      ray.set(o, new THREE.Vector3(-Math.sin(s.theta), 0, -Math.cos(s.theta)));
      const hit = ray.intersectObject(bodyMesh, false)[0];
      if (!hit) return null;
      const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld).normalize();
      projector.position.copy(hit.point); projector.up.set(0, 1, 0);
      projector.lookAt(hit.point.clone().add(n)); projector.rotateZ(s.rot);
      const [w, h] = dims(s), depth = Math.min(3.6, Math.max(w, h) * 0.7 + 1.0);
      return new DecalGeometry(hit.object, hit.point, projector.rotation.clone(), new THREE.Vector3(w, h, depth));
    });
    if (geo) s.mesh.geometry = geo;
  }
  function addSticker(c, size, theta, y, rot) {
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
    const mesh = new THREE.Mesh(new THREE.BufferGeometry(), stickerMaterial(tex, c._holo));
    const s = { aspect: c.width / c.height, size, theta, y, rot, mesh };
    mesh.renderOrder = ++order; thermos.add(mesh); stickers.push(s); placeSticker(s);
  }
  const loadImg = (src) => new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = src; });
  async function stickerCanvas(file) {
    const img = await loadImg(`${base}/termo/stickers/${file}.png`);
    const c = cv(img.naturalWidth + 8, img.naturalHeight + 8); c.getContext('2d').drawImage(img, 4, 4);
    if (!PLAIN.has(file)) {
      const m = await loadImg(`${base}/termo/stickers/${file}.holo.png`);
      const mc = cv(c.width, c.height), x = mc.getContext('2d');
      x.fillStyle = '#000'; x.fillRect(0, 0, mc.width, mc.height); x.drawImage(m, 4, 4);
      c._holo = mc;
    }
    return c;
  }

  /* ---------- el flask: el cuerpo, la tapa y la bombilla toman nuestros materiales ---------- */
  async function loadFlask() {
    const root = (await new GLTFLoader().loadAsync(`${base}/termo/models/flask-32oz.glb`)).scene;
    root.updateMatrixWorld(true);
    const infos = [];
    root.traverse((o) => { if (o.isMesh) infos.push({ m: o, box: new THREE.Box3().setFromObject(o) }); });
    const vol = (b) => { const s = b.getSize(new THREE.Vector3()); return s.x * s.y * s.z; };
    const bodyInfo = infos.reduce((a, b) => (vol(b.box) > vol(a.box) ? b : a));
    const bodyOrig = bodyInfo.m.material;
    infos.forEach(({ m }) => { m.material = m === bodyInfo.m ? bodyMat : m.material === bodyOrig ? steelMat : lidMat; });
    /* se centra en el eje, se apoya en y=0 y se escala a un cuerpo de radio 1,9 */
    const bb = bodyInfo.box, c = bb.getCenter(new THREE.Vector3());
    const k = 1.9 / (Math.max(bb.max.x - bb.min.x, bb.max.z - bb.min.z) / 2);
    const holder = new THREE.Group(); holder.add(root);
    holder.scale.setScalar(k); holder.position.set(-c.x * k, -bb.min.y * k, -c.z * k);
    holder.updateMatrixWorld(true);
    const wrap = new THREE.Group(); wrap.rotation.y = FLASK_YAW; wrap.add(holder);
    const top = new THREE.Box3().setFromObject(holder).max.y;
    thermos.add(wrap);
    thermos.position.y = -top / 2;
    bodyMesh = bodyInfo.m;
    const Y = new THREE.Vector3(0, 1, 0);
    const strap = { pts: STRAP.pts.map((q) => new THREE.Vector3(...q).applyAxisAngle(Y, FLASK_YAW)), top: STRAP.top, bar: STRAP.bar };   /* el asa gira junto con el modelo */
    active.attach = () => strap;
  }

  /* ---------- llavero: ranita a crochet ---------- */
  /* ---------- ranita amigurumi: cada pieza se teje por vueltas de punto bajo, con el relieve en la geometría ---------- */
  function crochetPiece(profile, { s = 0.13, depth = 0.4, drift = 0.13, perStitch = 7, perRow = 7, seed = 1, open = false } = {}) {
    /* profile: puntos [r, y] desde el anillo mágico (r = 0) hasta el cierre (r = 0) o el borde abierto */
    const curve = new THREE.CatmullRomCurve3(profile.map(([r, y]) => new THREE.Vector3(r, y, 0)), false, 'centripetal');
    const L = curve.getLength(), rows = Math.max(2, Math.round(L / s)), h = L / rows;
    const at = (a) => curve.getPointAt(Math.min(1, Math.max(0, a / L)));
    const tan = (a) => curve.getTangentAt(Math.min(1, Math.max(0, a / L)));
    /* puntos por vuelta: lo que cabe en la circunferencia (así se calculan los aumentos y disminuciones) */
    const counts = Array.from({ length: rows }, (_, k) => {
      const r = at((k + 0.5) * h).x;
      return k === 0 && !open ? 6 : Math.max(6, Math.round((2 * Math.PI * r) / (s * 1.06)));
    });
    const nMax = Math.max(...counts), U = nMax * perStitch, V = rows * perRow;
    const hash = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7 + seed * 74.7) * 43758.5453; return x - Math.floor(x); };
    const pos = new Float32Array((U + 1) * (V + 1) * 3), col = new Float32Array((U + 1) * (V + 1) * 3);
    const amp = s * depth;
    /* si la pieza se teje de arriba hacia abajo, la normal y el sentido de las caras se invierten */
    const dirSign = profile[profile.length - 1][1] < profile[0][1] ? -1 : 1;
    for (let vi = 0; vi <= V; vi++) {
      const a = (vi / V) * L, p = at(a), tg = tan(a);
      const nr = tg.y * dirSign, ny = -tg.x * dirSign;   /* normal hacia afuera del perfil */
      const k = Math.min(rows - 1, Math.floor(a / h)), t = a / h - k, n = counts[k];
      const y = t - 0.5;
      for (let ui = 0; ui <= U; ui++) {
        const u = ui / U, th = u * Math.PI * 2;
        /* coordenada dentro del punto; la espiral hace que cada vuelta se corra un poco */
        const sig = u * n + k * drift + y * 0.18;
        const j = ((Math.floor(sig) % n) + n) % n, x = sig - Math.floor(sig) - 0.5;
        /* punto bajo: una fila redondeada (el surco entre vueltas es lo más hondo)
           y encima dos hebras gorditas que forman la V, cada una con sus cabos torcidos */
        const row = Math.sqrt(Math.max(0, 1 - (2 * y) ** 2));
        let strands = 0, ply = 0;
        for (const side of [-1, 1]) {
          const dx = side * 0.36, dl = Math.hypot(dx, 1);
          const px = x - side * 0.03, py = y + 0.5;                 /* desde abajo al centro */
          const along = (px * dx + py) / dl, cross = (px - py * dx) / dl;
          const w = 0.25, q = Math.max(0, 1 - (cross / w) ** 2);
          const sH = Math.sqrt(q) * Math.min(1, along * 3.2 + 0.15) * (1 - 0.35 * Math.max(0, along - 0.75) / 0.35);
          if (sH > strands) { strands = sH; ply = Math.sin((along * 3.1 + side * cross * 1.6 + hash(j, k)) * Math.PI * 2) * q; }
        }
        const gap = Math.pow(Math.max(0, 1 - (2 * x) ** 2), 0.5);      /* separación suave entre puntos vecinos */
        const fuzz = (hash(ui * 1.3 + j, vi * 0.7 + k) - 0.5) * 0.03;
        let hgt = row * (0.18 + 0.82 * strands + 0.07 * ply) * (0.5 + 0.5 * gap) + fuzz * row;
        if (!open || k < rows - 1 || t < 0.6) { /* el borde abierto queda plano para coserlo */ } else hgt *= Math.max(0, (1 - t) / 0.4);
        const d = (hgt - 0.32) * amp * Math.min(1, p.x / (s * 0.6) + 0.15);
        const R = p.x + nr * d, Y = p.y + ny * d;
        const i3 = (vi * (U + 1) + ui) * 3;
        pos[i3] = R * Math.cos(th); pos[i3 + 1] = Y; pos[i3 + 2] = R * Math.sin(th);
        /* color: sombra en surcos y una leve variación de tono por punto, como la lana real */
        const shade = (0.42 + 0.58 * Math.min(1, Math.max(0, hgt))) * (0.94 + 0.12 * hash(j, k + 31));
        col[i3] = col[i3 + 1] = col[i3 + 2] = shade;
      }
    }
    const idx = [];
    for (let vi = 0; vi < V; vi++) for (let ui = 0; ui < U; ui++) {
      const a = vi * (U + 1) + ui, b = a + 1, c = a + U + 1, d = c + 1;
      if (dirSign > 0) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
    }
    let g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(idx);
    g = mergeVertices(g, 1e-4);
    g.computeVertexNormals();
    return { geometry: g, rows, counts };
  }

  /* hebra de dos cabos torcidos que sigue una curva (bordados y costuras) */
  class Twist extends THREE.Curve {
    constructor(base, frames, r, turns, phase) { super(); Object.assign(this, { base, frames, r, turns, phase }); }
    getPoint(u, out = new THREE.Vector3()) {
      const n = this.frames.normals.length - 1, i = Math.min(n, Math.round(u * n));
      const a = u * this.turns * Math.PI * 2 + this.phase;
      return out.copy(this.base.getPointAt(u))
        .addScaledVector(this.frames.normals[i], Math.cos(a) * this.r)
        .addScaledVector(this.frames.binormals[i], Math.sin(a) * this.r);
    }
  }
  function yarnStrand(points, radius, mat, turnsPerUnit = 22) {
    const base = new THREE.CatmullRomCurve3(points, false, 'centripetal');
    const len = base.getLength(), segs = Math.max(24, Math.round(len * 160));
    const frames = base.computeFrenetFrames(segs, false), g = new THREE.Group();
    for (const ph of [0, Math.PI]) {
      const c = new Twist(base, frames, radius * 0.55, Math.max(1, len * turnsPerUnit), ph);
      g.add(new THREE.Mesh(new THREE.TubeGeometry(c, segs, radius * 0.62, 6, false), mat));
    }
    return g;
  }

  const yarnMat = (color) => new THREE.MeshPhysicalMaterial({
    color, vertexColors: true, roughness: 0.95, metalness: 0, sheen: 1, sheenRoughness: 0.55, sheenColor: new THREE.Color('#ffffff').multiplyScalar(0.35)
  });

  function buildCrochetFrog(color) {
    const frogG = new THREE.Group(), skins = [];
    const skin = yarnMat(color); skins.push(skin);
    const S = 0.12;   /* tamaño de un punto */

    /* cuerpo: se teje desde abajo (anillo mágico) hacia arriba y se rellena; queda achatado y ancho */
    const bodyProf = [[0, 0], [0.34, 0.005], [0.58, 0.05], [0.74, 0.16], [0.8, 0.32], [0.79, 0.48], [0.7, 0.64], [0.52, 0.77], [0.28, 0.85], [0, 0.875]];
    const body = new THREE.Mesh(crochetPiece(bodyProf, { s: S, seed: 3 }).geometry, skin);
    body.position.y = -0.44; body.scale.z = 0.72;   /* menos potito: más plana de adelante hacia atrás */
    frogG.add(body);
    frogG.updateMatrixWorld(true);

    const ray = new THREE.Raycaster();
    /* punto y normal sobre la superficie tejida, mirando desde una dirección */
    const onSurface = (from, dir) => {
      ray.set(from, dir.clone().normalize());
      const hit = ray.intersectObject(body, false)[0];
      if (!hit) return null;
      const nrm = hit.face.normal.clone().transformDirection(body.matrixWorld);
      return { p: hit.point.clone(), n: nrm };
    };
    const toward = (target) => onSurface(target.clone().multiplyScalar(3).add(new THREE.Vector3(0, 0, 0)), target.clone().multiplyScalar(-1));

    /* piezas cosidas: se apoyan en la superficie, orientadas con la normal, hundidas un poco */
    const sew = (geo, at, sink, tiltTo, scale = [1, 1, 1]) => {
      const m = new THREE.Mesh(geo, skin);
      const up = at.n.clone();
      if (tiltTo) up.lerp(tiltTo, 0.45).normalize();
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), up);
      m.position.copy(at.p).addScaledVector(up, -sink);
      m.scale.set(...scale);
      frogG.add(m); return m;
    };

    /* bolitas de los ojos: se tejen desde arriba y quedan abiertas abajo para coserlas */
    const eyeProf = [[0, 0.36], [0.12, 0.345], [0.195, 0.295], [0.235, 0.21], [0.245, 0.1], [0.235, 0]];
    const eyeGeo = crochetPiece(eyeProf.map(([r, y]) => [r, y]), { s: S * 0.92, seed: 7, open: true }).geometry;
    const beadMatF = new THREE.MeshPhysicalMaterial({ color: '#070708', roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 });
    const eyes = [];
    for (const sx of [-1, 1]) {
      const at = toward(new THREE.Vector3(sx * 0.47, 0.9, 0.42));
      const bump = sew(eyeGeo, at, 0.05, new THREE.Vector3(0, 1, 0.25).normalize());
      eyes.push(bump);
      /* ojo de seguridad: media esfera brillante con su arandela escondida */
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.085, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), beadMatF);
      const front = new THREE.Vector3(0, 0.3, 1).normalize();
      eye.position.set(0, 0.23, 0.222);
      eye.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), front);
      bump.add(eye);
    }

    /* bracitos y patitas: tubitos cortos tejidos, cerrados en la punta y cosidos por el borde abierto */
    const nubProf = [[0, 0.24], [0.09, 0.225], [0.135, 0.17], [0.14, 0.08], [0.13, 0]];
    const nubGeo = crochetPiece(nubProf, { s: S * 0.85, seed: 11, open: true }).geometry;
    for (const sx of [-1, 1]) {
      const arm = toward(new THREE.Vector3(sx * 0.95, -0.02, 0.45));
      sew(nubGeo, arm, 0.1, new THREE.Vector3(sx * 0.6, -0.55, 0.6).normalize());
      const foot = toward(new THREE.Vector3(sx * 0.5, -0.55, 0.75));
      sew(nubGeo, foot, 0.1, new THREE.Vector3(sx * 0.2, -0.35, 1).normalize(), [1.1, 0.85, 1]);
    }

    /* bordados: mejillas en punto relleno y la boca en hebra negra, siguiendo la superficie */
    const cheekMat = new THREE.MeshStandardMaterial({ color: '#E8915A', roughness: 0.95 });
    const mouthMat = new THREE.MeshStandardMaterial({ color: '#141416', roughness: 0.9 });
    const surf = (x, y, lift) => { const h = onSurface(new THREE.Vector3(x, y, 3), new THREE.Vector3(0, 0, -1)); return h.p.addScaledVector(h.n, lift); };
    for (const sx of [-1, 1]) {
      for (let i = 0; i < 7; i++) {
        const yy = 0.06 + (i - 3) * 0.022, w = 0.09 - Math.abs(i - 3) ** 1.6 * 0.011;
        const cx = sx * 0.5;
        frogG.add(yarnStrand([surf(cx - w, yy + 0.008, 0.01), surf(cx, yy, 0.014), surf(cx + w, yy - 0.008, 0.01)], 0.013, cheekMat, 30));
      }
    }
    /* la hebra va un poco sobre el tejido para que los relieves no se coman un lado de la v */
    /* la hebra se apoya sobre las crestas del tejido (lo más alto alrededor), igual a ambos lados, para que la v quede pareja */
    const zAt = (x, y) => onSurface(new THREE.Vector3(x, y, 3), new THREE.Vector3(0, 0, -1)).p.z;
    const front = (x, y) => {
      let z = -9;
      for (const sx of [x, -x]) for (let dx = -0.03; dx <= 0.031; dx += 0.015) for (let dy = -0.03; dy <= 0.031; dy += 0.015) z = Math.max(z, zAt(sx + dx, y + dy));
      return new THREE.Vector3(x, y, z + 0.008);
    };
    const vTip = front(0, -0.03);
    frogG.add(yarnStrand([front(-0.1, 0.05), front(-0.05, 0.01), vTip], 0.02, mouthMat));
    frogG.add(yarnStrand([front(0.1, 0.05), front(0.05, 0.01), vTip], 0.02, mouthMat));

    /* argollita metálica atornillada arriba, de donde cuelga la cadena */
    const top = onSurface(new THREE.Vector3(0, 3, 0), new THREE.Vector3(0, -1, 0));
    const metal = new THREE.MeshStandardMaterial({ color: '#cfd2d8', metalness: 1, roughness: 0.3 });
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.12, 12), metal);
    pin.position.copy(top.p).add(new THREE.Vector3(0, 0.02, 0)); frogG.add(pin);
    const eyelet = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.024, 10, 28), metal);
    eyelet.position.copy(top.p).add(new THREE.Vector3(0, 0.155, 0)); eyelet.rotation.y = Math.PI / 2; frogG.add(eyelet);

    frogG.userData.skins = skins;
    frogG.userData.hangY = top.p.y + 0.22;   /* dónde pasa el eslabón por la argollita */
    return frogG;
  }

  const metalMat = new THREE.MeshStandardMaterial({ color: '#cfd2d8', metalness: 1, roughness: 0.3 });
  const FROG_COLORS = [['Verde', '#7FB23B'], ['Menta', '#9DD3B2']];
  const frog = buildCrochetFrog(FROG_COLORS[0][1]);
  /* ---------- llavero: física al estilo "spring bones" de los videojuegos ----------
     Verlet con paso fijo + restricciones de distancia resueltas por relajación (Jakobsen, Hitman) y
     choques contra formas simples (una cápsula para la botella), como hacen los sistemas de jiggle/spring bones.
     La argolla se apoya encima del asa y se desliza por ella si la botella se inclina (con roce estático y dinámico); de su fondo cuelgan tiras: eslabones de cadena (se doblan, no se estiran)
     y al final un charm con su peso. Para sumar otro charm: addCharm({ mesh, hangY, radius, links }). */
  const charm = new THREE.Group(); charm.visible = false; scene.add(charm);
  const RING_R = 0.4, WIRE = 0.045;
  let BAR = 0.15, RING_IN = 2 * RING_R - BAR - WIRE;   /* BAR: medio grosor del asa; RING_IN: del centro del asa al fondo de la argolla */
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(RING_R, WIRE, 12, 48), metalMat);
  charm.add(ringMesh);
  const LINK_LEN = 0.3;
  const linkGeo = (() => {
    const pts = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return new THREE.Vector3(Math.cos(a) * 0.075, Math.sin(a) * (LINK_LEN * 0.62), 0); });
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 36, 0.03, 8, true);
  })();

  /* gravedad real: el termo mide ~9,3 cm de diámetro (radio 1,9), o sea 1 unidad ≈ 2,45 cm y g = 981 / 2,45 ≈ 400 u/s².
     Siempre apunta hacia abajo de la pantalla: la botella no cae, solo lo que cuelga. */
  const GRAV = 400, AIR = 0.9, H = 1 / 480, ITER = 8;   /* roce con el aire (por segundo), paso fijo y pasadas del solver */
  const V3n = () => new THREE.Vector3();
  const ring = { p: V3n(), q: V3n(), A: V3n(), T: new THREE.Vector3(1, 0, 0), axis: new THREE.Vector3(1, 0, 0), s: 0, sv: 0, n: V3n(), hit: false };
  const MU_S = 0.3, MU_K = 0.2;   /* roce de la argolla contra el asa: el estático la deja quieta si la inclinación es poca */
  const strands = [];
  /* el charm es un cuerpo rígido: su argollita, su centro y su base forman una línea que no se dobla.
     Centro y base chocan por separado, así que si la base topa con la botella, el charm se ladea desde la argollita. */
  function addCharm({ mesh, hangY, radius, foot, footRadius, links = 4 }) {
    const n = links + 2;   /* puntos de la cadena + centro + base del charm */
    const st = {
      mesh, links, foot, hangY, p: Array.from({ length: n }, V3n), q: Array.from({ length: n }, V3n),
      inv: [...Array(links).fill(1), 0.25, 0.25], rad: [...Array(links).fill(0.05), radius, footRadius],
      n: Array.from({ length: n }, V3n), hit: Array(n).fill(false),
      linkMeshes: Array.from({ length: links }, () => new THREE.Mesh(linkGeo, metalMat)), face: new THREE.Quaternion()
    };
    charm.add(mesh, ...st.linkMeshes);
    strands.push(st); return st;
  }
  /* distancia exacta (para las partes rígidas) */
  function sameDist(a, b, L, wa, wb) {
    tmp.copy(b).sub(a); const d = tmp.length() || 1e-6;
    const k = (d - L) / d / (wa + wb);
    a.addScaledVector(tmp, wa * k); b.addScaledVector(tmp, -wb * k);
  }
  addCharm({ mesh: frog, hangY: frog.userData.hangY, radius: 0.46, foot: 0.32, footRadius: 0.36, links: 4 });

  const tmp = V3n(), tmp2 = V3n(), tmp3 = V3n(), invM = new THREE.Matrix4(), outW = new THREE.Vector3(0, 0, 1);
  const anchorLocal = () => (active.attach && active.attach()) || null;
  let strapPrev = [], strapNow = [], strapStep = [], strapLen = 0;
  /* el asa (en coordenadas del termo) pasada al mundo en este cuadro */
  function strapWorld(out) {
    const a = anchorLocal(); if (!a) return false;
    grab.updateMatrixWorld(true);
    while (out.length < a.pts.length) out.push(V3n());
    out.length = a.pts.length;
    a.pts.forEach((p, i) => out[i].copy(p).applyMatrix4(thermos.matrixWorld));
    const mid = a.pts[a.pts.length >> 1];
    tmp.set(mid.x, 0, mid.z).normalize(); if (tmp.lengthSq() < 0.5) tmp.set(0, 0, 1);
    outW.copy(tmp).transformDirection(thermos.matrixWorld);
    return true;
  }
  /* punto y dirección del asa a una distancia s medida a lo largo de ella */
  function strapAt(pts, s, outA, outT) {
    let acc = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const L = pts[i].distanceTo(pts[i + 1]);
      if (s <= acc + L || i === pts.length - 2) {
        const u = Math.min(1, Math.max(0, (s - acc) / L));
        outA.copy(pts[i]).lerp(pts[i + 1], u); outT.copy(pts[i + 1]).sub(pts[i]).normalize(); return;
      }
      acc += L;
    }
  }
  const lengthOf = (pts) => pts.reduce((t, p, i) => (i ? t + p.distanceTo(pts[i - 1]) : 0), 0);
  /* la botella como una cápsula (cuerpo redondeado arriba y abajo): las normales son suaves y nada se queda pegado de lado */
  let capTop = 10;
  function collide(p, q, rad, nOut) {
    tmp.copy(p).applyMatrix4(invM);
    const R = 2.0 + rad, y0 = 1.0, y1 = capTop - 1.0;
    const cy = Math.min(y1, Math.max(y0, tmp.y));
    let dx = tmp.x, dy = tmp.y - cy, dz = tmp.z, d = Math.hypot(dx, dy, dz);
    if (d >= R) return false;
    if (d < 1e-5) { dx = 0; dy = 0; dz = 1; d = 1; }
    const k = R / d; tmp.set(dx * k, cy + dy * k, dz * k);
    tmp.applyMatrix4(thermos.matrixWorld).sub(p);   /* se corrige por proyección, sin inventar velocidad */
    p.add(tmp); q.add(tmp);
    nOut.set(dx, dy, dz).normalize().transformDirection(thermos.matrixWorld);
    return true;
  }
  /* al tocar la botella: no rebota hacia adentro y pierde un poco de velocidad al deslizar (una vez por paso) */
  function friction(p, q, n) {
    const v = tmp.copy(p).sub(q), vn = v.dot(n);
    const vt = tmp2.copy(v).addScaledVector(n, -vn).multiplyScalar(0.96);
    q.copy(p).sub(vt).addScaledVector(n, -Math.max(0, vn));
  }
  /* restricción de cadena: los puntos no se alejan más que el largo, pero sí se pueden acercar (se dobla) */
  function maxDist(a, b, L, wa, wb) {
    tmp.copy(b).sub(a); const d = tmp.length();
    if (d <= L || wa + wb === 0) return;
    const k = (d - L) / d / (wa + wb);
    a.addScaledVector(tmp, wa * k); b.addScaledVector(tmp, -wb * k);
  }
  function integrate(p, q) {
    const damp = 1 - AIR * H;
    const vx = (p.x - q.x) * damp, vy = (p.y - q.y) * damp, vz = (p.z - q.z) * damp;
    q.copy(p); p.x += vx; p.y += vy - GRAV * H * H; p.z += vz;
  }
  function substep(f) {
    strapNow.forEach((v, i) => strapStep[i].copy(strapPrev[i]).lerp(v, f));
    /* la argolla corre por el asa: avanza hacia donde cuelga, con roce estático y dinámico, y se frena en los extremos */
    strapAt(strapStep, ring.s, ring.A, ring.T);
    const dh = tmp.copy(ring.p).sub(ring.A), dl = dh.length();
    if (dl > 1e-4) {
      const gt = dh.dot(ring.T) / dl, gn = Math.sqrt(Math.max(0, 1 - gt * gt));
      if (Math.abs(ring.sv) < 0.05 && Math.abs(gt) < MU_S * gn) ring.sv = 0;
      else {
        const dir = Math.abs(ring.sv) > 1e-4 ? Math.sign(ring.sv) : Math.sign(gt);
        ring.sv += H * GRAV * 0.5 * (gt - dir * MU_K * gn);
        if (Math.sign(ring.sv) !== dir && Math.abs(gt) < MU_S * gn) ring.sv = 0;
      }
    }
    ring.s += ring.sv * H;
    const sMin = 0.3, sMax = strapLen - 0.3;
    if (ring.s < sMin) { ring.s = sMin; ring.sv = 0; } else if (ring.s > sMax) { ring.s = sMax; ring.sv = 0; }
    strapAt(strapStep, ring.s, ring.A, ring.T);
    integrate(ring.p, ring.q);
    strands.forEach((st) => st.p.forEach((p, i) => integrate(p, st.q[i])));
    ring.hit = false; strands.forEach((st) => st.hit.fill(false));
    for (let it = 0; it < ITER; it++) {
      /* argolla: su fondo no se aleja del asa más que su tamaño, y se ladea hasta un límite (el asa la atraviesa) */
      tmp.copy(ring.p).sub(ring.A);
      const along = tmp.dot(ring.T), lim = 0.6 * tmp.length();
      if (Math.abs(along) > lim) tmp.addScaledVector(ring.T, Math.sign(along) * lim - along);
      if (tmp.length() > RING_IN) tmp.setLength(RING_IN);
      ring.p.copy(ring.A).add(tmp);
      strands.forEach((st) => {
        const P = st.p, L = st.links, w = st.inv;
        let prev = ring.p, wPrev = 0.5;
        for (let i = 0; i < L; i++) { maxDist(prev, P[i], LINK_LEN, wPrev, w[i]); prev = P[i]; wPrev = w[i]; }
        /* charm rígido: argollita–centro, centro–base y argollita–base */
        sameDist(P[L - 1], P[L], st.hangY, w[L - 1], w[L]);
        sameDist(P[L], P[L + 1], st.foot, w[L], w[L + 1]);
        sameDist(P[L - 1], P[L + 1], st.hangY + st.foot, w[L - 1], w[L + 1]);
      });
      if (collide(ring.p, ring.q, 0.05, ring.n)) ring.hit = true;
      strands.forEach((st) => st.p.forEach((p, i) => { if (collide(p, st.q[i], st.rad[i], st.n[i])) st.hit[i] = true; }));
    }
    if (ring.hit) friction(ring.p, ring.q, ring.n);
    strands.forEach((st) => st.p.forEach((p, i) => { if (st.hit[i]) friction(p, st.q[i], st.n[i]); }));
  }
  let needReset = false, acc = 0;
  function stepCharm(dt) {
    if (!charm.visible) return;
    /* se acomoda con la pose que la botella tiene en este cuadro, para no partir con un tirón */
    if (needReset) { needReset = false; resetCharm(); return; }
    if (!strapWorld(strapNow)) return;
    if (strapPrev.length !== strapNow.length) strapPrev = strapNow.map((v) => v.clone());
    invM.copy(thermos.matrixWorld).invert();
    /* paso fijo ("fix your timestep"): la física no cambia si el celular va a 30 o a 120 cuadros por segundo */
    acc += Math.min(dt, 0.1);
    const n = Math.min(64, Math.floor(acc / H)); acc -= n * H; if (acc > H) acc = 0;
    for (let s = 0; s < n; s++) substep((s + 1) / n);
    strapNow.forEach((v, i) => strapPrev[i].copy(v));
    placeCharm(dt);
  }
  const bas = new THREE.Matrix4(), Z = new THREE.Vector3(0, 0, 1), tq = new THREE.Quaternion();
  const TWIST_K = 14, TWIST_C = 1.6;   /* resorte de torsión de la cadena (oscila un par de veces antes de calmarse) */
  function orient(mesh, a, b, hint) {
    const dir = tmp2.copy(b).sub(a); if (dir.lengthSq() < 1e-8) dir.set(0, -1, 0); dir.normalize();
    const z = tmp3.copy(hint).addScaledVector(dir, -hint.dot(dir));
    if (z.lengthSq() < 1e-6) z.set(1, 0, 0).addScaledVector(dir, -dir.x);
    z.normalize();
    bas.makeBasis(tmp.crossVectors(dir, z), dir, z); mesh.quaternion.setFromRotationMatrix(bas);
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
  }
  function placeCharm(dt) {
    /* argolla: el asa la atraviesa, así que su eje queda casi en la dirección de la barra */
    const d = tmp.copy(ring.p).sub(ring.A); if (d.lengthSq() < 1e-8) d.set(0, -1, 0); d.normalize();
    const ax = tmp2.copy(ring.T).addScaledVector(d, -ring.T.dot(d));
    if (ax.lengthSq() > 1e-6) ring.axis.lerp(ax.normalize(), 0.5).normalize();
    ringMesh.quaternion.setFromUnitVectors(Z, ring.axis);
    ringMesh.position.copy(ring.A).addScaledVector(d, RING_R - BAR - WIRE);   /* apoyada encima del asa, no metida en ella */
    const ringBottom = V3n().copy(ring.A).addScaledVector(d, RING_IN);
    strands.forEach((st) => {
      let prev = ringBottom, hint = ring.axis.clone();
      st.linkMeshes.forEach((m, i) => {
        orient(m, prev, st.p[i], hint);
        hint = V3n().crossVectors(V3n().copy(st.p[i]).sub(prev), hint).normalize();   /* cada eslabón gira 90° respecto del anterior */
        prev = st.p[i];
      });
      /* el charm cuelga desde su argollita: el "arriba" lo manda la cadena; hacia dónde mira, con algo de atraso */
      const L = st.links, last = st.p[L], up = V3n().copy(st.p[L - 1]).sub(st.p[L + 1]).normalize();
      /* giro sobre su propio eje, con inercia: la cadena hace de resorte de torsión suave hacia una posición de reposo
         que va pegada a la botella (al frente de la botella y un poco hacia afuera). Si giras la botella, la ranita la sigue
         con atraso y se pasa un poco; si está apoyada en la botella, la espalda tiende a quedar contra ella. */
      const rest = V3n().set(Math.sin(-spin.rotation.y), 0, Math.cos(-spin.rotation.y)).transformDirection(thermos.matrixWorld).multiplyScalar(0.7).addScaledVector(outW, 0.3);
      if (st.hit[L] || st.hit[L + 1]) rest.normalize().lerp(st.hit[L + 1] ? st.n[L + 1] : st.n[L], 0.6);
      rest.addScaledVector(up, -rest.dot(up)).normalize();
      if (!st.dir) { st.dir = rest.clone(); st.w = 0; }
      st.dir.addScaledVector(up, -st.dir.dot(up)).normalize();
      const err = Math.atan2(V3n().crossVectors(st.dir, rest).dot(up), st.dir.dot(rest));
      const h = Math.min(dt, 1 / 30);
      st.w += (TWIST_K * err - TWIST_C * st.w) * h;
      st.dir.applyAxisAngle(up, st.w * h);
      bas.makeBasis(V3n().crossVectors(up, st.dir), up, st.dir); st.face.setFromRotationMatrix(bas);
      st.mesh.quaternion.copy(st.face); st.mesh.position.copy(last);
    });
  }
  function resetCharm() {
    if (!strapWorld(strapNow)) return;
    const a = anchorLocal();
    BAR = a.bar; RING_IN = 2 * RING_R - BAR - WIRE; capTop = a.top; acc = 0;
    strapPrev = strapNow.map((v) => v.clone()); strapStep = strapNow.map((v) => v.clone());
    strapLen = lengthOf(strapNow); ring.s = strapLen / 2; ring.sv = 0;
    strapAt(strapNow, ring.s, ring.A, ring.T);
    invM.copy(thermos.matrixWorld).invert();
    ring.p.copy(ring.A).add(V3n().set(0, -RING_IN, 0)); ring.q.copy(ring.p);
    strands.forEach((st, k) => {
      let y = ring.p.y;
      const lens = [...Array(st.links).fill(LINK_LEN), st.hangY, st.foot];
      st.p.forEach((p, i) => { y -= lens[i]; p.set(ring.p.x + k * 0.05, y, ring.p.z).addScaledVector(outW, 0.5); st.q[i].copy(p); });
      st.face.identity(); st.dir = null; st.w = 0;
    });
    for (let i = 0; i < 960; i++) substep(1);   /* 2 segundos para que se asiente colgando antes de mostrarse */
    placeCharm(1);
  }
  let charmOn = true;
  function refreshCharm() {
    const ok = !!anchorLocal(), on = charmOn && ok;
    charm.visible = on;
    if (on) needReset = true;
  }

  /* ---------- girar con el dedo o el mouse ---------- */
  const TURN = 0.009, TILT_MAX = 0.42, view = { yaw: 0, tilt: 0 }, vel = { yaw: 0 };
  let drag = null, back = null;
  const rubber = (x) => (Math.abs(x) <= TILT_MAX ? x : Math.sign(x) * (TILT_MAX + (Math.abs(x) - TILT_MAX) * 0.25));
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
  /* solo se agarra si el dedo o el mouse está sobre la botella o la ranita; tocar el fondo no hace nada */
  const hitRay = new THREE.Raycaster(), hitNdc = new THREE.Vector2();
  function onBottle(e) {
    const r = canvas.getBoundingClientRect();
    hitNdc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    hitRay.setFromCamera(hitNdc, camera);
    return hitRay.intersectObjects([thermos, charm], true).some((h) => h.object.visible);
  }
  const onDown = (e) => {
    if (!onBottle(e)) return;
    /* con el dedo se espera a ver hacia dónde va: si es hacia arriba o abajo, es scroll de la página */
    drag = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), touch: e.pointerType !== 'mouse', pending: e.pointerType !== 'mouse', id: e.pointerId };
    if (!drag.pending) start(e);
  };
  const start = (e) => { drag.pending = false; vel.yaw = 0; back = null; try { host.setPointerCapture(drag.id); } catch (_) {} host.style.cursor = 'grabbing'; };
  const onMove = (e) => {
    if (!drag) { if (e.pointerType === 'mouse') host.style.cursor = onBottle(e) ? 'grab' : ''; return; }
    if (drag.pending) {
      const ax = Math.abs(e.clientX - drag.x0), ay = Math.abs(e.clientY - drag.y0);
      if (Math.max(ax, ay) < 8) return;
      if (ay > ax) { drag = null; return; }   /* vertical: se deja el scroll a la página */
      start(e); drag.x = e.clientX; drag.y = e.clientY; return;
    }
    const now = performance.now(), dts = Math.max(0.008, (now - drag.t) / 1000);
    const dx = e.clientX - drag.x, dy = drag.touch ? 0 : e.clientY - drag.y;   /* con el dedo no se inclina (compite con el scroll) */
    view.yaw += dx * TURN;
    view.tilt = Math.max(-TILT_MAX * 1.25, Math.min(TILT_MAX * 1.25, rubber(view.tilt + dy * TURN)));
    vel.yaw += ((dx * TURN) / dts - vel.yaw) * 0.5;
    Object.assign(drag, { x: e.clientX, y: e.clientY, t: now });
  };
  const onUp = () => { if (!drag) return; if (performance.now() - drag.t > 90) vel.yaw = 0; drag = null; host.style.cursor = ''; };
  host.addEventListener('pointerdown', onDown);
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerup', onUp);
  host.addEventListener('pointercancel', onUp);
  const eView = new THREE.Euler(0, 0, 0, 'XYZ');
  function stepGrab(dt) {
    if (!drag) {
      vel.yaw = Math.max(-9, Math.min(9, vel.yaw));
      view.yaw += vel.yaw * dt; vel.yaw *= Math.exp(-dt * 4);   /* sigue un poquito y se frena */
      if (!reduced && started) view.yaw += dt * 0.32;            /* gira sola, despacio */
      if (!back && Math.abs(view.tilt) > 0.001) back = { from: view.tilt, t: 0, dur: 0.45 + 0.35 * Math.min(1, Math.abs(view.tilt) / TILT_MAX) };
      if (back) { back.t += dt; const k = Math.min(1, back.t / back.dur); view.tilt = back.from * (1 - easeInOut(k)); if (k >= 1) { view.tilt = 0; back = null; } }
    }
    grab.quaternion.setFromEuler(eView.set(view.tilt, view.yaw, 0));
  }

  /* ---------- tamaño y bucle ---------- */
  function resize() {
    const cw = host.clientWidth, ch = host.clientHeight;
    if (!cw || !ch) return;
    const w = cw * (1 + 2 * BLEED.x), h = ch * (1 + 2 * BLEED.y);
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    /* la botella ocupa la columna, no todo el canvas: la distancia se calcula para el tamaño de la columna */
    const tv = Math.tan(THREE.MathUtils.degToRad(15));
    camera.position.setLength(Math.max((6.9 * h) / ch / tv, (4.2 * w) / cw / (tv * camera.aspect)));
  }
  const ro = new ResizeObserver(resize); ro.observe(host); resize();
  const clock = new THREE.Clock();
  let t = 0;
  /* solo anima mientras se ve en pantalla */
  let visible = true;
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; clock.getDelta(); }); io.observe(host);
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    const dt = Math.min(clock.getDelta(), 0.05); t += dt;
    rig.position.set(0, reduced ? 0 : 0.22 * Math.sin(t * 0.9), 0);
    stepGrab(dt);
    stepCharm(dt);
    updateHoloLight();
    renderer.render(scene, camera);
  });

  /* ---------- armar: flask, stickers y llavero; recién ahí se muestra ---------- */
  (async () => {
    await loadFlask();
    if (!alive) return;
    const canvases = await Promise.all(START.map(([f]) => stickerCanvas(f).catch(() => null)));
    if (!alive) return;
    scene.updateMatrixWorld(true);
    /* frente = hacia la cámara, en coordenadas del termo */
    const p = thermos.worldToLocal(camera.position.clone()), f0 = Math.atan2(p.x, p.z);
    START.forEach(([, size, th, y, rot], i) => { if (canvases[i]) addSticker(canvases[i], size * 1.15, f0 + th, y, rot); });
    applyLab();
    refreshCharm();
    requestAnimationFrame(() => requestAnimationFrame(() => { if (!alive) return; started = true; onReady(); }));
  })().catch(() => onReady());

  return () => {
    alive = false;
    renderer.setAnimationLoop(null);
    ro.disconnect(); io.disconnect();
    host.removeEventListener('pointerdown', onDown); host.removeEventListener('pointermove', onMove);
    host.removeEventListener('pointerup', onUp); host.removeEventListener('pointercancel', onUp);
    host.style.touchAction = ''; host.style.cursor = '';
    scene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); [].concat(o.material).forEach((m) => { m.map?.dispose(); m.dispose(); }); } });
    pmrem.dispose(); renderer.dispose(); canvas.remove();
  };
}
